using System.Net;
using System.Threading.Channels;
using OtoparkSistemi.Desktop.Core.Api;
using OtoparkSistemi.Desktop.Core.ViewModels;

namespace OtoparkSistemi.Desktop.Tests;

public class BarrierTests
{
    [Fact]
    public async Task ManualOpeningRequiresAReasonAndRecordsAuditWithoutCreatingAPassage()
    {
        var api = new MockApiClient();
        var user = await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var sessions = await api.GetActiveSessionsAsync();
        using var session = new CancellationTokenSource();
        var clock = new ManualClock();
        var panel = new BarrierPanelViewModel(api, true, session.Token, clock);

        panel.Reason = " ";
        await panel.OpenManuallyCommand.ExecuteAsync(GateType.Entry);
        Assert.True(panel.HasError);
        Assert.Equal(BarrierPhase.Closed, panel.Entry.Phase);

        panel.Reason = "  Örnek senaryo  ";
        await panel.OpenManuallyCommand.ExecuteAsync(GateType.Entry);
        Assert.Equal(BarrierPhase.Opening, panel.Entry.Phase);
        Assert.Equal(BarrierPhase.Closed, panel.Exit.Phase);
        Assert.False(panel.HasError);
        Assert.Equal(sessions, await api.GetActiveSessionsAsync());

        var raise = await clock.NextTimerAsync();
        Assert.Equal(TimeSpan.FromSeconds(1), raise.DueTime);
        raise.Fire();
        var hold = await clock.NextTimerAsync();
        Assert.Equal(BarrierPhase.Open, panel.Entry.Phase);
        Assert.Equal(TimeSpan.FromSeconds(5), hold.DueTime);
        hold.Fire();
        var lower = await clock.NextTimerAsync();
        Assert.Equal(BarrierPhase.Closing, panel.Entry.Phase);
        Assert.Equal(TimeSpan.FromSeconds(1), lower.DueTime);
        var closed = new TaskCompletionSource(TaskCreationOptions.RunContinuationsAsynchronously);
        panel.Entry.PropertyChanged += (_, change) =>
        {
            if (change.PropertyName == nameof(BarrierViewModel.Phase) && panel.Entry.Phase == BarrierPhase.Closed)
                closed.TrySetResult();
        };
        lower.Fire();
        await closed.Task.WaitAsync(TimeSpan.FromSeconds(2));
        await api.LoginAsync(MockApiClient.AdminEmail, MockApiClient.DemoPassword);
        var audit = Assert.Single(await api.GetAuditLogsAsync(), entry => entry.Action == "Örnek bariyer manuel açıldı");
        Assert.Equal(user.Email, audit.UserEmail);
        Assert.Equal("GAZI · Giriş · Örnek senaryo", audit.Details);
    }

    [Fact]
    public async Task LiveCommandUsesCaptureTimeAndOnlyOpensTheMatchingLaneAndLot()
    {
        var api = new MockApiClient();
        var user = await api.LoginAsync(MockApiClient.OperatorEmail, MockApiClient.DemoPassword);
        var received = new DateTimeOffset(2026, 11, 30, 12, 0, 0, TimeSpan.Zero);
        var capture = received.AddMilliseconds(-245);
        var realtime = new ScriptedRealtime([
            BuildUpdate(1, GateType.Entry, "MERKEZ", true, received, capture),
            BuildUpdate(2, GateType.Entry, "GAZI", false, received, capture),
            BuildUpdate(3, GateType.Exit, "GAZI", true, received, capture),
            BuildUpdate(3, GateType.Exit, "GAZI", true, received.AddSeconds(1), capture)
        ]);
        var shell = new ShellViewModel(user, false, api, realtime, _ => { });
        try
        {
            shell.StartRealtime();
            Assert.Equal(BarrierPhase.Closed, shell.Camera.Barriers.Entry.Phase);
            Assert.Equal(BarrierPhase.Opening, shell.Camera.Barriers.Exit.Phase);
            Assert.Equal("Okuma → komut · 245 ms", shell.Camera.Barriers.Exit.TimingLabel);
            Assert.False(shell.Camera.Barriers.CanOpenManually);
        }
        finally
        {
            await shell.SignOutCommand.ExecuteAsync(null);
        }
    }

    [Fact]
    public async Task SimulatedManualOpenRejectsUnauthenticatedCalls()
    {
        var api = new MockApiClient();
        var error = await Assert.ThrowsAsync<ApiException>(() => api.OpenSimulatedBarrierAsync(GateType.Exit, "Örnek"));
        Assert.Equal(HttpStatusCode.Unauthorized, error.StatusCode);
    }

    private static GateChanged BuildUpdate(int id, GateType gate, string lot, bool open, DateTimeOffset received, DateTimeOffset captured)
    {
        var decision = open ? GateDecision.Allowed : GateDecision.Denied;
        return new(new GateEvent(id, "kamera", gate, "06AB123", 0.95, decision, "", false,
                received.AddMilliseconds(-10), lot, false, null),
            new GateResult(id, decision, "", null, null, 0, null, false, lot, null),
            new BarrierCommand(id, gate, lot, open), received, captured);
    }

    private sealed class ScriptedRealtime(IReadOnlyList<GateChanged> updates) : IRealtimeService
    {
        public async IAsyncEnumerable<ParkingUpdate> WatchAsync(
            [System.Runtime.CompilerServices.EnumeratorCancellation] CancellationToken ct = default)
        {
            foreach (var update in updates)
                yield return update;
            await Task.Delay(Timeout.Infinite, ct);
        }
    }

    private sealed class ManualClock : TimeProvider
    {
        private readonly Channel<ManualTimer> _timers = Channel.CreateUnbounded<ManualTimer>();

        public override ITimer CreateTimer(TimerCallback callback, object? state, TimeSpan dueTime, TimeSpan period)
        {
            var timer = new ManualTimer(callback, state, dueTime);
            _timers.Writer.TryWrite(timer);
            return timer;
        }

        public Task<ManualTimer> NextTimerAsync() =>
            _timers.Reader.ReadAsync().AsTask().WaitAsync(TimeSpan.FromSeconds(2));
    }

    private sealed class ManualTimer(TimerCallback callback, object? state, TimeSpan dueTime) : ITimer
    {
        public TimeSpan DueTime { get; } = dueTime;
        public void Fire() => callback(state);
        public bool Change(TimeSpan dueTime, TimeSpan period) => throw new NotSupportedException();
        public void Dispose() { }
        public ValueTask DisposeAsync() => ValueTask.CompletedTask;
    }
}
