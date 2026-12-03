using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;

namespace OtoparkSistemi.Api.Services;

/// <summary>Eski (güvensiz) anonimleştirmenin temizlenmesi sonucu.</summary>
public record LegacyMigrationResult(int TokenizedPlates, int MaskedAuditLogs)
{
    public int Total => TokenizedPlates + MaskedAuditLogs;
}

/// <summary>
/// Mevcut açığı kapatan tek seferlik (tekrar çalıştırılabilir) bakım işleri:
/// <list type="number">
/// <item>Eski anahtarsız SHA-256 değerleri ("HASH:…") kaba kuvvetle geri bulunabildiği için rastgele belirteçle
/// ("ANON:…") değiştirilir. Aynı eski değer aynı belirteci alır (çalıştırma içinde), böylece eski kayıtlar arasındaki
/// gruplama korunur ama plaka hiçbir yoldan geri bulunamaz. Eşleme tablosu saklanmaz.</item>
/// <item>Denetim kayıtlarındaki açık plakalar maskelenir ("34 *** 23").</item>
/// </list>
/// Uygulama açılışında ve <c>POST /api/admin/privacy/legacy-migration</c> ile çalışır; yapacak iş yoksa hiçbir şey değiştirmez.
/// </summary>
public static class PrivacyMaintenance
{
    private const int BatchSize = 1000;

    public static async Task<LegacyMigrationResult> MigrateLegacyAsync(AppDbContext db, CancellationToken ct = default)
    {
        var prefix = PlateHelper.LegacyHashPrefix;
        var map = new Dictionary<string, string>(StringComparer.Ordinal);
        string Token(string legacy)
        {
            if (!map.TryGetValue(legacy, out var token))
            {
                token = PlateAnonymizer.NewToken();
                map[legacy] = token;
            }
            return token;
        }

        var tokenized = 0;

        while (true)
        {
            var batch = await db.ParkingSessions.Where(s => s.Plate.StartsWith(prefix)).Take(BatchSize).ToListAsync(ct);
            if (batch.Count == 0) break;
            foreach (var s in batch) s.Plate = Token(s.Plate);
            tokenized += batch.Count;
            await db.SaveChangesAsync(ct);
        }

        while (true)
        {
            var batch = await db.GateEvents.Where(e => e.Plate.StartsWith(prefix)).Take(BatchSize).ToListAsync(ct);
            if (batch.Count == 0) break;
            foreach (var e in batch) e.Plate = Token(e.Plate);
            tokenized += batch.Count;
            await db.SaveChangesAsync(ct);
        }

        while (true)
        {
            var batch = await db.PlateReviews
                .Where(r => r.PlateRead.StartsWith(prefix) || (r.CorrectedPlate != null && r.CorrectedPlate.StartsWith(prefix)))
                .Take(BatchSize)
                .ToListAsync(ct);
            if (batch.Count == 0) break;
            foreach (var r in batch)
            {
                if (PlateHelper.IsLegacyHash(r.PlateRead)) r.PlateRead = Token(r.PlateRead);
                if (PlateHelper.IsLegacyHash(r.CorrectedPlate)) r.CorrectedPlate = Token(r.CorrectedPlate!);
            }
            tokenized += batch.Count;
            await db.SaveChangesAsync(ct);
        }

        while (true)
        {
            var batch = await db.Reservations.Where(r => r.Plate.StartsWith(prefix)).Take(BatchSize).ToListAsync(ct);
            if (batch.Count == 0) break;
            foreach (var r in batch) r.Plate = Token(r.Plate);
            tokenized += batch.Count;
            await db.SaveChangesAsync(ct);
        }

        var masked = await MaskAuditLogsAsync(db, ct);
        db.ChangeTracker.Clear();
        return new LegacyMigrationResult(tokenized, masked);
    }

    /// <summary>Denetim kayıtlarındaki açık plakaları maskeler. Değişen kayıt sayısını döner.</summary>
    public static async Task<int> MaskAuditLogsAsync(AppDbContext db, CancellationToken ct = default)
    {
        var masked = 0;
        var lastId = 0;
        while (true)
        {
            var batch = await db.AuditLogs
                .Where(a => a.Id > lastId && a.Details != null)
                .OrderBy(a => a.Id)
                .Take(BatchSize)
                .ToListAsync(ct);
            if (batch.Count == 0) break;
            foreach (var a in batch)
            {
                var safe = PlateHelper.MaskPlatesInText(a.Details!);
                if (!string.Equals(safe, a.Details, StringComparison.Ordinal))
                {
                    a.Details = safe;
                    masked++;
                }
            }
            lastId = batch[^1].Id;
            await db.SaveChangesAsync(ct);
        }
        return masked;
    }
}
