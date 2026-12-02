using System.Net;
using OtoparkSistemi.Desktop.Core.Api;

namespace OtoparkSistemi.Desktop.Tests;

public class MockApiClientTests
{
    private static readonly DateTimeOffset Now = new(2026, 11, 30, 10, 0, 0, TimeSpan.Zero);
    private readonly MockApiClient _api = new(new FixedClock());

    [Fact]
    public async Task SeedProvidesOneConsistentLayout()
    {
        var lot = Assert.Single(await _api.GetLotsAsync());
        var layout = await _api.GetLayoutAsync(lot.Code);
        var summary = await _api.GetSummaryAsync(" gazi ");

        Assert.Equal(2, layout.Zones.Count);
        Assert.Equal(24, layout.Slots.Count);
        Assert.Equal(3, layout.Slots.Count(slot => slot.Type == SlotType.Disabled));
        Assert.Equal(layout.Slots.Count(slot => slot.IsOccupied), summary.Occupied);
        Assert.Equal(summary.Total, lot.TotalSlots);
        Assert.Equal(summary.Free, lot.FreeSlots);
        Assert.Equal(summary.DisabledFree, lot.DisabledFree);
        Assert.Equal(HttpStatusCode.NotFound,
            (await Assert.ThrowsAsync<ApiException>(() => _api.GetLayoutAsync("bilinmeyen"))).StatusCode);
    }

    [Fact]
    public async Task LoginAndLogoutEnforceDesktopAndAdminRoles()
    {
        Assert.Equal(HttpStatusCode.Unauthorized,
            (await Assert.ThrowsAsync<ApiException>(() => _api.GetMeAsync())).StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, (await Assert.ThrowsAsync<ApiException>(
            () => _api.LoginAsync("operator@otopark.local", "hatalı"))).StatusCode);
        var operatorUser = await _api.LoginAsync(" OPERATOR2@OTOPARK.LOCAL ", "Test123!");
        Assert.Equal(UserRole.Operator, operatorUser.Role);
        Assert.Equal(operatorUser, await _api.GetMeAsync());
        Assert.Equal(HttpStatusCode.Forbidden,
            (await Assert.ThrowsAsync<ApiException>(() => _api.GetAuditLogsAsync())).StatusCode);

        await _api.LoginAsync("admin@otopark.local", "Test123!");
        Assert.Equal(3, (await _api.GetUsersAsync()).Count);
        await _api.CreateUserAsync(new("Örnek Sürücü", "surucu@example.test", null, "Test123!", UserRole.Driver));
        _api.Logout();
        Assert.Equal(HttpStatusCode.Forbidden, (await Assert.ThrowsAsync<ApiException>(
            () => _api.LoginAsync("surucu@example.test", "Test123!"))).StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized,
            (await Assert.ThrowsAsync<ApiException>(() => _api.GetReviewQueueAsync())).StatusCode);
    }

    [Fact]
    public async Task QueueApprovalAndRejectionUpdateTheSharedState()
    {
        await _api.LoginAsync("operator@otopark.local", "Test123!");
        var queue = await _api.GetReviewQueueAsync("GAZI");
        var initial = await _api.GetSummaryAsync();

        await Assert.ThrowsAsync<ApiException>(() => _api.ResolveReviewAsync(queue[0].Id, true, "!!!"));
        Assert.Equal(2, (await _api.GetReviewQueueAsync()).Count);
        var approved = await _api.ResolveReviewAsync(queue[0].Id, true, "06 ABC 891");
        var rejected = await _api.ResolveReviewAsync(queue[1].Id, false);

        Assert.Equal(GateDecision.Allowed, approved.Decision);
        Assert.Equal(GateDecision.Denied, rejected.Decision);
        Assert.Empty(await _api.GetReviewQueueAsync());
        Assert.Contains(await _api.GetActiveSessionsAsync(), session => session.Plate == "06ABC891");
        Assert.Equal(initial.Occupied + 1, (await _api.GetSummaryAsync()).Occupied);
        Assert.Equal(HttpStatusCode.NotFound, (await Assert.ThrowsAsync<ApiException>(
            () => _api.ResolveReviewAsync(queue[0].Id, true))).StatusCode);
    }

