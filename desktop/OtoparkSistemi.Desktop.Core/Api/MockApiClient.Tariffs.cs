using System.Net;

namespace OtoparkSistemi.Desktop.Core.Api;

public sealed partial class MockApiClient
{
    private readonly List<TariffHistoryEntry> _tariffHistory = [];
    private readonly SortedDictionary<DateOnly, TariffConfiguration> _scheduledTariffs = [];
    private decimal _dailyMaxFee = 100m;
    private const int FreeMinutes = 15;
    private DateOnly? _tariffEffectiveFrom;
    private DateOnly TariffToday => DateOnly.FromDateTime(Now.ToOffset(TurkeyOffset).Date);

    public Task<TariffConfiguration> GetTariffConfigurationAsync(CancellationToken ct = default) =>
        Access(ct, CurrentTariffs, UserRole.Admin);

    public Task<IReadOnlyList<TariffHistoryEntry>> GetTariffHistoryAsync(CancellationToken ct = default) =>
        Access<IReadOnlyList<TariffHistoryEntry>>(ct, () => _tariffHistory.AsEnumerable().Reverse().ToArray(), UserRole.Admin);

    public async Task SaveTariffConfigurationAsync(TariffConfiguration baseline, TariffConfiguration draft, CancellationToken ct = default) =>
        await Access(ct, () =>
        {
            var current = CurrentTariffs();
            if (current.EffectiveFrom != baseline.EffectiveFrom || current.DailyMaxFee != baseline.DailyMaxFee
                || !current.Slices.SequenceEqual(baseline.Slices))
                throw new ApiException(HttpStatusCode.Conflict, "Tarifeler başka bir oturumda değişti. Güncel tarifeleri yükleyin.");
            TariffPricing.Validate(draft);
            var effective = draft.EffectiveFrom ?? TariffToday;
            if (effective < TariffToday)
                throw BadRequest("Geçerlilik tarihi bugünden önce olamaz.");

            var version = draft with
            {
                Slices = draft.Slices.Select(slice => slice with { Id = slice.Id > 0 ? slice.Id : _nextTariffId++ })
                    .OrderBy(slice => slice.MinMinutes).ThenBy(slice => slice.Id).ToArray(),
                EffectiveFrom = effective,
                FreeMinutes = FreeMinutes
            };
            var action = effective == TariffToday ? "Tarife sürümü kaydedildi" : "Tarife sürümü zamanlandı";
            if (effective == TariffToday)
                ApplyTariffs(version);
            else
                _scheduledTariffs[effective] = version;
            var details = DescribeTariff(version);
            _tariffHistory.Add(new(Now, effective, action, CurrentUser()?.Email, details));
            return Audit(action, $"{effective:dd.MM.yyyy} · {details}");
        }, UserRole.Admin).ConfigureAwait(false);

    private TariffConfiguration CurrentTariffs() => new(
        _tariffs.Values.OrderBy(slice => slice.MinMinutes).ThenBy(slice => slice.Id).ToArray(),
        _dailyMaxFee, FreeMinutes, _tariffEffectiveFrom);

    private void ActivateDueTariffs()
    {
        if (_scheduledTariffs.Count == 0) return;
        var today = TariffToday;
        foreach (var effective in _scheduledTariffs.Keys.TakeWhile(date => date <= today).ToArray())
        {
            ApplyTariffs(_scheduledTariffs[effective]);
            _scheduledTariffs.Remove(effective);
        }
    }

    private void ApplyTariffs(TariffConfiguration configuration)
    {
        _tariffs.Clear();
        foreach (var tariff in configuration.Slices) _tariffs.Add(tariff.Id, tariff);
        _dailyMaxFee = configuration.DailyMaxFee;
        _tariffEffectiveFrom = configuration.EffectiveFrom;
    }

    private static string DescribeTariff(TariffConfiguration configuration) =>
        $"Tavan {configuration.DailyMaxFee:N2} TL · " + string.Join(" · ", configuration.Slices.Select(slice =>
            $"{slice.MinMinutes}–{slice.MaxMinutes} dk: {slice.Price:N2} TL{(slice.IsActive ? "" : " (pasif)")}"));
}
