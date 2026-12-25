using OtoparkSistemi.Api.Domain;

namespace OtoparkSistemi.Api.Dtos;

// Tüm DTO'lar JSON'da camelCase olarak serileştirilir; enum'lar string'dir.
// İstek kayıtlarındaki string alanlar bilinçli olarak nullable'dır; doğrulama servislerde yapılır.

public record ErrorResponse(string Message);

// ---------- Kimlik doğrulama ----------
public record LoginRequest(string? Email, string? Password);

public record RegisterRequest(
    string? FullName,
    string? Email,
    string? Phone,
    string? Password,
    bool KvkkAccepted,
    bool MarketingConsent);

public record UserDto(int Id, string FullName, string Email, string Phone, UserRole Role)
{
    public static UserDto From(User u) => new(u.Id, u.FullName, u.Email, u.Phone, u.Role);
}

public record LoginResponse(string Token, UserDto User);

// ---------- Otopark (herkese açık) ----------

/// <summary>
/// Free: normal araçlar için boş yer (= boş Standard cepler). Engelli cepler Disabled* alanlarında ayrıca verilir.
/// Total tüm (kullanımdaki) cepleri, Occupied/Reserved her iki türü kapsar.
/// EvTotal / EvFree: elektrikli araç şarj ünitesi olan cepler ve krokiye göre boş olanlar (Konu 1); bu cepler
/// Total ve Free içinde de sayılır (ayrı kapasite değildir).
/// </summary>
public record SummaryDto(
    string LotCode,
    int Total,
    int Occupied,
    int Free,
    int Reserved,
    double OccupancyRate,
    int DisabledTotal,
    int DisabledOccupied,
    int DisabledFree,
    int EvTotal = 0,
    int EvFree = 0);

/// <summary>FreeSlots: normal araçlar için boş (Standard) cep sayısı. EvTotal / EvFree: şarj üniteli cepler.</summary>
public record ZoneDto(
    int Id,
    string Code,
    string Name,
    int Floor,
    int TotalSlots,
    int FreeSlots,
    int DisabledTotal,
    int DisabledFree,
    int EvTotal = 0,
    int EvFree = 0);

public record SlotDto(
    int Id,
    string Code,
    string LotCode,
    string ZoneCode,
    int Floor,
    SlotType Type,
    bool IsOccupied,
    bool IsReserved,
    bool HasViolation,
    bool IsActive,
    DateTime UpdatedAt,
    int MapX,
    int MapY,
    int MapW,
    int MapH,
    bool HasCharger = false);

public record RecommendationDto(
    string LotCode,
    string? ZoneCode,
    string? ZoneName,
    int? Floor,
    int FreeSlots,
    string? SlotCode,
    SlotType? SlotType);

public record LocateDto(
    string Plate,
    string? ZoneCode,
    string? ZoneName,
    int? Floor,
    DateTime EntryTime,
    int DurationMinutes,
    decimal CurrentFee,
    bool IsPaid,
    string? LotCode,
    string? LotName,
    string? SlotCode = null,
    bool IsSubscriber = false);

/// <summary>Herkese açık ücret kuralları (ana sayfadaki "ilk X dakika ücretsiz" metni ayarlardan okunur).</summary>
public record FeeRulesDto(int FreeMinutes, int GracePeriodMinutes, decimal DailyMaxFee);

// ---------- Çoklu otopark (v2) ----------
public record FloorDto(int Floor, string Name);

/// <summary>
/// Krokide çizilecek süs: type = road | entry | exit | building | elevator | label | green.
/// Floor: katlı otoparkta yalnızca o katta çizilir; null ise tüm katlarda çizilir.
/// </summary>
public record MapDecorDto(string Type, int X, int Y, int W, int H, string? Text, int? Floor = null);

public record ParkingLotDto(
    int Id,
    string Code,
    string Name,
    string? Address,
    string? Description,
    int MapWidth,
    int MapHeight,
    List<FloorDto> Floors,
    List<MapDecorDto> Decor,
    bool IsActive,
    double? Latitude = null,
    double? Longitude = null);

/// <summary>/api/parking/lots öğesi. FreeSlots = normal araçlar için boş (Standard) cep sayısı.</summary>
public record LotSummaryDto(
    int Id,
    string Code,
    string Name,
    string? Address,
    string? Description,
    List<FloorDto> Floors,
    int TotalSlots,
    int FreeSlots,
    int DisabledTotal,
    int DisabledFree,
    double OccupancyRate,
    bool IsActive,
    int MapWidth,
    int MapHeight,
    double? Latitude = null,
    double? Longitude = null,
    int EvTotal = 0,
    int EvFree = 0,
    int EvRequired = 0);

