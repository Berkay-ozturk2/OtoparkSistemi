using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.BackgroundServices;

/// <summary>
/// Dakikada bir:
///  - Bitiş zamanı geçmiş Confirmed rezervasyonlar → Expired
///  - 15 dakikadır ödenmemiş PendingPayment rezervasyonlar → Cancelled
///  - Krokide görünümü zamanla değişen cepler (rezerve → dolu → boş) açık ekranlara yayınlanır
/// </summary>
public class ReservationExpiryWorker(IServiceScopeFactory scopeFactory, TimeProvider clock, ILogger<ReservationExpiryWorker> logger)
    : BackgroundService
{
    public const int PendingPaymentTimeoutMinutes = 15;

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        try
        {
            using var timer = new PeriodicTimer(TimeSpan.FromMinutes(1));
            var lastCheck = clock.GetUtcNow().UtcDateTime;
            do
            {
                try
                {
                    using var scope = scopeFactory.CreateScope();
                    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                    var now = clock.GetUtcNow().UtcDateTime;
                    var changed = await ApplyAsync(db, now, stoppingToken);
                    var parking = scope.ServiceProvider.GetRequiredService<ParkingService>();
                    var notifier = scope.ServiceProvider.GetRequiredService<IRealtimeNotifier>();
                    await BroadcastDueSlotsAsync(db, parking, notifier, lastCheck, now, stoppingToken);
                    lastCheck = now;
                    if (changed > 0)
                    {
                        logger.LogInformation("{Count} rezervasyonun durumu güncellendi (süre aşımı).", changed);
                        await parking.BroadcastAllSummariesAsync(notifier, stoppingToken);
                    }
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    logger.LogError(ex, "Rezervasyon süre aşımı görevi başarısız oldu.");
                }
            } while (await timer.WaitForNextTickAsync(stoppingToken));
        }
        catch (OperationCanceledException)
        {
            // Uygulama kapanıyor
        }
    }

    /// <summary>
    /// Kroki rengi saatle değişir; bunu tetikleyen bir giriş/çıkış olayı yoktur. (from, to] aralığında rezervasyonu
    /// ödenen, ayrılma penceresine giren, başlayan ya da biten cepleri yayınlar.
    /// </summary>
    public static async Task BroadcastDueSlotsAsync(AppDbContext db, ParkingService parking, IRealtimeNotifier notifier,
        DateTime from, DateTime to, CancellationToken ct = default)
    {
        var windowFrom = from.AddMinutes(ParkingService.ReservationEarlyArrivalMinutes);
        var windowTo = to.AddMinutes(ParkingService.ReservationEarlyArrivalMinutes);
        var due = await db.Reservations.AsNoTracking()
            .Where(r => r.SlotId != null
                        && (r.Status == ReservationStatus.Confirmed || r.Status == ReservationStatus.Expired)
                        && ((r.StartTime > from && r.StartTime <= to)
                            || (r.StartTime > windowFrom && r.StartTime <= windowTo)
                            || (r.EndTime > from && r.EndTime <= to)
                            || (r.PaidAt > from && r.PaidAt <= to)))
            .Select(r => new { r.Zone!.LotId, r.Slot!.Code })
            .ToListAsync(ct);
        foreach (var group in due.GroupBy(x => x.LotId))
        {
            var lot = await db.ParkingLots.AsNoTracking().FirstAsync(l => l.Id == group.Key, ct);
            await parking.BroadcastSlotChangesAsync(notifier, lot, group.Select(x => x.Code).Distinct().ToList(), ct);
        }
    }

    public static async Task<int> ApplyAsync(AppDbContext db, DateTime nowUtc, CancellationToken ct = default)
    {
        var pendingCutoff = nowUtc.AddMinutes(-PendingPaymentTimeoutMinutes);
        var overdue = db.Reservations.Where(r =>
            (r.Status == ReservationStatus.Confirmed && r.EndTime < nowUtc) ||
            (r.Status == ReservationStatus.PendingPayment && r.CreatedAt < pendingCutoff));

        var changed = 0;
        foreach (var candidate in await overdue.Select(r => new { r.Id, r.Plate }).ToListAsync(ct))
        {
            // Tam bu sırada ödenen veya giriş yapan rezervasyon kapatılmasın: kilit alındıktan sonra yeniden bakılır
            await using var tx = await WriteLock.ForPlateAsync(db, candidate.Plate, ct);
            var r = await overdue.FirstOrDefaultAsync(x => x.Id == candidate.Id, ct);
            if (r == null) continue;
            r.Status = r.Status == ReservationStatus.Confirmed ? ReservationStatus.Expired : ReservationStatus.Cancelled;
            await db.SaveChangesAsync(ct);
            await tx.CommitAsync(ct);
            changed++;
        }
        return changed;
    }
}
