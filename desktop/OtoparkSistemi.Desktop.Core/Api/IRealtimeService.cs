namespace OtoparkSistemi.Desktop.Core.Api;

public interface IRealtimeService
{
    IAsyncEnumerable<ParkingUpdate> WatchAsync(CancellationToken ct = default);
}

public abstract record ParkingUpdate;

public sealed record SlotsChanged(IReadOnlyList<ParkingSpot> Slots) : ParkingUpdate;
public sealed record SummaryChanged(ParkingSummary Summary) : ParkingUpdate;
public sealed record GateChanged(
    GateEvent Event, GateResult Result, BarrierCommand Barrier, DateTimeOffset ReceivedAt,
    DateTimeOffset? CapturedAt = null) : ParkingUpdate;
public sealed record ReviewQueueChanged(int PendingCount, string? LotCode) : ParkingUpdate;
public sealed record ViolationChanged : ParkingUpdate;
public sealed record AbandonedNotified(int SessionId, string Plate, string LotCode) : ParkingUpdate;
public sealed record AgentsChanged(IReadOnlyList<CameraAgent> Agents) : ParkingUpdate;
public enum RealtimeState { Connecting, Connected, Reconnecting, Disconnected }
public sealed record RealtimeConnectionChanged(RealtimeState State) : ParkingUpdate;
