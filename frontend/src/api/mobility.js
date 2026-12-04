import { api, qs } from './client';

// Konu 1 — Akıllı ulaşım uç noktaları (herkese açık, giriş gerekmez). Sözleşme: docs/API_SOZLESMESI.md §16.

/**
 * Varış anındaki boş yer tahmini. minutes: 0–180.
 * { lotCode, lotName, minutes, targetTime, capacity, currentOccupied, currentFree, predictedFree, predictedFreeLow,
 *   predictedFreeHigh, predictedOccupancyRate, method, serviceAvailable, isSampleData, isSyntheticModel, extrapolated,
 *   modelVersion, dataSource, estimatedFee1h, note }
 * method: 'model' | 'gecen-hafta' | 'son-deger' | 'anlik' (tahmin servisi kapalı → anlık boş sayısı)
 */
export function getLotForecast(code, minutes = 30) {
  return api.get(`/api/parking/lots/${encodeURIComponent(code)}/forecast${qs({ minutes })}`, { auth: false });
}

/** Tüm etkin otoparklar için aynı ufukta tahmin: [ForecastDto] */
export function getAllForecasts(minutes = 30) {
  return api.get(`/api/parking/forecast${qs({ minutes })}`, { auth: false });
}

/** { lotCode, lotName, capacity, generatedAt, history[{time, occupancyRate, occupied, free}],
 *    forecast[{minutes, time, occupancyRate, lowerRate, upperRate, predictedFree}], typicalProfile[{hour, weekday, weekend}],
 *    method, serviceAvailable, isSampleData, isSyntheticModel, dataSource } */
export function getLotOutlook(code) {
  return api.get(`/api/mobility/lots/${encodeURIComponent(code)}/outlook`, { auth: false });
}

/** Tahmin modelinin üst verisi; servis kapalıysa { available: false } */
export function getForecastModel() {
  return api.get('/api/mobility/model', { auth: false });
}

/** Tahmini etki özeti (ImpactSummaryDto). days: 1–365 */
export function getMobilityImpact(days = 30) {
  return api.get(`/api/mobility/impact${qs({ days })}`, { auth: false });
}

/**
 * Yönlendirme kaydı (kişisel veri yok): { chosenLotCode, nearestLotCode, nearestPredictedFree, chosenPredictedFree,
 * chosenDistanceMeters, nearestDistanceMeters, etaMinutes, method } → { recorded, redirected }
 */
export function postGuidance(body) {
  return api.post('/api/mobility/guidance', body, { auth: false });
}

/** Açık veri: anlık toplu doluluk { generatedAt, note, lots[] } */
export function getOpenOccupancy() {
  return api.get('/api/open/occupancy', { auth: false });
}
