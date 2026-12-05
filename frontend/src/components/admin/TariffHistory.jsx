import { useCallback, useEffect, useState } from 'react';
import { getAuditLogs } from '../../api/admin';
import ErrorAlert from '../ErrorAlert';
import EmptyState from '../EmptyState';
import { formatDateTime } from '../../utils/format';
import { filterTariffHistory } from '../../utils/tariffHistory';

const HISTORY_LIMIT = 1000; // sunucunun izin verdiği en yüksek değer

const VARIANT = { eklendi: 'success', güncellendi: 'info', silindi: 'danger' };
function actionVariant(action) {
  const last = String(action || '').split(' ').pop();
  return VARIANT[last] || 'secondary';
}

/**
 * Tarife ve ücret ayarı değişiklik geçmişi (kim, ne zaman, ne değişti).
 * refreshKey değiştiğinde yeniden yüklenir (kayıt/silme sonrası).
 */
export default function TariffHistory({ refreshKey = 0 }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      setRows(filterTariffHistory(await getAuditLogs(HISTORY_LIMIT)));
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  return (
    <div className="card mt-4">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span>
          <i aria-hidden="true" className="bi bi-clock-history me-2 text-accent" />
          Değişiklik geçmişi
        </span>
        <button type="button" className="btn btn-sm btn-light" onClick={load} aria-label="Geçmişi yenile" title="Geçmişi yenile">
          <i aria-hidden="true" className="bi bi-arrow-clockwise" />
        </button>
      </div>
      <div className="card-body p-0">
        <ErrorAlert error={error} onRetry={load} className="m-3" />
        {loading ? (
          <div className="p-3 small text-secondary">Geçmiş yükleniyor…</div>
        ) : rows.length === 0 ? (
          <EmptyState icon="bi-clock-history" title="Kayıtlı değişiklik yok">
            Tarife dilimleri ya da ücret ayarları değiştirildiğinde burada listelenir.
          </EmptyState>
        ) : (
          <div className="table-responsive" style={{ maxHeight: 360 }}>
            <table className="table table-sm table-hover mb-0">
              <thead>
                <tr>
                  <th>Tarih</th>
                  <th>İşlem</th>
                  <th>Kullanıcı</th>
                  <th>Ayrıntı</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => (
                  <tr key={l.id ?? `${l.createdAt}-${l.action}`}>
                    <td className="small text-nowrap">{formatDateTime(l.createdAt)}</td>
                    <td>
                      <span className={`badge text-bg-${actionVariant(l.action)}`}>{l.action}</span>
                    </td>
                    <td className="small">{l.userEmail || <span className="text-secondary">sistem</span>}</td>
                    <td className="small text-break">{l.details || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
