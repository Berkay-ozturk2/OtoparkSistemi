import { formatDateTime, formatPercent, gateLabel, timeAgo } from '../../utils/format';
import styles from './DesktopReviewRow.module.css';

export default function DesktopReviewRow({ item, image, plate, valid, busy, onPlateChange, onResolve, onManual, expanded = false }) {
  const Container = expanded ? 'div' : 'li';
  return (
    <Container className={expanded ? styles.inspector : styles.row}>
      <div className={styles.metadata}>
        <strong>{gateLabel(item.gate)} · {item.plateRead || 'Plaka okunamadı'}</strong>
        <span title={formatDateTime(item.createdAt)}>{timeAgo(item.createdAt)}</span>
        <span>{formatPercent(Number(item.confidence) || 0)} güven</span>
        {item.cameraId && <span>{item.cameraId}</span>}
      </div>
      {expanded ? (
        <div className={styles.preview}>
          {image ? <img src={image} alt={`Plaka görüntüsü: ${item.plateRead || 'okunamadı'}`} /> : <p>Bu okuma için plaka görüntüsü yok.</p>}
        </div>
      ) : image && <img className={styles.crop} src={image} alt={`Plaka görüntüsü: ${item.plateRead || 'okunamadı'}`} />}
      <form className={styles.controls} onSubmit={(event) => { event.preventDefault(); if (valid && !busy) onResolve(true); }}>
        <label className={expanded ? styles.plateLabel : 'visually-hidden'} htmlFor={`rv-${item.id}`}>Doğru plaka</label>
        <input
          id={`rv-${item.id}`}
          value={plate}
          maxLength={12}
          placeholder="34 ABC 123"
          aria-invalid={Boolean(plate && !valid)}
          disabled={Boolean(busy)}
          onChange={(event) => onPlateChange(event.target.value)}
        />
        <button type="submit" className={styles.approve} disabled={Boolean(busy) || !valid}>{busy === 'approve' ? 'Onaylanıyor…' : 'Onayla'}</button>
        <button type="button" disabled={Boolean(busy)} onClick={() => onResolve(false)}>{busy === 'reject' ? 'Reddediliyor…' : 'Reddet'}</button>
        {onManual && <button type="button" disabled={Boolean(busy)} onClick={onManual}>{expanded ? 'Manuel Geçiş' : 'Manuel'}</button>}
      </form>
    </Container>
  );
}
