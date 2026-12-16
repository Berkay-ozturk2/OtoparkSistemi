// Son geçiş olayları akışı yardımcıları (React'siz, saf fonksiyonlar).

/** Akış filtreleri (Canlı İzleme) */
export const GATE_FEED_FILTERS = [
  { value: 'all', label: 'Tümü' },
  { value: 'Entry', label: 'Giriş' },
  { value: 'Exit', label: 'Çıkış' },
  { value: 'Denied', label: 'Reddedilen' },
  { value: 'PendingReview', label: 'Onay bekleyen' },
];

/** Olayı filtreye göre süzer: kapı (Entry/Exit) ya da karar (Denied/PendingReview) */
export function matchesGateFilter(ev, filter) {
  if (!filter || filter === 'all') return true;
  if (filter === 'Entry' || filter === 'Exit') return (ev?.gate === 'Exit' ? 'Exit' : 'Entry') === filter;
  return ev?.decision === filter;
}

const sameKind = (a, b) =>
  a.gate === b.gate &&
  a.decision === b.decision &&
  (a.message || '') === (b.message || '') &&
  String(a.lotCode || '').toUpperCase() === String(b.lotCode || '').toUpperCase();

/**
 * Art arda gelen aynı türden olayları (aynı kapı, karar ve mesaj) tek satırda toplar.
 * Olaylar yeniden eskiye sıralıdır; her grup en yeni olayı taşır: { ev, repeat, oldest }
 *  repeat : gruptaki olay sayısı (1 = tekrar yok)
 *  oldest : gruptaki en eski olayın zamanı (createdAt)
 * İzin verilen geçişler (Allowed) farklı araçlar olduğundan hiç toplanmaz.
 */
export function collapseGateEvents(events) {
  const out = [];
  (Array.isArray(events) ? events : []).forEach((ev) => {
    const last = out[out.length - 1];
    if (last && ev.decision !== 'Allowed' && sameKind(last.ev, ev)) {
      last.repeat += 1;
      last.oldest = ev.createdAt;
    } else {
      out.push({ ev, repeat: 1, oldest: ev.createdAt });
    }
  });
  return out;
}
