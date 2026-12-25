import PlateBadge from '../../../components/PlateBadge';
import ErrorAlert from '../../../components/ErrorAlert';
import CardPaymentForm from '../../../components/CardPaymentForm';
import { formatCurrency, formatDateTime, formatTime } from '../../../utils/format';

/** Adım 2 — Ön ödeme: rezervasyon özeti + kart formu */
export default function PaymentStep({ reservation: r, payError, onClearError, onPay, busy }) {
  return (
    <div className="row g-4">
      <div className="col-md-5">
        <div className="border rounded-3 p-3 h-100">
          <div className="text-center mb-3">
            <PlateBadge plate={r.plate} size="lg" />
          </div>
          <div className="small text-secondary">Bölge</div>
          <div className="fw-semibold mb-2">{r.zoneName || r.zoneCode}</div>
          {r.slotCode && (
            <>
              <div className="small text-secondary">Park yeri</div>
              <div className="fw-semibold mb-2">
                {r.slotCode}
                <span className="small fw-normal text-secondary"> · {r.slotChosen ? 'sizin seçiminiz' : 'otomatik atandı'}</span>
              </div>
            </>
          )}
          <div className="small text-secondary">Zaman aralığı</div>
          <div className="fw-semibold mb-2">
            {formatDateTime(r.startTime)} – {formatDateTime(r.endTime)}
          </div>
          <hr />
          {r.slotChosen && r.slotSelectionFee > 0 && (
            <div className="d-flex justify-content-between small text-secondary mb-1">
              <span>Yer seçim ücreti</span>
              <span>{formatCurrency(r.slotSelectionFee)}</span>
            </div>
          )}
          <div className="d-flex justify-content-between align-items-center">
            <span>Tutar</span>
            <span className="fs-4 fw-bold text-primary">{formatCurrency(r.amount)}</span>
          </div>
        </div>
      </div>
      <div className="col-md-7">
        {r.paymentDueAt && (
          <div className="alert alert-info small py-2">
            <i aria-hidden="true" className="bi bi-clock me-1" />
            Yeriniz <strong>{formatTime(r.paymentDueAt)}</strong> saatine kadar sizin için tutuluyor. Ödeme yapılmazsa serbest kalır.
          </div>
        )}
        <ErrorAlert error={payError} title="Ödeme başarısız" className="mb-3" onClose={onClearError} />
        <CardPaymentForm amount={r.amount} onPay={onPay} busy={busy} />
      </div>
    </div>
  );
}
