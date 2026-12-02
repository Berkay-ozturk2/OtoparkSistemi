/** Ajan/servis durum metni → Bootstrap renk varyantı */
export function statusVariant(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'running' || s === 'ok') return 'success';
  if (s === 'error' || s === 'failed') return 'danger';
  if (s === 'stopped' || s === 'idle' || s === 'disabled') return 'secondary';
  return 'warning';
}

export function isRunning(agent) {
  return String(agent?.status || '').toLowerCase() === 'running';
}

export function floorLabel(floor) {
  if (floor == null || floor === 0) return 'Zemin';
  return floor < 0 ? `B${-floor} (Kat ${floor})` : `Kat ${floor}`;
}

/** /agents yanıtı dizi ya da { agents: [] } olabilir */
export function toAgentList(a) {
  return Array.isArray(a) ? a : Array.isArray(a?.agents) ? a.agents : [];
}

/** Krokileri otoparka göre gruplar (sıra korunur) */
export function groupLayoutsByLot(layouts) {
  const groups = [];
  layouts.forEach((l) => {
    let g = groups.find((x) => x.lot === l.lotCode);
    if (!g) {
      g = { lot: l.lotCode, items: [] };
      groups.push(g);
    }
    g.items.push(l);
  });
  return groups;
}

export function formatElapsed(ms) {
  return ms != null ? `${Math.round(ms)} ms` : '—';
}
