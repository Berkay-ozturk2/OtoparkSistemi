import AnimatedNumber from '../AnimatedNumber';
import OccupancyRing from './OccupancyRing';
import styles from './LiveLotCard.module.css';

/**
 * Seçili otoparkın canlı özeti (ana sayfa üst bölümü, sağ sütun):
 * üstte otoparkın tam adı, solda doluluk halkası, sağda alt alta boş yer / toplam cep / engelli yeri,
 * altta ince ayraçla dolu / rezerve kırılımı.
 * Veriyi sayfa verir (useParkingLive + LotContext); otopark değişince sayılar ve halka
 * eski değerden yenisine yumuşakça geçer (AnimatedNumber, OccupancyRing → GSAP).
 *  lotName : seçili otoparkın tam adı
 *  summary : { free, total, occupied, disabledFree, disabledTotal, occupancyRate } | null
 *  rate    : 0..1 doluluk
 */
export default function LiveLotCard({ lotName, summary, rate = 0 }) {
  const has = Boolean(summary);
  const isFull = has && summary.free === 0;

  return (
    <section className={styles.card} aria-label="Seçili otoparkın canlı durumu">
      <h2 className={styles.name}>{lotName || 'Otopark seçilmedi'}</h2>

      <div className={styles.body}>
        <OccupancyRing value={has ? rate : 0} empty={!has} label={`${lotName || 'Otopark'} doluluk`} />

        <dl className={styles.metrics}>
          <div className={styles.metric}>
            <dd className={`${styles.free} ${isFull ? styles.full : ''}`}>{has ? <AnimatedNumber value={summary.free} /> : '—'}</dd>
            <dt>Boş Yer</dt>
          </div>
          <div className={styles.metric}>
            <dd>{has ? <AnimatedNumber value={summary.total} /> : '—'}</dd>
            <dt>Toplam Cep</dt>
          </div>
          <div className={styles.metric}>
            <dd>
              {has ? <AnimatedNumber value={summary.disabledFree ?? 0} /> : '—'}
              <span>/{has ? summary.disabledTotal ?? 0 : '—'}</span>
            </dd>
            <dt>
              <span aria-hidden="true">♿ </span>Engelli Yeri
            </dt>
          </div>
        </dl>
      </div>

      <div className={styles.breakdown}>
        <span className={styles.breakItem}>
          <span className={`${styles.dot} ${styles.dotOccupied}`} aria-hidden="true" />
          Dolu: <strong>{has ? <AnimatedNumber value={summary.occupied ?? 0} /> : '—'}</strong>
        </span>
        <span className={styles.breakItem}>
          <span className={`${styles.dot} ${styles.dotReserved}`} aria-hidden="true" />
          Rezerve: <strong>{has ? <AnimatedNumber value={summary.reserved ?? 0} /> : '—'}</strong>
        </span>
      </div>
    </section>
  );
}
