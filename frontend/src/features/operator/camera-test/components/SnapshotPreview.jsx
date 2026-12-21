import { useEffect, useRef, useState } from 'react';
import { agentSnapshotUrl, agentStreamUrl } from '../../../../api/vision';

/** Canlı önizleme: varsayılan MJPEG akışı (akıcı), kapatılırsa tek kare */
export default function SnapshotPreview({ agentId, running, frameClassName = '' }) {
  const [stamp, setStamp] = useState(Date.now());
  const [auto, setAuto] = useState(true);
  const [failed, setFailed] = useState(false);
  const imgRef = useRef(null);
  // Akış yalnızca ajan ÇALIŞIRKEN açılır; duran ajan için tek kare gösterilir
  const live = auto && running;

  useEffect(() => {
    setFailed(false);
    setStamp(Date.now());
  }, [agentId, running]);

  // Görüntü adresini elle yönet: kamera değişince / durunca / sayfadan çıkınca eski akış
  // bağlantısı src boşaltılarak KESİLİR (aksi hâlde açık kalıp tarayıcıyı kilitliyordu).
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !agentId) return undefined;
    img.src = live ? agentStreamUrl(agentId, stamp) : agentSnapshotUrl(agentId, stamp);
    return () => {
      img.removeAttribute('src');
      img.src = '';
    };
  }, [agentId, live, stamp]);

  if (!agentId) {
    return (
      <div className={`snapshot-frame ${frameClassName}`}>
        <span>
          <i aria-hidden="true" className="bi bi-camera-video-off me-2" />
          Önizleme için bir ajan seçin
        </span>
      </div>
    );
  }

  return (
    <div>
      <div className={`snapshot-frame ${frameClassName}`}>
        {failed ? (
          <span className="text-center px-3">
            <i aria-hidden="true" className="bi bi-image-alt d-block fs-2 mb-2" />
            Kare alınamadı (ajan çalışmıyor olabilir)
          </span>
        ) : null}
        <img
          ref={imgRef}
          alt={`${agentId} son kare`}
          style={failed ? { display: 'none' } : undefined}
          onError={(e) => {
            if (e.currentTarget.getAttribute('src')) setFailed(true);
          }}
          onLoad={() => setFailed(false)}
        />
      </div>
      <div className="d-flex justify-content-between align-items-center mt-2 small">
        <div className="form-check form-switch mb-0">
          <input
            id="snap-auto"
            className="form-check-input"
            type="checkbox"
            checked={auto}
            onChange={(e) => setAuto(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="snap-auto">
            Canlı akış
          </label>
        </div>
        <button type="button" className="btn btn-sm btn-light" onClick={() => setStamp(Date.now())}>
          <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
          {auto ? 'Akışı yeniden bağlan' : 'Şimdi yenile'}
        </button>
      </div>
      <div className="small text-secondary mt-1">
        <i aria-hidden="true" className="bi bi-shield-lock me-1" />
        Kareler yalnızca bellekte tutulur, kaydedilmez (KVKK).
      </div>
    </div>
  );
}
