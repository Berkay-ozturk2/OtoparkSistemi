import { useEffect, useState } from 'react';
import { manualEntry, manualExit } from '../../api/operator';
import BarrierIndicator from '../BarrierIndicator';
import ErrorAlert from '../ErrorAlert';
import ReceiptButton from '../ReceiptButton';
import desktopStyles from '../desktop/StaffWorkspace.module.css';
import { normalizePlate, plateError } from '../../utils/plate';
import { decisionInfo, formatCurrency, gateLabel } from '../../utils/format';
import { buildExitReceipt } from '../../utils/receipt';

/**
 * Manuel giriş ya da çıkış formu (Manuel Geçiş sayfası ve Canlı Operasyon yan paneli ortak kullanır).
 *  gate        : 'Entry' | 'Exit'
 *  initialPlate: başka ekrandan aktarılan plaka — yalnızca doldurur, göndermez
 *  onDone      : işlem sonrası (liste tazelemek için)
 *  classic     : masaüstü görevli görünümü (sade panel; bariyer göstergesi ve açıklama yok)
 */
export default function GateForm({ gate, lotCode, lotName, onDone, initialPlate = '', classic = false }) {
  // Başka ekrandan aktarılan plaka yalnızca formu doldurur; işlem kullanıcı göndermeden yapılmaz
  const [plate, setPlate] = useState(initialPlate);
  const [err, setErr] = useState(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => setOpen(false), 8000);
    return () => clearTimeout(t);
  }, [open, result]);

  const submit = async (e) => {
    e.preventDefault();
    const n = normalizePlate(plate);
    const v = plateError(n);
    setErr(v);
    if (v) return;
    setBusy(true);
    setApiError(null);
    try {
      const res = gate === 'Entry' ? await manualEntry(n, lotCode) : await manualExit(n, lotCode);
      const ev = {
        plate: n,
        gate,
        decision: res?.decision,
        message: res?.message,
        createdAt: new Date().toISOString(),
        suggestedZone: res?.suggestedZone,
        fee: res?.fee,
        sessionId: res?.sessionId,
        suggestedSlot: res?.suggestedSlot,
        isDisabledPermit: res?.isDisabledPermit,
        lotCode,
      };
      setResult(ev);
      setOpen(res?.decision === 'Allowed');
      if (res?.decision === 'Allowed') setPlate('');
      onDone?.();
    } catch (error) {
      setApiError(error);
    } finally {
      setBusy(false);
    }
  };

  const isEntry = gate === 'Entry';
  const info = result ? decisionInfo(result.decision) : null;

  return (
    <div className={classic ? desktopStyles.panel : 'card h-100'}>
      <div className={classic ? desktopStyles.panelHeader : 'card-header d-flex align-items-center gap-2'}>
        <i aria-hidden="true" className={`bi ${isEntry ? 'bi-box-arrow-in-right' : 'bi-box-arrow-right'} text-accent`} />
        Manuel {gateLabel(gate)}
        <span className="ms-auto small text-secondary fw-normal text-truncate">
          <i aria-hidden="true" className="bi bi-buildings me-1" />
          {lotName}
        </span>
      </div>
      <div className={classic ? desktopStyles.panelBody : 'card-body'}>
        <form onSubmit={submit} noValidate className={classic ? undefined : 'mb-3'}>
          {!classic && <label className="form-label fw-semibold" htmlFor={`mg-${gate}`}>Plaka</label>}
          <div className={classic ? desktopStyles.inlineForm : 'input-group input-group-lg has-validation'}>
            {classic && <label className="small fw-semibold" htmlFor={`mg-${gate}`}>Plaka</label>}
            <input
              id={`mg-${gate}`}
              className={classic ? desktopStyles.field : `form-control plate-input ${err ? 'is-invalid' : ''}`}
              placeholder="34 ABC 123"
              value={plate}
              maxLength={12}
              aria-invalid={classic && err ? true : undefined}
              onChange={(e) => setPlate(e.target.value.toUpperCase())}
              autoFocus={!!initialPlate}
            />
            <button type="submit" className={classic ? `${desktopStyles.toolButton} ${desktopStyles.primaryButton}` : `btn ${isEntry ? 'btn-accent' : 'btn-primary'}`} disabled={busy}>
              {busy ? <span className="spinner-border spinner-border-sm" /> : <i aria-hidden="true" className={`bi ${isEntry ? 'bi-door-open' : 'bi-door-closed'}`} />}
              <span className="ms-2 d-none d-sm-inline">{isEntry ? 'Giriş Yap' : 'Çıkış Yap'}</span>
            </button>
            {!classic && <div className="invalid-feedback">{err}</div>}
          </div>
          {classic && err && <div role="alert" className="small text-danger mt-1">{err}</div>}
          {initialPlate && plate === initialPlate && (
            <div className="small text-primary mt-1">
              <i aria-hidden="true" className="bi bi-info-circle me-1" />
              Plaka aktarıldı; kontrol edip &quot;{isEntry ? 'Giriş Yap' : 'Çıkış Yap'}&quot; düğmesine basın.
            </div>
          )}
          {!classic && <div className="form-text">
            {isEntry
              ? 'Kamera plakayı okuyamadığında veya sistem arızasında kullanılır. İşlem denetim kaydına yazılır.'
              : 'Ödemesi yapılmamış araçlar için sistem çıkışı reddeder; önce Aktif Araçlar ekranından nakit ödeme alın.'}
          </div>}
        </form>

        <ErrorAlert error={apiError} className="mb-3" onClose={() => setApiError(null)} />

        {!classic && <BarrierIndicator gate={gate} open={open} event={result} />}

        {result && (
          <div className={classic ? desktopStyles.resultLine : `alert alert-${info.variant} mt-3 mb-0`} role={classic ? 'status' : undefined}>
            <div className="fw-semibold">
              <i aria-hidden="true" className={`bi ${info.icon} me-1`} />
              {info.label}
            </div>
            {result.message && <div>{result.message}</div>}
            <div className="small mt-1 d-flex flex-wrap gap-3">
              {result.suggestedZone && (
                <span>
                  Önerilen bölge: <strong>{result.suggestedZone}</strong>
                </span>
              )}
              {result.suggestedSlot && (
                <span>
                  Cep: <strong>{result.suggestedSlot}</strong>
                </span>
              )}
              {result.isDisabledPermit && (
                <span className="badge badge-disabled">
                  <span aria-hidden="true">♿</span> Engelli izinli
                </span>
              )}
              {result.fee != null && Number(result.fee) > 0 && <span>Ücret: {formatCurrency(result.fee)}</span>}
              {result.sessionId && <span>Oturum #{result.sessionId}</span>}
            </div>
            {result.gate === 'Exit' && result.decision === 'Allowed' && (
              <div className="mt-2">
                <ReceiptButton
                  receipt={buildExitReceipt({
                    plate: result.plate,
                    lotCode: result.lotCode,
                    lotName,
                    exitAt: result.createdAt,
                    fee: result.fee,
                    sessionId: result.sessionId,
                  })}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
