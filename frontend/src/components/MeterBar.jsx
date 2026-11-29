import { useEffect, useRef } from 'react';
import { DUR, EASE, dur, gsap } from '../utils/motion';
import styles from './MeterBar.module.css';

/** Doluluk oranına göre çubuk rengi: Powder Blue → amber (%60) → kritik kırmızı (%90). */
export function meterTone(v) {
  if (v >= 0.9) return 'bg-danger';
  if (v >= 0.6) return 'bg-warning';
  return 'bg-info'; // düşük doluluk: Powder Blue (aktif veri göstergesi)
}

/**
 * Yüzde çubuğu. Genişlik yerine scaleX animasyonu (yerleşim yeniden hesaplanmaz).
 *  value     : 0..1
 *  label     : ekran okuyucu için ad (ör. "A bölgesi doluluk")
 *  tone      : 'auto' → doluluğa göre yeşil/sarı/kırmızı; verilmezse barClassName kullanılır
 *  showValue : çubuğun yanında yüzdeyi yazar
 */
export default function MeterBar({ value, label, barClassName = '', className = '', tone, showValue = false }) {
  const bar = useRef(null);
  const v = Math.max(0, Math.min(1, Number(value) || 0));
  const pct = Math.round(v * 100);
  const toneClass = tone === 'auto' ? meterTone(v) : barClassName;

  useEffect(() => {
    if (!bar.current) return undefined;
    const tween = gsap.to(bar.current, { scaleX: v, duration: dur(DUR.count), ease: EASE.out, overwrite: true });
    return () => tween.kill();
  }, [v]);

  const meter = (
    <div
      className={`progress meter-bar ${styles.track} ${showValue ? 'flex-grow-1' : className}`}
      role="progressbar"
      aria-label={label}
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuetext={`%${pct}`}
    >
      <div ref={bar} className={`progress-bar ${styles.bar} ${toneClass}`} style={{ width: '100%', transform: 'scaleX(0)' }} />
    </div>
  );

  if (!showValue) return meter;
  return (
    <div className={`d-flex align-items-center gap-2 ${className}`}>
      {meter}
      <span className={styles.value} aria-hidden="true">
        %{pct}
      </span>
    </div>
  );
}
