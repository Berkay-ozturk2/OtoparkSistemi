import SuccessCheck from '../../../components/flow/SuccessCheck';
import { formatCurrency } from '../../../utils/format';

/** Adım 3 — Onay: ödeme makbuzu */
export default function ConfirmationStep({ result, onDone }) {
  return (
    <div className="text-center py-3" role="status">
      <SuccessCheck title="Rezervasyon onaylandı" />
      <h3 className="h5 mt-3">Yeriniz ayrıldı!</h3>
      <p className="text-secondary">
        {result.message || 'Rezervasyonunuz onaylandı. Girişte plakanız tanınarak bariyer otomatik açılacaktır.'}
      </p>
      <div className="receipt d-inline-block text-start">
        <div>
          Tutar: <strong>{formatCurrency(result.amount)}</strong>
        </div>
        <div>Ödeme no: #{result.paymentId}</div>
        {result.transactionId && (
          <div>
            İşlem kodu: <code>{result.transactionId}</code>
          </div>
        )}
      </div>
      <div className="mt-4">
        <button type="button" className="btn btn-primary" onClick={onDone}>
          Tamam
        </button>
      </div>
    </div>
  );
}
