// Derleme anı sözleşme denetimi: elle yazılmış domain.ts ↔ backend'den üretilen api.generated.ts.
//
// Her DTO için:
//   1. domain'de olup backend'de olmayan alan  → hata ("domain-only fields")
//   2. backend'de olup domain'de olmayan alan  → hata ("backend-only fields")
//   3. alan türleri uyuşmuyor                  → hata ("type mismatch")
// Enum'lar iki yönde birebir karşılaştırılır.
//
// Swashbuckle her alanı isteğe bağlı ve (enum referansları hariç) nullable üretir; bu yüzden domain türü,
// üretilen şemanın "gevşetilmiş" (her alan ?: T | null) hâline atanabiliyor mu diye bakılır.
//
// Akış: backend DTO değişir → `npm run gen:api-types` → `npm run typecheck` burada kırılır → domain.ts güncellenir.
// Bu dosya hiçbir şey dışa aktarmaz ve pakete girmez (yalnızca tür).

import type { components } from './api.generated';
import type * as D from './domain';

type S = components['schemas'];

type DeepLoose<T> = T extends readonly (infer U)[]
  ? DeepLoose<U>[]
  : T extends object
    ? { [K in keyof T]?: DeepLoose<T[K]> | null }
    : T;

type Check<Dom, Gen> = [Exclude<keyof Dom, keyof Gen>] extends [never]
  ? [Exclude<keyof Gen, keyof Dom>] extends [never]
    ? Dom extends DeepLoose<Gen>
      ? true
      : { error: 'type mismatch'; domain: Dom; backend: Gen }
    : { error: 'backend-only fields (domain.ts güncellenmeli)'; fields: Exclude<keyof Gen, keyof Dom> }
  : { error: 'domain-only fields (backend sözleşmesinde yok)'; fields: Exclude<keyof Dom, keyof Gen> };

type Equal<A, B> = [A] extends [B]
  ? [B] extends [A]
    ? true
    : { error: 'enum mismatch'; domain: A; backend: B }
  : { error: 'enum mismatch'; domain: A; backend: B };

type Assert<T extends true> = T;

export type EnumContract = [
  Assert<Equal<D.UserRole, S['UserRole']>>,
  Assert<Equal<D.GateType, S['GateType']>>,
  Assert<Equal<D.GateDecision, S['GateDecision']>>,
  Assert<Equal<D.SessionStatus, S['SessionStatus']>>,
  Assert<Equal<D.ReservationStatus, S['ReservationStatus']>>,
  Assert<Equal<D.PaymentMethod, S['PaymentMethod']>>,
  Assert<Equal<D.PaymentStatus, S['PaymentStatus']>>,
  Assert<Equal<D.PrivacyRequestType, S['PrivacyRequestType']>>,
  Assert<Equal<D.PrivacyRequestStatus, S['PrivacyRequestStatus']>>,
  Assert<Equal<D.SlotType, S['SlotType']>>,
  Assert<Equal<D.PermitStatus, S['PermitStatus']>>,
  Assert<Equal<D.ViolationStatus, S['ViolationStatus']>>,
  Assert<Equal<D.SubscriptionPlan, S['SubscriptionPlan']>>,
  Assert<Equal<D.SubscriptionStatus, S['SubscriptionStatus']>>,
];

