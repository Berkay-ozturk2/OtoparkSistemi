namespace OtoparkSistemi.Desktop.Core.Api;

public interface IApiClient
{
    Task<User> LoginAsync(string email, string password, bool rememberMe = false, CancellationToken ct = default);
    Task<User> GetMeAsync(CancellationToken ct = default);
    void Logout();

    Task<IReadOnlyList<ParkingLotSummary>> GetLotsAsync(CancellationToken ct = default);
    Task<ParkingLayout> GetLayoutAsync(string lotCode, CancellationToken ct = default);
    Task<SpotDetail> GetSpotDetailAsync(int id, CancellationToken ct = default);
    Task<IReadOnlyList<ParkingViolation>> GetOpenViolationsAsync(CancellationToken ct = default);
    Task<IReadOnlyList<RecentOperation>> GetRecentOperationsAsync(CancellationToken ct = default);
    Task<ParkingSummary> GetSummaryAsync(string? lotCode = null, CancellationToken ct = default);
    Task<ParkingSpot> OverrideSpotAsync(string spotCode, bool occupied, string? lotCode = null, CancellationToken ct = default);
    Task<IReadOnlyList<PlateReadEvent>> GetReviewQueueAsync(string? lotCode = null, CancellationToken ct = default);
    Task<GateResult> ResolveReviewAsync(int id, bool approve, string? correctedPlate = null, CancellationToken ct = default, string? reason = null);
    Task<GateResult> ManualPassageAsync(GateType gate, string plate, string? lotCode = null, CancellationToken ct = default);
    Task OpenSimulatedBarrierAsync(GateType gate, string reason, string? lotCode = null, CancellationToken ct = default);
    Task<IReadOnlyList<GateEvent>> GetGateEventsAsync(string? lotCode = null, int limit = 50, CancellationToken ct = default);
    Task<IReadOnlyList<ParkingSession>> GetActiveSessionsAsync(string? lotCode = null, CancellationToken ct = default);
    Task<Payment> TakeCashPaymentAsync(int sessionId, CancellationToken ct = default);
    Task<Payment> TakePosPaymentAsync(int sessionId, CancellationToken ct = default);
    Task AssignSpotAsync(int spotId, string plate, CancellationToken ct = default);
    Task<IReadOnlyList<CameraAgent>> GetAgentsAsync(CancellationToken ct = default);

    Task<IReadOnlyList<Tariff>> GetTariffsAsync(CancellationToken ct = default);
    Task<Tariff> SaveTariffAsync(int? id, SaveTariff tariff, CancellationToken ct = default);
    Task DeleteTariffAsync(int id, CancellationToken ct = default);
    Task<TariffConfiguration> GetTariffConfigurationAsync(CancellationToken ct = default);
    Task SaveTariffConfigurationAsync(TariffConfiguration baseline, TariffConfiguration draft, CancellationToken ct = default);
    Task<IReadOnlyList<TariffHistoryEntry>> GetTariffHistoryAsync(CancellationToken ct = default);
    Task<IReadOnlyList<AdminUser>> GetUsersAsync(CancellationToken ct = default);
    Task<AdminUser> CreateUserAsync(CreateUser user, CancellationToken ct = default);
    Task<AdminUser> UpdateUserAsync(int id, UpdateUser user, CancellationToken ct = default);
    Task DeleteUserAsync(int id, CancellationToken ct = default);
    Task<IReadOnlyList<AbandonedVehicle>> GetAbandonedVehiclesAsync(string? lotCode = null, CancellationToken ct = default);
    Task<int> GetAbandonedThresholdAsync(CancellationToken ct = default);
    Task<int> SaveAbandonedThresholdAsync(int hours, CancellationToken ct = default);
    Task NotifyAbandonedAsync(int sessionId, CancellationToken ct = default);
    Task CloseAbandonedAsync(int sessionId, CancellationToken ct = default);
    Task<ParkingSpot> UpdateSpotTypeAsync(int id, SlotType type, CancellationToken ct = default);
    Task<OccupancyReport> GetOccupancyReportAsync(DateTimeOffset? from = null, DateTimeOffset? to = null,
        string? lotCode = null, CancellationToken ct = default);
    Task<RevenueReport> GetRevenueReportAsync(DateTimeOffset? from = null, DateTimeOffset? to = null,
        ReportPeriod groupBy = ReportPeriod.Day, string? lotCode = null, CancellationToken ct = default);
    Task<IReadOnlyList<AuditLog>> GetAuditLogsAsync(int limit = 100, CancellationToken ct = default);
    Task<IReadOnlyList<PrivacyRequest>> GetPrivacyRequestsAsync(CancellationToken ct = default);
    Task<PrivacyRequest> UpdatePrivacyRequestAsync(int id, PrivacyRequestStatus status, string? note, CancellationToken ct = default);

    // Mahremiyet: anonimleştirme ve diferansiyel mahremiyetli açık veri (docs/MAHREMIYET.md, API_SOZLESMESI.md §15)
    Task<PrivacyStatus> GetPrivacyStatusAsync(CancellationToken ct = default);
    Task<LegacyMigrationResult> MigrateLegacyPlatesAsync(CancellationToken ct = default);
    Task<DpPublishResult> PublishDpReleasesAsync(CancellationToken ct = default);
    Task<OpenHourlyEntries> GetOpenHourlyEntriesAsync(string? lotCode, DateOnly from, DateOnly to, CancellationToken ct = default);
}
