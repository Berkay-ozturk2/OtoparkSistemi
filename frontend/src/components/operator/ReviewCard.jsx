import { useState } from 'react';
import { resolveReview } from '../../api/operator';
import PlateBadge from '../PlateBadge';
import DesktopReviewRow from './DesktopReviewRow';
import { useToast } from '../Toast';
import { isValidPlate, normalizePlate } from '../../utils/plate';
import { decisionInfo, formatDateTime, formatPercent, gateLabel, timeAgo, toImageSrc } from '../../utils/format';

/**
 * Onay bekleyen plaka okuması kartı (Onay Kuyruğu ve Canlı Operasyon ortak kullanır).
 *  item       : PlateReadEvent { id, gate, plateRead, confidence, imageBase64, cameraId, createdAt, lotCode }
 *  onResolved : (id) => void — onay/ret sonrası listeden çıkarmak için
 *  lotLabel   : otopark adı (tüm otoparklar gösteriliyorsa)
 *  onManual   : (plate, item) => void — verilirse "Manuel Geçiş" düğmesi görünür (formu doldurur, göndermez)
 */
export default function ReviewCard({ item, onResolved, lotLabel, onManual, compact = false, expanded = false }) {
  const toast = useToast();
  const [plate, setPlate] = useState(normalizePlate(item.plateRead));
  const [busy, setBusy] = useState(null); // 'approve' | 'reject'
  const conf = Number(item.confidence) || 0;
  const confVariant = conf >= 0.7 ? 'success' : conf >= 0.4 ? 'warning' : 'danger';
  const valid = isValidPlate(plate);
  const img = toImageSrc(item.imageBase64);

  const resolve = async (approve) => {
    if (approve && !valid) {
      toast.warning('Onaylamak için geçerli bir plaka girin (ör. 34 ABC 123).');
      return;
    }
    setBusy(approve ? 'approve' : 'reject');
    try {
      const res = await resolveReview(item.id, { correctedPlate: normalizePlate(plate), approve });
      const info = decisionInfo(res?.decision);
      const msg = `${normalizePlate(plate) || item.plateRead}: ${res?.message || info.label}`;
      if (res?.decision === 'Allowed') toast.success(msg);
      else if (res?.decision === 'Denied') toast.warning(msg);
      else toast.info(msg);
      onResolved(item.id);
    } catch (err) {
      toast.error(err);
      setBusy(null);
    }
  };

  if (compact || expanded) {
    return (
      <DesktopReviewRow
        item={item}
        image={img}
        plate={plate}
        valid={valid}
        busy={busy}
        expanded={expanded}
        onPlateChange={(value) => setPlate(normalizePlate(value))}
        onResolve={resolve}
        onManual={onManual ? () => onManual(normalizePlate(plate), item) : undefined}
      />
    );
  }

  return (
    <div className="card h-100">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className={`badge text-bg-${item.gate === 'Exit' ? 'dark' : 'primary'}`}>
            <i aria-hidden="true" className={`bi ${item.gate === 'Exit' ? 'bi-box-arrow-right' : 'bi-box-arrow-in-right'} me-1`} />
            {gateLabel(item.gate)}
          </span>
          <span className="small text-secondary" title={formatDateTime(item.createdAt)}>
            <i aria-hidden="true" className="bi bi-clock me-1" />
            {timeAgo(item.createdAt)}
          </span>
        </div>
        {lotLabel && (
          <div className="small text-secondary mb-2 text-truncate" title={lotLabel}>
            <i aria-hidden="true" className="bi bi-buildings me-1" />
            {lotLabel}
          </div>
        )}

        {img ? (
          <img src={img} alt={`Plaka kırpıntısı: ${item.plateRead || 'okunamadı'}`} className="plate-crop mb-2" />
        ) : (
          <div className="plate-crop-empty mb-2">
            <span>
              <i aria-hidden="true" className="bi bi-image me-1" />
              Görüntü yok
            </span>
          </div>
        )}

        <div className="d-flex align-items-center justify-content-between small mb-1">
          <span className="text-secondary">
            Okunan: <strong className="text-body font-monospace">{item.plateRead || '—'}</strong>
          </span>
          <span className="text-secondary">{item.cameraId}</span>
        </div>
        <div className="d-flex align-items-center gap-2 mb-3">
          <div className="progress flex-grow-1" style={{ height: 8 }}>
            <div className={`progress-bar bg-${confVariant}`} style={{ width: `${Math.round(conf * 100)}%` }} />
          </div>
          <span className={`small fw-semibold text-${confVariant}`}>{formatPercent(conf)}</span>
        </div>

        <label className="form-label small fw-semibold" htmlFor={`rv-${item.id}`}>
          Doğru plaka
        </label>
        <input
          id={`rv-${item.id}`}
          className={`form-control plate-input mb-1 ${plate && !valid ? 'is-invalid' : ''} ${valid ? 'is-valid' : ''}`}
          value={plate}
          maxLength={12}
          onChange={(e) => setPlate(normalizePlate(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === 'Enter') resolve(true);
          }}
        />
        <div className="text-center mb-3" style={{ minHeight: 30 }}>
          {plate && <PlateBadge plate={plate} size="sm" />}
        </div>

        <div className="d-flex gap-2 mt-auto flex-wrap">
          <button type="button" className="btn btn-success flex-grow-1" disabled={!!busy || !valid} onClick={() => resolve(true)}>
            {busy === 'approve' ? <span className="spinner-border spinner-border-sm me-1" /> : <i aria-hidden="true" className="bi bi-check-lg me-1" />}
            Onayla
          </button>
          <button type="button" className="btn btn-outline-danger flex-grow-1" disabled={!!busy} onClick={() => resolve(false)}>
            {busy === 'reject' ? <span className="spinner-border spinner-border-sm me-1" /> : <i aria-hidden="true" className="bi bi-x-lg me-1" />}
            Reddet
          </button>
          {onManual && (
            <button
              type="button"
              className="btn btn-outline-secondary w-100"
              disabled={!!busy}
              onClick={() => onManual(normalizePlate(plate), item)}
              title="Plakayı Manuel Geçiş formuna aktar (göndermez)"
            >
              <i aria-hidden="true" className="bi bi-sign-turn-right me-1" />
              Manuel Geçiş
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
