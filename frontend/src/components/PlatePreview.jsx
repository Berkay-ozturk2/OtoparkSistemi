import { AnimatePresence, motion } from 'motion/react';
import PlateBadge from './PlateBadge';
import { isValidPlate, normalizePlate } from '../utils/plate';
import { crossFade, SPRING } from '../utils/motion';
import styles from './PlatePreview.module.css';

/**
 * Yazılırken canlı TR plaka önizlemesi. Biçim geçerli olunca plaka belirgin hâle gelir
 * ve onay notu çıkar; geçersizken soluk kalır ve ipucu gösterir.
 *  value : alandaki ham metin
 *  hint  : geçersizken gösterilecek kısa not
 */
export default function PlatePreview({ value, hint = 'Örnek biçim: 34 ABC 123', size = 'lg', className = '' }) {
  const norm = normalizePlate(value || '');
  const valid = norm.length > 0 && isValidPlate(norm);
  const empty = norm.length === 0;
  const state = valid ? 'ok' : empty ? 'empty' : 'hint';

  return (
    <div className={`${styles.wrap} ${className}`}>
      <motion.div
        className={styles.plate}
        aria-hidden={empty ? 'true' : undefined}
        initial={false}
        animate={{ scale: valid ? 1 : 0.97, opacity: empty ? 0.4 : valid ? 1 : 0.8 }}
        transition={SPRING.snappy}
      >
        <PlateBadge plate={empty ? '34ABC123' : norm} size={size} />
      </motion.div>
      <span className="visually-hidden" aria-live="polite">
        {valid ? 'Plaka biçimi uygun' : ''}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={state} className={`${styles.status} ${valid ? styles.ok : ''}`} aria-hidden="true" {...crossFade}>
          {valid ? (
            <>
              <i className="bi bi-check-circle-fill me-1" aria-hidden="true" />
              Plaka biçimi uygun
            </>
          ) : empty ? (
            'Plakanızı yazdıkça burada görünür'
          ) : (
            hint
          )}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
