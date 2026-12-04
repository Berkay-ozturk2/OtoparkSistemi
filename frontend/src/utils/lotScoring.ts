// Konu 1 — Akıllı yönlendirme: otoparkları mesafe, VARIŞTAKİ tahmini boş yer ve ücrete göre puanlar.
// Eski "en yakın boş" kuralı (yalnızca anlık boş yer + mesafe) yerine kullanılır. Saf fonksiyonlar (React'siz).

export interface LotLike {
  code: string;
  name?: string;
  freeSlots?: number | string | null;
  totalSlots?: number | string | null;
}

/** GET /api/parking/lots/{code}/forecast yanıtının kullanılan alanları */
export interface ForecastLike {
  lotCode: string;
  minutes?: number;
  currentFree?: number;
  predictedFree: number;
  predictedFreeLow?: number;
  predictedFreeHigh?: number;
  method?: string;
  serviceAvailable?: boolean;
  isSampleData?: boolean;
  estimatedFee1h?: number | string | null;
}

export interface ScoreWeights {
  distance: number;
  free: number;
  fee: number;
}

export interface RankedLot {
  code: string;
  name: string;
  distanceMeters: number | null;
  etaMinutes: number;
  predictedFree: number | null;
  predictedFreeLow: number | null;
  fee: number | null;
  score: number;
  likelyFull: boolean;
  isNearest: boolean;
  method: string | null;
  reasons: string[];
}

/** Ağırlıklar: mesafe %45, varıştaki boş yer %40, ücret %15 */
export const DEFAULT_WEIGHTS: ScoreWeights = { distance: 0.45, free: 0.4, fee: 0.15 };

/** Kent içi ortalama hız (km/sa) ve otoparka giriş payı (dk): kuş uçuşu mesafeden kaba varış süresi */
export const CITY_SPEED_KMH = 25;
export const PARKING_BUFFER_MIN = 2;
/** Boş yer puanında doygunluk: bu kadar boş yer "rahat" sayılır */
export const COMFORT_FREE = 10;
export const COMFORT_FREE_LOW = 5;

