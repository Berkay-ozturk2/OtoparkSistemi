import { useEffect, useState } from 'react';

/** Şimdiki zaman (ms); verilen aralıkla yenilenir — "x dk önce" ve süre dolumu hesapları için */
export default function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(t);
  }, [intervalMs]);
  return now;
}
