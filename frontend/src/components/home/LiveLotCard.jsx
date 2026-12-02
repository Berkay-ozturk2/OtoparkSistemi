import AnimatedNumber from '../AnimatedNumber';
import OccupancyRing from './OccupancyRing';
import styles from './LiveLotCard.module.css';

/**
 * Seçili otoparkın canlı özeti — vitrinin altına oturan ince yatay cam şerit (HUD).
 * Solda küçük doluluk halkası + otopark adı; sağda ince ayraçlarla tek satır metrikler:
 * Boş Yer · Toplam Cep · Engelli Yeri · ● Dolu · ● Rezerve. Dar ekranda metrikler ızgaraya sarar.
 * Veriyi sayfa verir (useParkingLive + LotContext); otopark değişince sayılar ve halka
 * eski değerden yenisine yumuşakça geçer (AnimatedNumber, OccupancyRing → GSAP).
 *  lotName : seçili otoparkın tam adı
 *  summary : { free, total, occupied, reserved, disabledFree, disabledTotal, occupancyRate } | null
 *  rate    : 0..1 doluluk
 */
export default function LiveLotCard({ lotName, summary, rate = 0 }) {
  const has = Boolean(summary);
  const isFull = has && summary.free === 0;
  const num = (v) => (has ? <AnimatedNumber value={v ?? 0} /> : '—');

  return (
    <section className={styles.strip} aria-label="Seçili otoparkın canlı durumu">
      <div className={styles.lot}>
        <OccupancyRing value={has ? rate : 0} empty={!has} compact label={`${lotName || 'Otopark'} doluluk`} />
        <div className={styles.lotText}>
          <span className={styles.eyebrow}>Doluluk</span>
          <h2 className={styles.name}>{lotName || 'Otopark seçilmedi'}</h2>
        </div>
      </div>

      <dl className={styles.metrics}>
        <div className={styles.metric}>
          <dt>Boş Yer</dt>
          <dd className={`${styles.free} ${isFull ? styles.full : ''}`}>{num(summary?.free)}</dd>
        </div>
        <div className={styles.metric}>
          <dt>Toplam Cep</dt>
          <dd>{num(summary?.total)}</dd>
        </div>
        <div className={styles.metric}>
          <dt>
            <span aria-hidden="true">♿ </span>Engelli Yeri
          </dt>
          <dd>
            {num(summary?.disabledFree)}
            <span className={styles.of}>/{has ? summary.disabledTotal ?? 0 : '—'}</span>
          </dd>
        </div>
        <div className={styles.metric}>
          <dt>
            <span className={`${styles.dot} ${styles.dotOccupied}`} aria-hidden="true" />
            Dolu
          </dt>
          <dd>{num(summary?.occupied)}</dd>
        </div>
        <div className={styles.metric}>
          <dt>
            <span className={`${styles.dot} ${styles.dotReserved}`} aria-hidden="true" />
            Rezerve
          </dt>
          <dd>{num(summary?.reserved)}</dd>
        </div>
      </dl>
    </section>
  );
}
