using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Services;

namespace OtoparkSistemi.Api.BackgroundServices;

/// <summary>
/// Dakikada bir:
///  - Bitiş zamanı geçmiş Confirmed rezervasyonlar → Expired
///  - 15 dakikadır ödenmemiş PendingPayment rezervasyonlar → Cancelled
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
            do
            {
                try
                {
                    using var scope = scopeFactory.CreateScope();
                    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
                    var changed = await ApplyAsync(db, clock.GetUtcNow().UtcDateTime, stoppingToken);
                    if (changed > 0)
                    {
                        logger.LogInformation("{Count} rezervasyonun durumu güncellendi (süre aşımı).", changed);
                        var parking = scope.ServiceProvider.GetRequiredService<ParkingService>();
                        var notifier = scope.ServiceProvider.GetRequiredService<IRealtimeNotifier>();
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
