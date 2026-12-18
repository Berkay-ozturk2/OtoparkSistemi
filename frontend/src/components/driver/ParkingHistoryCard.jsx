import { useState } from 'react';
import EmptyState from '../EmptyState';
import PlateBadge from '../PlateBadge';
import { formatCurrency, formatDateTime, formatDuration, sessionStatus } from '../../utils/format';

/** İlk açılışta gösterilen geçmiş satırı sayısı */
export const HISTORY_PREVIEW = 10;

/**
 * Sürücü paneli · Park geçmişi: son girişler (otopark/bölge, giriş, süre, ücret, durum).
 * Uzun geçmiş "Tümünü göster" ile açılır.
 */
export default function ParkingHistoryCard({ history }) {
  const [showAll, setShowAll] = useState(false);
  const rows = showAll ? history : history.slice(0, HISTORY_PREVIEW);
  const hidden = history.length - rows.length;

  return (
    <div className="card" id="park-gecmisi">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span>
          <i aria-hidden="true" className="bi bi-clock-history me-2 text-accent" />
          Park Geçmişi
        </span>
        {history.length > 0 && <span className="small text-secondary">{history.length} kayıt</span>}
      </div>
      <div className="card-body p-0">
        {history.length === 0 ? (
          <EmptyState icon="bi-clock-history" title="Henüz park geçmişiniz yok">
            Aracınız otoparktan ilk kez çıktığında kayıt burada görünür.
          </EmptyState>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Plaka</th>
                    <th>Otopark</th>
                    <th>Giriş</th>
                    <th>Süre</th>
                    <th className="text-end">Ücret</th>
                    <th>Durum</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((s) => {
                    const st = sessionStatus(s.status);
                    return (
                      <tr key={s.id}>
                        <td>
                          <PlateBadge plate={s.plate} size="sm" />
                        </td>
                        <td className="small">
                          {s.lotName || s.lotCode || '—'}
                          {s.zoneCode ? ` · ${s.zoneCode}` : ''}
                          {s.isDisabledPermit && (
                            <span className="ms-1" title="Engelli izinli" aria-label="Engelli izinli">
                              ♿
                            </span>
                          )}
                        </td>
                        <td className="text-nowrap">{formatDateTime(s.entryTime)}</td>
                        <td className="text-nowrap">{formatDuration(s.durationMinutes)}</td>
                        <td className="text-end">{formatCurrency(s.fee)}</td>
                        <td>
                          <span className={`badge text-bg-${st.variant}`}>{st.label}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {(hidden > 0 || showAll) && history.length > HISTORY_PREVIEW && (
              <div className="p-2 text-center border-top">
                <button type="button" className="btn btn-sm btn-link" onClick={() => setShowAll((v) => !v)}>
                  {showAll ? 'Daha az göster' : `Tümünü göster (${hidden} kayıt daha)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
