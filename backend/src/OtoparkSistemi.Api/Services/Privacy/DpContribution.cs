using Microsoft.EntityFrameworkCore;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;

namespace OtoparkSistemi.Api.Services;

/// <summary>
/// Katkı sınırı (contribution bounding). Korunan birim "bir aracın bir gündeki tüm girişleri"dir; bir plaka günde
/// en çok k giriş olarak sayılır. Sınırın ANONİMLEŞTİRMEDEN ÖNCE uygulanması için her oturuma giriş anında
/// (plaka henüz açıkken) o günkü sıra numarası yazılır (<see cref="ParkingSession.DailyEntryRank"/>).
/// Yayın yalnızca 1 ≤ sıra ≤ k olan girişleri sayar; böylece bir aracın bir günlük yayına etkisi (L1 duyarlılık)
/// en çok k olur — tüm otoparklar ve 24 saat birlikte.
/// </summary>
public static class DpContribution
{
    /// <summary>Türkiye saatine göre gün sınırları (UTC).</summary>
    public static (DateTime StartUtc, DateTime EndUtc) LocalDayBounds(DateTime localDate)
    {
        var day = localDate.Date;
        return (TurkeyTime.ToUtc(day), TurkeyTime.ToUtc(day.AddDays(1)));
    }

    /// <summary>
    /// Yeni girişin sırası: aynı plakanın aynı yerel gündeki mevcut giriş sayısı + 1.
    /// GateService oturumu eklemeden önce çağırır.
    /// </summary>
    public static async Task<int> NextDailyRankAsync(AppDbContext db, string plate, DateTime entryUtc, CancellationToken ct = default)
    {
        if (string.IsNullOrEmpty(plate)) return 0;
        var (start, end) = LocalDayBounds(TurkeyTime.ToLocal(entryUtc));
        var existing = await db.ParkingSessions.CountAsync(
            s => s.Plate == plate && s.EntryTime >= start && s.EntryTime < end, ct);
        return existing + 1;
    }

    /// <summary>
    /// Sırası bilinmeyen (0) oturumlara sıra atar (bu özellikten önceki veya doğrudan eklenmiş kayıtlar).
    /// Gruplama <see cref="PlateAnonymizer.LinkKey"/> ile yapılır: açık plaka ile aynı plakanın HMAC takma adı
    /// aynı gruba düşer. Yeni sıralar grupta mevcut en büyük sıranın ardından verilir, böylece bir grupta aynı
    /// sıra iki kez kullanılmaz. Rastgele belirteçli (silinmiş) kayıtlar eşleştirilemez; her biri ayrı araç sayılır.
    /// </summary>
    public static int AssignMissingRanks(IReadOnlyList<ParkingSession> daySessions, PlateAnonymizer anonymizer)
    {
        var assigned = 0;
        foreach (var group in daySessions.GroupBy(s => anonymizer.LinkKey(s.Plate)))
        {
            var next = group.Max(s => s.DailyEntryRank);
            foreach (var s in group.Where(s => s.DailyEntryRank <= 0).OrderBy(s => s.EntryTime).ThenBy(s => s.Id))
            {
                s.DailyEntryRank = ++next;
                assigned++;
            }
        }
        return assigned;
    }

    /// <summary>
    /// Sayıma girecek oturumlar: sırası 1..k olanlar. Ek güvence olarak aynı bağlantı anahtarından en çok k kayıt
    /// alınır (eşzamanlı girişlerde sıra çakışsa bile duyarlılık k'yı aşmaz).
    /// </summary>
    public static List<ParkingSession> BoundContributions(IEnumerable<ParkingSession> daySessions, int k, PlateAnonymizer anonymizer) =>
        daySessions
            .Where(s => s.DailyEntryRank >= 1 && s.DailyEntryRank <= k)
            .GroupBy(s => anonymizer.LinkKey(s.Plate))
            .SelectMany(g => g.OrderBy(s => s.DailyEntryRank).ThenBy(s => s.EntryTime).ThenBy(s => s.Id).Take(k))
            .ToList();
}
