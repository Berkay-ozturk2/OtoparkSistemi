import { useEffect, useMemo, useRef } from 'react';

const EMPTY = new Set();

/**
 * Bir listenin daha önce görülmemiş (yeni gelen) öğelerinin anahtarlarını verir.
 * İlk veri yüklemesinde ve resetKey değişince boş küme döner, yani mevcut kayıtlar vurgulanmaz.
 * Görüntüleme sırasında ref değiştirilmez; görülenler effect içinde kaydedilir.
 * Satır bileşeni değeri ilk mount'ta useState ile dondurmalıdır (vurgu yarıda kesilmesin).
 *   const fresh = useNewKeys(events, (e) => e.id, lotCode);
 */
export default function useNewKeys(items, getKey, resetKey) {
  const seen = useRef(null);
  const reset = useRef(resetKey);
  const staleItems = useRef(null); // sıfırlama anındaki (önceki bağlama ait) liste
  const baseline = Object.is(reset.current, resetKey) ? seen.current : null;

  const fresh = useMemo(() => {
    if (!baseline) return EMPTY;
    const out = new Set();
    (items || []).forEach((it) => {
      const k = getKey(it);
      if (k != null && !baseline.has(k)) out.add(k);
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, baseline]);

  useEffect(() => {
    if (!Object.is(reset.current, resetKey)) {
      seen.current = null;
      reset.current = resetKey;
      staleItems.current = items;
    }
    if (items === staleItems.current) return; // eski bağlamın verisi taban olmaz
    staleItems.current = null;
    const keys = (items || []).map(getKey).filter((k) => k != null);
    if (keys.length) seen.current = new Set([...(seen.current || []), ...keys]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, resetKey]);

  return fresh;
}
