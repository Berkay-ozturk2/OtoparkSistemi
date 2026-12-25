import { Link } from 'react-router-dom';
import EmptyState from '../../../components/EmptyState';
import ReservationTicket from '../../../components/reservation/ReservationTicket';
import { formatTime, reservationStatus } from '../../../utils/format';
import { isAwaitingPayment } from '../utils';

const CANCELLABLE = ['PendingPayment', 'Confirmed'];
const ROUTABLE = ['PendingPayment', 'Confirmed', 'CheckedIn'];

/** "Rezervasyonlarım" kartı: bilet listesi ve satır işlemleri (öde, yol tarifi, iptal) */
export default function MyReservations({ reservations, lotName, onReload, onPay, onCancel }) {
  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span>
          <i aria-hidden="true" className="bi bi-list-check me-2 text-accent" />
          Rezervasyonlarım
        </span>
        <button type="button" className="btn btn-sm btn-light" onClick={onReload} title="Yenile" aria-label="Yenile">
          <i aria-hidden="true" className="bi bi-arrow-clockwise" />
        </button>
      </div>
      <div className="card-body">
        {reservations.length === 0 ? (
          <EmptyState icon="bi-calendar-x" title="Henüz rezervasyonunuz yok">
            Soldaki formdan ilk rezervasyonunuzu oluşturabilirsiniz.
          </EmptyState>
        ) : (
          <div className="row row-cols-1 row-cols-md-2 g-4 py-2">
            {reservations.map((r) => {
              const st = reservationStatus(r.status);
              const showRoute = ROUTABLE.includes(r.status) && r.lotCode;
              return (
                <div className="col" key={r.id}>
                  <ReservationTicket reservation={r} lotLabel={r.lotName || lotName(r.lotCode)} statusLabel={r.refundedAt ? 'İade edildi' : r.status === 'PendingPayment' && !isAwaitingPayment(r) ? 'Süresi doldu' : st.label}>
                    {isAwaitingPayment(r) && (
                      <button type="button" className="btn btn-sm btn-accent" onClick={() => onPay(r)}>
                        {r.paymentDueAt ? `Öde (son ${formatTime(r.paymentDueAt)})` : 'Öde'}
                      </button>
                    )}
                    {showRoute && (
                      <Link
                        className="btn btn-sm btn-outline-primary"
                        to={`/yol-tarifi?lot=${r.lotCode}`}
                        title="Otoparka yol tarifi"
                      >
                        <i aria-hidden="true" className="bi bi-signpost-split me-1" />
                        Yol tarifi
                      </Link>
                    )}
                    {CANCELLABLE.includes(r.status) && (
                      <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onCancel(r)}>
                        İptal
                      </button>
                    )}
                  </ReservationTicket>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
