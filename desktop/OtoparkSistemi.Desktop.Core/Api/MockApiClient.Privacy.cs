using System.Globalization;
using System.Security.Cryptography;
using System.Text.RegularExpressions;

namespace OtoparkSistemi.Desktop.Core.Api;

/// <summary>
/// Örnek istemcide anonimleştirme ve diferansiyel mahremiyet uç noktaları. Sunucu davranışını taklit eder
/// (aynı mesajlar, aynı ε/k, günde bir kez üretilip saklanan yayın); gürültü yalnız gösterim içindir.
/// Sunucudaki gerçek uygulama: backend/src/OtoparkSistemi.Api/Services/Privacy/.
/// </summary>
public sealed partial class MockApiClient
{
    private const double DemoEpsilon = 1.0;
    private const int DemoContributionBound = 2;
    private const int DemoBackfillDays = 14;
    private const string DemoProtectedUnit = "Araç-gün (bir plakanın bir gündeki tüm girişleri)";
    private const string DemoMechanism = "Ayrık Laplace (CKS20, kesin örnekleme)";
    private const string DemoOpenDataNote =
        "Sayılar diferansiyel mahremiyet gürültüsü içerir. 'noisyCounts' yansızdır (negatif olabilir); " +
        "'counts' 0'ın altı kırpılmış gösterim değeridir. Anlık doluluk bu yayının kapsamında değildir.";

    // Örnek otoparkın tipik saatlik giriş profili (sabah ve akşam pikleri). Hafta sonu yarıya iner.
    private static readonly int[] DemoHourlyProfile = [0, 0, 0, 0, 0, 1, 3, 9, 16, 12, 7, 6, 8, 7, 6, 6, 9, 14, 15, 9, 5, 3, 1, 0];

    private readonly SortedDictionary<string, OpenHourlyDay> _dpReleases = new(StringComparer.Ordinal);
    private bool _dpBackfilled;
    // Örnek arşivde, anahtarsız SHA-256 döneminden kalmış (ekranda görünmeyen) eski kayıtlar.
    private int _legacyHashRecords = 4;

    private static double DemoNoiseScale => DemoContributionBound / DemoEpsilon;

    public Task<PrivacyStatus> GetPrivacyStatusAsync(CancellationToken ct = default) =>
        Access(ct, () =>
        {
            EnsureDemoBackfill();
            var plates = _sessions.Select(s => s.Plate).Concat(_gateEvents.Select(e => e.Plate)).ToArray();
            return new PrivacyStatus("Hmac", true, false,
                _legacyHashRecords + plates.Count(p => p.StartsWith("HASH:", StringComparison.Ordinal)),
                plates.Count(p => p.StartsWith("HMAC:", StringComparison.Ordinal)),
                plates.Count(p => p.StartsWith("ANON:", StringComparison.Ordinal)),
                true, DemoEpsilon, DemoContributionBound, DemoNoiseScale, ExpectedAbsoluteError(DemoNoiseScale),
                _dpReleases.Count, _dpReleases.Keys.LastOrDefault(), DemoProtectedUnit, DemoMechanism);
        }, UserRole.Admin);

