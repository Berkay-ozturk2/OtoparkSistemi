import ConfirmModal from '../../../components/ConfirmModal';
import { formatDateTime } from '../../../utils/format';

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
          {r.status === 'Confirmed' && ' İade koşulları işletme politikasına bağlıdır.'}
        </p>
      )}
    </ConfirmModal>
  );
}
