import { Link } from 'react-router-dom';
import { methodLabel } from '../../../utils/lotScoring';
import { freeTrend } from '../utils';
import styles from './Mobility.module.css';

function Trend({ delta }) {
  if (delta > 0)
    return (
      <span className="text-success small">
        <i aria-hidden="true" className="bi bi-arrow-up-right me-1" />+{delta} boşalıyor
      </span>
    );
  if (delta < 0)
    return (
      <span className="text-danger small">
        <i aria-hidden="true" className="bi bi-arrow-down-right me-1" />
        {delta} doluyor
      </span>
    );
  return (
    <span className="text-secondary small">
      <i aria-hidden="true" className="bi bi-arrow-right me-1" />
      sabit
    </span>
  );
}

/** Tüm otoparklar: şimdi ve 30 dk sonra boş yer. list: [ForecastDto] */
export default function ForecastNowCard({ list, loading }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-header d-flex align-items-center">
        <span className="fw-semibold">
          <i aria-hidden="true" className="bi bi-clock me-2 text-accent" />
          30 dakika sonra
        </span>
        <Link to="/yol-tarifi" className="btn btn-sm btn-outline-primary ms-auto">
          <i aria-hidden="true" className="bi bi-signpost-split me-1" />
          Yol tarifi
        </Link>
      </div>
      <div className="table-responsive">
        <table className="table table-sm align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">Otopark</th>
              <th scope="col" className="text-end">Şimdi</th>
              <th scope="col" className="text-end">30 dk</th>
              <th scope="col">Eğilim</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={4} className="placeholder-glow">
                  <span className="placeholder col-12" />
                </td>
              </tr>
            )}
            {!loading && list.length === 0 && (
              <tr>
                <td colSpan={4} className="small text-secondary">Otopark yok.</td>
              </tr>
            )}
            {list.map((f) => (
              <tr key={f.lotCode} title={methodLabel(f.method)}>
                <td>
                  <div className="fw-semibold text-truncate">{f.lotName || f.lotCode}</div>
                  {f.isSampleData && <span className="badge text-bg-warning">örnek veri</span>}
                </td>
                <td className={`text-end ${styles.num}`}>{f.currentFree}</td>
                <td className={`text-end fw-bold ${styles.num} ${f.predictedFree <= 0 ? 'text-danger' : ''}`}>
                  {f.predictedFree}
                  {f.predictedFreeLow !== f.predictedFreeHigh && (
                    <div className="small fw-normal text-secondary">
                      {f.predictedFreeLow}–{f.predictedFreeHigh}
                    </div>
                  )}
                </td>
                <td>
                  <Trend delta={freeTrend(f)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
