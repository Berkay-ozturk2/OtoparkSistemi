import ErrorAlert from '../../../../components/ErrorAlert';
import { gateLabel } from '../../../../utils/format';
import { useRecognizeTest } from '../hooks/useRecognizeTest';
import FilePicker from './FilePicker';
import RecognizeResult from './RecognizeResult';

/** Plaka tanıma testi kartı (form + sonuç) */
export default function RecognizeTestCard() {
  const t = useRecognizeTest();
  return (
    <div className="card h-100">
      <div className="card-header">
        <i aria-hidden="true" className="bi bi-123 me-2 text-accent" />
        Plaka Tanıma Testi
      </div>
      <div className="card-body">
        <form onSubmit={t.run} className="mb-3">
          <label className="form-label small fw-semibold" htmlFor="rec-lot">
            Otopark
          </label>
          <select
            id="rec-lot"
            className="form-select mb-3"
            value={t.lotCode}
            onChange={(e) => t.setLotCode(e.target.value)}
          >
            {t.lots.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
          <FilePicker id="rec-file" file={t.file} onChange={t.setFile} />
          <div className="row g-2 mt-2 align-items-center">
            <div className="col-sm-5">
              <select className="form-select" value={t.gate} onChange={(e) => t.setGate(e.target.value)} aria-label="Kapı">
                <option value="Entry">Giriş kapısı</option>
                <option value="Exit">Çıkış kapısı</option>
              </select>
            </div>
            <div className="col-sm-7">
              <div className="form-check form-switch">
                <input
                  id="rec-fwd"
                  type="checkbox"
                  className="form-check-input"
                  checked={t.forward}
                  onChange={(e) => t.setForward(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="rec-fwd">
                  Backend&apos;e olay olarak gönder
                </label>
              </div>
            </div>
          </div>
          {t.forward && (
            <div className="alert alert-warning small mt-2 mb-0 py-2">
              <i aria-hidden="true" className="bi bi-exclamation-triangle me-1" />
              <strong>{t.lotName(t.lotCode)}</strong> otoparkında gerçek bir{' '}
              {gateLabel(t.gate).toLocaleLowerCase('tr-TR')} olayı oluşturulur (oturum açılır/kapanır).
            </div>
          )}
          <button type="submit" className="btn btn-primary w-100 mt-3" disabled={!t.file || t.busy}>
            {t.busy ? (
              <span className="spinner-border spinner-border-sm me-2" />
            ) : (
              <i aria-hidden="true" className="bi bi-play-fill me-2" />
            )}
            Tanı
          </button>
        </form>

        <ErrorAlert error={t.error} />

        {t.result && <RecognizeResult result={t.result} />}
      </div>
    </div>
  );
}
