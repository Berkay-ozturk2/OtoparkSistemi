using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class DashboardViewModel(
    IApiClient api, CancellationToken session, Action<DashboardDestination> navigate,
    TimeProvider? timeProvider = null) : OperatorTool(session)
{
    private static readonly TimeSpan TurkeyOffset = TimeSpan.FromHours(3);
    private readonly TimeProvider _clock = timeProvider ?? TimeProvider.System;
    private readonly Dictionary<string, (int Total, int Free, double Rate, int Revision)> _lots = new(StringComparer.OrdinalIgnoreCase);
    private int _capacityRevision;
    private int _queueRevision;
    private RefreshPart _pending;

    [ObservableProperty] private string _occupancy = "—";
    [ObservableProperty] private string _freeSpots = "—";
    [ObservableProperty] private string _revenue = "—";
    [ObservableProperty] private string _pendingReviews = "—";
    [ObservableProperty] private string _abandoned = "—";
    [ObservableProperty] private IReadOnlyList<DashboardHour> _hours = [];
    [ObservableProperty] private IReadOnlyList<DashboardAlert> _alerts = [];
    [ObservableProperty] private string _chartDate = "";
    [ObservableProperty] private string _chartNote = "Saatlik doluluk yükleniyor…";

    [Flags]
    private enum RefreshPart { None = 0, Capacity = 1, Reports = 2, Alerts = 4, All = Capacity | Reports | Alerts }

    [RelayCommand]
    internal Task RefreshAsync() => RequestAsync(RefreshPart.All);

    [RelayCommand]
    private void OpenAlert(DashboardAlert? alert)
    {
        if (alert is not null && !SessionToken.IsCancellationRequested)
            navigate(alert.Destination);
    }

    internal async Task RunClockAsync(Func<bool> isVisible)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromMinutes(1), _clock);
        try
        {
            while (await timer.WaitForNextTickAsync(SessionToken))
                if (isVisible()) await RequestAsync(RefreshPart.Reports | RefreshPart.Alerts);
        }
        catch (OperationCanceledException) when (SessionToken.IsCancellationRequested) { }
    }

    internal void Receive(ParkingUpdate update)
    {
        switch (update)
        {
            case SummaryChanged changed:
                var sum = changed.Summary;
                _lots[sum.LotCode] = (sum.Total, sum.Free, sum.OccupancyRate, ++_capacityRevision);
                UpdateCapacity();
                break;
            case ReviewQueueChanged queue:
                _queueRevision++;
                PendingReviews = queue.PendingCount.ToString();
                _ = RequestAsync(RefreshPart.Alerts);
                break;
            case ViolationChanged or GateChanged { Event.Gate: GateType.Exit, Event.Decision: GateDecision.Allowed }:
                _ = RequestAsync(RefreshPart.Alerts);
                break;
            case RealtimeConnectionChanged { State: RealtimeState.Connected }:
                _ = RefreshAsync();
                break;
        }
    }

    private async Task RequestAsync(RefreshPart parts)
    {
        _pending |= parts;
        while (!Busy && !SessionToken.IsCancellationRequested && _pending != RefreshPart.None)
        {
            var work = _pending;
            _pending = RefreshPart.None;
            await RunAsync(() => Task.WhenAll(
                work.HasFlag(RefreshPart.Capacity) ? LoadCapacityAsync() : Task.CompletedTask,
                work.HasFlag(RefreshPart.Reports) ? LoadReportsAsync() : Task.CompletedTask,
                work.HasFlag(RefreshPart.Alerts) ? LoadAlertsAsync() : Task.CompletedTask));
        }
    }

    private async Task LoadCapacityAsync()
    {
        var revision = _capacityRevision;
        var list = await api.GetLotsAsync(SessionToken);
        foreach (var key in _lots.Keys.Where(key => _lots[key].Revision <= revision).ToArray())
            _lots.Remove(key);
        foreach (var lot in list.Where(lot => lot.IsActive))
            _lots.TryAdd(lot.Code, (lot.TotalSlots, lot.FreeSlots, lot.OccupancyRate, revision));
        UpdateCapacity();
    }

    private void UpdateCapacity()
    {
        var total = _lots.Values.Sum(lot => lot.Total);
        var rate = total == 0 ? 0d : _lots.Values.Sum(lot => lot.Rate * lot.Total) / total;
        Occupancy = $"%{rate * 100:0.#}";
        FreeSpots = _lots.Values.Sum(lot => lot.Free).ToString();
    }

    private async Task LoadReportsAsync()
    {
        var now = _clock.GetUtcNow().ToOffset(TurkeyOffset);
        var from = new DateTimeOffset(now.Date, TurkeyOffset);
        var to = now > from ? now : from.AddTicks(1);
        var occupancy = api.GetOccupancyReportAsync(from, to, ct: SessionToken);
        var revenue = api.GetRevenueReportAsync(from, to, ct: SessionToken);
        await Task.WhenAll(occupancy, revenue);
        Revenue = $"{(await revenue).Total:N2} TL";
        ChartDate = $"{now:dd.MM.yyyy} · Türkiye saati";
        Hours = (await occupancy).Hourly
            .Where(item => from.AddHours(item.Hour).AddMinutes(30) <= now)
            .OrderBy(item => item.Hour).Select(item => new DashboardHour(item.Hour, item.AverageOccupancyRate * 100)).ToArray();
        ChartNote = Hours.Count == 0 ? "İlk doluluk örneği 00.30’da oluşur." : "Grafik dakikada bir yenilenir.";
    }

    private async Task LoadAlertsAsync()
    {
        var revision = _queueRevision;
        var reviews = api.GetReviewQueueAsync(ct: SessionToken);
        var abandoned = api.GetAbandonedVehiclesAsync(ct: SessionToken);
        var violations = api.GetOpenViolationsAsync(SessionToken);
        await Task.WhenAll(reviews, abandoned, violations);
        var pending = await reviews;
        var overdue = await abandoned;
        if (revision == _queueRevision)
            PendingReviews = pending.Count.ToString();
        Abandoned = overdue.Count.ToString();
        var now = _clock.GetUtcNow();
        var latest = pending.Select(item => new DashboardAlert("Düşük güvenli okuma",
                $"{item.PlateRead} · %{item.Confidence * 100:0}", item.CreatedAt, DashboardDestination.Queue, "Kuyruğa git"))
            .Concat((await violations).Select(item => new DashboardAlert("Engelli cebi ihlali",
                $"{item.LotCode} · {item.SlotCode}", item.DetectedAt, DashboardDestination.Map, "Krokiye git")))
            .Concat(overdue.Select(item => new DashboardAlert("Süresi aşılmış araç",
                $"{item.Plate} · {item.OverdueHours:0.#} saat aşım", now.AddHours(-item.OverdueHours),
                DashboardDestination.Abandoned, "Araç listesine git")))
            .OrderByDescending(item => item.At).Take(5).ToArray();
        if (!Alerts.Select(item => (item.Title, item.Detail)).SequenceEqual(latest.Select(item => (item.Title, item.Detail))))
            Alerts = latest;
    }
}

public enum DashboardDestination { Queue, Map, Abandoned }
public sealed record DashboardHour(int Hour, double Percent);
public sealed record DashboardAlert(string Title, string Detail, DateTimeOffset At, DashboardDestination Destination, string Action);
