using System.Globalization;

namespace OtoparkSistemi.Desktop.Core.Api;

/// <summary>
/// Yönetici: anonimleştirme ve diferansiyel mahremiyet durumu (<c>GET /api/admin/privacy/status</c>).
/// Ayrıntı: docs/MAHREMIYET.md ve docs/API_SOZLESMESI.md §15.
/// </summary>
public sealed record PrivacyStatus(
    string AnonymizationMode,
    bool HmacKeyConfigured,
    bool HmacKeyEphemeral,
    int LegacyHashRecords,
    int HmacRecords,
    int TokenRecords,
    bool DpEnabled,
    double DpEpsilon,
    int DpContributionBound,
    double DpNoiseScale,
    double DpExpectedAbsoluteErrorPerHour,
    int DpPublishedDays,
    string? DpLastPublishedDate,
    string DpProtectedUnit,
    string DpMechanism);

/// <summary><c>POST /api/admin/privacy/legacy-migration</c> sonucu.</summary>
public sealed record LegacyMigrationResult(int TokenizedPlates, int MaskedAuditLogs, string Message);

/// <summary><c>POST /api/admin/privacy/dp-releases/publish</c> sonucu.</summary>
public sealed record DpPublishResult(int PublishedDays, IReadOnlyList<string> Dates, string Message);

/// <summary>Herkese açık, diferansiyel mahremiyetli saatlik giriş yayını (<c>GET /api/open/entries/hourly</c>).</summary>
public sealed record OpenHourlyEntries(
    string ProtectedUnit,
    string Mechanism,
    string Note,
    string From,
    string To,
    IReadOnlyList<OpenHourlyDay> Items);

/// <summary>
/// Bir otoparkın bir gündeki yayını. <see cref="Counts"/> 0'ın altı kırpılmış gösterim değeridir;
/// <see cref="NoisyCounts"/> yansızdır ve negatif olabilir (analizde bu kullanılmalıdır).
/// </summary>
public sealed record OpenHourlyDay(
    string LotCode,
    string Date,
    IReadOnlyList<int> Counts,
    IReadOnlyList<long> NoisyCounts,
    int Total,
    long NoisyTotal,
    double Epsilon,
    int ContributionBound,
    double NoiseScale,
    double ExpectedAbsoluteErrorPerHour,
    DateTimeOffset PublishedAt);

/// <summary>
/// Plaka gösterimi. Sunucu, saklama süresi dolan ya da KVKK silme talebiyle silinen plakaları
/// <c>HMAC:</c>/<c>ANON:</c> (eski kayıtlarda <c>HASH:</c>) önekli takma ad veya belirteçle değiştirir.
/// Sözleşme gereği <c>:</c> içeren değerler ekranda "Anonim" olarak gösterilir, belirteç hiç gösterilmez.
/// </summary>
public static class PlateText
{
    public const string Anonymous = "Anonim";

    public static bool IsAnonymized(string? value) =>
        !string.IsNullOrEmpty(value) && value.Contains(':', StringComparison.Ordinal);

    public static string Display(string? value) => IsAnonymized(value) ? Anonymous : value ?? string.Empty;
}

internal static class OpenDataDay
{
    public const string Format = "yyyy-MM-dd";

    public static string ToKey(DateOnly value) => value.ToString(Format, CultureInfo.InvariantCulture);

    public static DateOnly? Parse(string? value) =>
        DateOnly.TryParseExact(value, Format, CultureInfo.InvariantCulture, DateTimeStyles.None, out var day) ? day : null;
}
