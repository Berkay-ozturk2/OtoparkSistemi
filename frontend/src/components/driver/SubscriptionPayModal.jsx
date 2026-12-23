import Modal from '../Modal';
import ErrorAlert from '../ErrorAlert';
import PlateBadge from '../PlateBadge';
import CardPaymentForm from '../CardPaymentForm';
import { formatCurrency, planLabel } from '../../utils/format';

/**
 * Onaylanan aboneliğin ücretini kartla ödeme penceresi.
 *  subscription : SubscriptionDto (null → kapalı) · onPay(card) · error: Error | string | null
 */
export default function SubscriptionPayModal({ subscription: s, busy, error, onPay, onClose, onClearError }) {
  return (
    <Modal show={!!s} title="Abonelik ücretini öde" icon="bi-credit-card" size="lg" onClose={busy ? undefined : onClose} staticBackdrop={busy}>
      {s && (
        <>
          <div className="d-flex flex-wrap flex-md-nowrap align-items-center gap-3 mb-3">
            <PlateBadge plate={s.plate} />
            <div className="flex-grow-1">
              <div className="fw-semibold">
                {planLabel(s.plan)} abonelik, {s.lotName}
              </div>
              <div className="small text-secondary">Ödeme alınınca abonelik geçerli olur; bu otoparkta giriş ve çıkışlar ücretsizdir.</div>
            </div>
            <div className="fs-4 fw-bold">{formatCurrency(s.price)}</div>
          </div>
          <ErrorAlert error={error} title="Ödeme başarısız" className="mb-3" onClose={onClearError} />
          <CardPaymentForm amount={s.price} onPay={onPay} busy={busy} />
        </>
      )}
    </Modal>
  );
}
