namespace OtoparkSistemi.Desktop.Core.Api;

public sealed partial class MockApiClient
{
    private int _abandonedThreshold = 24;
    private readonly Dictionary<int, AbandonedNotified> _abandonedNotices = [];

    public Task<int> GetAbandonedThresholdAsync(CancellationToken ct = default) =>
        Access(ct, () => _abandonedThreshold, UserRole.Admin);

    public Task<int> SaveAbandonedThresholdAsync(int hours, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            if (hours is < 1 or > 1440) throw BadRequest("Azami süre 1–1440 saat olmalıdır.");
            _abandonedThreshold = hours;
            Audit("Terk edilmiş araç eşiği güncellendi", $"{hours} saat");
            return hours;
        }, UserRole.Admin);

    public async Task NotifyAbandonedAsync(int sessionId, CancellationToken ct = default) =>
        await Access(ct, () =>
        {
            var vehicle = _sessions.Find(session => session.Id == sessionId && IsAbandoned(session))
                ?? throw Missing("Süresi aşılmış aktif oturum");
            _abandonedNotices[vehicle.Id] = new(vehicle.Id, vehicle.Plate, vehicle.LotCode ?? LotCode);
            return Audit("Örnek görevli bildirimi oluşturuldu", $"Oturum #{sessionId}");
        }, UserRole.Admin).ConfigureAwait(false);

    public async Task CloseAbandonedAsync(int sessionId, CancellationToken ct = default) =>
        await Access(ct, () =>
        {
            var index = _sessions.FindIndex(session => session.Id == sessionId && IsAbandoned(session));
            if (index < 0) throw Missing("Süresi aşılmış aktif oturum");
            var vehicle = WithFee(_sessions[index]);
            _sessions[index] = vehicle with { ExitTime = Now, Status = SessionStatus.Completed };
            if (_assignedSpots.Remove(vehicle.Id, out var spotId))
                SetOccupied(Array.FindIndex(_spots, spot => spot.Id == spotId), false);
            var origin = _sessionOrigin.GetValueOrDefault(vehicle.Id);
            _sessionOrigin[vehicle.Id] = (origin.Spot, OperationSource.Manual, CurrentUser()?.Email);
            _abandonedNotices.Remove(vehicle.Id);
            return Audit("Örnek süre aşımı oturumu kapatıldı", $"Oturum #{sessionId}");
        }, UserRole.Admin).ConfigureAwait(false);

    public Task<ParkingSpot> UpdateSpotTypeAsync(int id, SlotType type, CancellationToken ct = default) =>
        Access(ct, () =>
        {
            if (!Enum.IsDefined(type)) throw BadRequest("Geçersiz cep türü.");
            var index = Array.FindIndex(_spots, spot => spot.Id == id);
            if (index < 0) throw Missing("Park cebi");
            var current = _spots[index];
            var updated = current with
            {
                Type = type,
                HasViolation = type == SlotType.Disabled && current.HasViolation,
                UpdatedAt = Now
            };
            _spots[index] = updated;
            Audit("Cep güncellendi", $"{updated.LotCode}/{updated.Code} · {(type == SlotType.Disabled ? "Engelli" : "Normal")}");
            return updated;
        }, UserRole.Admin);

    private bool IsAbandoned(ParkingSession session) =>
        session.Status == SessionStatus.Active && session.EntryTime < Now.AddHours(-_abandonedThreshold);
}
