import Loading from '../../../../components/Loading';

function ModelFlag({ ok }) {
  return ok ? (
    <i aria-hidden="true" className="bi bi-check-circle-fill text-success" />
  ) : (
    <i aria-hidden="true" className="bi bi-x-circle-fill text-danger" />
  );
}

/** Görüntü işleme servisinin sağlık durumu ve yüklü modeller */
export default function ServiceHealthCard({ loading, health }) {
  const models = health?.models || {};
  return (
    <div className="card h-100">
      <div className="card-header">
        <i aria-hidden="true" className="bi bi-heart-pulse me-2 text-accent" />
        Servis Durumu
      </div>
      <div className="card-body">
        {loading ? (
          <Loading inline />
        ) : health ? (
          <>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className={`badge fs-6 text-bg-${health.status === 'ok' ? 'success' : 'warning'}`}>
                {health.status === 'ok' ? 'ÇALIŞIYOR' : String(health.status || '?').toUpperCase()}
              </span>
              <span className="small text-secondary">http://localhost:8000</span>
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item px-0 d-flex justify-content-between">
                Plaka tespit modeli
                <ModelFlag ok={models.plateDetector} />
              </li>
              <li className="list-group-item px-0 d-flex justify-content-between">
                Araç tespit modeli
                <ModelFlag ok={models.vehicleDetector} />
              </li>
              <li className="list-group-item px-0 d-flex justify-content-between">
                OCR motoru
                <span className={`badge ${models.ocr && models.ocr !== 'none' ? 'text-bg-success' : 'text-bg-danger'}`}>
                  {models.ocr || 'none'}
                </span>
              </li>
            </ul>
            {health.details && (
              <details className="small text-secondary mt-2">
                <summary>Teknik ayrıntılar</summary>
                <div className="mt-1" style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {typeof health.details === 'string' ? health.details : JSON.stringify(health.details, null, 2)}
                </div>
              </details>
            )}
          </>
        ) : (
          <div className="text-secondary">Servis yanıt vermiyor.</div>
        )}
      </div>
    </div>
  );
}
