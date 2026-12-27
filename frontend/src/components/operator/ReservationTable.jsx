import PlateBadge from '../PlateBadge';
import desktopStyles from '../desktop/StaffWorkspace.module.css';
import { formatCurrency, formatDateTime, reservationStatus } from '../../utils/format';

/** Ücretin altındaki ödeme bilgisi */
function paymentLabel(r) {
  if (r.refundedAt) return 'İade edildi';
  if (r.paidAt) return 'Ödendi';
  return Number(r.amount) > 0 ? 'Ödenmedi' : 'Ücretsiz';
}

/** Görevli rezervasyon tablosu (salt okunur). showLot: tüm otoparklar listelenirken otopark sütunu */
export default function ReservationTable({ reservations, showLot, lotName, classic = false }) {
  return (
    <div className={classic ? desktopStyles.tableArea : 'table-responsive'}>
      <table className={classic ? desktopStyles.table : 'table table-hover mb-0'} aria-label="Rezervasyon listesi">
        <thead>
          <tr>
            <th>Plaka</th>
            {showLot && <th>Otopark</th>}
            <th>Park yeri</th>
            <th>Başlangıç</th>
            <th>Bitiş</th>
            <th className="text-end">Ücret</th>
            <th>Durum</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((r) => {
            const status = reservationStatus(r.status);
            return (
              <tr key={r.id}>
                <td className="text-nowrap">
                  <PlateBadge plate={r.plate} size={classic ? 'sm' : undefined} />
                </td>
                {showLot && <td className="small">{r.lotName || lotName(r.lotCode)}</td>}
                <td className="text-nowrap">
                  <span className="fw-semibold">{r.slotCode || '—'}</span>
                  {r.slotType === 'Disabled' && (
                    <span className="badge badge-disabled ms-1" title="Engelli park yeri">
                      <span aria-hidden="true">♿</span>
                      <span className="visually-hidden">Engelli park yeri</span>
                    </span>
                  )}
                  <div className="small text-secondary">{r.zoneName}</div>
                </td>
                <td className="text-nowrap small">{formatDateTime(r.startTime)}</td>
                <td className="text-nowrap small">{formatDateTime(r.endTime)}</td>
                <td className="text-end text-nowrap">
                  <span className="fw-semibold">{formatCurrency(r.amount)}</span>
                  <div className="small text-secondary">{paymentLabel(r)}</div>
                </td>
                <td>
                  <span className={`badge text-bg-${status.variant}`}>{status.label}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
