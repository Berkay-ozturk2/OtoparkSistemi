import { useId } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { DUR, MOTION_EASE, SPRING } from '../../utils/motion';
import styles from './Stepper.module.css';

/**
 * Akış adım göstergesi. İlerleme çizgisi scaleX ile dolar, etkin adımın halkası
 * layoutId ile bir sonraki adıma kayar. Tamamlanan adımlar onay işareti alır.
 *  steps   : ['Plaka', 'Ödeme', 'Sonuç'] ya da [{ label, hint }]
 *  current : 0 tabanlı etkin adım
 */
export default function Stepper({ steps, current = 0, label = 'İşlem adımları', className = '' }) {
  const id = useId();
  const items = steps.map((s) => (typeof s === 'string' ? { label: s } : s));
  const last = Math.max(items.length - 1, 1);
  const progress = Math.min(Math.max(current, 0), last) / last;

  return (
    <LayoutGroup id={`stepper-${id}`}>
      <nav className={`${styles.stepper} ${className}`} aria-label={label} style={{ '--steps': items.length }}>
        <div className={styles.track} aria-hidden="true">
          <motion.span
            className={styles.fill}
            initial={false}
            animate={{ scaleX: progress }}
            transition={{ duration: DUR.page, ease: MOTION_EASE.emphasized }}
          />
        </div>
        <ol className={styles.list}>
          {items.map((s, i) => {
            const state = i < current ? 'done' : i === current ? 'active' : 'todo';
            return (
              <li key={s.label} className={`${styles.step} ${styles[state] ?? ''}`} aria-current={state === 'active' ? 'step' : undefined}>
                <span className={styles.dot}>
                  {state === 'active' && <motion.span layoutId="ring" className={styles.ring} transition={SPRING.gentle} />}
                  <span className={styles.num}>{state === 'done' ? <Check size={15} strokeWidth={3} aria-hidden="true" /> : i + 1}</span>
                </span>
                <span className={styles.label}>
                  {s.label}
                  <span className="visually-hidden">{state === 'done' ? ' (tamamlandı)' : state === 'active' ? ' (şu an)' : ''}</span>
                </span>
                {s.hint && <span className={styles.hint}>{s.hint}</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </LayoutGroup>
  );
}
