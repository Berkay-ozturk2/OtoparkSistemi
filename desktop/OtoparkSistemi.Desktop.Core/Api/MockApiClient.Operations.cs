namespace OtoparkSistemi.Desktop.Core.Api;

public sealed partial class MockApiClient
{
    private readonly Dictionary<int, (string? Spot, OperationSource Source, string? Actor)> _sessionOrigin = new()
    {
        [1] = ("A02", OperationSource.Camera, null),
        [2] = ("B03", OperationSource.Manual, OperatorEmail),
        [3] = ("A04", OperationSource.Camera, null)
    };

    public Task<SpotDetail> GetSpotDetailAsync(int id, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            var spot = Array.Find(_spots, item => item.Id == id) ?? throw Missing("Park cebi");
            var vehicle = _sessions.Find(item => item.Status == SessionStatus.Active
                && _assignedSpots.TryGetValue(item.Id, out var spotId) && spotId == id);
            return new SpotDetail(id, spot.Code, vehicle?.Id, vehicle?.Plate, vehicle?.EntryTime,
                vehicle?.IsDisabledPermit, vehicle is not null && IsAbandoned(vehicle));
        }, UserRole.Operator);

    public Task<IReadOnlyList<ParkingViolation>> GetOpenViolationsAsync(CancellationToken ct = default) =>
        Access<IReadOnlyList<ParkingViolation>>(ct, () => _spots.Where(spot => spot.HasViolation && spot.IsOccupied)
            .Select(spot => new ParkingViolation(spot.Id, spot.LotCode, _lot.Name, spot.Code, spot.UpdatedAt)).ToArray(),
            UserRole.Operator);

    public Task<IReadOnlyList<RecentOperation>> GetRecentOperationsAsync(CancellationToken ct = default) =>
        Access<IReadOnlyList<RecentOperation>>(ct, () => _sessions.Select(session =>
        {
            var origin = _sessionOrigin.GetValueOrDefault(session.Id);
            var fee = session.Status == SessionStatus.Active ? WithFee(session).Fee : session.Fee;
            return new RecentOperation(session.Plate, session.ExitTime ?? session.EntryTime, session.EntryTime, session.ExitTime,
                origin.Spot, fee, origin.Source, origin.Actor, session.Status == SessionStatus.Active ? "İçeride" : "Tamamlandı");
        }).OrderByDescending(item => item.OccurredAt).ToArray(), UserRole.Operator);
}
