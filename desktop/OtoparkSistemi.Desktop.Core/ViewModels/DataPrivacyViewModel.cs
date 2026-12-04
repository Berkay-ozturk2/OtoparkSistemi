using System.Globalization;
using System.Text;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

/// <summary>
/// Yönetici "Veri Mahremiyeti" sayfası (TÜBİTAK 2026–2028, Konu 3: diferansiyel mahremiyet ve anonimleştirme).
/// Anonimleştirme durumunu gösterir, eski anahtarsız özetleri temizler, bekleyen diferansiyel mahremiyet
/// yayınlarını üretir ve herkese açık gürültülü saatlik veriyi önizleyip CSV olarak dışa aktarır.
/// </summary>
public sealed partial class DataPrivacyViewModel(IApiClient api, CancellationToken session, TimeProvider? clock = null)
    : OperatorTool(session)
{
    internal const int DefaultDays = 14;
    private const int MaxDays = 366;
    private static readonly TimeSpan TurkeyOffset = TimeSpan.FromHours(3);
    private static readonly CultureInfo Turkish = CultureInfo.GetCultureInfo("tr-TR");
    private readonly TimeProvider _clock = clock ?? TimeProvider.System;
    private bool _loaded;

    [ObservableProperty] private PrivacySummary? _summary;
    [ObservableProperty] private IReadOnlyList<OpenDataLotOption> _lots = [OpenDataLotOption.All];
    [ObservableProperty] private OpenDataLotOption? _selectedLot = OpenDataLotOption.All;
    [ObservableProperty] private DateTime? _from;
    [ObservableProperty] private DateTime? _through;
    [ObservableProperty] private OpenHourlyEntries? _openData;
    [ObservableProperty] private IReadOnlyList<OpenDataRow> _days = [];
    [ObservableProperty] private OpenDataRow? _selectedDay;
    [ObservableProperty] private ReportPlot? _averagePlot;
    [ObservableProperty] private ReportPlot? _dayPlot;
    [ObservableProperty] private string? _openDataLabel;

    public bool HasOpenData => Days.Count > 0;

    private DateTime Today => _clock.GetUtcNow().ToOffset(TurkeyOffset).Date;

    public Task EnsureLoadedAsync() => _loaded ? Task.CompletedTask : RefreshAsync();

    [RelayCommand]
    internal Task RefreshAsync() => RunAsync(async () =>
    {
        From ??= Today.AddDays(-(DefaultDays - 1));
        Through ??= Today;
        if (!_loaded)
        {
            var lots = await api.GetLotsAsync(SessionToken);
            Lots = [OpenDataLotOption.All, ..lots.Where(lot => lot.IsActive).Select(lot => new OpenDataLotOption(lot.Code, $"{lot.Name} ({lot.Code})"))];
            SelectedLot = Lots[0];
        }
        Summary = PrivacySummary.From(await api.GetPrivacyStatusAsync(SessionToken));
        await ReadOpenDataAsync();
        _loaded = true;
    });

    [RelayCommand]
    internal Task LoadOpenDataAsync() => RunAsync(ReadOpenDataAsync);

    [RelayCommand]
    internal Task PublishAsync() => RunAsync(async () =>
    {
        var result = await api.PublishDpReleasesAsync(SessionToken);
        Summary = PrivacySummary.From(await api.GetPrivacyStatusAsync(SessionToken));
        await ReadOpenDataAsync();
        Message = result.Message;
    });

    /// <summary>Eski anahtarsız "HASH:" özetlerini rastgele belirteçle değiştirir. Onay görünümden alınır.</summary>
    public Task MigrateLegacyAsync(Func<int, bool> confirm) => RunAsync(async () =>
    {
        var pending = Summary?.LegacyRecords ?? 0;
        if (!confirm(pending)) return;
        SessionToken.ThrowIfCancellationRequested();
        var result = await api.MigrateLegacyPlatesAsync(SessionToken);
        Summary = PrivacySummary.From(await api.GetPrivacyStatusAsync(SessionToken));
        Message = result.Message;
    });

    partial void OnSelectedDayChanged(OpenDataRow? value) => DayPlot = value is null ? null : BuildDayPlot(value.Day);

    partial void OnDaysChanged(IReadOnlyList<OpenDataRow> value) => OnPropertyChanged(nameof(HasOpenData));

    private async Task ReadOpenDataAsync()
    {
        if (From is not { } fromDate || Through is not { } throughDate)
        {
            Error = "Açık veri için başlangıç ve bitiş tarihi seçin.";
            return;
        }
        var from = DateOnly.FromDateTime(fromDate);
        var to = DateOnly.FromDateTime(throughDate);
        if (from > to)
        {
            Error = "Başlangıç tarihi bitiş tarihinden sonra olamaz.";
            return;
        }
        if (to.DayNumber - from.DayNumber >= MaxDays)
        {
            Error = $"Tarih aralığı en çok {MaxDays} gün olabilir.";
            return;
        }

        var data = await api.GetOpenHourlyEntriesAsync(SelectedLot?.Code, from, to, SessionToken);
        OpenData = data;
        Days = data.Items.OrderByDescending(item => item.Date, StringComparer.Ordinal).ThenBy(item => item.LotCode, StringComparer.Ordinal)
            .Select(item => new OpenDataRow(item)).ToArray();
        SelectedDay = Days.FirstOrDefault();
        AveragePlot = Days.Count == 0 ? null : BuildAveragePlot(data.Items);
        OpenDataLabel = Days.Count == 0
            ? "Bu aralıkta yayımlanmış gün yok. Yalnızca tamamlanmış günler, gün bitiminden sonra bir kez yayımlanır."
            : string.Format(Turkish, "{0} otopark-günü · gürültülü toplam {1:N0} giriş · saat başına beklenen hata ±{2:0.##} araç",
                Days.Count, data.Items.Sum(item => item.NoisyTotal), data.Items[0].ExpectedAbsoluteErrorPerHour);
    }

    /// <summary>Saat başına ortalama; yansız <c>noisyCounts</c> kullanılır (kırpılmış değerlerin ortalaması yukarı kayar).</summary>
    internal static ReportPlot BuildAveragePlot(IReadOnlyList<OpenHourlyDay> items) =>
        new("Saatlik ortalama giriş (gürültülü, yansız)", "araç", null, true,
            Enumerable.Range(0, 24).Select(hour => new ReportPoint($"{hour:00}:00",
                Math.Round(items.Average(item => hour < item.NoisyCounts.Count ? (double)item.NoisyCounts[hour] : 0), 2))).ToArray());

    internal static ReportPlot BuildDayPlot(OpenHourlyDay day) =>
        new($"{OpenDataRow.FormatDate(day.Date)} · {day.LotCode} · saatlik giriş (yayımlanan)", "araç", null, true,
            Enumerable.Range(0, 24).Select(hour => new ReportPoint($"{hour:00}:00",
                hour < day.Counts.Count ? day.Counts[hour] : 0)).ToArray());

    /// <summary>Açık veri dışa aktarımı: her satır bir otopark-gün-saat. Plaka veya kişi alanı yoktur.</summary>
    public byte[]? BuildCsv()
    {
        if (OpenData is not { Items.Count: > 0 } data) return null;
        var output = new StringBuilder();
        CsvText.AddRow(output, "Korunan birim", data.ProtectedUnit);
        CsvText.AddRow(output, "Mekanizma", data.Mechanism);
        CsvText.AddRow(output, "Not", data.Note);
        CsvText.AddRow(output);
        CsvText.AddRow(output, "Tarih", "Otopark", "Saat", "Gürültülü sayı (yansız)", "Gösterim sayısı", "ε", "k", "Beklenen hata/saat");
        foreach (var day in data.Items.OrderBy(item => item.Date, StringComparer.Ordinal).ThenBy(item => item.LotCode, StringComparer.Ordinal))
            for (var hour = 0; hour < 24; hour++)
                CsvText.AddRow(output, day.Date, day.LotCode, $"{hour:00}:00",
                    (hour < day.NoisyCounts.Count ? day.NoisyCounts[hour] : 0).ToString(CultureInfo.InvariantCulture),
                    (hour < day.Counts.Count ? day.Counts[hour] : 0).ToString(CultureInfo.InvariantCulture),
                    day.Epsilon.ToString(CultureInfo.InvariantCulture),
                    day.ContributionBound.ToString(CultureInfo.InvariantCulture),
                    day.ExpectedAbsoluteErrorPerHour.ToString("0.##", CultureInfo.InvariantCulture));
        return CsvText.Encode(output);
    }

    public string CsvFileName => OpenData is { } data
        ? $"sharkpark-acik-veri-{data.From.Replace("-", "")}-{data.To.Replace("-", "")}"
        : "sharkpark-acik-veri";
}

