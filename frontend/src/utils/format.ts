// Biçimlendirme yardımcıları (tr-TR)

import type {
  GateDecision,
  GateType,
  PaymentMethod,
  PermitStatus,
  PrivacyRequestStatus,
  PrivacyRequestType,
  ReservationStatus,
  SessionStatus,
  SlotType,
  SubscriptionPlan,
  SubscriptionStatus,
  UserRole,
  ViolationStatus,
} from '../types/domain';

/** Sayıya çevrilebilen değer (API alanı null/undefined olabilir) */
type Numeric = number | string | null | undefined;
/** Date ya da tarih dizesi / zaman damgası */
type DateLike = Date | string | number | null | undefined;

/** Bootstrap renk varyantı (badge / alert / text-bg-*) */
export type Variant = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'dark' | 'light';

export interface StatusInfo {
  label: string;
  variant: Variant;
}

export interface StatusInfoWithIcon extends StatusInfo {
  /** bootstrap-icons sınıfı (ör. "bi-check-circle-fill") */
  icon: string;
}

/** Bilinmeyen anahtarlar da sorulabilir (eski backend / ham string): string kabul edilir */
type Key<T extends string> = T | (string & {}) | null | undefined;

const currencyFmt = new Intl.NumberFormat('tr-TR', {
  style: 'currency',
  currency: 'TRY',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFmt = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 1 });

/** 45.5 → "₺45,50" */
export function formatCurrency(value: Numeric): string {
  const n = Number(value);
  if (value === null || value === undefined || Number.isNaN(n)) return '—';
  return currencyFmt.format(n);
}

export function formatNumber(value: Numeric, digits = 1): string {
  const n = Number(value);
  if (value === null || value === undefined || Number.isNaN(n)) return '—';
  if (digits === 1) return numberFmt.format(n);
  return new Intl.NumberFormat('tr-TR', { maximumFractionDigits: digits }).format(n);
}

/** 0.625 → "%62,5" */
export function formatPercent(rate: Numeric, digits = 0): string {
  const n = Number(rate);
  if (rate === null || rate === undefined || Number.isNaN(n)) return '—';
  return new Intl.NumberFormat('tr-TR', {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  }).format(n);
}

function toDate(value: DateLike): Date | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** "25.11.2026 11:30" */
export function formatDateTime(value: DateLike): string {
  const d = toDate(value);
  if (!d) return '—';
  return d.toLocaleString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** "25.11.2026" — "2026-11-20" gibi yalnız tarih dizeleri yerel tarih olarak yorumlanır */
export function formatDate(value: DateLike): string {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [y, m, d] = value.split('-');
    return `${d}.${m}.${y}`;
  }
  const d = toDate(value);
  if (!d) return '—';
  return d.toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

/** "11:30:05" */
export function formatTime(value: DateLike, withSeconds = false): string {
  const d = toDate(value);
  if (!d) return '—';
  return d.toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    ...(withSeconds ? { second: '2-digit' } : {}),
  });
}

/** 135 → "2 sa 15 dk"; 1500 → "1 gün 1 sa" */
export function formatDuration(minutes: Numeric): string {
  const total = Math.max(0, Math.round(Number(minutes) || 0));
  if (total < 1) return '0 dk';
  const days = Math.floor(total / 1440);
  const hours = Math.floor((total % 1440) / 60);
  const mins = total % 60;
  const parts: string[] = [];
  if (days) parts.push(`${days} gün`);
  if (hours) parts.push(`${hours} sa`);
  if (mins && !days) parts.push(`${mins} dk`);
  return parts.join(' ') || '0 dk';
}

/** Başlangıçtan bu yana geçen dakika */
export function minutesSince(value: DateLike, now: number = Date.now()): number {
  const d = toDate(value);
  if (!d) return 0;
  return Math.max(0, Math.floor((now - d.getTime()) / 60000));
}

/** "3 dk önce" */
export function timeAgo(value: DateLike, now: number = Date.now()): string {
  const d = toDate(value);
  if (!d) return '';
  const sec = Math.max(0, Math.floor((now - d.getTime()) / 1000));
  if (sec < 10) return 'az önce';
  if (sec < 60) return `${sec} sn önce`;
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min} dk önce`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} sa önce`;
  return `${Math.floor(h / 24)} gün önce`;
}

/** 9 → "09:00" */
export function formatHour(hour: number | string): string {
  return `${String(hour).padStart(2, '0')}:00`;
}

// ---- Tarih girdileri ----

const pad = (n: number): string => String(n).padStart(2, '0');

