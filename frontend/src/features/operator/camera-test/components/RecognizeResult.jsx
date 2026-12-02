import PlateBadge from '../../../../components/PlateBadge';
import { decisionInfo, formatPercent, toImageSrc } from '../../../../utils/format';
import { formatElapsed } from '../utils';

/** Plaka tanıma sonucu: işlenmiş görsel, okunan plakalar ve (gönderildiyse) backend kararı */
export default function RecognizeResult({ result }) {
  const plates = result.plates || [];
  const br = result.backendResponse;
  const brInfo = br ? decisionInfo(br.decision) : null;
  return (
    <div>
      {result.annotatedImageBase64 && (
        <img src={toImageSrc(result.annotatedImageBase64)} alt="İşlenmiş görüntü" className="annotated-img mb-3" />
      )}
      <div className="small text-secondary mb-2">İşlem süresi: {formatElapsed(result.elapsedMs)}</div>
      {plates.length === 0 ? (
        <div className="alert alert-secondary mb-0">Görselde plaka bulunamadı.</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-sm">
            <thead>
              <tr>
                <th>Plaka</th>
                <th>Ham metin</th>
                <th>Güven</th>
                <th>Biçim</th>
              </tr>
            </thead>
            <tbody>
              {plates.map((p, i) => (
                <tr key={i}>
                  <td>
                    <PlateBadge plate={p.plate} size="sm" />
                  </td>
                  <td className="font-monospace small">{p.rawText}</td>
                  <td>
                    {formatPercent(p.confidence)}
                    {(p.detectionConfidence != null || p.ocrConfidence != null) && (
                      <div className="text-secondary" style={{ fontSize: '0.72rem' }}>
                        {p.detectionConfidence != null && `tespit ${formatPercent(p.detectionConfidence)}`}
                        {p.detectionConfidence != null && p.ocrConfidence != null && ' · '}
                        {p.ocrConfidence != null && `OCR ${formatPercent(p.ocrConfidence)}`}
                      </div>
                    )}
                  </td>
                  <td>
                    {p.formatValid ? (
                      <span className="badge text-bg-success">Geçerli</span>
                    ) : (
                      <span className="badge text-bg-danger">Geçersiz</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {br && (
        <div className={`alert alert-${brInfo.variant} mt-3 mb-0`}>
          <div className="fw-semibold">
            <i aria-hidden="true" className="bi bi-hdd-network me-1" />
            Backend yanıtı: {brInfo.label}
          </div>
          {br.message && <div>{br.message}</div>}
          {br.suggestedZone && <div className="small">Önerilen bölge: {br.suggestedZone}</div>}
        </div>
      )}
    </div>
  );
}
