import { WEBCAM_SCAN_COUNT, sourceLabel, webcamIndexOf, webcamProbeText } from '../../utils/plateCamera';
import styles from './WebcamPicker.module.css';

/**
 * Plaka kamerasının görüntü kaynağı: bilgisayardaki webcam numarası (telefonla Iriun Webcam çoğunlukla 1).
 * "Kameraları tara" her numaranın küçük önizlemesini gösterir; telefonun görüntüsüne tıklayınca seçilir.
 * Önizlemeler yalnızca bu ekranda gösterilir, kaydedilmez.
 */
export default function WebcamPicker({ camera, busy, webcams, scanning, onScan, onChoose, onCloseScan }) {
  if (!camera) return null;
  const current = webcamIndexOf(camera);
  const byIndex = Object.fromEntries((webcams || []).map((w) => [w.index, w]));
  const count = Math.max(WEBCAM_SCAN_COUNT, current != null ? current + 1 : 0);
  const indices = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="mb-3">
      <div className="d-flex flex-wrap align-items-center gap-2">
        <label className="small fw-semibold mb-0" htmlFor="ck-webcam">
          Kamera kaynağı
        </label>
        <select
          id="ck-webcam"
          className="form-select form-select-sm w-auto"
          value={current ?? ''}
          disabled={busy}
          onChange={(e) => e.target.value !== '' && onChoose(Number(e.target.value))}
        >
          {current == null && <option value="">{sourceLabel(camera)}</option>}
          {indices.map((i) => (
            <option key={i} value={i}>
              Kamera {i}
              {byIndex[i] ? ` — ${webcamProbeText(byIndex[i])}` : ''}
            </option>
          ))}
        </select>
        <button type="button" className="btn btn-sm btn-outline-primary" onClick={onScan} disabled={scanning || busy}>
          {scanning ? (
            <span className="spinner-border spinner-border-sm me-1" aria-hidden="true" />
          ) : (
            <i aria-hidden="true" className="bi bi-search me-1" />
          )}
          {scanning ? 'Taranıyor…' : 'Kameraları tara'}
        </button>
      </div>
      <div className="form-text">
        Telefon kamerası (Iriun Webcam) bilgisayara ek bir kamera olarak eklenir, çoğunlukla <strong>Kamera 1</strong> olur.
        Emin değilseniz kameraları tarayıp telefonun görüntüsünü seçin.
      </div>

      {webcams && (
        <div className="mt-2">
          <div className={styles.grid}>
            {webcams.map((w) => {
              const active = current === w.index;
              return (
                <button
                  key={w.index}
                  type="button"
                  className={`${styles.tile} ${active ? styles.active : ''}`}
                  disabled={!w.available || busy}
                  aria-pressed={active}
                  onClick={() => onChoose(w.index)}
                >
                  <span className={styles.thumb}>
                    {w.previewBase64 ? (
                      <img src={`data:image/jpeg;base64,${w.previewBase64}`} alt={`Kamera ${w.index} önizlemesi`} />
                    ) : (
                      <i aria-hidden="true" className="bi bi-camera-video-off" />
                    )}
                  </span>
                  <span className={styles.caption}>
                    <strong>
                      Kamera {w.index}
                      {active && <i aria-hidden="true" className="bi bi-check-circle-fill ms-1 text-success" />}
                    </strong>
                    <span>{webcamProbeText(w)}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <button type="button" className="btn btn-sm btn-link px-0 mt-1" onClick={onCloseScan}>
            Önizlemeleri kapat
          </button>
        </div>
      )}
    </div>
  );
}
