import Modal from '../../../components/Modal';
import Stepper from '../../../components/flow/Stepper';
import { RES_STEPS } from '../constants';
import PaymentStep from './PaymentStep';
import ConfirmationStep from './ConfirmationStep';

/**
 * Ön ödeme (adım 2) ve onay (adım 3) penceresi.
 * @param payment   useReservationFlow().payment
 */
export default function PaymentModal({ payment: p, flowStep }) {
  const done = !!p.paidResult;
  return (
    <Modal
      show={!!p.reservation}
      title={done ? 'Rezervasyon onaylandı' : 'Rezervasyon ön ödemesi'}
      icon={done ? 'bi-check-circle' : 'bi-credit-card'}
      onClose={p.paying ? undefined : p.close}
      staticBackdrop={p.paying}
      size="lg"
    >
      <Stepper steps={RES_STEPS} current={flowStep} label="Rezervasyon adımları" />
      {p.reservation && !done && (
        <PaymentStep
          reservation={p.reservation}
          payError={p.payError}
          onClearError={p.clearError}
          onPay={p.onPay}
          busy={p.paying}
        />
      )}
      {done && <ConfirmationStep result={p.paidResult} onDone={p.close} />}
    </Modal>
  );
}