public record LayoutZoneDto(int Id, string Code, string Name, int Floor);

public record LotLayoutDto(ParkingLotDto Lot, List<LayoutZoneDto> Zones, List<SlotDto> Slots);

public record UpdateLotRequest(string? Name, string? Address, string? Description, bool? IsActive,
    double? Latitude = null, double? Longitude = null);

/// <summary>HasCharger: elektrikli araç şarj ünitesi (Konu 1); verilmezse değişmez.</summary>
public record UpdateSlotRequest(SlotType? Type, bool? IsActive, bool? HasCharger = null);

public record TariffDto(int Id, string Name, int MinMinutes, int MaxMinutes, decimal Price, bool IsActive)
{
    public static TariffDto From(Tariff t) => new(t.Id, t.Name, t.MinMinutes, t.MaxMinutes, t.Price, t.IsActive);
}

// ---------- Görüntü servisi ----------
public record PlateEventRequest(
    string? CameraId,
    GateType Gate,
    string? Plate,
    double Confidence,
    bool FormatValid,
    DateTime? Timestamp,
    string? ImageBase64,
    string? LotCode = null);

public record GateDecisionResponse(
    int EventId,
    GateDecision Decision,
    string Message,
    int? SessionId,
    string? SuggestedZone,
    decimal Fee,
    string? SuggestedSlot = null,
    bool IsDisabledPermit = false,
    string? LotCode = null,
    SlotType? SlotType = null);

public record OccupancySlotRequest(string? Code, bool Occupied, double? Confidence);

public record OccupancyRequest(string? CameraId, DateTime? Timestamp, List<OccupancySlotRequest>? Slots, string? LotCode = null);

public record AgentHeartbeat(string? Id, string? Type, string? Status, double? Fps, string? LastError, string? LotCode = null,
    string? Gate = null);

public record HeartbeatRequest(List<AgentHeartbeat>? Agents);

public record AgentStatusDto(
    string Id,
    string? Type,
    string? Status,
    double? Fps,
    string? LastError,
    DateTime LastSeen,
    bool IsOnline,
    string? LotCode,
    string? Gate = null);

// ---------- Araçlar ----------
public record VehicleDto(int Id, string Plate, string? Nickname, PermitStatus? DisabledPermitStatus, bool IsVerified);

/// <summary>Gişe: plakayı hesabına eklemiş kullanıcı ve sahiplik doğrulaması.</summary>
public record VehicleOwnerDto(int Id, string Plate, string OwnerName, string OwnerEmail, DateTime? VerifiedAt, string? VerifiedBy);

public record CreateVehicleRequest(string? Plate, string? Nickname);

// ---------- Rezervasyon ----------
public record ReservationDto(
    int Id,
    string Plate,
    string? LotCode,
    string? LotName,
    string ZoneCode,
    string ZoneName,
    SlotType SlotType,
    DateTime StartTime,
    DateTime EndTime,
    decimal Amount,
    ReservationStatus Status,
    DateTime CreatedAt,
    string? SlotCode = null,
    bool SlotChosen = false,
    decimal SlotSelectionFee = 0m,
    DateTime? PaidAt = null,
    DateTime? RefundedAt = null,
    DateTime? PaymentDueAt = null);

/// <summary>
/// lotCode verilmezse varsayılan otopark (GAZI), slotType verilmezse Standard.
/// SlotCode verilirse o cep için (yer seçim ücreti dâhil) fiyat verilir; boşsa otomatik atama.
/// </summary>
public record ReservationQuoteRequest(
    string? LotCode,
    string? ZoneCode,
    SlotType? SlotType,
    DateTime StartTime,
    DateTime EndTime,
    string? SlotCode = null);

/// <summary>
/// Amount = BaseAmount + SlotFee (toplam). SelectionFee: ayarlardaki yer seçim ücreti (arayüzde "+₺X" için,
/// otomatik atamada da döner). SlotCode: seçilen cep (seçim yoksa null).
/// </summary>
public record ReservationQuoteDto(
    decimal Amount,
    bool Available,
    string Message,
    decimal BaseAmount = 0m,
    decimal SlotFee = 0m,
    decimal SelectionFee = 0m,
    string? SlotCode = null);

