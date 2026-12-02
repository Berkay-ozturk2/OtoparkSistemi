import { formatPercent, toImageSrc } from '../../../../utils/format';
import { formatElapsed } from '../utils';

/** Doluluk analizi sonucu: işlenmiş görsel, özet ve cep rozetleri */
export default function OccupancyResult({ result, fallbackLayoutId, lotName }) {
  const slots = result.slots || [];
  const occupied = slots.filter((s) => s.occupied).length;
  const br = result.backendResponse;
  return (
    <div>
      {result.annotatedImageBase64 && (
        <img
          src={toImageSrc(result.annotatedImageBase64)}
          alt="İşlenmiş doluluk görüntüsü"
          className="annotated-img mb-3"
        />
      )}
      <div className="d-flex flex-wrap gap-3 small mb-2">
        <span>
          Kroki: <strong>{result.layout || fallbackLayoutId}</strong>
        </span>
        <span>
          Tespit edilen araç: <strong>{result.vehicles ?? '—'}</strong>
        </span>
        <span>
          Dolu cep: <strong>{occupied}</strong>/{slots.length}
        </span>
        <span className="text-secondary">Süre: {formatElapsed(result.elapsedMs)}</span>
      </div>
      {br && (
        <div className={`small mb-2 ${br.sent ? 'text-success' : 'text-danger'}`}>
          <i aria-hidden="true" className={`bi ${br.sent ? 'bi-check-circle' : 'bi-x-circle'} me-1`} />
          {br.sent
            ? `${lotName(result.lotCode)} krokisi güncellendi.`
            : `Backend'e gönderilemedi: ${br.error || 'bilinmeyen hata'}`}
        </div>
      )}
      {slots.length > 0 && (
        <div className="d-flex flex-wrap gap-1">
          {slots.map((s) => (
            <span
              key={s.code}
              className={`badge ${s.occupied ? 'text-bg-danger' : 'text-bg-success'}`}
              title={`Güven: ${formatPercent(s.confidence)}`}
            >
              {s.code}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
