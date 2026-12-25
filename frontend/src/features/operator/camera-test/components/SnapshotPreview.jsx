import { useEffect, useRef, useState } from 'react';
import { agentSnapshotUrl, agentStreamUrl } from '../../../../api/vision';

const FRAME_WAIT_MS = 8000;

/** Canlı önizleme: varsayılan MJPEG akışı (akıcı), kapatılırsa tek kare */
export default function SnapshotPreview({ agentId, running, frameClassName = '' }) {
  const [stamp, setStamp] = useState(Date.now());
  const [auto, setAuto] = useState(true);
  const [preview, setPreview] = useState('loading');
  const imgRef = useRef(null);
  // Akış yalnızca ajan ÇALIŞIRKEN açılır; duran ajan için tek kare gösterilir
  const live = auto && running;

  useEffect(() => {
    setStamp(Date.now());
  }, [agentId, running]);

  // Görüntü adresini elle yönet: kamera değişince / durunca / sayfadan çıkınca eski akış
  // bağlantısı src boşaltılarak KESİLİR (aksi hâlde açık kalıp tarayıcıyı kilitliyordu).
  useEffect(() => {
    const img = imgRef.current;
    if (!img || !agentId) return undefined;
    setPreview('loading');
    img.src = live ? agentStreamUrl(agentId, stamp) : agentSnapshotUrl(agentId, stamp);
    const timer = setTimeout(() => {
      setPreview((state) => state === 'loading' ? 'waiting' : state);
    }, FRAME_WAIT_MS);
    return () => {
      clearTimeout(timer);
      img.removeAttribute('src');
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
      <div className={`snapshot-frame position-relative ${frameClassName}`}>
        {preview !== 'ready' && (
          <span role="status" className="text-center px-3">
            {preview === 'failed' ? 'Kamera görüntüsü alınamadı.' : preview === 'waiting'
              ? 'Kameradan henüz görüntü gelmedi.' : live ? 'İlk görüntü bekleniyor…' : 'Son kare bekleniyor…'}
          </span>
        )}
        <img
          ref={imgRef}
          alt={`${agentId} son kare`}
          className={`position-absolute top-0 start-0 ${preview === 'failed' ? 'd-none' : ''}`}
          onError={(e) => {
            if (e.currentTarget.getAttribute('src')) setPreview('failed');
          }}
          onLoad={() => setPreview('ready')}
        />
      </div>
      <div className="d-flex justify-content-between align-items-center mt-2 small">
        <div className="form-check form-switch mb-0">
          <input
            id="snap-auto"
            className="form-check-input"
            type="checkbox"
            checked={live}
            disabled={!running}
            onChange={(e) => setAuto(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="snap-auto">
            Canlı akış
          </label>
        </div>
        <button type="button" className="btn btn-sm btn-light" onClick={() => setStamp(Date.now())}>
          <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
          {live ? 'Akışa yeniden bağlan' : 'Kareyi yenile'}
        </button>
      </div>
      <div className="small text-secondary mt-1">
        <i aria-hidden="true" className="bi bi-shield-lock me-1" />
        Kareler yalnızca bellekte tutulur, kaydedilmez (KVKK).
      </div>
    </div>
  );
}
