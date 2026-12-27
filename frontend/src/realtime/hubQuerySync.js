// SignalR olaylarını React Query önbelleğine işler.
//
// useParkingHub her olayı, sayfanın kendi işleyicisinden ÖNCE buradan geçirir; böylece hangi sayfa
// açık olursa olsun ilgili sorgular güncel kalır. Aynı anda birden çok hub bağlantısı olabildiği için
// (Navbar + sayfa) tüm işlemler tekrar uygulanmaya dayanıklıdır: listeye ekleme kimliğe göre
// tekilleştirilir, geçersiz kılmalar kısa süre birleştirilir.

import { queryKeys } from '../hooks/queries/keys';
import { DEFAULT_LOT_CODE, belongsToLot, mergeSlots } from './lotEvents';

/** Canlı akışta bir olay listesinin büyüyebileceği üst sınır */
export const MAX_LIVE_EVENTS = 60;

const DERIVED_DELAY_MS = 800; // bölge boş sayıları + öneri (eskiden useParkingLive.refreshDerived)
const LOTS_DELAY_MS = 2000; // otopark seçicideki boş yer rozetleri (eskiden reloadLots zamanlayıcısı)
const SUMMARY_LISTS_DELAY_MS = 1500; // yönetim paneli / aktif oturum sayıları

const timers = new Map();

/** Aynı anahtar için art arda gelen geçersiz kılmaları tek isteğe indirir */
function invalidateSoon(queryClient, queryKey, delay) {
  const id = JSON.stringify(queryKey);
  if (timers.has(id)) clearTimeout(timers.get(id));
  timers.set(
    id,
    setTimeout(() => {
      timers.delete(id);
      queryClient.invalidateQueries({ queryKey });
    }, delay),
  );
}

const lotOf = (item) => item?.lotCode || DEFAULT_LOT_CODE;

/** Sorgu anahtarındaki { lot } süzgeci bu olaya uyuyor mu? (lot verilmemiş sorgu = tüm otoparklar) */
const keyMatchesLot = (key, item) => {
  const params = key[2];
  const lot = params && typeof params === 'object' ? params.lot : params;
  return !lot || belongsToLot(item, lot);
};

/** Kroki önbelleğindeki tek bir cebe yama uygular */
function patchLayoutSlot(queryClient, lotCode, slotCode, patch) {
  queryClient.setQueryData(queryKeys.parking.layout(lotCode), (old) =>
    old && Array.isArray(old.slots)
      ? { ...old, slots: old.slots.map((s) => (s.code === slotCode ? { ...s, ...patch } : s)) }
      : old,
  );
}

// ---------------------------------------------------------------------------------------------
// Olay işleyicileri (dışa aktarılır: sayfalar REST yanıtından sonra aynı güncellemeyi uygulayabilir)

export function applySlotsUpdated(queryClient, changed) {
  if (!Array.isArray(changed) || changed.length === 0) return;
  const byLot = new Map();
  changed.forEach((c) => {
    if (!c || !c.code) return;
    const lot = lotOf(c);
    if (!byLot.has(lot)) byLot.set(lot, []);
    byLot.get(lot).push(c);
  });
  byLot.forEach((items, lot) => {
    queryClient.setQueryData(queryKeys.parking.layout(lot), (old) => {
      if (!old || !Array.isArray(old.slots)) return old;
      const slots = mergeSlots(old.slots, items);
      return slots === old.slots ? old : { ...old, slots };
    });
    queryClient.setQueryData(queryKeys.parking.slots(lot), (old) => (Array.isArray(old) ? mergeSlots(old, items) : old));
    invalidateSoon(queryClient, queryKeys.parking.zones(lot), DERIVED_DELAY_MS);
    invalidateSoon(queryClient, queryKeys.parking.recommendation(lot), DERIVED_DELAY_MS);
  });
}

export function applySummaryUpdated(queryClient, summary) {
  if (!summary || typeof summary !== 'object') return;
  queryClient.setQueryData(queryKeys.parking.summary(lotOf(summary)), summary);
  invalidateSoon(queryClient, queryKeys.parking.lots(), LOTS_DELAY_MS);
}

