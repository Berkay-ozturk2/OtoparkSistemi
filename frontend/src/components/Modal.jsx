import { useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { modalSpring } from '../utils/motion';
import useDialogFocus from '../utils/useDialogFocus';
import styles from './Modal.module.css';

/**
 * Bootstrap görünümlü, React ile kontrol edilen modal (bootstrap JS gerekmez).
 * Bulanık arka perde + yaylı açılış/kapanış (utils/motion.js → modalSpring).
 * Erişilebilirlik: açılınca odak pencereye taşınır, Tab pencere içinde döner, kapanınca odak geri döner.
 * size: undefined | 'sm' | 'lg' | 'xl'
 * tone: başlık simgesinin rengi (primary | danger | warning | success | info)
 */
export default function Modal({ show, title, icon, onClose, children, footer, size, staticBackdrop = false, tone = 'primary' }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  useDialogFocus(dialogRef, show, onClose, { closeOnEscape: !staticBackdrop, firstSelector: '.modal-body' });

  return createPortal(
    <AnimatePresence>
      {show && (
        <div key="modal" className={styles.layer}>
          <motion.div className={styles.backdrop} aria-hidden="true" {...modalSpring.backdrop} />
          <div
            ref={dialogRef}
            className={`modal d-block ${styles.modal}`}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget && !staticBackdrop) onClose?.();
            }}
          >
            <motion.div
              className={`modal-dialog modal-dialog-centered modal-dialog-scrollable ${size ? `modal-${size}` : ''}`}
              {...modalSpring.panel}
            >
              <div className={`modal-content ${styles.content}`}>
                <div className="modal-header">
                  <h2 id={titleId} className="modal-title h5 d-flex align-items-center gap-2">
                    {icon && (
                      <span className={`${styles.icon} ${styles[`tone-${tone}`] || ''}`} aria-hidden="true">
                        <i className={`bi ${icon}`} />
                      </span>
                    )}
                    {title}
                  </h2>
                  {onClose && <button type="button" className="btn-close" aria-label="Kapat" onClick={onClose} />}
                </div>
                <div className="modal-body">{children}</div>
                {footer && <div className="modal-footer">{footer}</div>}
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
