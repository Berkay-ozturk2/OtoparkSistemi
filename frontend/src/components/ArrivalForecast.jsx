import { arrivalStatus, methodLabel } from '../utils/lotScoring';

const STATUS = {
  full: { cls: 'text-bg-danger', icon: 'bi-x-octagon', text: () => 'Varışta dolu olabilir' },
  low: { cls: 'text-bg-warning', icon: 'bi-exclamation-triangle', text: (n) => `Varışta ~${n} boş` },
  ok: { cls: 'text-bg-success', icon: 'bi-graph-up-arrow', text: (n) => `Varışta ~${n} boş` },
};

/**
 * Varış anındaki tahmini boş yer rozeti. Durum yalnızca renkle değil simge ve metinle de verilir.
 * forecast: ForecastDto (predictedFree, predictedFreeLow/High, minutes, method, isSampleData, serviceAvailable)
 */
export default function ArrivalForecast({ forecast, className = '' }) {
  if (!forecast) return null;
  const n = Math.max(0, Math.round(Number(forecast.predictedFree)));
  const status = arrivalStatus(Number.isFinite(n) ? n : null);
  if (status === 'unknown') return null;
  const s = STATUS[status];
  const range =
    forecast.predictedFreeLow != null && forecast.predictedFreeHigh != null && forecast.predictedFreeLow !== forecast.predictedFreeHigh
      ? ` (aralık ${forecast.predictedFreeLow}–${forecast.predictedFreeHigh})`
      : '';
  const title = [
    `${forecast.minutes} dk sonra tahmini ${n} boş yer${range}`,
    methodLabel(forecast.method),
    forecast.isSampleData ? 'örnek veriye dayanır' : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <span className={`badge ${s.cls} ${className}`} title={title}>
      <i aria-hidden="true" className={`bi ${s.icon} me-1`} />
      {s.text(n)}
      {forecast.method === 'anlik' && <span className="visually-hidden"> (anlık değer)</span>}
      {forecast.isSampleData && <sup className="ms-1" aria-label="örnek veri">ö</sup>}
    </span>
  );
}
