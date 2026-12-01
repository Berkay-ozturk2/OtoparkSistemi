using System.Text;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class ReportsTests
{
    [Fact]
    public async Task TodayUsesTurkeyMidnightAndCsvContainsOnlyAggregates()
    {
        var clock = new TestClock();
        var api = new MockApiClient(clock);
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        var view = new ReportsViewModel(api, true, CancellationToken.None, clock) { Range = ReportRange.Today };
        await view.LoadCommand.ExecuteAsync(null);

        var report = Assert.IsType<AggregateReport>(view.Report);
        Assert.Equal(new DateOnly(2026, 12, 1), report.From);
        Assert.Equal(new DateTimeOffset(2026, 11, 30, 21, 0, 0, TimeSpan.Zero), report.Occupancy.From);
        Assert.Equal(30m, report.Revenue.Total);
        Assert.Single(report.RevenuePlot.Points);
        Assert.Equal(24, report.HourlyPlot.Points.Count);
        var bytes = report.CreateCsv();
        Assert.True(bytes.AsSpan().StartsWith(Encoding.UTF8.GetPreamble()));
        var csv = Encoding.UTF8.GetString(bytes);
        Assert.Contains("\"Toplam tahsilat\";\"30,00\";\"TL\"", csv);
        Assert.DoesNotContain("06ABC123", csv);
        Assert.DoesNotContain(MockApiClient.AdminEmail, csv);
    }

    [Fact]
    public async Task CustomRangeValidatesBeforeKeepingPreviousSnapshot()
    {
        var clock = new TestClock();
        var api = new MockApiClient(clock);
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        var view = new ReportsViewModel(api, true, CancellationToken.None, clock);
        await view.LoadCommand.ExecuteAsync(null);
        var snapshot = view.Report;
        view.Range = ReportRange.Custom;
        view.From = null;
        await view.LoadCommand.ExecuteAsync(null);
        Assert.Contains("seçin", view.Error);
        Assert.Same(snapshot, view.Report);
        view.From = new DateTime(2025, 1, 1);
        await view.LoadCommand.ExecuteAsync(null);
        Assert.Contains("366", view.Error);
        Assert.Same(snapshot, view.Report);
    }

    private sealed class TestClock : TimeProvider
    {
        public override DateTimeOffset GetUtcNow() => new(2026, 12, 1, 12, 0, 0, TimeSpan.Zero);
    }
}
