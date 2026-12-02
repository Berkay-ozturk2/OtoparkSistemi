// Olay verisini otoparka göre süzme ve cep birleştirme (hook'lar ve sorgu eşitlemesi ortak kullanır)

export const DEFAULT_LOT_CODE = 'GAZI';

/** Olay verisi seçili otoparka mı ait? (lotCode yoksa eski sürüm backend → varsayılan otopark kabul edilir) */
export function belongsToLot(item, lotCode, defaultLot = DEFAULT_LOT_CODE) {
  if (!item) return false;
  return (item.lotCode || defaultLot) === lotCode;
}

/** Değişen cepleri mevcut listeye işler (cep kodu otopark içinde benzersizdir) */
export function mergeSlots(current, changed) {
  if (!Array.isArray(current) || !Array.isArray(changed) || changed.length === 0) return current;
  const map = new Map(current.map((s) => [s.code, s]));
  let touched = false;
  changed.forEach((c) => {
    if (!c || !c.code) return;
    const prev = map.get(c.code);
    if (!prev) return; // bu otoparkta olmayan cep
    touched = true;
    map.set(c.code, { ...prev, ...c, _flash: Date.now() });
  });
  return touched ? Array.from(map.values()) : current;
}
