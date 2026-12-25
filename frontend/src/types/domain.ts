// Backend sözleşmesinin (backend/src/OtoparkSistemi.Api/Dtos/Dtos.cs, docs/API_SOZLESMESI.md) elle
// yazılmış, kesin TypeScript karşılığı.
//
// Neden ayrıca api.generated.ts varken? Swashbuckle C#'taki nullable bilgisini OpenAPI'ye aktarmadığı için
// üretilen şemada her alan `?: T | null` görünür. Bu dosya gerçek sözleşmeyi verir (zorunlu alanlar zorunlu,
// yalnızca C#'ta `?` olanlar `| null`). İkisinin birbirinden kopmadığını src/types/contract.ts derleme
// anında denetler: DTO'ya alan eklenir/silinir ya da türü değişirse `npm run typecheck` hata verir.
//
// Kurallar: JSON camelCase; enum'lar string (JsonStringEnumConverter); DateTime → ISO-8601 string;
// decimal → number; null alanlar JSON'da yazılır (atlanmaz).

/** ISO-8601 tarih-saat dizesi (ör. "2026-11-25T08:30:00Z") */
export type IsoDateTime = string;
/** Yalnız tarih: "YYYY-MM-DD" */
export type IsoDate = string;

// ---------------------------------------------------------------------------------------------
// Enum'lar (Domain/Enums)

export type UserRole = 'Driver' | 'Operator' | 'Admin';
export type GateType = 'Entry' | 'Exit';
export type GateDecision = 'Allowed' | 'Denied' | 'PendingReview';
export type SessionStatus = 'Active' | 'Completed';
export type ReservationStatus = 'PendingPayment' | 'Confirmed' | 'CheckedIn' | 'Completed' | 'Cancelled' | 'Expired';
export type PaymentMethod = 'Card' | 'Cash';
export type PaymentStatus = 'Success' | 'Failed' | 'Refunded';
export type ReviewStatus = 'Pending' | 'Approved' | 'Rejected';
export type PrivacyRequestType = 'Delete' | 'Objection' | 'Info';
export type PrivacyRequestStatus = 'Open' | 'Resolved' | 'Rejected';
export type SlotType = 'Standard' | 'Disabled';
export type PermitStatus = 'Pending' | 'Approved' | 'Rejected' | 'Revoked';
export type ViolationStatus = 'Open' | 'Resolved' | 'FalseAlarm';
export type SubscriptionPlan = 'Monthly' | 'Yearly';
export type SubscriptionStatus = 'Pending' | 'Active' | 'Rejected' | 'Cancelled';

/** Hata yanıtı gövdesi */
export interface ErrorResponse {
  message: string;
}

// ---------------------------------------------------------------------------------------------
// Kimlik doğrulama

export interface LoginRequest {
  email: string | null;
  password: string | null;
  /** Yalnızca masaüstü personel oturumu */
  useRefreshToken?: boolean;
}

export interface RegisterRequest {
  fullName: string | null;
  email: string | null;
  phone: string | null;
  password: string | null;
  kvkkAccepted: boolean;
  marketingConsent: boolean;
}