/** Date → "YYYY-MM-DD" (yerel) */
export function toDateInput(date: DateLike = new Date()): string {
  const d = toDate(date) || new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Date → "YYYY-MM-DDTHH:mm" (datetime-local girdisi, yerel) */
export function toDateTimeInput(date: DateLike = new Date()): string {
  const d = toDate(date) || new Date();
  return `${toDateInput(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** datetime-local değeri → ISO-8601 UTC ("2026-11-25T08:30:00.000Z") */
export function fromDateTimeInput(value: DateLike): string | null {
  const d = toDate(value);
  return d ? d.toISOString() : null;
}

export function addDays(date: DateLike, days: number): Date {
  const d = new Date(toDate(date) || new Date());
  d.setDate(d.getDate() + days);
  return d;
}

/** Bir sonraki yuvarlak saat + offset saat */
export function nextRoundHour(offsetHours = 1): Date {
  const d = new Date();
  d.setMinutes(0, 0, 0);
  d.setHours(d.getHours() + offsetHours);
  return d;
}

// ---- Etiketler ----

/** Sözlükte arar; anahtar bilinmiyorsa undefined (eski davranış: || ile varsayılana düşülür) */
function lookup<T>(map: Record<string, T>, key: string | null | undefined): T | undefined {
  return key ? map[key] : undefined;
}

export const ROLE_LABELS: Record<UserRole, string> = {
  Admin: 'Yönetici',
  Operator: 'Otopark Görevlisi',
  Driver: 'Sürücü',
};
export const roleLabel = (r: Key<UserRole>): string => lookup(ROLE_LABELS, r) || r || '—';

export const GATE_LABELS: Record<GateType, string> = { Entry: 'Giriş', Exit: 'Çıkış' };
export const gateLabel = (g: Key<GateType>): string => lookup(GATE_LABELS, g) || g || '—';

export const DECISION_INFO: Record<GateDecision, StatusInfoWithIcon> = {
  Allowed: { label: 'İzin Verildi', variant: 'success', icon: 'bi-check-circle-fill' },
  Denied: { label: 'Reddedildi', variant: 'danger', icon: 'bi-x-octagon-fill' },
  PendingReview: { label: 'Onay Bekliyor', variant: 'warning', icon: 'bi-hourglass-split' },
};
export const decisionInfo = (d: Key<GateDecision>): StatusInfoWithIcon =>
  lookup(DECISION_INFO, d) || { label: d || '—', variant: 'secondary', icon: 'bi-question-circle' };

export const RESERVATION_STATUS: Record<ReservationStatus, StatusInfo> = {
  PendingPayment: { label: 'Ödeme Bekliyor', variant: 'warning' },
  Confirmed: { label: 'Onaylandı', variant: 'success' },
  CheckedIn: { label: 'Giriş Yapıldı', variant: 'info' },
  Completed: { label: 'Tamamlandı', variant: 'secondary' },
  Cancelled: { label: 'İptal Edildi', variant: 'dark' },
  Expired: { label: 'Süresi Doldu', variant: 'danger' },
};
export const reservationStatus = (s: Key<ReservationStatus>): StatusInfo =>
  lookup(RESERVATION_STATUS, s) || { label: s || '—', variant: 'secondary' };

export const SESSION_STATUS: Record<SessionStatus, StatusInfo> = {
  Active: { label: 'İçeride', variant: 'primary' },
  Completed: { label: 'Tamamlandı', variant: 'secondary' },
};
export const sessionStatus = (s: Key<SessionStatus>): StatusInfo =>
  lookup(SESSION_STATUS, s) || { label: s || '—', variant: 'secondary' };

// Online / Reservation backend enum'unda yok ama eski kayıtlarda/raporlarda görülebilir; etiket korunur
export const PAYMENT_METHOD_LABELS: Record<PaymentMethod | 'Online' | 'Reservation', string> = {
  Card: 'Kredi/Banka Kartı',
  Cash: 'Nakit',
  Online: 'Çevrimiçi',
  Reservation: 'Rezervasyon',
};
export const paymentMethodLabel = (m: Key<PaymentMethod>): string => lookup(PAYMENT_METHOD_LABELS, m) || m || '—';

export const PRIVACY_TYPE_LABELS: Record<PrivacyRequestType, string> = {
  Info: 'Bilgi Talebi',
  Delete: 'Silme Talebi',
  Objection: 'İtiraz',
};
export const privacyTypeLabel = (t: Key<PrivacyRequestType>): string => lookup(PRIVACY_TYPE_LABELS, t) || t || '—';

export const PRIVACY_STATUS: Record<PrivacyRequestStatus, StatusInfo> = {
  Open: { label: 'Açık', variant: 'warning' },
  Resolved: { label: 'Sonuçlandı', variant: 'success' },
  Rejected: { label: 'Reddedildi', variant: 'danger' },
};
export const privacyStatus = (s: Key<PrivacyRequestStatus>): StatusInfo =>
  lookup(PRIVACY_STATUS, s) || { label: s || '—', variant: 'secondary' };

// ---- Engelli izni / ihlal (sözleşme bölüm 11) ----
export const PERMIT_STATUS: Record<PermitStatus, StatusInfoWithIcon> = {
  Pending: { label: 'Onay Bekliyor', variant: 'warning', icon: 'bi-hourglass-split' },
  Approved: { label: 'Onaylı', variant: 'success', icon: 'bi-patch-check-fill' },
  Rejected: { label: 'Reddedildi', variant: 'danger', icon: 'bi-x-circle-fill' },
  Revoked: { label: 'İptal Edildi', variant: 'dark', icon: 'bi-slash-circle' },
};
export const permitStatus = (s: Key<PermitStatus>): StatusInfoWithIcon =>
  lookup(PERMIT_STATUS, s) || { label: s || '—', variant: 'secondary', icon: 'bi-question-circle' };

/** İzin şu anda geçerli mi? (Approved ve validUntil boş ya da gelecekte) */
export function isPermitValid(
  permit: { status?: string | null; validUntil?: string | null } | null | undefined,
  now: number = Date.now(),
): boolean {
  if (!permit || permit.status !== 'Approved') return false;
  if (!permit.validUntil) return true;
  const t = new Date(permit.validUntil).getTime();
  return Number.isNaN(t) ? true : t > now;
}

export const VIOLATION_STATUS: Record<ViolationStatus, StatusInfoWithIcon> = {
  Open: { label: 'Açık', variant: 'danger', icon: 'bi-exclamation-triangle-fill' },
  Resolved: { label: 'Çözüldü', variant: 'success', icon: 'bi-check-circle-fill' },
  FalseAlarm: { label: 'Yanlış Alarm', variant: 'secondary', icon: 'bi-bell-slash' },
};
export const violationStatus = (s: Key<ViolationStatus>): StatusInfoWithIcon =>
  lookup(VIOLATION_STATUS, s) || { label: s || '—', variant: 'secondary', icon: 'bi-question-circle' };

export const SLOT_TYPE_LABELS: Record<SlotType, string> = { Standard: 'Standart', Disabled: 'Engelli' };
export const slotTypeLabel = (t: Key<SlotType>): string => lookup(SLOT_TYPE_LABELS, t) || 'Standart';

/** Görüntü verisini <img src> için hazırlar (ham base64 veya data URL) */
export function toImageSrc(base64: string | null | undefined, mime = 'image/jpeg'): string | null {
  if (!base64) return null;
  if (base64.startsWith('data:')) return base64;
  return `data:${mime};base64,${base64}`;
}

// ---------- Abonelik ----------
export const PLAN_LABELS: Record<SubscriptionPlan, string> = { Monthly: 'Aylık', Yearly: 'Yıllık' };
export const planLabel = (p: Key<SubscriptionPlan>): string => lookup(PLAN_LABELS, p) || p || '—';

const SUBSCRIPTION_STATUS: Record<Exclude<SubscriptionStatus, 'Active'>, StatusInfoWithIcon> = {
  Pending: { label: 'Değerlendiriliyor', variant: 'warning', icon: 'bi-hourglass-split' },
  Rejected: { label: 'Reddedildi', variant: 'danger', icon: 'bi-x-circle-fill' },
  Cancelled: { label: 'İptal edildi', variant: 'secondary', icon: 'bi-slash-circle' },
};

/** Abonelik durumu: onaylı ama süresi dolmuşsa "Sona erdi", ücreti ödenmediyse "Ödeme bekliyor", başlamadıysa "Başlayacak". */
export function subscriptionStatus(
  s: { status: Key<SubscriptionStatus>; isExpired?: boolean; isCurrent?: boolean; awaitingPayment?: boolean; refundedAt?: string | null } | null | undefined,
): StatusInfoWithIcon {
  if (!s) return { label: '—', variant: 'secondary', icon: 'bi-question-circle' };
  if (s.status === 'Active') {
    if (s.isExpired) return { label: 'Sona erdi', variant: 'secondary', icon: 'bi-hourglass-bottom' };
    if (s.awaitingPayment) return { label: 'Ödeme bekliyor', variant: 'warning', icon: 'bi-credit-card' };
    if (!s.isCurrent) return { label: 'Başlayacak', variant: 'info', icon: 'bi-calendar-event' };
    return { label: 'Aktif', variant: 'success', icon: 'bi-check-circle-fill' };
  }
  if (s.refundedAt) return { label: 'İptal, iade edildi', variant: 'secondary', icon: 'bi-arrow-counterclockwise' };
  return (
    lookup(SUBSCRIPTION_STATUS, s.status) || { label: s.status ?? '', variant: 'secondary', icon: 'bi-question-circle' }
  );
}

/** Kat adı: önce otoparkın kendi kat adları (ör. "B1 (Kat -1)"), yoksa 0 → "Zemin". Kat bilinmiyorsa boş metin. */
export function floorLabel(floor: number | null | undefined, floors?: { floor: number; name: string }[] | null): string {
  if (floor == null) return '';
  const named = floors?.find((f) => Number(f.floor) === Number(floor))?.name;
  return named || (Number(floor) === 0 ? 'Zemin' : `Kat ${floor}`);
}

/** Kalan gün (bitiş tarihi yoksa null). */
export function daysUntil(value: DateLike, now: number = Date.now()): number | null {
  if (!value) return null;
  return Math.ceil((new Date(value).getTime() - now) / 86400000);
}
