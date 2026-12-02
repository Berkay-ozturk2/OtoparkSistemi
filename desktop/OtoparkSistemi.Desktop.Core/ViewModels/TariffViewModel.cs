using System.Collections.ObjectModel;
using System.Globalization;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class TariffViewModel(IApiClient api, bool useMock, CancellationToken session) : OperatorTool(session)
{
    private static readonly CultureInfo Turkish = CultureInfo.GetCultureInfo("tr-TR");
    private static readonly TimeSpan TurkeyOffset = TimeSpan.FromHours(3);
    private TariffConfiguration? _baseline;
    private int _nextDraftId = -1;
    [ObservableProperty] private TariffDraft? _selected;
    [ObservableProperty] private string _cap = "";
    [ObservableProperty] private DateTime? _effectiveDate;
    [ObservableProperty] private string _activeRules = "";
    [ObservableProperty] private DateTime? _entryDate = Today();
    [ObservableProperty] private DateTime? _exitDate = Today();
    [ObservableProperty] private string _entryTime = "09:00";
    [ObservableProperty] private string _exitTime = "10:30";
    [ObservableProperty] private string? _estimate;
    [ObservableProperty] private IReadOnlyList<TariffHistoryRow> _history = [];

    public ObservableCollection<TariffDraft> Rows { get; } = [];
    public bool CanSchedule { get; } = useMock;
    public string HistoryLabel => CanSchedule ? "Tarife sürümleri" : "Tarife denetim kayıtları";
    public string EffectiveHint => CanSchedule
        ? "İleri tarihli sürüm, seçilen gün Türkiye saatiyle 00.00’da uygulanır."
        : "Sunucu, kayıtları hemen uygular. Geçerlilik tarihi ve tam sürüm geçmişi örnek modda kullanılabilir.";

    [RelayCommand]
    internal Task RefreshAsync() => RunAsync(LoadAsync);

    internal Task EnsureLoadedAsync() => _baseline is null ? RefreshAsync() : Task.CompletedTask;

    [RelayCommand]
    private void Add()
    {
        if (Busy || _baseline is null) return;
        var row = new TariffDraft(_nextDraftId--, "Yeni dilim", "", "", "", true);
        Rows.Add(row);
        Selected = row;
    }

    [RelayCommand]
    private void Remove()
    {
        if (!Busy && Selected is { } row)
        {
            Rows.Remove(row);
            Selected = null;
        }
    }

    [RelayCommand]
    private Task SaveAsync() => RunAsync(async () =>
    {
        if (_baseline is null) return;
        var draft = BuildDraft();
        if (CanSchedule && draft.EffectiveFrom is null)
            throw TariffPricing.Invalid("Geçerlilik başlangıç tarihini seçin.");
        if (draft.EffectiveFrom is { } date && date < DateOnly.FromDateTime(Today()))
            throw TariffPricing.Invalid("Geçerlilik tarihi bugünden önce olamaz.");
        await api.SaveTariffConfigurationAsync(_baseline, draft, SessionToken);
        await LoadAsync();
        Message = draft.EffectiveFrom is { } start && start > DateOnly.FromDateTime(Today())
            ? $"Sürüm {start:dd.MM.yyyy} için zamanlandı." : "Tarife kaydedildi.";
    });

    [RelayCommand]
    private Task CalculateAsync() => RunAsync(() =>
    {
        Estimate = null;
        if (_baseline is null) return Task.CompletedTask;
        var draft = BuildDraft();
        if (EntryDate is not DateTime entry || ExitDate is not DateTime exit
            || !TimeOnly.TryParseExact(EntryTime, ["H:mm", "HH:mm"], Turkish, DateTimeStyles.None, out var start)
            || !TimeOnly.TryParseExact(ExitTime, ["H:mm", "HH:mm"], Turkish, DateTimeStyles.None, out var end))
            throw TariffPricing.Invalid("Giriş ve çıkış tarihini seçin, saatleri 09:30 biçiminde girin.");
        var duration = exit.Date.Add(end.ToTimeSpan()) - entry.Date.Add(start.ToTimeSpan());
        if (duration < TimeSpan.Zero)
            throw TariffPricing.Invalid("Çıkış, girişten önce olamaz.");
        try
        {
            var fee = TariffPricing.Calculate(duration, draft.Slices, draft.FreeMinutes, draft.DailyMaxFee);
            Estimate = $"{Math.Ceiling(duration.TotalMinutes):N0} dk · {fee.ToString("N2", Turkish)} TL";
        }
        catch (OverflowException)
        {
            throw TariffPricing.Invalid("Bu süre ve tarife için hesaplanan ücret sayı sınırını aşıyor.");
        }
        return Task.CompletedTask;
    });

    private async Task LoadAsync()
    {
        var config = api.GetTariffConfigurationAsync(SessionToken);
        var history = api.GetTariffHistoryAsync(SessionToken);
        await Task.WhenAll(config, history);
        _baseline = await config;
        Rows.Clear();
        foreach (var row in _baseline.Slices)
            Rows.Add(new(row.Id, row.Name, row.MinMinutes.ToString(Turkish), row.MaxMinutes.ToString(Turkish),
                row.Price.ToString("0.##", Turkish), row.IsActive));
        Cap = _baseline.DailyMaxFee.ToString("0.##", Turkish);
        EffectiveDate = CanSchedule ? Today() : null;
        ActiveRules = $"Ücretsiz süre {_baseline.FreeMinutes} dk"
            + (_baseline.EffectiveFrom is { } activeDate ? $" · Geçerli sürüm {activeDate:dd.MM.yyyy}" : "");
        History = (await history).Select(item => new TariffHistoryRow(item.At.ToOffset(TurkeyOffset).ToString("dd.MM.yyyy HH:mm", Turkish),
            item.EffectiveFrom?.ToString("dd.MM.yyyy", Turkish) ?? "—", item.Action, item.Actor ?? "—", item.Details)).ToArray();
        Estimate = null;
    }

    private TariffConfiguration BuildDraft()
    {
        if (!TryMoney(Cap, out var cap)) throw TariffPricing.Invalid("Günlük tavanı TL cinsinden girin.");
        var slices = Rows.Select((row, index) =>
        {
            if (!int.TryParse(row.Start, NumberStyles.Integer, Turkish, out var min)
                || !int.TryParse(row.End, NumberStyles.Integer, Turkish, out var max) || !TryMoney(row.Price, out var price))
                throw TariffPricing.Invalid($"{index + 1}. satırın dakika ve ücret alanlarını kontrol edin.");
            return new Tariff(row.Id, row.Name.Trim(), min, max, price, row.IsActive);
        }).ToArray();
        var draft = new TariffConfiguration(slices, cap, _baseline!.FreeMinutes,
            EffectiveDate is { } date ? DateOnly.FromDateTime(date) : null);
        TariffPricing.Validate(draft);
        return draft;
    }

    private static bool TryMoney(string input, out decimal value) =>
        decimal.TryParse(input, NumberStyles.AllowDecimalPoint | NumberStyles.AllowLeadingSign |
            NumberStyles.AllowLeadingWhite | NumberStyles.AllowTrailingWhite, Turkish, out value);

    private static DateTime Today() => DateTimeOffset.UtcNow.ToOffset(TurkeyOffset).Date;
}

public sealed partial class TariffDraft(int id, string name, string start, string end, string price, bool active) : ObservableObject
{
    public int Id { get; } = id;
    [ObservableProperty] private string _name = name;
    [ObservableProperty] private string _start = start;
    [ObservableProperty] private string _end = end;
    [ObservableProperty] private string _price = price;
    [ObservableProperty] private bool _isActive = active;
}

public sealed record TariffHistoryRow(string At, string EffectiveFrom, string Action, string Actor, string Details);
