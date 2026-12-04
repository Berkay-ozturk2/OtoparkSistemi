import { describe, expect, it } from 'vitest';
import {
  assumptionsDiffer,
  avoidedKmPerTrip,
  co2ToLiters,
  dailySeries,
  freeTrend,
  lotFlowSeries,
  modelRows,
  outlookSeries,
  peakHour,
  recomputeImpact,
  typicalSeries,
} from '../features/mobility/utils';

const A = { avoidedSearchMinutes: 3, cruisingSpeedKmh: 15, emissionGramsPerKm: 107, co2KgPerLiter: 2.31 };

describe('etki hesabı (backend MobilityImpactService.Compute ile aynı)', () => {
  it('yönlendirme başına önlenen km = dk/60 × km/sa', () => {
    expect(avoidedKmPerTrip(A)).toBeCloseTo(0.75, 6);
    expect(avoidedKmPerTrip({ ...A, avoidedSearchMinutes: -1 })).toBe(0);
  });

  it('toplamları yeniden hesaplar: net km = önlenen − ek yol', () => {
    const t = recomputeImpact({ guidedTrips: 20, redirectedTrips: 10, detourKm: 1.5 }, A);
    expect(t.avoidedKm).toBeCloseTo(7.5, 3);
    expect(t.netKm).toBeCloseTo(6, 3);
    expect(t.co2Kg).toBeCloseTo(0.642, 3);
    expect(t.fuelLiters).toBeCloseTo(0.642 / 2.31, 3);
    expect(t.searchMinutesAvoided).toBe(30);
    expect(t.guidedTrips).toBe(20);
  });

  it('ek yol önlenen sürüşten büyükse etki negatif olabilir (gizlenmez)', () => {
    const t = recomputeImpact({ guidedTrips: 1, redirectedTrips: 1, detourKm: 2 }, A);
    expect(t.netKm).toBeLessThan(0);
    expect(t.co2Kg).toBeLessThan(0);
  });

  it('yakıt çevrimi sıfır bölmeye karşı korunur', () => {
    expect(co2ToLiters(2.31, 2.31)).toBeCloseTo(1, 6);
    expect(co2ToLiters(5, 0)).toBe(0);
  });

  it('varsayım farkını algılar', () => {
    expect(assumptionsDiffer(A, { ...A })).toBe(false);
    expect(assumptionsDiffer(A, { ...A, emissionGramsPerKm: 150 })).toBe(true);
    expect(assumptionsDiffer(null, A)).toBe(false);
  });
});

describe('günlük seri', () => {
  const daily = [
    { date: '2026-12-01', guidedTrips: 4, redirectedTrips: 2, netKm: 1.3, co2Kg: 0.139 }, // ek yol 0,2 km
    { date: '2026-12-02', guidedTrips: 0, redirectedTrips: 0, netKm: 0, co2Kg: 0 },
  ];
  it('sunucu varsayımlarıyla backend değerini üretir ve kümülatif toplar', () => {
    const s = dailySeries(daily, A, A);
    expect(s.co2[0]).toBeCloseTo(0.139, 3);
    expect(s.cumulative).toEqual([s.co2[0], s.co2[0]]);
    expect(s.labels).toHaveLength(2);
    expect(s.redirected).toEqual([2, 0]);
  });
  it('kullanıcı varsayımlarıyla yeniden hesaplar (ek yol korunur)', () => {
    const s = dailySeries(daily, A, { ...A, avoidedSearchMinutes: 6 });
    // 2 × 1,5 km − 0,2 km = 2,8 km × 107 g
    expect(s.co2[0]).toBeCloseTo(0.2996, 3);
  });
});

describe('doluluk görünümü', () => {
  const outlook = {
    history: [
      { time: '2026-12-03T08:00:00Z', occupancyRate: 0.5 },
      { time: '2026-12-03T08:15:00Z', occupancyRate: 0.6 },
    ],
    forecast: [
      { minutes: 30, time: '2026-12-03T08:45:00Z', occupancyRate: 0.8, lowerRate: 0.7, upperRate: 0.9 },
      { minutes: 15, time: '2026-12-03T08:30:00Z', occupancyRate: 0.7, lowerRate: 0.65, upperRate: 0.75 },
    ],
  };
  it('gözlenen ve tahmin serilerini "şimdi" noktasında birleştirir', () => {
    const s = outlookSeries(outlook);
    expect(s.labels).toHaveLength(4);
    expect(s.nowIndex).toBe(1);
    expect(s.observed).toEqual([50, 60, null, null]);
    expect(s.forecast).toEqual([null, 60, 70, 80]);
    expect(s.lower).toEqual([null, 60, 65, 70]);
    expect(s.upper).toEqual([null, 60, 75, 90]);
    expect(s.labels[0]).toBe('11:00'); // Türkiye saati
  });
  it('boş görünümde çökmez', () => {
    expect(outlookSeries(null).labels).toEqual([]);
  });
});

describe('tipik gün ve dağılım', () => {
  const profile = [
    { hour: 9, weekday: 0.8, weekend: 0.3 },
    { hour: 8, weekday: 0.6, weekend: null },
  ];
  it('saat sırasına dizer, yüzdeye çevirir', () => {
    const s = typicalSeries(profile);
    expect(s.labels).toEqual(['08:00', '09:00']);
    expect(s.weekday).toEqual([60, 80]);
    expect(s.weekend).toEqual([null, 30]);
  });
  it('en yoğun saati bulur', () => {
    expect(peakHour(profile)).toEqual({ hour: 9, rate: 0.8 });
    expect(peakHour([])).toBeNull();
  });
  it('otopark akışı', () => {
    const f = lotFlowSeries([{ lotCode: 'GAZI', lotName: 'Gazi', redirectedTo: 3, redirectedFrom: 1 }]);
    expect(f).toEqual({ labels: ['Gazi'], to: [3], from: [1] });
  });
});

describe('model tablosu', () => {
  it('ufukları sıralar, iyileşmeyi en iyi temel yönteme göre hesaplar', () => {
    const rows = modelRows({
      '60': { maeModel: 0.05, maeLastValue: 0.1, maeLastWeek: 0.08, beatsBothBaselines: true },
      '30': { maeModel: 0.04, maeLastValue: 0.05, maeLastWeek: 0.09, beatsBothBaselines: true, intervalCoverage: 0.81 },
    });
    expect(rows.map((r) => r.horizon)).toEqual([30, 60]);
    expect(rows[0].model).toBe(4);
    expect(rows[0].improvement).toBeCloseTo(20, 1);
    expect(rows[0].coverage).toBe(81);
    expect(rows[1].improvement).toBeCloseTo(37.5, 1);
  });
  it('metrik yoksa boş liste', () => {
    expect(modelRows(undefined)).toEqual([]);
  });
});

describe('eğilim', () => {
  it('30 dk sonrası − şimdi', () => {
    expect(freeTrend({ currentFree: 10, predictedFree: 7 })).toBe(-3);
    expect(freeTrend(null)).toBe(0);
  });
});
