using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Core.ViewModels;

public sealed partial class ReportsViewModel(IApiClient api, bool useMock, CancellationToken session, TimeProvider? clock = null) : OperatorTool(session)
{
    private static readonly TimeSpan TurkeyOffset = TimeSpan.FromHours(3);
    private DateTime? _from;
    private DateTime? _through;
    [ObservableProperty] private ReportRange _range = ReportRange.Week;
    [ObservableProperty] private AggregateReport? _report;

    public IReadOnlyList<ReportRangeOption> Options { get; } =
        [new(ReportRange.Today, "Bugün"), new(ReportRange.Week, "Bu hafta"),
         new(ReportRange.Month, "Bu ay"), new(ReportRange.Custom, "Özel aralık")];
    public bool IsCustom => Range == ReportRange.Custom;
    public bool GotReport => Report is not null;
    public string PeakNote => AggregateReport.DailyPeakNote;
    public DateTime? From { get => IsCustom ? _from : Bounds(Range).From; set => SetProperty(ref _from, value); }
    public DateTime? Through { get => IsCustom ? _through : Bounds(Range).Through; set => SetProperty(ref _through, value); }

    partial void OnRangeChanged(ReportRange oldValue, ReportRange newValue)
    {
        if (newValue == ReportRange.Custom)
        {
            var bounds = Bounds(oldValue);
            _from = bounds.From;
            _through = bounds.Through;
        }
        OnPropertyChanged(nameof(IsCustom));
        OnPropertyChanged(nameof(From));
        OnPropertyChanged(nameof(Through));
    }

    partial void OnReportChanged(AggregateReport? value) => OnPropertyChanged(nameof(GotReport));

    internal Task EnsureLoadedAsync() => Report is null ? LoadAsync() : Task.CompletedTask;

    [RelayCommand]
    internal Task LoadAsync() => RunAsync(async () =>
    {
        var bounds = IsCustom ? (From, Through) : Bounds(Range);
        if (bounds.Item1 is not { } first || bounds.Item2 is not { } last)
            throw new ApiException(System.Net.HttpStatusCode.BadRequest, "Başlangıç ve bitiş tarihlerini seçin.");
        if (first.Date == DateTime.MinValue.Date || last.Date < first.Date
            || (last.Date - first.Date).Days >= 366 || last.Date == DateTime.MaxValue.Date)
            throw new ApiException(System.Net.HttpStatusCode.BadRequest, "Geçerli ve en fazla 366 günlük bir tarih aralığı seçin.");
        var start = new DateTimeOffset(first.Date, TurkeyOffset);
        var end = new DateTimeOffset(last.Date.AddDays(1), TurkeyOffset);
        var occupancy = api.GetOccupancyReportAsync(start, end, ct: SessionToken);
        var revenue = api.GetRevenueReportAsync(start, end, ReportPeriod.Day, ct: SessionToken);
        await Task.WhenAll(occupancy, revenue);
        Report = new AggregateReport(DateOnly.FromDateTime(first), DateOnly.FromDateTime(last), useMock, await occupancy, await revenue);
    });

    private (DateTime? From, DateTime? Through) Bounds(ReportRange range)
    {
        var now = (clock ?? TimeProvider.System).GetUtcNow().ToOffset(TurkeyOffset).Date;
        var from = range switch
        {
            ReportRange.Month => new DateTime(now.Year, now.Month, 1),
            ReportRange.Week or ReportRange.Custom => now.AddDays(-(((int)now.DayOfWeek + 6) % 7)),
            _ => now
        };
        return (from, now);
    }
}

public enum ReportRange { Today, Week, Month, Custom }
public sealed record ReportRangeOption(ReportRange Value, string Label);