function toNumber(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

/**
 * Kuş uçuşu mesafeden tahmini varış süresi (dk), 5'in katına yukarı yuvarlanır (önbellek dostu).
 * En az 5, en çok 180 dk.
 */
export function estimateEtaMinutes(meters: number | null | undefined): number {
  if (meters === null || meters === undefined || !Number.isFinite(meters) || meters < 0) return 15;
  const minutes = (meters / 1000 / CITY_SPEED_KMH) * 60 + PARKING_BUFFER_MIN;
  return Math.min(180, Math.max(5, Math.ceil(minutes / 5) * 5));
}

/** Rota süresinden (sn) varış dakikası (5'in katına yukarı). */
export function etaFromRouteSeconds(seconds: number | null | undefined): number | null {
  if (seconds === null || seconds === undefined || !Number.isFinite(seconds) || seconds < 0) return null;
  return Math.min(180, Math.max(5, Math.ceil(seconds / 60 / 5) * 5));
}

/** Boş yer puanı (0..1): tahmini boş sayı ve aralığın alt sınırı birlikte; dolu tahmininde 0. */
export function freeScore(predicted: number | null, low: number | null): number {
  if (predicted === null) return 0.3; // bilgi yok: nötr-altı
  if (predicted <= 0) return 0;
  const lower = low === null ? predicted : Math.max(0, low);
  return 0.5 * clamp01(predicted / COMFORT_FREE) + 0.5 * clamp01(lower / COMFORT_FREE_LOW);
}

/**
 * Otoparkları puanlar ve sıralar (yüksek puan önce). Varışta dolu tahmin edilenler her zaman sona düşer.
 * forecasts verilmeyen otoparkta anlık boş yer kullanılır.
 */
export function rankLots(
  lots: LotLike[],
  distances: Record<string, number | null | undefined>,
  forecasts: Record<string, ForecastLike | null | undefined>,
  weights: ScoreWeights = DEFAULT_WEIGHTS,
): RankedLot[] {
  if (lots.length === 0) return [];
  const dists = lots.map((l) => toNumber(distances[l.code]));
  const finiteDists = dists.filter((d): d is number => d !== null);
  const maxDist = finiteDists.length ? Math.max(...finiteDists, 1) : 1;
  const minDist = finiteDists.length ? Math.min(...finiteDists) : null;

  const fees = lots.map((l) => toNumber(forecasts[l.code]?.estimatedFee1h));
  const finiteFees = fees.filter((f): f is number => f !== null);
  const minFee = finiteFees.length ? Math.min(...finiteFees) : null;
  const maxFee = finiteFees.length ? Math.max(...finiteFees) : null;

  const ranked = lots.map((lot, i) => {
    const f = forecasts[lot.code] ?? null;
    const distance = dists[i];
    const predicted = f ? toNumber(f.predictedFree) : toNumber(lot.freeSlots);
    const low = f ? toNumber(f.predictedFreeLow ?? f.predictedFree) : predicted;
    const fee = fees[i];

    const dScore = distance === null ? 0.5 : 1 - distance / maxDist;
    const fScore = freeScore(predicted, low);
    const feeScore = fee === null || minFee === null || maxFee === null || maxFee === minFee ? 1 : 1 - (fee - minFee) / (maxFee - minFee);
    const likelyFull = predicted !== null && predicted <= 0;
    const isNearest = distance !== null && minDist !== null && distance === minDist;
    const score = weights.distance * dScore + weights.free * fScore + weights.fee * feeScore - (likelyFull ? 1 : 0);

    const reasons: string[] = [];
    if (likelyFull) reasons.push('Varışta dolu olabilir');
    else if (predicted !== null) reasons.push(`Varışta ~${predicted} boş yer`);
    if (isNearest) reasons.push('En yakın');
    if (fee !== null && minFee !== null && maxFee !== null && maxFee > minFee && fee === minFee) reasons.push('En uygun ücret');

    return {
      code: lot.code,
      name: lot.name || lot.code,
      distanceMeters: distance,
      etaMinutes: estimateEtaMinutes(distance),
      predictedFree: predicted,
      predictedFreeLow: low,
      fee,
      score: Math.round(score * 1000) / 1000,
      likelyFull,
      isNearest,
      method: f?.method ?? null,
      reasons,
    };
  });

  return ranked.sort(
    (a, b) => b.score - a.score || (a.distanceMeters ?? Infinity) - (b.distanceMeters ?? Infinity) || a.code.localeCompare(b.code),
  );
}

/** Önerilecek otopark: varışta dolu tahmin edilmeyen en yüksek puanlı. */
export function bestLot(ranked: RankedLot[]): RankedLot | null {
  return ranked.find((r) => !r.likelyFull) ?? null;
}

/** Mesafesi bilinen en yakın otopark. */
export function nearestLot(ranked: RankedLot[]): RankedLot | null {
  return ranked.filter((r) => r.distanceMeters !== null).sort((a, b) => (a.distanceMeters ?? 0) - (b.distanceMeters ?? 0))[0] ?? null;
}

export type ArrivalStatus = 'full' | 'low' | 'ok' | 'unknown';

/** Varış durumu: dolu / az yer (≤ 3) / rahat */
export function arrivalStatus(predictedFree: number | null | undefined): ArrivalStatus {
  if (predictedFree === null || predictedFree === undefined || !Number.isFinite(predictedFree)) return 'unknown';
  if (predictedFree <= 0) return 'full';
  if (predictedFree <= 3) return 'low';
  return 'ok';
}

/** Tahmin yönteminin Türkçe adı */
export function methodLabel(method: string | null | undefined): string {
  switch (method) {
    case 'model':
      return 'Tahmin modeli';
    case 'gecen-hafta':
      return 'Geçen haftanın aynı saati';
    case 'son-deger':
      return 'Son gözlenen değer';
    case 'anlik':
      return 'Anlık (tahmin servisi kapalı)';
    default:
      return 'Bilinmiyor';
  }
}
