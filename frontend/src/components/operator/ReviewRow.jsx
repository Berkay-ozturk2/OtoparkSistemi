import { useState } from 'react';
import { Link } from 'react-router-dom';
import { resolveReview } from '../../api/operator';
import { useToast } from '../Toast';
import { isValidPlate, normalizePlate } from '../../utils/plate';
import { decisionInfo, formatDateTime, formatPercent, gateLabel, timeAgo, toImageSrc } from '../../utils/format';
import styles from './ReviewRow.module.css';

/**
 * Onay bekleyen plaka okuması — kompakt satır (Onay Kuyruğu ve Canlı Operasyon).
 *  group      : { item, duplicates, count } — utils/reviewQueue.js → groupReviews
 *               item en yeni okumadır; onay/ret ona uygulanır, aynı plakanın eski tekrarları reddedilerek kapatılır
 *  onResolved : (id) => void — sonuçlanan her okuma için (listeden çıkarmak için)
 *  lotLabel   : otopark adı (tüm otoparklar gösteriliyorsa)
 *  onManual   : (plate, item) => void — verilirse "Manuel" düğmesi görünür (formu doldurur, göndermez)
 *  stale      : eski okuma (soluk gösterilir)
 * Geçişe izin verilmezse (ör. ödenmemiş ücret) kayıt sunucuda kuyrukta kalır; satır da nedeniyle birlikte kalır.
 */
export default function ReviewRow({ group, onResolved, lotLabel, onManual, stale = false }) {
  const { item, duplicates = [] } = group;
  const toast = useToast();
  const [plate, setPlate] = useState(normalizePlate(item.plateRead));
  const [busy, setBusy] = useState(null); // 'approve' | 'reject'
  const [denied, setDenied] = useState(null); // onaylandı ama bariyer açılmadı: sunucu yanıtı
  const conf = Number(item.confidence) || 0;
  const confVariant = conf >= 0.7 ? 'success' : conf >= 0.4 ? 'warning' : 'danger';
  const valid = isValidPlate(plate);
  const img = toImageSrc(item.imageBase64);
  const inputId = `rr-${item.id}`;

  // Aynı plakanın eski okumaları: araç tek; ilk işlemden sonra tekrarlar reddedilerek kapatılır
  const closeDuplicates = async () => {
    let closed = 0;
    for (const d of duplicates) {
      try {
        await resolveReview(d.id, { correctedPlate: normalizePlate(plate), approve: false });
        closed += 1;
      } catch {
        // başka bir görevli kapatmış olabilir; listeden yine çıkar
      }
      onResolved(d.id);
    }
    return closed;
  };

  const resolve = async (approve) => {
    if (approve && !valid) {
      toast.warning('Onaylamak için geçerli bir plaka girin (ör. 34 ABC 123).');
      return;
    }
    setBusy(approve ? 'approve' : 'reject');
    try {
      const res = await resolveReview(item.id, { correctedPlate: normalizePlate(plate), approve });
      if (approve && res?.decision !== 'Allowed') {
        setDenied({ ...res, plate: normalizePlate(plate) });
        setBusy(null);
        return;
      }
      const closed = await closeDuplicates();
      const info = decisionInfo(res?.decision);
      const extra = closed > 0 ? ` (${closed} tekrar okuma kapatıldı)` : '';
      const msg = `${normalizePlate(plate) || item.plateRead}: ${res?.message || info.label}${extra}`;
      if (approve) toast.success(msg);
      else toast.info(msg);
      onResolved(item.id);
    } catch (err) {
      toast.error(err);
      setBusy(null);
    }
  };

  return (
    <li className={`list-group-item ${styles.row} ${stale ? styles.stale : ''}`}>
      <div className={styles.meta}>
        <span className={`badge text-bg-${item.gate === 'Exit' ? 'dark' : 'primary'}`}>
          <i aria-hidden="true" className={`bi ${item.gate === 'Exit' ? 'bi-box-arrow-right' : 'bi-box-arrow-in-right'} me-1`} />
          {gateLabel(item.gate)}
        </span>
        <span className="small text-secondary text-nowrap" title={formatDateTime(item.createdAt)}>
          {timeAgo(item.createdAt)}
        </span>
        {group.count > 1 && (
          <span className="badge rounded-pill text-bg-warning" title={`Aynı plaka ${group.count} kez okundu`}>
            ×{group.count}
          </span>
        )}
        {lotLabel && (
          <span className="small text-secondary text-truncate" title={lotLabel}>
            <i aria-hidden="true" className="bi bi-buildings me-1" />
            {lotLabel}
          </span>
        )}
      </div>

      {img && <img src={img} alt={`Plaka kırpıntısı: ${item.plateRead || 'okunamadı'}`} className={styles.thumb} />}

      <div className={`small ${styles.read}`}>
        <span className="text-secondary">Okunan </span>
        <strong className="font-monospace">{item.plateRead || '—'}</strong>
        <span className={`ms-2 fw-semibold text-${confVariant}`}>{formatPercent(conf)}</span>
      </div>

      <div className={styles.actions}>
        <label className="visually-hidden" htmlFor={inputId}>
          Doğru plaka
        </label>
        <input
          id={inputId}
          className={`form-control form-control-sm font-monospace ${styles.input} ${plate && !valid ? 'is-invalid' : ''}`}
          value={plate}
          maxLength={12}
          onChange={(e) => setPlate(normalizePlate(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === 'Enter') resolve(true);
          }}
        />
        <button type="button" className="btn btn-sm btn-success" disabled={!!busy || !valid} onClick={() => resolve(true)}>
          {busy === 'approve' ? <span className="spinner-border spinner-border-sm me-1" /> : <i aria-hidden="true" className="bi bi-check-lg me-1" />}
          Onayla
        </button>
        <button type="button" className="btn btn-sm btn-outline-danger" disabled={!!busy} onClick={() => resolve(false)}>
          {busy === 'reject' ? <span className="spinner-border spinner-border-sm me-1" /> : <i aria-hidden="true" className="bi bi-x-lg me-1" />}
          Reddet
        </button>
        {onManual && (
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            disabled={!!busy}
            onClick={() => onManual(normalizePlate(plate), item)}
            title="Plakayı Manuel Geçiş formuna aktar (göndermez)"
          >
            <i aria-hidden="true" className="bi bi-sign-turn-right me-1" />
            Manuel
          </button>
        )}
      </div>

      {denied && (
        <div className={`alert alert-warning small py-2 mb-0 ${styles.denied}`} role="status">
          <strong>{denied.message || 'Geçişe izin verilmedi.'}</strong>{' '}
          {Number(denied.fee) > 0 ? (
            <>
              Kayıt kuyrukta bekliyor. <Link to={`/operator/aktif-araclar?plaka=${denied.plate}`}>Ödemeyi alın</Link>, sonra yeniden onaylayın.
            </>
          ) : (
            'Kayıt kuyrukta bekliyor. Plakayı düzeltip yeniden onaylayın ya da reddedin.'
          )}
        </div>
      )}
    </li>
  );
}