    public Task<LegacyMigrationResult> MigrateLegacyPlatesAsync(CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var tokenized = _legacyHashRecords;
            _legacyHashRecords = 0;
            var masked = 0;
            for (var i = 0; i < _audit.Count; i++)
            {
                if (_audit[i].Details is not { } details) continue;
                var safe = MaskPlates(details);
                if (safe == details) continue;
                _audit[i] = _audit[i] with { Details = safe };
                masked++;
            }
            var message = $"{tokenized} eski özet rastgele belirteçle değiştirildi, {masked} denetim kaydı maskelendi.";
            Audit("Eski plaka özetleri temizlendi", message);
            return new LegacyMigrationResult(tokenized, masked, message);
        }, UserRole.Admin);

    public Task<DpPublishResult> PublishDpReleasesAsync(CancellationToken ct = default) =>
        Access(ct, () =>
        {
            EnsureDemoBackfill();
            var last = LastCompleteDemoDay();
            var dates = new List<string>();
            for (var day = last.AddDays(-(DemoBackfillDays - 1)); day <= last; day = day.AddDays(1))
                if (PublishDemoDay(day))
                    dates.Add(OpenDataDay.ToKey(day));
            var message = dates.Count == 0
                ? "Yeni yayımlanacak gün yok."
                : $"{dates.Count} gün yayımlandı (ε = {DemoEpsilon.ToString(CultureInfo.InvariantCulture)}, k = {DemoContributionBound}).";
            if (dates.Count > 0) Audit("Diferansiyel mahremiyet yayını", message);
            return new DpPublishResult(dates.Count, dates, message);
        }, UserRole.Admin);

    public Task<OpenHourlyEntries> GetOpenHourlyEntriesAsync(string? lotCode, DateOnly from, DateOnly to, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            if (from > to) throw BadRequest("Başlangıç tarihi bitiş tarihinden sonra olamaz.");
            if (to.DayNumber - from.DayNumber >= 366) throw BadRequest("Tarih aralığı en çok 366 gün olabilir.");
            EnsureDemoBackfill();
            var fromKey = OpenDataDay.ToKey(from);
            var toKey = OpenDataDay.ToKey(to);
            var items = string.IsNullOrWhiteSpace(lotCode) || string.Equals(lotCode.Trim(), LotCode, StringComparison.OrdinalIgnoreCase)
                ? _dpReleases.Where(r => string.CompareOrdinal(r.Key, fromKey) >= 0 && string.CompareOrdinal(r.Key, toKey) <= 0)
                    .Select(r => r.Value).ToArray()
                : Array.Empty<OpenHourlyDay>();
            return new OpenHourlyEntries(DemoProtectedUnit, DemoMechanism, DemoOpenDataNote, fromKey, toKey, items);
        });

    /// <summary>Sunucu ilk çalıştırmada geçmiş günleri yayımlar; örnekte son tamamlanmış gün "bekleyen" kalır.</summary>
    private void EnsureDemoBackfill()
    {
        if (_dpBackfilled) return;
        _dpBackfilled = true;
        var last = LastCompleteDemoDay();
        for (var day = last.AddDays(-(DemoBackfillDays - 1)); day < last; day = day.AddDays(1))
            PublishDemoDay(day);
    }

    private DateOnly LastCompleteDemoDay()
    {
        var local = Now.ToOffset(TurkeyOffset);
        var today = DateOnly.FromDateTime(local.Date);
        return local.TimeOfDay >= TimeSpan.FromMinutes(15) ? today.AddDays(-1) : today.AddDays(-2);
    }

    private bool PublishDemoDay(DateOnly day)
    {
        var key = OpenDataDay.ToKey(day);
        if (_dpReleases.ContainsKey(key)) return false;

        var weekend = day.DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday;
        var counts = DemoHourlyProfile.Select(value => weekend ? value / 2 : value).ToArray();
        // Gerçek örnek oturumlar da sayılır; katkı sınırı: bir plaka günde en çok k giriş.
        foreach (var plate in _sessions.Where(s => DateOnly.FromDateTime(s.EntryTime.ToOffset(TurkeyOffset).Date) == day)
                     .GroupBy(s => s.Plate))
            foreach (var session in plate.OrderBy(s => s.EntryTime).Take(DemoContributionBound))
                counts[session.EntryTime.ToOffset(TurkeyOffset).Hour]++;

        var random = new Random(day.DayNumber);
        var noisy = counts.Select(value => value + SampleDiscreteLaplace(random, DemoNoiseScale)).ToArray();
        var shown = noisy.Select(value => (int)Math.Max(0, value)).ToArray();
        var publishedAt = new DateTimeOffset(day.AddDays(1).ToDateTime(new TimeOnly(0, 15)), TurkeyOffset).ToUniversalTime();
        _dpReleases[key] = new OpenHourlyDay(LotCode, key, shown, noisy, shown.Sum(), noisy.Sum(), DemoEpsilon,
            DemoContributionBound, DemoNoiseScale, ExpectedAbsoluteError(DemoNoiseScale), publishedAt);
        return true;
    }

    // İki bağımsız geometrik değişkenin farkı ayrık Laplace dağılımını verir (yalnız örnek veri için).
    private static long SampleDiscreteLaplace(Random random, double scale)
    {
        long Geometric() => (long)Math.Floor(-scale * Math.Log(1 - random.NextDouble()));
        return Geometric() - Geometric();
    }

    private static double ExpectedAbsoluteError(double scale)
    {
        var q = Math.Exp(-1 / scale);
        return Math.Round(2 * q / (1 - q * q), 2);
    }

    private static string NewAnonymousToken() =>
        "ANON:" + Convert.ToHexString(RandomNumberGenerator.GetBytes(12)).ToLowerInvariant();

    private static string MaskPlates(string text) =>
        DemoPlatePattern().Replace(text, match => $"{match.Groups[1].Value} *** {match.Groups[3].Value[^2..]}");

    [GeneratedRegex(@"\b(0[1-9]|[1-7][0-9]|8[01]) ?([A-Z]{1,3}) ?(\d{2,5})\b")]
    private static partial Regex DemoPlatePattern();
}
