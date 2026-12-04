// Konu 1 — Akıllı Ulaşım sayfası için saf yardımcılar (React'siz; __tests__/mobilityUtils.test.ts)

const round = (v, d = 3) => {
  const f = 10 ** d;
  return Math.round(v * f) / f;
};

const num = (v, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

/** Yönlendirme başına önlenen arama sürüşü (km) = dk / 60 × km/sa */
export function avoidedKmPerTrip(a) {
  return (Math.max(0, num(a?.avoidedSearchMinutes)) / 60) * Math.max(0, num(a?.cruisingSpeedKmh));
}

/** CO2 (kg) → yakıt (L) */
export function co2ToLiters(co2Kg, co2KgPerLiter) {
  const k = num(co2KgPerLiter);
  return k > 0 ? co2Kg / k : 0;
}

/**
 * Etki toplamlarını verilen varsayımlarla yeniden hesaplar (backend MobilityImpactService.Compute ile aynı formül):
 *   önlenen km = yönlendirme × km/yönlendirme, net km = önlenen − ek yol, CO2 = net × g/km / 1000, yakıt = CO2 / kg/L
 * summary: ImpactSummaryDto (redirectedTrips, detourKm, guidedTrips)
 */
export function recomputeImpact(summary, a) {
  const redirected = Math.max(0, num(summary?.redirectedTrips));
  const detourKm = Math.max(0, num(summary?.detourKm));
  const avoidedKm = redirected * avoidedKmPerTrip(a);
  const netKm = avoidedKm - detourKm;
  const co2Kg = (netKm * Math.max(0, num(a?.emissionGramsPerKm))) / 1000;
  return {
    guidedTrips: Math.max(0, num(summary?.guidedTrips)),
    redirectedTrips: redirected,
    avoidedKm: round(avoidedKm),
    detourKm: round(detourKm),
    netKm: round(netKm),
    co2Kg: round(co2Kg),
    fuelLiters: round(co2ToLiters(co2Kg, a?.co2KgPerLiter)),
    searchMinutesAvoided: round(redirected * Math.max(0, num(a?.avoidedSearchMinutes)), 1),
  };
}

/** Varsayımlar sunucudakinden farklı mı? */
export function assumptionsDiffer(a, b) {
  if (!a || !b) return false;
  return ['avoidedSearchMinutes', 'cruisingSpeedKmh', 'emissionGramsPerKm', 'co2KgPerLiter'].some(
    (k) => Math.abs(num(a[k]) - num(b[k])) > 1e-9,
  );
}

/** "2026-12-03" → "3 Ara" */
export function shortDayLabel(isoDate) {
  const [y, m, d] = String(isoDate).split('-').map(Number);
  if (!y || !m || !d) return String(isoDate);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
}

/**
 * Günlük seri. Backend günlük net km'yi kendi varsayımlarıyla verir; ek yol = yönlendirme × km_sunucu − net km
 * olarak geri çıkarılır ve kullanıcının varsayımlarıyla CO2 yeniden hesaplanır.
 * Dönüş: { labels, co2, cumulative, guided, redirected }
 */
export function dailySeries(daily, serverAssumptions, a) {
  const kmServer = avoidedKmPerTrip(serverAssumptions);
  const kmUser = avoidedKmPerTrip(a);
  const g = Math.max(0, num(a?.emissionGramsPerKm));
  const out = { labels: [], co2: [], cumulative: [], guided: [], redirected: [] };
  let total = 0;
  (daily || []).forEach((d) => {
    const redirected = Math.max(0, num(d.redirectedTrips));
    const detour = Math.max(0, redirected * kmServer - num(d.netKm));
    const co2 = round(((redirected * kmUser - detour) * g) / 1000);
    total = round(total + co2);
    out.labels.push(shortDayLabel(d.date));
    out.co2.push(co2);
    out.cumulative.push(total);
    out.guided.push(Math.max(0, num(d.guidedTrips)));
    out.redirected.push(redirected);
  });
  return out;
}

/** "HH:mm" (Türkiye saati) */
export function clockLabel(time) {
  const d = new Date(time);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' });
}

const pct = (rate) => (rate === null || rate === undefined || !Number.isFinite(Number(rate)) ? null : round(Number(rate) * 100, 1));

/**
 * Doluluk görünümü grafiği için hizalanmış seriler (yüzde). Gözlenen çizgi şimdiye kadar, tahmin çizgisi ve
 * aralık bandı "şimdi" noktasından başlar (iki çizgi birleşik görünür).
 * Dönüş: { labels, observed, forecast, lower, upper, nowIndex }
 */
export function outlookSeries(outlook) {
  const history = outlook?.history || [];
  const forecast = [...(outlook?.forecast || [])].sort((a, b) => a.minutes - b.minutes);
  const labels = [...history.map((h) => clockLabel(h.time)), ...forecast.map((f) => clockLabel(f.time))];
  const n = labels.length;
  const nowIndex = history.length - 1;
  const empty = () => new Array(n).fill(null);
  const observed = empty();
  const fc = empty();
  const lower = empty();
  const upper = empty();
  history.forEach((h, i) => {
    observed[i] = pct(h.occupancyRate);
  });
  if (nowIndex >= 0 && forecast.length) {
    const nowRate = pct(history[nowIndex].occupancyRate);
    fc[nowIndex] = nowRate;
    lower[nowIndex] = nowRate;
    upper[nowIndex] = nowRate;
  }
  forecast.forEach((f, j) => {
    const i = history.length + j;
    fc[i] = pct(f.occupancyRate);
    lower[i] = pct(f.lowerRate);
    upper[i] = pct(f.upperRate);
  });
  return { labels, observed, forecast: fc, lower, upper, nowIndex };
}

/** Tipik gün profili: { labels: ['00:00'…], weekday: [%], weekend: [%] } */
export function typicalSeries(profile) {
  const rows = [...(profile || [])].sort((a, b) => a.hour - b.hour);
  return {
    labels: rows.map((r) => `${String(r.hour).padStart(2, '0')}:00`),
    weekday: rows.map((r) => pct(r.weekday)),
    weekend: rows.map((r) => pct(r.weekend)),
  };
}

/** En yoğun saat (tipik profil, hafta içi): { hour, rate } | null */
export function peakHour(profile, key = 'weekday') {
  let best = null;
  (profile || []).forEach((r) => {
    const v = r[key];
    if (v === null || v === undefined) return;
    if (!best || v > best.rate) best = { hour: r.hour, rate: v };
  });
  return best;
}

/** Yönlendirme dağılımı: { labels, to, from } */
export function lotFlowSeries(byLot) {
  const rows = byLot || [];
  return {
    labels: rows.map((r) => r.lotName || r.lotCode),
    to: rows.map((r) => num(r.redirectedTo)),
    from: rows.map((r) => num(r.redirectedFrom)),
  };
}

/**
 * Model metrikleri tablosu: her ufuk için MAE (yüzde puanı ve araç) ve iki temel yönteme göre iyileşme.
 * metrics: { "15": { maeModel, maeLastValue, maeLastWeek, maeModelVehicles, … , beatsBothBaselines } }
 */
export function modelRows(metrics) {
  return Object.entries(metrics || {})
    .map(([h, m]) => {
      const best = Math.min(num(m.maeLastValue, Infinity), num(m.maeLastWeek, Infinity));
      return {
        horizon: Number(h),
        model: pct(m.maeModel),
        lastValue: pct(m.maeLastValue),
        lastWeek: m.maeLastWeek === null || m.maeLastWeek === undefined ? null : pct(m.maeLastWeek),
        modelVehicles: m.maeModelVehicles ?? null,
        improvement: Number.isFinite(best) && best > 0 ? round((1 - num(m.maeModel) / best) * 100, 1) : null,
        coverage: m.intervalCoverage === undefined ? null : pct(m.intervalCoverage),
        beats: !!m.beatsBothBaselines,
        testRows: m.testRows ?? null,
      };
    })
    .sort((a, b) => a.horizon - b.horizon);
}

/** Anlık → 30 dk tahmin farkı (boş yer): pozitif = boşalıyor */
export function freeTrend(forecast) {
  if (!forecast) return 0;
  return Math.round(num(forecast.predictedFree) - num(forecast.currentFree));
}
