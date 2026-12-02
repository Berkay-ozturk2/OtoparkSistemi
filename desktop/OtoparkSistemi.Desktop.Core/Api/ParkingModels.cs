using System.Text.Json.Serialization;

namespace OtoparkSistemi.Desktop.Core.Api;

public enum SlotType { Standard, Disabled }
public enum GateType { Entry, Exit }
public enum GateDecision { Allowed, Denied, PendingReview }
public enum SessionStatus { Active, Completed }
public enum PaymentStatus { Success, Failed }
public enum PaymentMethod { Card, Cash }

public sealed record Floor([property: JsonPropertyName("floor")] int FloorNumber, string Name);

public sealed record MapDecoration(string Type, int X, int Y, int W, int H, string? Text, int? Floor);
public sealed record ParkingLot(
    int Id, string Code, string Name, string? Address, string? Description, int MapWidth, int MapHeight,
    IReadOnlyList<Floor> Floors, IReadOnlyList<MapDecoration> Decor, bool IsActive, double? Latitude, double? Longitude);
public sealed record ParkingLotSummary(
    int Id, string Code, string Name, string? Address, string? Description, IReadOnlyList<Floor> Floors,
    int TotalSlots, int FreeSlots, int DisabledTotal, int DisabledFree, double OccupancyRate,
    bool IsActive, int MapWidth, int MapHeight, double? Latitude, double? Longitude);
public sealed record Zone(int Id, string Code, string Name, int Floor);
public sealed record ParkingSpot(
    int Id, string Code, string LotCode, string ZoneCode, int Floor, SlotType Type, bool IsOccupied,
    bool IsReserved, bool HasViolation, bool IsActive, DateTimeOffset UpdatedAt, int MapX, int MapY, int MapW, int MapH);
public sealed record ParkingLayout(ParkingLot Lot, IReadOnlyList<Zone> Zones, IReadOnlyList<ParkingSpot> Slots);
public sealed record SpotDetail(int Id, string Code, int? SessionId, string? Plate, DateTimeOffset? EntryTime,
    bool? IsDisabledPermit, bool IsOverdue = false);
public sealed record ParkingViolation(int Id, string LotCode, string LotName, string SlotCode, DateTimeOffset DetectedAt);
public enum OperationSource { Camera, Manual, Unknown }
public sealed record RecentOperation(
    string Plate, DateTimeOffset OccurredAt, DateTimeOffset? EntryTime, DateTimeOffset? ExitTime,
    string? SpotCode, decimal? Fee, OperationSource Source, string? Actor, string Status);
public sealed record ParkingSummary(
    string LotCode, int Total, int Occupied, int Free, int Reserved, double OccupancyRate,
    int DisabledTotal, int DisabledOccupied, int DisabledFree);
public record ParkingSession(
    int Id, string Plate, string? LotCode, string? LotName, string? ZoneCode, DateTimeOffset EntryTime,
    DateTimeOffset? ExitTime, int DurationMinutes, decimal Fee, decimal PaidAmount, bool IsPaid,
    SessionStatus Status, bool IsDisabledPermit);
public sealed record AbandonedVehicle(
    int Id, string Plate, string? LotCode, string? LotName, string? ZoneCode, DateTimeOffset EntryTime,
    DateTimeOffset? ExitTime, int DurationMinutes, decimal Fee, decimal PaidAmount, bool IsPaid,
    SessionStatus Status, bool IsDisabledPermit, double OverdueHours)
    : ParkingSession(Id, Plate, LotCode, LotName, ZoneCode, EntryTime, ExitTime, DurationMinutes, Fee,
        PaidAmount, IsPaid, Status, IsDisabledPermit);

public sealed record PlateReadEvent(
    int Id, int GateEventId, string CameraId, GateType Gate, string PlateRead, double Confidence,
    string? ImageBase64, DateTimeOffset CreatedAt, string? LotCode);
public sealed record GateEvent(
    int Id, string CameraId, GateType Gate, string Plate, double Confidence, GateDecision Decision,
    string Message, bool IsManual, DateTimeOffset CreatedAt, string? LotCode, bool IsDisabledPermit,
    string? ZoneCode);
public sealed record GateResult(
    int EventId, GateDecision Decision, string Message, int? SessionId, string? SuggestedZone, decimal Fee,
    string? SuggestedSlot, bool IsDisabledPermit, string? LotCode, SlotType? SlotType);
public sealed record BarrierCommand(int EventId, GateType Gate, string? LotCode, bool IsOpen);
public sealed record CameraAgent(
    string Id, string? Type, string? Status, double? Fps, string? LastError, DateTimeOffset LastSeen,
    bool IsOnline, string? LotCode);

public sealed record Tariff(int Id, string Name, int MinMinutes, int MaxMinutes, decimal Price, bool IsActive);
public sealed record SaveTariff(string Name, int MinMinutes, int MaxMinutes, decimal Price, bool? IsActive);
public sealed record Payment(int PaymentId, PaymentStatus Status, decimal Amount, string Message, string? TransactionId);
