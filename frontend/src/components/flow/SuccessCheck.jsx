import { motion } from 'motion/react';
import { successCheck } from '../../utils/motion';
import styles from './SuccessCheck.module.css';

/**
 * Başarılı işlem onayı. Daire yay ile büyür, onay işareti köşesinden büyüyerek belirir, halka söner.
 * Çizim stroke-dashoffset ile değil, scale/opacity ile yapılır (yalnızca transform/opacity).
 */
export default function SuccessCheck({ size = 88, title = 'İşlem başarılı', className = '' }) {
  return (
    <span className={`${styles.wrap} ${className}`} style={{ width: size, height: size }}>
      <motion.span className={styles.halo} aria-hidden="true" {...successCheck.halo} />
      <svg viewBox="0 0 52 52" width={size} height={size} role="img" aria-label={title} className={styles.svg}>
        <motion.circle cx="26" cy="26" r="24" className={styles.circle} style={{ originX: 0.5, originY: 0.5 }} {...successCheck.circle} />
        {/* Köken onay işaretinin alt köşesi (22.5, 35): işaret oradan açılır */}
        <motion.path d="M15 27.5 L22.5 35 L37.5 19" className={styles.mark} style={{ originX: 0.33, originY: 1 }} {...successCheck.mark} />
      </svg>
    </span>
  );
}