    [Fact]
    public async Task CashPaymentLetsAnUnpaidVehicleExitAndReleasesItsSpot()
    {
        await _api.LoginAsync("operator@otopark.local", "Test123!");
        var initial = await _api.GetSummaryAsync();
        var denied = await _api.ManualPassageAsync(GateType.Exit, "06 ABC 123");
        Assert.Equal(GateDecision.Denied, denied.Decision);
        var payment = await _api.TakeCashPaymentAsync(denied.SessionId!.Value);
        await Assert.ThrowsAsync<ApiException>(() => _api.TakeCashPaymentAsync(denied.SessionId.Value));
        var exit = await _api.ManualPassageAsync(GateType.Exit, "06 ABC 123");

        Assert.Equal(30m, payment.Amount);
        Assert.Equal(GateDecision.Allowed, exit.Decision);
        Assert.DoesNotContain(await _api.GetActiveSessionsAsync(), session => session.Plate == "06ABC123");
        Assert.Equal(initial.Occupied - 1, (await _api.GetSummaryAsync()).Occupied);
    }

    [Fact]
    public async Task AdminChangesAreVisibleInListsAndReports()
    {
        await _api.LoginAsync("admin@otopark.local", "Test123!");
        var tariff = await _api.SaveTariffAsync(null, new("Örnek tarife", 0, 10, 5m, true));
        await _api.SaveTariffAsync(tariff.Id, new("Örnek tarife", 0, 10, 10m, false));
        Assert.Contains(await _api.GetTariffsAsync(), t => t.Id == tariff.Id && !t.IsActive && t.Price == 10m);
        await _api.DeleteTariffAsync(tariff.Id);
        Assert.DoesNotContain(await _api.GetTariffsAsync(), t => t.Id == tariff.Id);

        var request = Assert.Single(await _api.GetPrivacyRequestsAsync());
        var result = await _api.UpdatePrivacyRequestAsync(request.Id, PrivacyRequestStatus.Resolved, "Örnek işlem");
        Assert.Equal(Now, result.ResolvedAt);
        Assert.Contains(await _api.GetAuditLogsAsync(), log => log.Action == "KVKK talebi güncellendi");
        Assert.Equal(6, Assert.Single(await _api.GetAbandonedVehiclesAsync()).OverdueHours);
        var revenue = await _api.GetRevenueReportAsync(Now.AddDays(-1), Now, ReportPeriod.Month);
        Assert.Equal(30m, revenue.Total);
        Assert.Equal(revenue.Total, revenue.Series.Sum(period => period.Amount));
        var occupancy = await _api.GetOccupancyReportAsync(Now.AddDays(-2), Now);
        Assert.Equal(3, occupancy.TotalEntries);
        Assert.Equal(24, occupancy.Hourly.Count);
    }

    [Fact]
    public async Task RealtimeUpdatesShareStateAndStopOnCancellation()
    {
        await _api.LoginAsync("operator@otopark.local", "Test123!");
        var realtime = new MockRealtimeService(_api, TimeSpan.FromMilliseconds(10));
        using var cancellation = new CancellationTokenSource(TimeSpan.FromSeconds(5));
        await using var stream = realtime.WatchAsync(cancellation.Token).GetAsyncEnumerator();
        var hasOpenBarrier = false;
        var hasPlateRead = false;
        var hasOccupancy = false;

        while (!(hasOpenBarrier && hasPlateRead && hasOccupancy) && await stream.MoveNextAsync())
        {
            if (stream.Current is GateChanged gate)
            {
                hasOpenBarrier |= gate.Barrier.IsOpen;
                hasPlateRead |= gate.Event.Decision == GateDecision.PendingReview;
                Assert.Contains(await _api.GetGateEventsAsync(), item => item.Id == gate.Event.Id);
            }
            if (stream.Current is SlotsChanged slots)
            {
                var layout = await _api.GetLayoutAsync("GAZI");
                Assert.All(slots.Slots, spot => Assert.Contains(spot, layout.Slots));
                hasOccupancy = true;
            }
        }

        Assert.True(hasOpenBarrier && hasPlateRead && hasOccupancy);
        cancellation.Cancel();
        await Assert.ThrowsAnyAsync<OperationCanceledException>(() => stream.MoveNextAsync().AsTask());
    }

    private sealed class FixedClock : TimeProvider
    {
        public override DateTimeOffset GetUtcNow() => Now;
    }
}
