using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class DashboardTests
{
    [Fact]
    public async Task DashboardShowsTodayAndTheThreeAlertTypes()
    {
        var clock = new FixedClock();
        var api = new MockApiClient(clock);
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        DashboardDestination? destination = null;
        var dashboard = new DashboardViewModel(api, CancellationToken.None, target => destination = target, clock);

        await dashboard.RefreshCommand.ExecuteAsync(null);

        Assert.Null(dashboard.Error);
        Assert.Equal("%12.5".Replace(".", System.Globalization.CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator), dashboard.Occupancy);
        Assert.StartsWith("30", dashboard.Revenue);
        Assert.Equal("2", dashboard.PendingReviews);
        Assert.Equal("1", dashboard.Abandoned);
        Assert.Equal(Enumerable.Range(0, 13), dashboard.Hours.Select(hour => hour.Hour));
        Assert.Contains(dashboard.Alerts, alert => alert.Title == "Süresi aşılmış araç");
        Assert.Contains(dashboard.Alerts, alert => alert.Title == "Engelli cebi ihlali");
        dashboard.OpenAlertCommand.Execute(dashboard.Alerts.First(alert => alert.Title == "Düşük güvenli okuma"));
        Assert.Equal(DashboardDestination.Queue, destination);
    }

    [Theory]
    [InlineData(MockApiClient.AdminEmail, true)]
    [InlineData(MockApiClient.OperatorEmail, false)]
    public async Task WorkspaceRestrictsDashboardAndAppliesLiveOccupancy(string email, bool admin)
    {
        var api = new MockApiClient();
        var user = await api.LoginAsync(email, MockApiClient.DemoPassword);
        var shell = new ShellViewModel(user, true, api, new SingleUpdate(), _ => { });
        shell.StartRealtime();
        try
        {
            if (admin)
            {
                var dashboard = Assert.IsType<DashboardViewModel>(shell.ActiveTool);
                Assert.Equal("%50", dashboard.Occupancy);
                Assert.Equal("10", dashboard.FreeSpots);
            }
            else
            {
                Assert.Null(shell.Dashboard);
                Assert.DoesNotContain(shell.Pages, page => page.Label == "Gösterge Paneli");
            }
        }
        finally { await shell.SignOutCommand.ExecuteAsync(null); }
    }

    private sealed class FixedClock : TimeProvider
    {
        public override DateTimeOffset GetUtcNow() => new(2026, 12, 1, 10, 0, 0, TimeSpan.Zero);
    }

    private sealed class SingleUpdate : IRealtimeService
    {
        public async IAsyncEnumerable<ParkingUpdate> WatchAsync(
            [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken ct = default)
        {
            yield return new SummaryChanged(new("GAZI", 24, 12, 10, 1, .5, 3, 1, 2));
            await Task.Delay(Timeout.Infinite, ct);
        }
    }
}
