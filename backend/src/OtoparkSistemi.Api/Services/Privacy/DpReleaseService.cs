using System.Globalization;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using OtoparkSistemi.Api.Data;
using OtoparkSistemi.Api.Domain;
using OtoparkSistemi.Api.Dtos;

namespace OtoparkSistemi.Api.Services;

/// <summary>Bir yayın çalıştırmasının sonucu.</summary>
public record DpPublishResult(int PublishedDays, List<string> Dates, string Message);

/// <summary>
/// Diferansiyel mahremiyetli açık veri yayını: otopark başına saatlik giriş sayıları.
///
/// Mekanizma (docs/MAHREMIYET.md §4):
/// <list type="number">
/// <item>Korunan birim: bir aracın bir gündeki tüm girişleri (araç-gün).</item>
/// <item>Katkı sınırı: bir plaka günde en çok k giriş sayılır (tüm otoparklar toplamı) → L1 duyarlılık = k.</item>
/// <item>Gürültü: her (otopark, saat) hücresine bağımsız ayrık Laplace, ölçek b = k/ε → günlük yayının tamamı ε-DP.</item>
/// <item>Yapı veriden bağımsızdır: tüm otoparklar × 24 saat, boş hücreler dâhil yayımlanır.</item>
/// <item>Her gün bir kez üretilir ve saklanır; tekrar sorgu yeni gürültü üretmez.</item>
/// </list>
/// Sürücüye gösterilen anlık boş yer sayısı bu korumanın kapsamında değildir.
/// </summary>
public sealed class DpReleaseService(
    AppDbContext db,
    PlateAnonymizer anonymizer,
    IOptions<DifferentialPrivacyOptions> options,
    TimeProvider clock,
    ILogger<DpReleaseService> logger,
    IDiscreteNoise noise)
{
    public const string MechanismName = "Ayrık Laplace (CKS20, kesin örnekleme)";
    public const string ProtectedUnitName = "Araç-gün (bir plakanın bir gündeki tüm girişleri)";
    public const int MaxQueryDays = 366;
    private const string DateFormat = "yyyy-MM-dd";

    private DifferentialPrivacyOptions Options => options.Value;

    /// <summary>Günlük gürültü ölçeği b = k/ε.</summary>
    public double NoiseScale => Options.ContributionBound / (double)Options.Epsilon;

    /// <summary>
    /// Tamamlanmış ama henüz yayımlanmamış günleri yayımlar (en eski veriden ya da BackfillDays öncesinden başlar).
    /// Yayımlanmış bir güne hiçbir koşulda yeniden gürültü eklenmez.
    /// </summary>
    public async Task<DpPublishResult> PublishPendingAsync(CancellationToken ct = default)
    {
        if (!Options.Enabled)
            return new DpPublishResult(0, new List<string>(), "Diferansiyel mahremiyet yayını kapalı (DifferentialPrivacy:Enabled=false).");

        var now = clock.GetUtcNow().UtcDateTime;
        var lastComplete = LastCompleteLocalDay(now);
        if (lastComplete == null)
            return new DpPublishResult(0, new List<string>(), "Yayımlanacak tamamlanmış gün yok.");

        var firstEntry = await db.ParkingSessions.AsNoTracking()
            .OrderBy(s => s.EntryTime)
            .Select(s => (DateTime?)s.EntryTime)
            .FirstOrDefaultAsync(ct);
        if (firstEntry == null)
            return new DpPublishResult(0, new List<string>(), "Henüz giriş kaydı yok.");

        var start = TurkeyTime.ToLocal(firstEntry.Value).Date;
        var backfillStart = lastComplete.Value.AddDays(-Math.Max(0, Options.BackfillDays - 1));
        if (start < backfillStart) start = backfillStart;

        var startKey = start.ToString(DateFormat, CultureInfo.InvariantCulture);
        var published = (await db.DpReleases.AsNoTracking()
                .Where(r => string.Compare(r.LocalDate, startKey) >= 0)
                .Select(r => r.LocalDate)
                .Distinct()
                .ToListAsync(ct))
            .ToHashSet(StringComparer.Ordinal);

        var dates = new List<string>();
        for (var day = start; day <= lastComplete.Value; day = day.AddDays(1))
        {
            var key = day.ToString(DateFormat, CultureInfo.InvariantCulture);
            if (published.Contains(key)) continue;
            if (await PublishDayAsync(day, ct)) dates.Add(key);
        }

        var message = dates.Count == 0
            ? "Yeni yayımlanacak gün yok."
            : $"{dates.Count} gün yayımlandı (ε = {Options.Epsilon.ToString(CultureInfo.InvariantCulture)}, k = {Options.ContributionBound}).";
        if (dates.Count > 0) logger.LogInformation("Diferansiyel mahremiyet: {Message}", message);
        return new DpPublishResult(dates.Count, dates, message);
    }

    /// <summary>
    /// Tek bir yerel günü yayımlar. Gün zaten yayımlanmışsa ya da henüz bitmemişse false döner.
    /// </summary>
    public async Task<bool> PublishDayAsync(DateTime localDate, CancellationToken ct = default)
    {
        var day = localDate.Date;
        var key = day.ToString(DateFormat, CultureInfo.InvariantCulture);
        var now = clock.GetUtcNow().UtcDateTime;
        var lastComplete = LastCompleteLocalDay(now);
        if (lastComplete == null || day > lastComplete.Value) return false;
        if (await db.DpReleases.AnyAsync(r => r.LocalDate == key, ct)) return false;

        var (startUtc, endUtc) = DpContribution.LocalDayBounds(day);
        var lots = await db.ParkingLots.AsNoTracking().OrderBy(l => l.Id).Select(l => new { l.Id, l.Code }).ToListAsync(ct);
        if (lots.Count == 0) return false;

        // 1) Katkı sınırı: sırası bilinmeyen kayıtlara sıra ver, sonra yalnız 1..k sayılır
        var sessions = await db.ParkingSessions
            .Where(s => s.EntryTime >= startUtc && s.EntryTime < endUtc)
            .ToListAsync(ct);
        if (DpContribution.AssignMissingRanks(sessions, anonymizer) > 0)
            await db.SaveChangesAsync(ct);
        var counted = DpContribution.BoundContributions(sessions, Options.ContributionBound, anonymizer);

        // 2) Gerçek sayımlar (otopark × saat). Otoparkı olmayan kayıtlar hiçbir hücreye girmez.
        var index = lots.Select((l, i) => (l.Id, i)).ToDictionary(x => x.Id, x => x.i);
        var counts = new long[lots.Count, 24];
        foreach (var s in counted)
        {
            if (s.LotId is not int lotId || !index.TryGetValue(lotId, out var li)) continue;
            counts[li, TurkeyTime.ToLocal(s.EntryTime).Hour]++;
        }

        // 3) Gürültü: her hücreye bağımsız ayrık Laplace (b = k/ε), kesin kesirli ölçekle
        var (scaleNum, scaleDen) = DiscreteLaplaceSampler.ScaleFor(Options.Epsilon, Options.ContributionBound);
        var batch = Guid.NewGuid().ToString("N");
        for (var li = 0; li < lots.Count; li++)
        {
            var noisy = new long[24];
            for (var h = 0; h < 24; h++)
                noisy[h] = counts[li, h] + noise.Sample(scaleNum, scaleDen);

            db.DpReleases.Add(new DpRelease
            {
                LotId = lots[li].Id,
                LotCode = lots[li].Code,
                LocalDate = key,
                DayStartUtc = startUtc,
                NoisyHourlyJson = JsonSerializer.Serialize(noisy),
                Epsilon = (double)Options.Epsilon,
                ContributionBound = Options.ContributionBound,
                NoiseScale = NoiseScale,
                Mechanism = MechanismName,
                ProtectedUnit = ProtectedUnitName,
                ReleaseBatch = batch,
                CreatedAt = now
            });
        }

        try
        {
            await db.SaveChangesAsync(ct);
        }
        catch (DbUpdateException ex)
        {
            // Eşzamanlı başka bir çalıştırma aynı günü yayımlamış (benzersiz indeks). Yeni gürültü kullanılmaz.
            logger.LogWarning(ex, "{Date} günü başka bir işlemce yayımlanmış; bu deneme atıldı.", key);
            foreach (var entry in db.ChangeTracker.Entries<DpRelease>().Where(e => e.State == EntityState.Added).ToList())
                entry.State = EntityState.Detached;
            return false;
        }
        return true;
    }

    /// <summary>Yayımlanmış veriyi okur (yeni gürültü üretmez). Tarihler Türkiye saatine göre "yyyy-MM-dd".</summary>
    public async Task<OpenHourlyEntriesResponse> GetPublishedAsync(string? lotCode, DateTime? fromLocal, DateTime? toLocal, CancellationToken ct = default)
    {
        var now = clock.GetUtcNow().UtcDateTime;
        var to = (toLocal ?? TurkeyTime.ToLocal(now)).Date;
        var from = (fromLocal ?? to.AddDays(-29)).Date;
        if (from > to) throw AppException.BadRequest("Başlangıç tarihi bitiş tarihinden sonra olamaz.");
        if ((to - from).TotalDays >= MaxQueryDays)
            throw AppException.BadRequest($"Tarih aralığı en çok {MaxQueryDays} gün olabilir.");

        var fromKey = from.ToString(DateFormat, CultureInfo.InvariantCulture);
        var toKey = to.ToString(DateFormat, CultureInfo.InvariantCulture);
        var query = db.DpReleases.AsNoTracking()
            .Where(r => string.Compare(r.LocalDate, fromKey) >= 0 && string.Compare(r.LocalDate, toKey) <= 0);
        if (!string.IsNullOrWhiteSpace(lotCode))
        {
            var code = lotCode.Trim().ToUpperInvariant();
            query = query.Where(r => r.LotCode == code);
        }

        var rows = await query.OrderBy(r => r.LocalDate).ThenBy(r => r.LotCode).ToListAsync(ct);
        var items = rows.Select(ToDto).ToList();
        return new OpenHourlyEntriesResponse(
            ProtectedUnitName,
            MechanismName,
            "Sayılar diferansiyel mahremiyet gürültüsü içerir. 'noisyCounts' yansızdır (negatif olabilir); " +
            "'counts' 0'ın altı kırpılmış gösterim değeridir. Anlık doluluk bu yayının kapsamında değildir.",
            fromKey,
            toKey,
            items);
    }

    /// <summary>Yönetici durum özeti için yayın istatistikleri.</summary>
    public async Task<(int PublishedDays, string? LastPublishedDate)> GetPublicationStatsAsync(CancellationToken ct = default)
    {
        var days = await db.DpReleases.AsNoTracking().Select(r => r.LocalDate).Distinct().CountAsync(ct);
        var last = await db.DpReleases.AsNoTracking().OrderByDescending(r => r.LocalDate).Select(r => r.LocalDate).FirstOrDefaultAsync(ct);
        return (days, last);
    }

    private DateTime? LastCompleteLocalDay(DateTime nowUtc)
    {
        // Gün D, D+1 00:00 (yerel) + gecikme geçtiyse tamamlanmıştır.
        var shifted = TurkeyTime.ToLocal(nowUtc.AddMinutes(-Math.Max(0, Options.PublishDelayMinutes)));
        var last = shifted.Date.AddDays(-1);
        return last.Year < 2000 ? null : last;
    }

    private static OpenHourlyEntriesDto ToDto(DpRelease r)
    {
        var noisy = JsonSerializer.Deserialize<long[]>(r.NoisyHourlyJson) ?? Array.Empty<long>();
        var counts = noisy.Select(x => (int)Math.Max(0, Math.Min(int.MaxValue, x))).ToArray();
        return new OpenHourlyEntriesDto(
            r.LotCode,
            r.LocalDate,
            counts,
            noisy,
            counts.Sum(),
            noisy.Sum(),
            r.Epsilon,
            r.ContributionBound,
            r.NoiseScale,
            DiscreteLaplaceSampler.ExpectedAbsoluteError(r.NoiseScale),
            r.CreatedAt);
    }
}