export type DtoContract = [
  Assert<Check<D.AbandonedSessionDto, S['AbandonedSessionDto']>>,
  Assert<Check<D.AdminCreatePermitRequest, S['AdminCreatePermitRequest']>>,
  Assert<Check<D.AdminUserDto, S['AdminUserDto']>>,
  Assert<Check<D.AgentHeartbeat, S['AgentHeartbeat']>>,
  Assert<Check<D.AgentStatusDto, S['AgentStatusDto']>>,
  Assert<Check<D.AssignSlotRequest, S['AssignSlotRequest']>>,
  Assert<Check<D.AuditLogDto, S['AuditLogDto']>>,
  Assert<Check<D.CardDto, S['CardDto']>>,
  Assert<Check<D.CreatePermitRequest, S['CreatePermitRequest']>>,
  Assert<Check<D.CreatePrivacyRequest, S['CreatePrivacyRequest']>>,
  Assert<Check<D.CreateReservationRequest, S['CreateReservationRequest']>>,
  Assert<Check<D.CreateSubscriptionRequest, S['CreateSubscriptionRequest']>>,
  Assert<Check<D.CreateUserRequest, S['CreateUserRequest']>>,
  Assert<Check<D.CreateVehicleRequest, S['CreateVehicleRequest']>>,
  Assert<Check<D.DailyOccupancyDto, S['DailyOccupancyDto']>>,
  Assert<Check<D.DemoDataResultDto, S['DemoDataResultDto']>>,
  Assert<Check<D.DisabledPermitDto, S['DisabledPermitDto']>>,
  Assert<Check<D.FloorDto, S['FloorDto']>>,
  Assert<Check<D.GateDecisionResponse, S['GateDecisionResponse']>>,
  Assert<Check<D.GateEventDto, S['GateEventDto']>>,
  Assert<Check<D.HeartbeatRequest, S['HeartbeatRequest']>>,
  Assert<Check<D.HourlyOccupancyDto, S['HourlyOccupancyDto']>>,
  Assert<Check<D.LayoutZoneDto, S['LayoutZoneDto']>>,
  Assert<Check<D.LocateDto, S['LocateDto']>>,
  Assert<Check<D.LoginRequest, S['SessionLoginRequest']>>,
  Assert<Check<D.LoginResponse, S['LoginResponse']>>,
  Assert<Check<D.LotLayoutDto, S['LotLayoutDto']>>,
  Assert<Check<D.LotSummaryDto, S['LotSummaryDto']>>,
  Assert<Check<D.ManualPlateRequest, S['ManualPlateRequest']>>,
  Assert<Check<D.MapDecorDto, S['MapDecorDto']>>,
  Assert<Check<D.OccupancyReportDto, S['OccupancyReportDto']>>,
  Assert<Check<D.OccupancyRequest, S['OccupancyRequest']>>,
  Assert<Check<D.OccupancySlotRequest, S['OccupancySlotRequest']>>,
  Assert<Check<D.ParkingLotDto, S['ParkingLotDto']>>,
  Assert<Check<D.PayRequest, S['PayRequest']>>,
  Assert<Check<D.PaymentQuoteDto, S['PaymentQuoteDto']>>,
  Assert<Check<D.PaymentResultDto, S['PaymentResultDto']>>,
  Assert<Check<D.PermitCheckDto, S['PermitCheckDto']>>,
  Assert<Check<D.PlateEventRequest, S['PlateEventRequest']>>,
  Assert<Check<D.PrivacyRequestDto, S['PrivacyRequestDto']>>,
  Assert<Check<D.RecommendationDto, S['RecommendationDto']>>,
  Assert<Check<D.RegisterRequest, S['RegisterRequest']>>,
  Assert<Check<D.ReservationDto, S['ReservationDto']>>,
  Assert<Check<D.ReservationQuoteDto, S['ReservationQuoteDto']>>,
  Assert<Check<D.ReservationQuoteRequest, S['ReservationQuoteRequest']>>,
  Assert<Check<D.ReservationSlotOptionDto, S['ReservationSlotOptionDto']>>,
  Assert<Check<D.ResolveReviewRequest, S['ResolveReviewRequest']>>,
  Assert<Check<D.ResolveViolationRequest, S['ResolveViolationRequest']>>,
  Assert<Check<D.RevenueByMethodDto, S['RevenueByMethodDto']>>,
  Assert<Check<D.RevenueReportDto, S['RevenueReportDto']>>,
  Assert<Check<D.RevenueSeriesDto, S['RevenueSeriesDto']>>,
  Assert<Check<D.ReviewItemDto, S['ReviewItemDto']>>,
  Assert<Check<D.SessionDto, S['SessionDto']>>,
  Assert<Check<D.SettingsDto, S['SettingsDto']>>,
  Assert<Check<D.SlotDetailDto, S['SlotDetailDto']>>,
  Assert<Check<D.SlotDto, S['SlotDto']>>,
  Assert<Check<D.SlotOverrideRequest, S['SlotOverrideRequest']>>,
  Assert<Check<D.SubscriptionDto, S['SubscriptionDto']>>,
  Assert<Check<D.SubscriptionPlanDto, S['SubscriptionPlanDto']>>,
  Assert<Check<D.SubscriptionReportDto, S['SubscriptionReportDto']>>,
  Assert<Check<D.SubscriptionReportMonthDto, S['SubscriptionReportMonthDto']>>,
  Assert<Check<D.SummaryDto, S['SummaryDto']>>,
  Assert<Check<D.TariffDto, S['TariffDto']>>,
  Assert<Check<D.TariffRequest, S['TariffRequest']>>,
  Assert<Check<D.UpdateLotRequest, S['UpdateLotRequest']>>,
  Assert<Check<D.UpdatePermitRequest, S['UpdatePermitRequest']>>,
  Assert<Check<D.UpdatePrivacyRequest, S['UpdatePrivacyRequest']>>,
  Assert<Check<D.UpdateSettingsRequest, S['UpdateSettingsRequest']>>,
  Assert<Check<D.UpdateSlotRequest, S['UpdateSlotRequest']>>,
  Assert<Check<D.UpdateSubscriptionRequest, S['UpdateSubscriptionRequest']>>,
  Assert<Check<D.UpdateUserRequest, S['UpdateUserRequest']>>,
  Assert<Check<D.UserDto, S['UserDto']>>,
  Assert<Check<D.VehicleDto, S['VehicleDto']>>,
  Assert<Check<D.VehicleOwnerDto, S['VehicleOwnerDto']>>,
  Assert<Check<D.ViolationDto, S['ViolationDto']>>,
  Assert<Check<D.ZoneDto, S['ZoneDto']>>,
];
