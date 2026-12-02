import { useEffect, useRef } from 'react';
import { CONNECTION_RESTORED_EVENT } from '../api/client';

/**
 * Sunucuya (REST) yeniden ulaşıldığında fn'i çağırır — aktif görünümü tazelemek için.
 * Art arda gelen sinyaller (REST geri geldi + hub yeniden bağlandı) tek çağrıya indirilir.
 *
 * @param {() => void} fn
 * @param {{ source?: 'api'|'vision', delay?: number, enabled?: boolean }} [options]
 * @returns {() => void} aynı birleştirme kuyruğundan geçen elle tetikleyici (ör. hub onReconnected için)
 */
export default function useConnectionRestored(fn, { source = 'api', delay = 400, enabled = true } = {}) {
  const fnRef = useRef(fn);
  fnRef.current = fn;
  const timer = useRef(null);

  const trigger = useRef(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      timer.current = null;
      fnRef.current?.();
    }, delay);
  }).current;

  useEffect(() => {
    if (!enabled) return undefined;
    const onRestored = (e) => {
      if ((e.detail?.source || 'api') === source) trigger();
    };
    window.addEventListener(CONNECTION_RESTORED_EVENT, onRestored);
    return () => {
      window.removeEventListener(CONNECTION_RESTORED_EVENT, onRestored);
      if (timer.current) clearTimeout(timer.current);
    };
  }, [source, enabled, trigger]);

  return trigger;
}