/// <summary>SlotCode boşsa cep otomatik atanır; doluysa o cep ayrılır ve yer seçim ücreti eklenir.</summary>
public record CreateReservationRequest(
    string? Plate,
    string? LotCode,
    string? ZoneCode,
    SlotType? SlotType,
    DateTime StartTime,
    DateTime EndTime,
    string? SlotCode = null);

/// <summary>Rezervasyonda seçilebilecek cep: Available=false ise aralıkta başka rezervasyona ayrılmış ya da şu an dolu.</summary>
/// <summary>HasCharger: elektrikli araç şarj ünitesi var (sürücü şarjlı yeri bilerek seçebilsin).</summary>
public record ReservationSlotOptionDto(int Id, string Code, SlotType Type, bool Available, string? Reason, bool HasCharger = false);

// ---------- Oturumlar ----------
public record SessionDto(
    int Id,
    string Plate,
    string? LotCode,
    string? LotName,
    string? ZoneCode,
    DateTime EntryTime,
    DateTime? ExitTime,
    int DurationMinutes,
    decimal Fee,
    decimal PaidAmount,
    bool IsPaid,
    SessionStatus Status,
    bool IsDisabledPermit,
    string? SlotCode = null,
    bool IsSubscriber = false);

public record AbandonedSessionDto(
    int Id,
    string Plate,
    string? LotCode,
    string? LotName,
    string? ZoneCode,
    DateTime EntryTime,
    DateTime? ExitTime,
    int DurationMinutes,
    decimal Fee,
    decimal PaidAmount,
    bool IsPaid,
    SessionStatus Status,
    bool IsDisabledPermit,
    double OverdueHours);

// ---------- Ödeme ----------
public record PaymentQuoteDto(int SessionId, string Plate, DateTime EntryTime, int DurationMinutes, decimal Amount, bool IsPaid,
    bool IsSubscriber = false);

public record CardDto(string? HolderName, string? Number, string? ExpireMonth, string? ExpireYear, string? Cvc);

/// <summary>sessionId, reservationId ve subscriptionId alanlarından yalnızca biri gönderilir.</summary>
public record PayRequest(int? SessionId, int? ReservationId, CardDto? Card, int? SubscriptionId = null);

public record PaymentResultDto(int PaymentId, PaymentStatus Status, decimal Amount, string Message, string? TransactionId);

// ---------- KVKK ----------
public record CreatePrivacyRequest(string? FullName, string? Email, string? Plate, PrivacyRequestType Type, string? Message);

public record PrivacyRequestDto(
    int Id,
    string FullName,
    string Email,
    string? Plate,
    PrivacyRequestType Type,
    string? Message,
    PrivacyRequestStatus Status,
    string? Note,
    DateTime CreatedAt,
    DateTime? ResolvedAt,
    int? ErasedRecords)
{
    public static PrivacyRequestDto From(PrivacyRequest p) =>
        new(p.Id, p.FullName, p.Email, p.Plate, p.Type, p.Message, p.Status, p.Note, p.CreatedAt, p.ResolvedAt, p.ErasedRecords);
}

/// <summary>Plate: plakasız silme talebinde başvurandan öğrenilen plaka(lar), virgülle ayrılır.</summary>
public record UpdatePrivacyRequest(PrivacyRequestStatus Status, string? Note, string? Plate = null);

// ---------- Operatör ----------
public record ReviewItemDto(
    int Id,
    int GateEventId,
    string CameraId,
    GateType Gate,
    string PlateRead,
    double Confidence,
    string? ImageBase64,
    DateTime CreatedAt,
    string? LotCode);

public record ResolveReviewRequest(string? CorrectedPlate, bool Approve);

/// <summary>lotCode verilmezse varsayılan otopark (GAZI).</summary>
public record ManualPlateRequest(string? Plate, string? LotCode = null);

public record SlotOverrideRequest(bool Occupied);

/// <summary>Krokide tıklanan cebin ayrıntısı (görevli/yönetici). Plaka kişisel veri olduğu için herkese açık uçta yoktur.</summary>
public record SlotDetailDto(
    int Id,
    string Code,
    string LotCode,
    string ZoneCode,
    string? ZoneName,
    int Floor,
    SlotType Type,
    bool IsOccupied,
    bool IsReserved,
    bool HasViolation,
    bool IsActive,
    DateTime UpdatedAt,
    int? SessionId,
    string? Plate,
    DateTime? EntryTime,
    bool? IsDisabledPermit,
    bool HasCharger = false);

/// <summary>Aktif oturumdaki aracı cebe atama.</summary>
public record AssignSlotRequest(string? Plate);

