import { useEffect, useMemo, useRef } from 'react';
import { postGuidance } from '../api/mobility';
import { useLotForecast, useLotForecasts } from './queries/mobility';
import { bestLot, estimateEtaMinutes, etaFromRouteSeconds, nearestLot, rankLots } from '../utils/lotScoring';

const roundTo100 = (m) => (m === null || m === undefined || !Number.isFinite(m) ? null : Math.round(m / 100) * 100);

/**
 * Konu 1 — Akıllı yönlendirme (Yol Tarifi sayfası için).
 * Her otopark için kendi tahmini varış süresinde boş yer tahmini çeker, otoparkları mesafe + varıştaki boş yer + ücrete
 * göre sıralar. Hedef seçilip rota hesaplanınca hedefin tahmini rota süresine göre yenilenir ve anonim bir yönlendirme
 * kaydı (plaka/konum/kullanıcı yok) bir kez gönderilir; CO2 etkisi bu kayıtlardan TAHMİN edilir.
 *
 * Girdi: { origin: {lat,lng}|null, lots: konumu olan otoparklar, distances: {code: metre}, target: lot|null, route: {duration}|null }
 * Dönüş: { ranked, byCode (sıralı satırlar), forecasts, best, nearest, targetForecast, targetEtaMinutes, loading }
 */
export default function useSmartGuidance({ origin, lots, distances, target, route }) {
  const items = useMemo(
    () => (origin ? lots.map((l) => ({ code: l.code, minutes: estimateEtaMinutes(distances[l.code]) })) : []),
    [origin, lots, distances],
  );
  const { byCode: forecasts, loading } = useLotForecasts(items, { enabled: !!origin });

  const ranked = useMemo(() => (origin ? rankLots(lots, distances, forecasts) : []), [origin, lots, distances, forecasts]);
  const rankedByCode = useMemo(() => Object.fromEntries(ranked.map((r) => [r.code, r])), [ranked]);
  const best = useMemo(() => bestLot(ranked), [ranked]);
  const nearest = useMemo(() => nearestLot(ranked), [ranked]);

  // Hedef: rota süresi biliniyorsa onunla, bilinmiyorsa kuş uçuşu tahminle
  const routeEta = etaFromRouteSeconds(route?.duration);
  const targetEtaMinutes = routeEta ?? (target ? rankedByCode[target.code]?.etaMinutes ?? null : null);
  const targetQuery = useLotForecast(target?.code, routeEta, { enabled: !!target && routeEta != null });
  const targetForecast = targetQuery.data ?? (target ? forecasts[target.code] ?? null : null);

  // Yönlendirme kaydı: aynı başlangıç (≈100 m) + hedef için bir kez
  const sent = useRef(new Set());
  useEffect(() => {
    if (!origin || !target || !route || !nearest || loading || !targetQuery.data) return;
    const key = `${origin.lat.toFixed(3)},${origin.lng.toFixed(3)}>${target.code}`;
    if (sent.current.has(key)) return;
    sent.current.add(key);
    const nearestForecast = forecasts[nearest.code];
    postGuidance({
      chosenLotCode: target.code,
      nearestLotCode: nearest.code,
      nearestPredictedFree: nearestForecast ? Math.round(nearestForecast.predictedFree) : nearest.predictedFree,
      chosenPredictedFree: Math.round(targetQuery.data.predictedFree),
      // Konum gönderilmez; yalnızca 100 m'ye yuvarlanmış iki mesafe (sunucu yalnız farkını saklar)
      chosenDistanceMeters: roundTo100(distances[target.code]),
      nearestDistanceMeters: roundTo100(nearest.distanceMeters),
      etaMinutes: routeEta,
      method: targetQuery.data.method,
    }).catch(() => {
      sent.current.delete(key);
    });
  }, [origin, target, route, nearest, loading, targetQuery.data, forecasts, distances, routeEta]);

  return { ranked, byCode: rankedByCode, forecasts, best, nearest, targetForecast, targetEtaMinutes, loading };
}
