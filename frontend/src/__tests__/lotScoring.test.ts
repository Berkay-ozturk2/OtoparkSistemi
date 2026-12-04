import { describe, expect, it } from 'vitest';
import {
  arrivalStatus,
  bestLot,
  estimateEtaMinutes,
  etaFromRouteSeconds,
  freeScore,
  methodLabel,
  nearestLot,
  rankLots,
  type ForecastLike,
  type LotLike,
} from '../utils/lotScoring';

const LOTS: LotLike[] = [
  { code: 'GAZI', name: 'Gazi', freeSlots: 5 },
  { code: 'MERKEZ', name: 'Merkez', freeSlots: 20 },
  { code: 'AVM', name: 'AVM', freeSlots: 0 },
];

const forecast = (lotCode: string, predictedFree: number, extra: Partial<ForecastLike> = {}): ForecastLike => ({
  lotCode,
  predictedFree,
  predictedFreeLow: predictedFree,
  estimatedFee1h: 30,
  method: 'model',
  ...extra,
});

describe('estimateEtaMinutes', () => {
  it('kuş uçuşu mesafeden 5 dk katına yuvarlanmış varış süresi verir', () => {
    expect(estimateEtaMinutes(0)).toBe(5);
    expect(estimateEtaMinutes(1000)).toBe(5); // 2,4 + 2 dk
    expect(estimateEtaMinutes(5000)).toBe(15); // 12 + 2 = 14 → 15
    expect(estimateEtaMinutes(200_000)).toBe(180);
    expect(estimateEtaMinutes(null)).toBe(15);
  });

  it('rota süresini dakikaya çevirir', () => {
    expect(etaFromRouteSeconds(61)).toBe(5);
    expect(etaFromRouteSeconds(14 * 60)).toBe(15);
    expect(etaFromRouteSeconds(undefined)).toBeNull();
  });
});

describe('freeScore', () => {
  it('dolu tahmininde 0, bol yerde 1, bilgi yokken nötr-altı', () => {
    expect(freeScore(0, 0)).toBe(0);
    expect(freeScore(20, 8)).toBe(1);
    expect(freeScore(null, null)).toBeCloseTo(0.3);
    expect(freeScore(5, 0)).toBeCloseTo(0.25); // 0,5 × 0,5 + 0,5 × 0
  });
});

describe('rankLots', () => {
  it('en yakın otopark varışta dolu tahmin edilirse ondan uzaktaki boş otoparkı önerir', () => {
    const ranked = rankLots(
      LOTS,
      { GAZI: 500, MERKEZ: 2500, AVM: 4000 },
      { GAZI: forecast('GAZI', 0), MERKEZ: forecast('MERKEZ', 12), AVM: forecast('AVM', 3) },
    );
    expect(ranked[0].code).toBe('MERKEZ');
    expect(bestLot(ranked)?.code).toBe('MERKEZ');
    expect(nearestLot(ranked)?.code).toBe('GAZI');
    const gazi = ranked.find((r) => r.code === 'GAZI');
    expect(gazi?.likelyFull).toBe(true);
    expect(gazi?.reasons).toContain('Varışta dolu olabilir');
    expect(ranked[ranked.length - 1].code).toBe('GAZI'); // dolu tahmin edilen sona düşer
  });

  it('tahmin yoksa anlık boş yer kullanılır', () => {
    const ranked = rankLots(LOTS, { GAZI: 100, MERKEZ: 300, AVM: 50 }, {});
    expect(ranked.find((r) => r.code === 'AVM')?.likelyFull).toBe(true);
    expect(bestLot(ranked)?.code).toBe('GAZI');
  });

  it('eşit boş yerde ucuz olanı öne alır ve gerekçeyi yazar', () => {
    const ranked = rankLots(
      [{ code: 'A' }, { code: 'B' }],
      { A: 1000, B: 1000 },
      { A: forecast('A', 10, { estimatedFee1h: 45 }), B: forecast('B', 10, { estimatedFee1h: 30 }) },
    );
    expect(ranked[0].code).toBe('B');
    expect(ranked[0].reasons).toContain('En uygun ücret');
  });

  it('hepsi dolu tahmin edilirse öneri yoktur', () => {
    const ranked = rankLots(LOTS, { GAZI: 1, MERKEZ: 2, AVM: 3 }, {
      GAZI: forecast('GAZI', 0),
      MERKEZ: forecast('MERKEZ', 0),
      AVM: forecast('AVM', 0),
    });
    expect(bestLot(ranked)).toBeNull();
    expect(rankLots([], {}, {})).toEqual([]);
  });
});

describe('arrivalStatus ve methodLabel', () => {
  it('varış durumunu sınıflandırır', () => {
    expect(arrivalStatus(0)).toBe('full');
    expect(arrivalStatus(2)).toBe('low');
    expect(arrivalStatus(9)).toBe('ok');
    expect(arrivalStatus(undefined)).toBe('unknown');
  });

  it('yöntemleri Türkçe adlandırır', () => {
    expect(methodLabel('anlik')).toContain('servisi kapalı');
    expect(methodLabel('model')).toBe('Tahmin modeli');
    expect(methodLabel(null)).toBe('Bilinmiyor');
  });
});
