import { formatNumber } from '../../../utils/format';
import { ASSUMPTION_FIELDS } from '../constants';
import { avoidedKmPerTrip } from '../utils';
import styles from './Mobility.module.css';

/**
 * "Ya şöyle olsaydı?" hesaplayıcısı: varsayımları değiştirip tahmini etkiyi yeniden görür. Değerler sunucuya yazılmaz.
 * assumptions, serverAssumptions: { avoidedSearchMinutes, cruisingSpeedKmh, emissionGramsPerKm, co2KgPerLiter }
 */
export default function ImpactCalculator({ assumptions, serverAssumptions, isCustom, onChange, onReset, sources, totals }) {
  const km = avoidedKmPerTrip(assumptions);
  const gPerTrip = km * assumptions.emissionGramsPerKm;
  return (
    <div className="card shadow-sm h-100">
      <div className="card-header d-flex align-items-center">
        <span className="fw-semibold">
          <i aria-hidden="true" className="bi bi-sliders me-2 text-accent" />
          Varsayımlar ve hesap
        </span>
        <button type="button" className="btn btn-sm btn-outline-secondary ms-auto" onClick={onReset} disabled={!isCustom}>
          <i aria-hidden="true" className="bi bi-arrow-counterclockwise me-1" />
          Varsayılana dön
        </button>
      </div>
      <div className="card-body">
        {ASSUMPTION_FIELDS.map((f) => {
          const id = `impact-${f.key}`;
          const changed = Math.abs(assumptions[f.key] - serverAssumptions[f.key]) > 1e-9;
          return (
            <div key={f.key} className="mb-3">
              <div className="d-flex align-items-center gap-2">
                <label htmlFor={id} className="form-label small mb-0 flex-grow-1">
                  {f.label}
                  {changed && <span className="badge text-bg-info ms-2">değişti</span>}
                </label>
                <span className={`small ${styles.sliderValue}`}>
                  {formatNumber(assumptions[f.key], 1)} <span className="text-secondary fw-normal">{f.unit}</span>
                </span>
              </div>
              <input
                id={id}
                type="range"
                className="form-range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={assumptions[f.key]}
                onChange={(e) => onChange(f.key, e.target.value)}
                aria-describedby={`${id}-help`}
              />
              <div id={`${id}-help`} className="form-text mt-0">
                {f.help}
              </div>
            </div>
          );
        })}

        <div className={styles.formula}>
          yönlendirme başına: {formatNumber(assumptions.avoidedSearchMinutes)} dk ÷ 60 × {formatNumber(assumptions.cruisingSpeedKmh)} km/sa ={' '}
          {formatNumber(km, 2)} km → {formatNumber(gPerTrip, 0)} g CO₂
          {totals && (
            <>
              <br />
              toplam: ({totals.redirectedTrips} × {formatNumber(km, 2)} − {formatNumber(totals.detourKm, 2)} km ek yol) ×{' '}
              {formatNumber(assumptions.emissionGramsPerKm, 0)} g/km = {formatNumber(totals.co2Kg, 2)} kg CO₂ ≈{' '}
              {formatNumber(totals.fuelLiters, 2)} L benzin
            </>
          )}
        </div>

        <div className="alert alert-light border small py-2 mt-3 mb-2">
          <i aria-hidden="true" className="bi bi-info-circle me-1" />
          Bu değerler <strong>tahminidir</strong>; ölçülmüş bir emisyon azalması değildir. Yalnızca en yakın otopark varışta
          dolu tahmin edilip sürücü boş yer beklenen başka bir otoparka yönlendirildiğinde sayılır.
        </div>
        {sources.length > 0 && (
          <>
            <div className="small fw-semibold">Kaynaklar</div>
            <ul className={`${styles.sources} mb-0`}>
              {sources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
