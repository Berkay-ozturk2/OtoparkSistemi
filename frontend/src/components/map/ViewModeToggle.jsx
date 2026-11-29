import { useId } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { SPRING } from '../../utils/motion';
import styles from './ViewModeToggle.module.css';

/**
 * Bölümlü görünüm seçici (ör. 3D / 2D). Etkin seçeneğin zemini layoutId ile kayar.
 *  options : [{ value, label, icon, disabled, title }]
 */
export default function ViewModeToggle({ value, onChange, options, label = 'Görünüm', size = 'sm' }) {
  const id = useId();
  return (
    <LayoutGroup id={`vmt-${id}`}>
      <div className={`${styles.group} ${size === 'sm' ? styles.sm : ''}`} role="group" aria-label={label}>
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              className={`${styles.option} ${active ? styles.active : ''}`}
              onClick={() => !active && onChange(o.value)}
              disabled={o.disabled}
              aria-pressed={active}
              title={o.title}
            >
              {active && <motion.span layoutId="pill" className={styles.pill} transition={SPRING.snappy} aria-hidden="true" />}
              <span className={styles.content}>
                {o.icon && <i aria-hidden="true" className={`bi ${o.icon}`} />}
                {o.label}
              </span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