public record GateEventDto(
    int Id,
    string CameraId,
    GateType Gate,
    string Plate,
    double Confidence,
    GateDecision Decision,
    string Message,
    bool IsManual,
    DateTime CreatedAt,
    string? LotCode,
    bool IsDisabledPermit,
    string? ZoneCode = null)
{
    /// <summary>ZoneCode: girişte önerilen bölge; yoksa oturumun bölgesi (Session.Zone yüklenmişse).</summary>
    public static GateEventDto From(GateEvent e) =>
        new(e.Id, e.CameraId, e.Gate, e.Plate, e.Confidence, e.Decision, e.Message, e.IsManual, e.CreatedAt,
            e.LotCode, e.IsDisabledPermit, e.SuggestedZone ?? e.Session?.Zone?.Code);
}

/// <summary>SignalR "GateEvent" yükü: GateEvent + önerilen bölge + bariyer durumu.</summary>
public record GateEventBroadcastDto(
    int Id,
    string CameraId,
    GateType Gate,
    string Plate,
    double Confidence,
    GateDecision Decision,
    string Message,
    bool IsManual,
    DateTime CreatedAt,
    int? SessionId,
    string? SuggestedZone,
    decimal Fee,
    string BarrierState,
    string? LotCode,
    bool IsDisabledPermit,
    string? SuggestedSlot,
    SlotType? SlotType);

// ---------- Engelli izinleri ----------

/// <summary>IsValid: Approved ve süresi dolmamış (sözleşmeye ek, salt okunur alan).</summary>
public record DisabledPermitDto(
    int Id,
    string Plate,
    string HolderName,
    int? UserId,
    string? UserEmail,
    string? DocumentNo,
    PermitStatus Status,
    DateTime? ValidUntil,
    string? Note,
    DateTime CreatedAt,
    DateTime? ReviewedAt,
    string? ReviewedBy,
    bool IsValid);

public record CreatePermitRequest(string? Plate, string? HolderName, string? DocumentNo);

public record AdminCreatePermitRequest(string? Plate, string? HolderName, string? DocumentNo, DateTime? ValidUntil);

public record UpdatePermitRequest(PermitStatus? Status, DateTime? ValidUntil, string? Note);

public record PermitCheckDto(string Plate, bool Valid, DisabledPermitDto? Permit);

// ---------- İhlaller ----------
public record ViolationDto(
    int Id,
    string LotCode,
    string LotName,
    string SlotCode,
    string? ZoneCode,
    int? Floor,
    DateTime DetectedAt,
    DateTime? ResolvedAt,
    ViolationStatus Status,
    string? Note,
    string? ResolvedBy);

public record ResolveViolationRequest(ViolationStatus? Status, string? Note);

/// <summary>SignalR "ViolationResolved" yükü.</summary>
public record ViolationResolvedDto(int Id, string LotCode, string SlotCode, ViolationStatus Status);

// ---------- Yönetici ----------
public record TariffRequest(string? Name, int MinMinutes, int MaxMinutes, decimal Price, bool? IsActive);

public record SettingsDto(
    double ConfidenceThreshold,
    int AbandonedThresholdHours,
    int GracePeriodMinutes,
    int FreeMinutes,
    decimal DailyMaxFee,
    decimal ReservationHourlyPrice,
    int DataRetentionDays,
    decimal ReservationSlotSelectionFee = 0m)
{
    public static SettingsDto From(SystemSettings s) =>
        new(s.ConfidenceThreshold, s.AbandonedThresholdHours, s.GracePeriodMinutes, s.FreeMinutes,
            s.DailyMaxFee, s.ReservationHourlyPrice, s.DataRetentionDays, s.ReservationSlotSelectionFee);
}

/// <summary>Kısmi güncelleme: gönderilmeyen alanlar değişmez.</summary>
public record UpdateSettingsRequest(
    double? ConfidenceThreshold,
    int? AbandonedThresholdHours,
    int? GracePeriodMinutes,
    int? FreeMinutes,
    decimal? DailyMaxFee,
    decimal? ReservationHourlyPrice,
    int? DataRetentionDays,
    decimal? ReservationSlotSelectionFee = null);

public record AdminUserDto(int Id, string FullName, string Email, string Phone, UserRole Role, bool IsActive, DateTime CreatedAt)
{
    public static AdminUserDto From(User u) => new(u.Id, u.FullName, u.Email, u.Phone, u.Role, u.IsActive, u.CreatedAt);
}

