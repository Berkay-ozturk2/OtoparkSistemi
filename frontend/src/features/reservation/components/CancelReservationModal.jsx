import ConfirmModal from '../../../components/ConfirmModal';
import { formatCurrency, formatDateTime } from '../../../utils/format';

/** Rezervasyon iptal onayı */
export default function CancelReservationModal({ reservation: r, busy, onConfirm, onDismiss }) {
  return (
    <ConfirmModal
      show={!!r}
      title="Rezervasyonu iptal et"
      icon="bi-x-circle"
      variant="danger"
      confirmText="Rezervasyonu iptal et"
      cancelText="Rezervasyonu tut"
      busy={busy}
      onConfirm={onConfirm}
      onCancel={onDismiss}
    >
      {r && (
        <p className="mb-0">
          #{r.id} numaralı ({r.zoneCode} bölgesi, {formatDateTime(r.startTime)}) rezervasyon iptal edilecek.
          {r.status === 'Confirmed' &&
            (new Date(r.startTime) > new Date()
              ? ` Ödediğiniz ${formatCurrency(r.amount)} kartınıza iade edilecek.`
              : ' Rezervasyon saati başladığı için ön ödeme iade edilmez.')}
        </p>
      )}
    </ConfirmModal>
  );
}