export function applyGateEvent(queryClient, ev) {
  if (!ev) return;
  queryClient.getQueriesData({ queryKey: queryKeys.operator.gateEventsAll }).forEach(([key, list]) => {
    if (!Array.isArray(list) || !keyMatchesLot(key, ev)) return;
    if (ev.id != null && list.some((e) => e.id === ev.id)) return; // başka bağlantı zaten ekledi
    const cap = Math.max(Number(key[2]?.limit) || 0, MAX_LIVE_EVENTS);
    const item = { ...ev, _new: true, _key: `${ev.id ?? 'x'}-${Date.now()}` };
    queryClient.setQueryData(key, [item, ...list].slice(0, cap));
  });
  // Giriş/çıkış oturum sayısını ve paneldeki gelir/aktif oturum özetini değiştirir
  invalidateSoon(queryClient, queryKeys.operator.activeSessionsAll, SUMMARY_LISTS_DELAY_MS);
  // Rezervasyonlu araç girince/çıkınca rezervasyonun durumu da değişir
  invalidateSoon(queryClient, queryKeys.operator.reservationsAll, SUMMARY_LISTS_DELAY_MS);
  invalidateSoon(queryClient, queryKeys.admin.dashboardAll, SUMMARY_LISTS_DELAY_MS);
}

export function applyReviewQueueChanged(queryClient) {
  invalidateSoon(queryClient, queryKeys.operator.reviewQueueAll, 300);
  invalidateSoon(queryClient, queryKeys.admin.dashboardAll, SUMMARY_LISTS_DELAY_MS);
}

export function applyAgentsUpdated(queryClient, data) {
  if (data == null) return;
  queryClient.setQueryData(queryKeys.operator.agents(), data);
}

export function applyViolationDetected(queryClient, v) {
  if (!v) return;
  queryClient.getQueriesData({ queryKey: queryKeys.operator.violationsAll }).forEach(([key, list]) => {
    if (!Array.isArray(list)) return;
    const status = key[2]?.status;
    if (status && status !== 'Open') return;
    if (!keyMatchesLot(key, v)) return;
    if (list.some((x) => x.id === v.id)) return;
    queryClient.setQueryData(key, [{ ...v, _new: true }, ...list]);
  });
  if (v.slotCode) patchLayoutSlot(queryClient, lotOf(v), v.slotCode, { hasViolation: true, _flash: Date.now() });
  invalidateSoon(queryClient, queryKeys.admin.dashboardAll, SUMMARY_LISTS_DELAY_MS);
}

export function applyViolationResolved(queryClient, v) {
  if (!v) return;
  queryClient.getQueriesData({ queryKey: queryKeys.operator.violationsAll }).forEach(([key, list]) => {
    if (!Array.isArray(list)) return;
    const status = key[2]?.status;
    if (status === 'Open') {
      if (list.some((x) => x.id === v.id)) queryClient.setQueryData(key, list.filter((x) => x.id !== v.id));
    } else {
      // "tümü" / kapalı listeleri: yeni durum sunucudan gelsin
      invalidateSoon(queryClient, key, 300);
    }
  });
  if (v.slotCode) patchLayoutSlot(queryClient, lotOf(v), v.slotCode, { hasViolation: false });
  invalidateSoon(queryClient, queryKeys.admin.dashboardAll, SUMMARY_LISTS_DELAY_MS);
}

export function applyPermitsChanged(queryClient) {
  invalidateSoon(queryClient, queryKeys.admin.permitsAll, 300);
  invalidateSoon(queryClient, queryKeys.driver.permits(), 300);
  invalidateSoon(queryClient, queryKeys.admin.dashboardAll, SUMMARY_LISTS_DELAY_MS);
}

const APPLIERS = {
  SlotsUpdated: applySlotsUpdated,
  SummaryUpdated: applySummaryUpdated,
  GateEvent: applyGateEvent,
  ReviewQueueChanged: applyReviewQueueChanged,
  AgentsUpdated: applyAgentsUpdated,
  ViolationDetected: applyViolationDetected,
  ViolationResolved: applyViolationResolved,
  PermitsChanged: applyPermitsChanged,
};

/** useParkingHub her olayda çağırır */
export function applyHubEvent(queryClient, eventName, payload) {
  const fn = APPLIERS[eventName];
  if (!fn || !queryClient) return;
  try {
    fn(queryClient, payload);
  } catch (err) {
    console.error(`[SignalR] ${eventName} önbellek eşitlemesinde hata`, err);
  }
}
