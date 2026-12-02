import PageHeader from '../../components/PageHeader';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import { Reveal, RevealItem } from '../../components/motion/Reveal';
import { useReservationFlow } from './hooks/useReservationFlow';
import SelectionStep from './components/SelectionStep';
import MyReservations from './components/MyReservations';
import PaymentModal from './components/PaymentModal';
import CancelReservationModal from './components/CancelReservationModal';

/** UC-04: Çevrimiçi yer rezerve et — yalnızca yerleşim; durum ve API useReservationFlow'da */
export default function ReservationPage() {
  const flow = useReservationFlow();

  if (flow.loading) return <Loading text="Rezervasyon bilgileri yükleniyor…" />;

  return (
    <div>
      <PageHeader
        icon="bi-calendar-check"
        title="Yer Rezervasyonu"
        subtitle="Otopark, bölge ve zaman aralığı seçin, fiyat teklifini görün, ön ödemeyle yerinizi garantileyin."
      />

      <ErrorAlert error={flow.error} onRetry={flow.reload} className="mb-4" />

      <Reveal className="row g-4" amount={0.05}>
        <RevealItem className="col-lg-5">
          <SelectionStep selection={flow.selection} flowStep={flow.flowStep} />
        </RevealItem>

        <RevealItem className="col-lg-7">
          <MyReservations
            reservations={flow.reservations}
            lotName={flow.lotName}
            onReload={flow.reload}
            onPay={flow.payment.open}
            onCancel={flow.cancel.request}
          />
        </RevealItem>
      </Reveal>

      <PaymentModal payment={flow.payment} flowStep={flow.flowStep} />

      <CancelReservationModal
        reservation={flow.cancel.target}
        busy={flow.cancel.cancelling}
        onConfirm={flow.cancel.confirm}
        onDismiss={flow.cancel.dismiss}
      />
    </div>
  );
}
