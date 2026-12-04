using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Otopark doluluk gözlemlerini kaydeder (tahmin modelinin geçmişi). Canlı kayıt OccupancyRecorderWorker ile
/// 15 dakikada bir yapılır; demo verisi için oturumlardan geriye dönük "örnek" gözlem üretilir.
/// </summary>
public static class OccupancyRecorder
{
    /// <summary>Aynı otopark için bu süre içinde kayıt varsa yenisi eklenmez (yeniden başlatmalarda çift kayıt olmasın).</summary>
    public static readonly TimeSpan MinSpacing = TimeSpan.FromMinutes(5);

    /// <summary>Etkin otoparkların anlık doluluğunu kaydeder. Eklenen kayıt sayısını döner.</summary>
    public static async Task<int> RecordAsync(AppDbContext db, ParkingService parking, DateTime nowUtc, CancellationToken ct = default)
    {
        var lots = await db.ParkingLots.AsNoTracking().Where(l => l.IsActive).OrderBy(l => l.Id).ToListAsync(ct);
        var since = nowUtc - MinSpacing;
        var recent = await db.OccupancyObservations.AsNoTracking()
            .Where(o => !o.IsSample && o.ObservedAt > since)
            .Select(o => o.LotId)
            .Distinct()
            .ToListAsync(ct);
        var added = 0;
        foreach (var lot in lots)
        {
            if (recent.Contains(lot.Id)) continue;
            var snap = await parking.GetLotSnapshotAsync(lot, ct);
            if (snap.Total <= 0) continue;
            db.OccupancyObservations.Add(new OccupancyObservation
            {
                LotId = lot.Id,
                ObservedAt = nowUtc,
                Capacity = snap.Total,
                Occupied = snap.Occupied,
                Free = snap.Free,
                Reserved = snap.Reserved,
                Source = "sistem"
            });
            added++;
        }
        if (added > 0) await db.SaveChangesAsync(ct);
        return added;
    }

    /// <summary>Saklama süresinden eski gözlemleri siler.</summary>
    public static Task<int> PruneAsync(AppDbContext db, DateTime nowUtc, int retentionDays, CancellationToken ct = default)
    {
        var cutoff = nowUtc.AddDays(-Math.Max(7, retentionDays));
        return db.OccupancyObservations.Where(o => o.ObservedAt < cutoff).ExecuteDeleteAsync(ct);
    }

    /// <summary>
    /// Oturum aralıklarından 15 dakikalık ızgarada doluluk üretir (demo verisi için, IsSample = true).
    /// sessions: (giriş, çıkış; açık oturumda null). Doluluk kapasiteyle sınırlanır.
    /// </summary>
    public static List<OccupancyObservation> FromSessions(
        int lotId, int capacity, IEnumerable<(DateTime Entry, DateTime? Exit)> sessions,
        DateTime fromUtc, DateTime toUtc, int stepMinutes = 15)
    {
        var events = new List<(DateTime Time, int Delta)>();
        foreach (var (entry, exit) in sessions)
        {
            events.Add((entry, +1));
            if (exit.HasValue) events.Add((exit.Value, -1));
        }
        events.Sort((a, b) => a.Time != b.Time ? a.Time.CompareTo(b.Time) : a.Delta.CompareTo(b.Delta));

        var result = new List<OccupancyObservation>();
        var step = TimeSpan.FromMinutes(Math.Max(1, stepMinutes));
        var start = new DateTime(fromUtc.Ticks - fromUtc.Ticks % step.Ticks, DateTimeKind.Utc);
        var level = 0;
        var i = 0;
        for (var t = start; t <= toUtc; t += step)
        {
            while (i < events.Count && events[i].Time <= t)
            {
                level += events[i].Delta;
                i++;
            }
            var occupied = Math.Clamp(level, 0, capacity);
            result.Add(new OccupancyObservation
            {
                LotId = lotId,
                ObservedAt = t,
                Capacity = capacity,
                Occupied = occupied,
                Free = Math.Max(0, capacity - occupied),
                IsSample = true,
                Source = "ornek"
            });
        }
        return result;
    }
}