export interface UserDto {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface LoginResponse {
  token: string;
  user: UserDto;
}

// ---------------------------------------------------------------------------------------------
// Otopark (herkese açık)

/** free: normal araçlar için boş (Standard) cep; engelli cepler disabled* alanlarında */
export interface SummaryDto {
  lotCode: string;
  total: number;
  occupied: number;
  free: number;
  reserved: number;
  occupancyRate: number;
  disabledTotal: number;
  disabledOccupied: number;
  disabledFree: number;
  /** Elektrikli araç şarj üniteli cep sayısı (Konu 1; Total/Free içinde de sayılır). */
  evTotal?: number;
  /** Şarj üniteli ve krokiye göre boş cep sayısı. */
  evFree?: number;
}

export interface ZoneDto {
  id: number;
  code: string;
  name: string;
  floor: number;
  totalSlots: number;
  freeSlots: number;
  disabledTotal: number;
  disabledFree: number;
  /** Elektrikli araç şarj üniteli cep sayısı (Konu 1; Total/Free içinde de sayılır). */
  evTotal?: number;
  /** Şarj üniteli ve krokiye göre boş cep sayısı. */
  evFree?: number;
}

export interface SlotDto {
  id: number;
  code: string;
  lotCode: string;
  zoneCode: string;
  floor: number;
  type: SlotType;
  isOccupied: boolean;
  isReserved: boolean;
  hasViolation: boolean;
  isActive: boolean;
  updatedAt: IsoDateTime;
  mapX: number;
  mapY: number;
  mapW: number;
  mapH: number;
  /** Elektrikli araç şarj ünitesi var mı (Konu 1). */
  hasCharger?: boolean;
}

export interface RecommendationDto {
  lotCode: string;
  zoneCode: string | null;
  zoneName: string | null;
  floor: number | null;
  freeSlots: number;
  slotCode: string | null;
  slotType: SlotType | null;
}

export interface LocateDto {
  plate: string;
  zoneCode: string | null;
  zoneName: string | null;
  floor: number | null;
  entryTime: IsoDateTime;
  durationMinutes: number;
  currentFee: number;
  isPaid: boolean;
  lotCode: string | null;
  lotName: string | null;
  /** Aracın cebi biliniyorsa (rezervasyon ya da görevli ataması) */
  slotCode?: string | null;
  isSubscriber?: boolean;
}

// ---------------------------------------------------------------------------------------------
// Çoklu otopark (v2)

export interface FloorDto {
  floor: number;
  name: string;
}

/** type: road | entry | exit | building | elevator | label | green; floor null → tüm katlar */
export interface MapDecorDto {
  type: string;
  x: number;
  y: number;
  w: number;
  h: number;
  text: string | null;
  floor: number | null;
}

export interface ParkingLotDto {
  id: number;
  code: string;
  name: string;
  address: string | null;
  description: string | null;
  mapWidth: number;
  mapHeight: number;
  floors: FloorDto[];
  decor: MapDecorDto[];
  isActive: boolean;
  latitude: number | null;
  longitude: number | null;
}

/** /api/parking/lots öğesi */
export interface LotSummaryDto {
  id: number;
  code: string;
  name: string;
  address: string | null;
  description: string | null;
  floors: FloorDto[];
  totalSlots: number;
  freeSlots: number;
  disabledTotal: number;
  disabledFree: number;
  occupancyRate: number;
  isActive: boolean;
  mapWidth: number;
  mapHeight: number;
  latitude: number | null;
  longitude: number | null;
  /** Elektrikli araç şarj üniteli cep sayısı (Konu 1; Total/Free içinde de sayılır). */
  evTotal?: number;
  /** Şarj üniteli ve krokiye göre boş cep sayısı. */
  evFree?: number;
  /** Yönetmeliğe göre gereken en az şarj yeri (park yerlerinin %10'u, yukarı yuvarlanır). */
  evRequired?: number;
}

export interface LayoutZoneDto {
  id: number;
  code: string;
  name: string;
  floor: number;
}

export interface LotLayoutDto {
  lot: ParkingLotDto;
  zones: LayoutZoneDto[];
  slots: SlotDto[];
}

export interface UpdateLotRequest {
  name: string | null;
  address: string | null;
  description: string | null;
  isActive: boolean | null;
  latitude: number | null;
  longitude: number | null;
}

export interface UpdateSlotRequest {
  type: SlotType | null;
  isActive: boolean | null;
  /** Elektrikli araç şarj ünitesi (verilmezse değişmez). */
  hasCharger?: boolean | null;
}

export interface TariffDto {
  id: number;
  name: string;
  minMinutes: number;
  maxMinutes: number;
  price: number;
  isActive: boolean;
}

// ---------------------------------------------------------------------------------------------
// Görüntü servisi

export interface PlateEventRequest {
  cameraId: string | null;
  gate: GateType;
  plate: string | null;
  confidence: number;
  formatValid: boolean;
  timestamp: IsoDateTime | null;
  imageBase64: string | null;
  lotCode: string | null;
}

export interface GateDecisionResponse {
  eventId: number;
  decision: GateDecision;
  message: string;
  sessionId: number | null;
  suggestedZone: string | null;
  fee: number;
  suggestedSlot: string | null;
  isDisabledPermit: boolean;
  lotCode: string | null;
  slotType: SlotType | null;
}

export interface OccupancySlotRequest {
  code: string | null;
  occupied: boolean;
  confidence: number | null;
}

export interface OccupancyRequest {
  cameraId: string | null;
  timestamp: IsoDateTime | null;
  slots: OccupancySlotRequest[] | null;
  lotCode: string | null;
}

export interface AgentHeartbeat {
  id: string | null;
  type: string | null;
  status: string | null;
  fps: number | null;
  lastError: string | null;
  lotCode: string | null;
  /** Kapı kamerası: Entry | Exit */
  gate?: string | null;
}

export interface HeartbeatRequest {
  agents: AgentHeartbeat[] | null;
}

export interface AgentStatusDto {
  id: string;
  type: string | null;
  status: string | null;
  fps: number | null;
  lastError: string | null;
  lastSeen: IsoDateTime;
  isOnline: boolean;
  lotCode: string | null;
  gate?: string | null;
}

// ---------------------------------------------------------------------------------------------
// Araçlar ve rezervasyon

export interface VehicleDto {
  id: number;
  plate: string;
  nickname: string | null;
  disabledPermitStatus: PermitStatus | null;
  /** Görevli ruhsatı görüp doğruladı mı; false ise park geçmişi ve izin bilgisi dönmez */
  isVerified: boolean;
}

/** Gişe: plakayı hesabına ekleyen kullanıcı */
export interface VehicleOwnerDto {
  id: number;
  plate: string;
  ownerName: string;
  ownerEmail: string;
  verifiedAt: string | null;
  verifiedBy: string | null;
}

export interface CreateVehicleRequest {
  plate: string | null;
  nickname: string | null;
}

export interface ReservationDto {
  id: number;
  plate: string;
  lotCode: string | null;
  lotName: string | null;
  zoneCode: string;
  zoneName: string;
  slotType: SlotType;
  startTime: IsoDateTime;
  endTime: IsoDateTime;
  amount: number;
  status: ReservationStatus;
  createdAt: IsoDateTime;
  slotCode: string | null;
  slotChosen: boolean;
  slotSelectionFee: number;
  paidAt?: IsoDateTime | null;
  /** Başlamadan iptalde ön ödemenin iade anı */
  refundedAt?: IsoDateTime | null;
  /** Ödeme bekleyen rezervasyonda son ödeme anı; geçince yer serbest kalır */
  paymentDueAt?: IsoDateTime | null;
}

export interface ReservationQuoteRequest {
  lotCode: string | null;
  zoneCode: string | null;
  slotType: SlotType | null;
  startTime: IsoDateTime;
  endTime: IsoDateTime;
  slotCode: string | null;
}

/** amount = baseAmount + slotFee */
export interface ReservationQuoteDto {
  amount: number;
  available: boolean;
  message: string;
  baseAmount: number;
  slotFee: number;
  selectionFee: number;
  slotCode: string | null;
}

export interface CreateReservationRequest {
  plate: string | null;
  lotCode: string | null;
  zoneCode: string | null;
  slotType: SlotType | null;
  startTime: IsoDateTime;
  endTime: IsoDateTime;
  slotCode: string | null;
}

export interface ReservationSlotOptionDto {
  id: number;
  code: string;
  type: SlotType;
  available: boolean;
  reason: string | null;
  /** Elektrikli araç şarj ünitesi (Konu 1). */
  hasCharger?: boolean;
}

// ---------------------------------------------------------------------------------------------
// Oturumlar ve ödeme

export interface SessionDto {
  id: number;
  plate: string;
  lotCode: string | null;
  lotName: string | null;
  zoneCode: string | null;
  entryTime: IsoDateTime;
  exitTime: IsoDateTime | null;
  durationMinutes: number;
  fee: number;
  paidAmount: number;
  isPaid: boolean;
  status: SessionStatus;
  isDisabledPermit: boolean;
  slotCode?: string | null;
  /** İçerideki aracın bu otoparkta geçerli aboneliği var */
  isSubscriber?: boolean;
}

export interface AbandonedSessionDto extends Omit<SessionDto, 'slotCode' | 'isSubscriber'> {
  overdueHours: number;
}

export interface PaymentQuoteDto {
  sessionId: number;
  plate: string;
  entryTime: IsoDateTime;
  durationMinutes: number;
  amount: number;
  isPaid: boolean;
  isSubscriber?: boolean;
}

export interface CardDto {
  holderName: string | null;
  number: string | null;
  expireMonth: string | null;
  expireYear: string | null;
  cvc: string | null;
}

export interface PayRequest {
  sessionId: number | null;
  reservationId: number | null;
  card: CardDto | null;
  subscriptionId?: number | null;
}

export interface PaymentResultDto {
  paymentId: number;
  status: PaymentStatus;
  amount: number;
  message: string;
  transactionId: string | null;
}

// ---------------------------------------------------------------------------------------------
// KVKK

export interface CreatePrivacyRequest {
  fullName: string | null;
  email: string | null;
  plate: string | null;
  type: PrivacyRequestType;
  message: string | null;
}

export interface PrivacyRequestDto {
  id: number;
  fullName: string;
  email: string;
  plate: string | null;
  type: PrivacyRequestType;
  message: string | null;
  status: PrivacyRequestStatus;
  note: string | null;
  createdAt: IsoDateTime;
  resolvedAt: IsoDateTime | null;
  /** Silme talebinde silinen kayıt sayısı; silme uygulanmadıysa null */
  erasedRecords: number | null;
}

export interface UpdatePrivacyRequest {
  status: PrivacyRequestStatus;
  note: string | null;
  /** Plakasız silme talebinde başvurandan öğrenilen plaka(lar), virgülle ayrılır */
  plate: string | null;
}

// ---------------------------------------------------------------------------------------------
// Operatör

export interface ReviewItemDto {
  id: number;
  gateEventId: number;
  cameraId: string;
  gate: GateType;
  plateRead: string;
  confidence: number;
  imageBase64: string | null;
  createdAt: IsoDateTime;
  lotCode: string | null;
}

export interface ResolveReviewRequest {
  correctedPlate: string | null;
  approve: boolean;
}

export interface ManualPlateRequest {
  plate: string | null;
  lotCode: string | null;
}

export interface SlotOverrideRequest {
  occupied: boolean;
}

export interface SlotDetailDto {
  id: number;
  code: string;
  lotCode: string;
  zoneCode: string;
  zoneName: string | null;
  floor: number;
  type: SlotType;
  isOccupied: boolean;
  isReserved: boolean;
  hasViolation: boolean;
  isActive: boolean;
  updatedAt: IsoDateTime;
  sessionId: number | null;
  plate: string | null;
  entryTime: IsoDateTime | null;
  isDisabledPermit: boolean | null;
  /** Elektrikli araç şarj ünitesi var mı (Konu 1). */
  hasCharger?: boolean;
}

export interface AssignSlotRequest {
  plate: string | null;
}

export interface GateEventDto {
  id: number;
  cameraId: string;
  gate: GateType;
  plate: string;
  confidence: number;
  decision: GateDecision;
  message: string;
  isManual: boolean;
  createdAt: IsoDateTime;
  lotCode: string | null;
  isDisabledPermit: boolean;
  zoneCode: string | null;
}

/** SignalR "GateEvent" yükü (OpenAPI'de yer almaz) */
export interface GateEventBroadcastDto {
  id: number;
  cameraId: string;
  gate: GateType;
  plate: string;
  confidence: number;
  decision: GateDecision;
  message: string;
  isManual: boolean;
  createdAt: IsoDateTime;
  sessionId: number | null;
  suggestedZone: string | null;
  fee: number;
  barrierState: string;
  lotCode: string | null;
  isDisabledPermit: boolean;
  suggestedSlot: string | null;
  slotType: SlotType | null;
}

// ---------------------------------------------------------------------------------------------
// Engelli izinleri ve ihlaller

/** isValid: Approved ve süresi dolmamış */
export interface DisabledPermitDto {
  id: number;
  plate: string;
  holderName: string;
  userId: number | null;
  userEmail: string | null;
  documentNo: string | null;
  status: PermitStatus;
  validUntil: IsoDateTime | null;
  note: string | null;
  createdAt: IsoDateTime;
  reviewedAt: IsoDateTime | null;
  reviewedBy: string | null;
  isValid: boolean;
}

export interface CreatePermitRequest {
  plate: string | null;
  holderName: string | null;
  documentNo: string | null;
}

export interface AdminCreatePermitRequest extends CreatePermitRequest {
  validUntil: IsoDateTime | null;
}

export interface UpdatePermitRequest {
  status: PermitStatus | null;
  validUntil: IsoDateTime | null;
  note: string | null;
}

export interface PermitCheckDto {
  plate: string;
  valid: boolean;
  permit: DisabledPermitDto | null;
}

export interface ViolationDto {
  id: number;
  lotCode: string;
  lotName: string;
  slotCode: string;
  zoneCode: string | null;
  floor: number | null;
  detectedAt: IsoDateTime;
  resolvedAt: IsoDateTime | null;
  status: ViolationStatus;
  note: string | null;
  resolvedBy: string | null;
}

export interface ResolveViolationRequest {
  status: ViolationStatus | null;
  note: string | null;
}

/** SignalR "ViolationResolved" yükü (OpenAPI'de yer almaz) */
export interface ViolationResolvedDto {
  id: number;
  lotCode: string;
  slotCode: string;
  status: ViolationStatus;
}

// ---------------------------------------------------------------------------------------------
// Yönetici

export interface TariffRequest {
  name: string | null;
  minMinutes: number;
  maxMinutes: number;
  price: number;
  isActive: boolean | null;
}

export interface SettingsDto {
  confidenceThreshold: number;
  abandonedThresholdHours: number;
  gracePeriodMinutes: number;
  freeMinutes: number;
  dailyMaxFee: number;
  reservationHourlyPrice: number;
  dataRetentionDays: number;
  reservationSlotSelectionFee: number;
}

/** Kısmi güncelleme: gönderilmeyen (null) alanlar değişmez */
export type UpdateSettingsRequest = { [K in keyof SettingsDto]: SettingsDto[K] | null };

export interface AdminUserDto {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  isActive: boolean;
  createdAt: IsoDateTime;
}

export interface CreateUserRequest {
  fullName: string | null;
  email: string | null;
  phone: string | null;
  password: string | null;
  role: UserRole;
}

export interface UpdateUserRequest {
  fullName: string | null;
  phone: string | null;
  role: UserRole | null;
  isActive: boolean | null;
}

export interface AuditLogDto {
  id: number;
  userEmail: string | null;
  action: string;
  details: string | null;
  ipAddress: string | null;
  createdAt: IsoDateTime;
}

export interface DemoDataResultDto {
  sessions: number;
  payments: number;
  activeSessions: number;
  abandonedSessions: number;
  message: string;
}

// ---------------------------------------------------------------------------------------------
// Raporlar

export interface HourlyOccupancyDto {
  hour: number;
  entries: number;
  averageOccupancyRate: number;
}

export interface DailyOccupancyDto {
  date: IsoDate;
  entries: number;
  averageDurationMinutes: number;
  peakHour: number | null;
}

export interface OccupancyReportDto {
  from: IsoDateTime;
  to: IsoDateTime;
  totalEntries: number;
  averageDurationMinutes: number;
  hourly: HourlyOccupancyDto[];
  daily: DailyOccupancyDto[];
}

export interface RevenueSeriesDto {
  period: string;
  amount: number;
  count: number;
}

export interface RevenueByMethodDto {
  method: PaymentMethod;
  amount: number;
}

export interface RevenueReportDto {
  from: IsoDateTime;
  to: IsoDateTime;
  total: number;
  count: number;
  averagePerSession: number;
  series: RevenueSeriesDto[];
  byMethod: RevenueByMethodDto[];
}

// ---------------------------------------------------------------------------------------------
// Abonelikler

export interface SubscriptionPlanDto {
  plan: SubscriptionPlan;
  name: string;
  months: number;
  price: number;
  monthlyEquivalent: number;
  savingPercent: number;
}

/** isCurrent: onaylı ve bugün aralıkta; isExpired: onaylı ama bitişi geçmiş */
export interface SubscriptionDto {
  id: number;
  plate: string;
  holderName: string;
  phone: string | null;
  userId: number | null;
  userEmail: string | null;
  lotCode: string;
  lotName: string;
  plan: SubscriptionPlan;
  price: number;
  status: SubscriptionStatus;
  startDate: IsoDateTime;
  endDate: IsoDateTime | null;
  note: string | null;
  createdAt: IsoDateTime;
  reviewedAt: IsoDateTime | null;
  reviewedBy: string | null;
  isCurrent: boolean;
  isExpired: boolean;
  paidAt?: IsoDateTime | null;
  /** Onaylandı, ücreti henüz ödenmedi */
  awaitingPayment?: boolean;
  /** Ödenmiş abonelik iptal edilince ücretin iade anı */
  refundedAt?: IsoDateTime | null;
}

export interface CreateSubscriptionRequest {
  plate: string | null;
  lotCode: string | null;
  plan: SubscriptionPlan | null;
  holderName: string | null;
  phone: string | null;
  startDate: IsoDateTime | null;
}

export interface UpdateSubscriptionRequest {
  status: SubscriptionStatus | null;
  note: string | null;
}

export interface SubscriptionReportMonthDto {
  month: number;
  newMonthly: number;
  newYearly: number;
  revenue: number;
}

export interface SubscriptionReportDto {
  year: number;
  newMonthly: number;
  newYearly: number;
  revenue: number;
  activeNow: number;
  activeMonthly: number;
  activeYearly: number;
  pending: number;
  expiringSoon: number;
  months: SubscriptionReportMonthDto[];
}