public record CreateUserRequest(string? FullName, string? Email, string? Phone, string? Password, UserRole Role);

public record UpdateUserRequest(string? FullName, string? Phone, UserRole? Role, bool? IsActive);

public record AuditLogDto(int Id, string? UserEmail, string Action, string? Details, string? IpAddress, DateTime CreatedAt);

public record DemoDataResultDto(int Sessions, int Payments, int ActiveSessions, int AbandonedSessions, string Message);

// ---------- Raporlar ----------
public record HourlyOccupancyDto(int Hour, int Entries, double AverageOccupancyRate);

public record DailyOccupancyDto(string Date, int Entries, double AverageDurationMinutes, int? PeakHour);

public record OccupancyReportDto(
    DateTime From,
    DateTime To,
    int TotalEntries,
    double AverageDurationMinutes,
    List<HourlyOccupancyDto> Hourly,
    List<DailyOccupancyDto> Daily);

public record RevenueSeriesDto(string Period, decimal Amount, int Count);

public record RevenueByMethodDto(PaymentMethod Method, decimal Amount);

public record RevenueReportDto(
    DateTime From,
    DateTime To,
    decimal Total,
    int Count,
    decimal AveragePerSession,
    List<RevenueSeriesDto> Series,
    List<RevenueByMethodDto> ByMethod);

// ---------- Abonelikler ----------

/// <summary>Satıştaki paket: ücret ve aylık karşılığı. SavingPercent: aylığa göre yıllık indirim oranı.</summary>
public record SubscriptionPlanDto(
    SubscriptionPlan Plan,
    string Name,
    int Months,
    decimal Price,
    decimal MonthlyEquivalent,
    int SavingPercent);

/// <summary>
/// IsCurrent: onaylı, ödenmiş ve bugün başlangıç–bitiş aralığında. IsExpired: onaylı ama bitişi geçmiş.
/// AwaitingPayment: onaylandı, ücreti henüz ödenmedi (araç ücretsiz geçemez).
/// </summary>
public record SubscriptionDto(
    int Id,
    string Plate,
    string HolderName,
    string? Phone,
    int? UserId,
    string? UserEmail,
    string LotCode,
    string LotName,
    SubscriptionPlan Plan,
    decimal Price,
    SubscriptionStatus Status,
    DateTime StartDate,
    DateTime? EndDate,
    string? Note,
    DateTime CreatedAt,
    DateTime? ReviewedAt,
    string? ReviewedBy,
    bool IsCurrent,
    bool IsExpired,
    DateTime? PaidAt = null,
    bool AwaitingPayment = false,
    DateTime? RefundedAt = null);

public record CreateSubscriptionRequest(
    string? Plate,
    string? LotCode,
    SubscriptionPlan? Plan,
    string? HolderName,
    string? Phone,
    DateTime? StartDate);

/// <summary>Yönetici: Active (onay), Rejected (ret, gerekçe zorunlu), Cancelled (iptal; ödenmişse ücret iade edilir).</summary>
public record UpdateSubscriptionRequest(SubscriptionStatus? Status, string? Note);

public record SubscriptionReportMonthDto(int Month, int NewMonthly, int NewYearly, decimal Revenue);

/// <summary>Bir yılın aylık kırılımı + şu anki abone sayıları.</summary>
public record SubscriptionReportDto(
    int Year,
    int NewMonthly,
    int NewYearly,
    decimal Revenue,
    int ActiveNow,
    int ActiveMonthly,
    int ActiveYearly,
    int Pending,
    int ExpiringSoon,
    List<SubscriptionReportMonthDto> Months);

// ---------- Mahremiyet: anonimleştirme durumu ve diferansiyel mahremiyetli açık veri ----------

/// <summary>Bir otoparkın bir gündeki gürültülü saatlik giriş sayıları (24 eleman, saat 00..23, Türkiye saati).</summary>
public record OpenHourlyEntriesDto(
    string LotCode,
    string Date,
    int[] Counts,
    long[] NoisyCounts,
    int Total,
    long NoisyTotal,
    double Epsilon,
    int ContributionBound,
    double NoiseScale,
    double ExpectedAbsoluteErrorPerHour,
    DateTime PublishedAt);

public record OpenHourlyEntriesResponse(
    string ProtectedUnit,
    string Mechanism,
    string Note,
    string From,
    string To,
    List<OpenHourlyEntriesDto> Items);