public sealed record OpenDataLotOption(string? Code, string Label)
{
    public static readonly OpenDataLotOption All = new(null, "Tüm otoparklar");
}

public sealed record OpenDataRow(OpenHourlyDay Day)
{
    private static readonly CultureInfo Turkish = CultureInfo.GetCultureInfo("tr-TR");

    public string Date => FormatDate(Day.Date);
    public string Lot => Day.LotCode;
    public string Total => Day.Total.ToString("N0", Turkish);
    public string NoisyTotal => Day.NoisyTotal.ToString("N0", Turkish);
    public string Peak
    {
        get
        {
            if (Day.Counts.Count == 0) return "—";
            var max = Day.Counts.Max();
            return max <= 0 ? "—" : $"{Day.Counts.ToList().IndexOf(max):00}:00";
        }
    }
    public string Published => Day.PublishedAt.ToOffset(TimeSpan.FromHours(3)).ToString("dd.MM.yyyy HH:mm", Turkish);

    internal static string FormatDate(string value) =>
        OpenDataDay.Parse(value) is { } day ? day.ToString("dd.MM.yyyy ddd", Turkish) : value;
}

/// <summary>Durum kartlarının metinleri. Uyarı metni boşsa sorun yoktur.</summary>
public sealed record PrivacySummary(
    string Mode, string ModeDetail,
    string Key, string KeyDetail,
    int LegacyRecords, string Legacy, string LegacyDetail,
    string Pseudonyms, string Tokens,
    string Dp, string DpDetail,
    string Error, string Published, string PublishedDetail,
    string ProtectedUnit, string Mechanism,
    string? Warning)
{
    private static readonly CultureInfo Turkish = CultureInfo.GetCultureInfo("tr-TR");

    public bool HasLegacy => LegacyRecords > 0;

    public static PrivacySummary From(PrivacyStatus status)
    {
        var delete = string.Equals(status.AnonymizationMode, "Delete", StringComparison.OrdinalIgnoreCase);
        var (mode, modeDetail) = delete
            ? ("Silme", "Süresi dolan plaka rastgele belirteçle silinir")
            : string.Equals(status.AnonymizationMode, "Hmac", StringComparison.OrdinalIgnoreCase)
                ? ("HMAC takma ad", "Anahtarlı 96 bit takma ad; aynı plaka eşleşir")
                : (status.AnonymizationMode, "Sunucu kipi");
        var (key, keyDetail) = status.HmacKeyEphemeral || !status.HmacKeyConfigured
            ? ("Geçici", "Yeniden başlatmada takma adlar eşleşmez")
            : ("Tanımlı", "Anahtar depoda ve veritabanında yok");

        var warnings = new List<string>();
        if (status.LegacyHashRecords > 0)
            warnings.Add($"{status.LegacyHashRecords.ToString("N0", Turkish)} kayıtta anahtarsız eski özet (HASH:) var. Bu özetler aday plakalar " +
                "denenerek geri bulunabilir; \"Eski özetleri temizle\" ile rastgele belirtece çevirin.");
        if (!delete && (status.HmacKeyEphemeral || !status.HmacKeyConfigured))
            warnings.Add("HMAC anahtarı tanımlı değil, sunucu geçici anahtar kullanıyor. Sunucuda Privacy:PlateHmacKey " +
                "(ortam değişkeni Privacy__PlateHmacKey) tanımlayın; anahtarı appsettings dosyasına yazmayın.");
        if (!status.DpEnabled)
            warnings.Add("Diferansiyel mahremiyet yayını kapalı; yeni günler yayımlanmıyor (DifferentialPrivacy:Enabled).");

        var last = OpenDataDay.Parse(status.DpLastPublishedDate);
        return new PrivacySummary(
            mode, modeDetail,
            key, keyDetail,
            status.LegacyHashRecords,
            status.LegacyHashRecords.ToString("N0", Turkish),
            status.LegacyHashRecords == 0 ? "Anahtarsız eski özet kalmadı" : "Geri çözülebilir, temizlenmeli",
            status.HmacRecords.ToString("N0", Turkish),
            status.TokenRecords.ToString("N0", Turkish),
            status.DpEnabled ? string.Create(Turkish, $"ε = {status.DpEpsilon:0.###}") : "Kapalı",
            string.Create(Turkish, $"Gün başına bütçe · k = {status.DpContributionBound} · ölçek b = {status.DpNoiseScale:0.##}"),
            string.Create(Turkish, $"±{status.DpExpectedAbsoluteErrorPerHour:0.##} araç"),
            $"{status.DpPublishedDays.ToString("N0", Turkish)} gün",
            last is { } day ? $"Son yayın {day.ToString("dd.MM.yyyy", Turkish)}" : "Henüz yayın yok",
            status.DpProtectedUnit,
            status.DpMechanism,
            warnings.Count == 0 ? null : string.Join(Environment.NewLine, warnings));
    }
}
