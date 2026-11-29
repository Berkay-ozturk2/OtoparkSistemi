import styles from './Skeleton.module.css';

/**
 * İskelet (yer tutucu) blokları: içerik gelene kadar sayfanın şeklini gösterir.
 * Parıltı yalnızca transform ile kayar; "hareketi azalt" açıkken durağandır.
 * Ekran okuyucular için kapsayıcıda role="status" + görünmez metin bulunur.
 */
export function Skeleton({ width, height = '0.875rem', radius, circle = false, className = '', style }) {
  return (
    <span
      className={`${styles.bone} ${circle ? styles.circle : ''} ${className}`}
      style={{ width, height: circle ? width : height, borderRadius: radius, ...style }}
      aria-hidden="true"
    />
  );
}

/** Birden çok metin satırı; son satır kısa */
export function SkeletonText({ lines = 3, className = '' }) {
  return (
    <span className={`${styles.stack} ${className}`} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} width={i === lines - 1 && lines > 1 ? '60%' : '100%'} />
      ))}
    </span>
  );
}

function Status({ label, children, className = '' }) {
  return (
    <div className={className} role="status" aria-live="polite">
      <span className="visually-hidden">{label}</span>
      {children}
    </div>
  );
}

/** Kart iskeleti (istatistik / özet kartları). count > 1 ise ızgara olarak dizilir. */
export function SkeletonCard({ count = 1, lines = 2, media = false, label = 'Yükleniyor…', className = '' }) {
  return (
    <Status label={label} className={`${count > 1 ? styles.cardGrid : ''} ${className}`}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={styles.card} aria-hidden="true">
          {media && <Skeleton height="8rem" radius="var(--ap-radius-md)" className="mb-3" />}
          <div className="d-flex align-items-center gap-3 mb-3">
            <Skeleton circle width="2.5rem" />
            <div className="flex-grow-1">
              <Skeleton width="45%" height="0.75rem" className="mb-2" />
              <Skeleton width="70%" height="1.25rem" />
            </div>
          </div>
          <SkeletonText lines={lines} />
        </div>
      ))}
    </Status>
  );
}

/** Tablo iskeleti */
export function SkeletonTable({ rows = 6, columns = 5, label = 'Tablo yükleniyor…', className = '' }) {
  const widths = ['70%', '55%', '85%', '40%', '65%', '50%'];
  return (
    <Status label={label} className={`${styles.table} ${className}`}>
      <div className={`${styles.row} ${styles.head}`} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }} aria-hidden="true">
        {Array.from({ length: columns }, (_, c) => (
          <Skeleton key={c} width="50%" height="0.7rem" />
        ))}
      </div>
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className={styles.row} style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }} aria-hidden="true">
          {Array.from({ length: columns }, (_, c) => (
            <Skeleton key={c} width={widths[(r + c) % widths.length]} />
          ))}
        </div>
      ))}
    </Status>
  );
}

/** Kroki / harita iskeleti: zemin + park yeri sıraları */
export function SkeletonMap({ height = 'clamp(18rem, 50vh, 32rem)', rows = 3, slots = 10, label = 'Kroki yükleniyor…', className = '' }) {
  return (
    <Status label={label} className={`${styles.map} ${className}`}>
      <div className={styles.mapCanvas} style={{ height }} aria-hidden="true">
        {Array.from({ length: rows }, (_, r) => (
          <div key={r} className={styles.mapRow} style={{ gridTemplateColumns: `repeat(${slots}, 1fr)` }}>
            {Array.from({ length: slots }, (_, s) => (
              <Skeleton key={s} height="100%" radius="var(--ap-radius-xs)" />
            ))}
          </div>
        ))}
        <span className={styles.mapRoad} />
      </div>
      <div className="d-flex justify-content-center gap-3 mt-2" aria-hidden="true">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} width="4.5rem" height="0.7rem" />
        ))}
      </div>
    </Status>
  );
}

export default Skeleton;