/// <summary>Yönetici: anonimleştirme ve diferansiyel mahremiyet durumu.</summary>
public record PrivacyStatusDto(
    string AnonymizationMode,
    bool HmacKeyConfigured,
    bool HmacKeyEphemeral,
    int LegacyHashRecords,
    int HmacRecords,
    int TokenRecords,
    bool DpEnabled,
    double DpEpsilon,
    int DpContributionBound,
    double DpNoiseScale,
    double DpExpectedAbsoluteErrorPerHour,
    int DpPublishedDays,
    string? DpLastPublishedDate,
    string DpProtectedUnit,
    string DpMechanism);

public record LegacyMigrationResultDto(int TokenizedPlates, int MaskedAuditLogs, string Message);

public record DpPublishResultDto(int PublishedDays, List<string> Dates, string Message);

// ---------- Akıllı ulaşım: doluluk tahmini, yönlendirme ve tahmini etki ----------

/// <summary>
/// Varış anındaki boş yer tahmini. Method: model | gecen-hafta | son-deger | anlik (servis kapalı: anlık boş sayısı).
/// PredictedFree normal araçlar içindir (engelli cepler hariç). Low/High %80 tahmin aralığıdır.
/// </summary>
public record ForecastDto(
    string LotCode,
    string LotName,
    int Minutes,
    DateTime TargetTime,
    int Capacity,
    int CurrentOccupied,
    int CurrentFree,
    int PredictedFree,
    int PredictedFreeLow,
    int PredictedFreeHigh,
    double PredictedOccupancyRate,
    string Method,
    bool ServiceAvailable,
    bool IsSampleData,
    bool IsSyntheticModel,
    bool Extrapolated,
    string? ModelVersion,
    string? DataSource,
    decimal EstimatedFee1h,
    string Note);

public record OutlookPointDto(DateTime Time, double OccupancyRate, int Occupied, int Free);

public record OutlookForecastPointDto(int Minutes, DateTime Time, double OccupancyRate, double LowerRate, double UpperRate, int PredictedFree);

public record TypicalHourDto(int Hour, double? Weekday, double? Weekend);

/// <summary>Akıllı ulaşım sayfası için bir otoparkın geçmiş + tahmin + tipik gün profili.</summary>
public record LotOutlookDto(
    string LotCode,
    string LotName,
    int Capacity,
    DateTime GeneratedAt,
    List<OutlookPointDto> History,
    List<OutlookForecastPointDto> Forecast,
    List<TypicalHourDto> TypicalProfile,
    string Method,
    bool ServiceAvailable,
    bool IsSampleData,
    bool IsSyntheticModel,
    string? DataSource);

public record GuidanceRequest(
    string? ChosenLotCode,
    string? NearestLotCode,
    int? NearestPredictedFree,
    int? ChosenPredictedFree,
    double? ChosenDistanceMeters,
    double? NearestDistanceMeters,
    int? EtaMinutes,
    string? Method);

public record GuidanceResultDto(bool Recorded, bool Redirected);

public record ImpactAssumptionsDto(
    double AvoidedSearchMinutes,
    double CruisingSpeedKmh,
    double AvoidedSearchKmPerTrip,
    double EmissionGramsPerKm,
    double Co2KgPerLiter,
    int FullThresholdFree,
    List<string> Sources);

public record ImpactDailyDto(string Date, int GuidedTrips, int RedirectedTrips, double NetKm, double Co2Kg);

public record ImpactLotDto(string LotCode, string LotName, int RedirectedTo, int RedirectedFrom);

/// <summary>Tahmini (ölçülmemiş) etki özeti. Ham sayılar da döner; arayüz varsayımları değiştirip yeniden hesaplayabilir.</summary>
public record ImpactSummaryDto(
    int Days,
    DateTime From,
    DateTime To,
    int GuidedTrips,
    int RedirectedTrips,
    double DetourKm,
    double AvoidedSearchKm,
    double NetKm,
    double Co2Kg,
    double FuelLiters,
    double SearchMinutesAvoided,
    bool HasSampleData,
    bool HasRealData,
    ImpactAssumptionsDto Assumptions,
    List<ImpactDailyDto> Daily,
    List<ImpactLotDto> ByLot,
    string Note);

public record OpenLotOccupancyDto(
    string LotCode,
    string Name,
    int Capacity,
    int Occupied,
    int Free,
    double OccupancyRate,
    double? Latitude,
    double? Longitude,
    int EvTotal = 0,
    int EvFree = 0);

public record OpenOccupancyResponse(DateTime GeneratedAt, string Note, List<OpenLotOccupancyDto> Lots);
