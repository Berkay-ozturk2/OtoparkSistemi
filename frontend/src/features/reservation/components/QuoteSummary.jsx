import Loading from '../../../components/Loading';
import { formatCurrency } from '../../../utils/format';

/** Fiyat teklifi kutusu: form hatası → hesaplanıyor → hata → teklif */
export default function QuoteSummary({ formError, quoting, quoteError, quote }) {
  let content;
  if (formError) {
    content = (
      <div className="text-danger small">
        <i aria-hidden="true" className="bi bi-exclamation-circle me-1" />
        {formError}
      </div>
    );
  } else if (quoting) {
    content = <Loading inline text="Fiyat hesaplanıyor…" />;
  } else if (quoteError) {
    content = <div className="text-danger small">{quoteError.message}</div>;
  } else if (quote) {
    content = (
      <div className="d-flex align-items-center justify-content-between gap-2">
        <div>
          <div className={`small fw-semibold ${quote.available ? 'text-success' : 'text-danger'}`}>
            <i aria-hidden="true" className={`bi ${quote.available ? 'bi-check-circle' : 'bi-x-circle'} me-1`} />
            {quote.available ? 'Bu aralıkta yer müsait' : 'Bu aralıkta yer yok'}
          </div>
          {quote.message && <div className="small text-secondary">{quote.message}</div>}
          {quote.slotFee > 0 && (
            <div className="small text-secondary mt-1">
              Rezervasyon {formatCurrency(quote.baseAmount)} + yer seçimi {formatCurrency(quote.slotFee)}
            </div>
          )}
        </div>
        <div className="fs-3 fw-bold text-primary text-nowrap">{formatCurrency(quote.amount)}</div>
      </div>
    );
  } else {
    content = <div className="small text-secondary">Fiyat teklifi bekleniyor…</div>;
  }
  return <div className="border rounded-3 p-3 mb-3 bg-light">{content}</div>;
}
