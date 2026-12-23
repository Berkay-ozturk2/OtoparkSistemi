import { useEffect, useRef } from 'react';
import AnimatedNumber from '../AnimatedNumber';
import { DUR, EASE, dur, gsap } from '../../utils/motion';
import styles from './OccupancyRing.module.css';

const pctFormat = (v) => `%${Math.round(v)}`;

/**
 * Doluluk halkası. Yay, iki yarım dairenin döndürülmesiyle çizilir (yalnızca transform;
 * stroke-dashoffset canlandırılmaz — frontend/AGENTS.md hareket kuralı). Değer değişince GSAP ile
 * eski açıdan yenisine döner; hareket azaltmada anında ayarlanır (dur()).
 *  value : 0..1
 *  label : ekran okuyucu için ad
 *  compact : küçük boy (vitrin cam şeridi): ince yay, yalnızca yüzde
 */
export default function OccupancyRing({ value = 0, label = 'Doluluk', empty = false, compact = false }) {
  const right = useRef(null);
  const left = useRef(null);
  const state = useRef({ p: 0 });
  const v = Math.max(0, Math.min(1, Number(value) || 0));
  const critical = v >= 0.9;

  useEffect(() => {
    const paint = () => {
      const p = state.current.p;
      // Sağ yarı 0 → %50 (üstten saat yönünde), sol yarı %50 → %100
      if (right.current) right.current.style.transform = `rotate(${Math.min(p, 0.5) * 360}deg)`;
      if (left.current) left.current.style.transform = `rotate(${Math.max(0, p - 0.5) * 360}deg)`;
    };
    const tween = gsap.to(state.current, { p: v, duration: dur(DUR.count), ease: EASE.out, overwrite: true, onUpdate: paint });
    paint();
    return () => tween.kill();
  }, [v]);

  return (
    <div
      className={`${styles.ring} ${critical ? styles.critical : ''} ${compact ? styles.compact : ''}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(v * 100)}
      aria-valuetext={`%${Math.round(v * 100)}`}
    >
      <span className={styles.track} aria-hidden="true" />
      <span className={styles.glow} aria-hidden="true">
        <span className={styles.arc}>
          <span className={`${styles.half} ${styles.halfRight}`}>
            <span ref={right} className={`${styles.fill} ${styles.fillRight}`} />
          </span>
          <span className={`${styles.half} ${styles.halfLeft}`}>
            <span ref={left} className={`${styles.fill} ${styles.fillLeft}`} />
          </span>
        </span>
      </span>
      <span className={styles.center} aria-hidden="true">
        <span className={styles.pct}>{empty ? '—' : <AnimatedNumber value={v * 100} format={pctFormat} />}</span>
        <span className={styles.caption}>Doluluk</span>
      </span>
    </div>
  );
}
