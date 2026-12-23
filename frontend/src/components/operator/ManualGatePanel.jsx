import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import GateForm from './ManualGateForm';
import { drawerSlide, modalSpring } from '../../utils/motion';
import useDialogFocus from '../../utils/useDialogFocus';
import { manualPrefillUrl } from '../../utils/manualPrefill';
import styles from './ManualGatePanel.module.css';

const panel = drawerSlide('right');

/**
 * Manuel Geçiş yan paneli: görevli ekran değiştirmeden giriş/çıkışı el ile yapar (Canlı Operasyon).
 * Aktarılan plaka yalnızca formu doldurur; işlem "Giriş/Çıkış Yap"a basmadan yapılmaz.
 *  open, onClose
 *  gate     : 'Entry' | 'Exit' — açılışta seçili kapı
 *  plate    : aktarılan plaka
 *  lotCode, lotName
 */
export default function ManualGatePanel({ open, onClose, gate = 'Exit', plate = '', lotCode, lotName }) {
  const ref = useRef(null);
  const titleId = useId();
  const [current, setCurrent] = useState(gate);
  useDialogFocus(ref, open, onClose, { firstSelector: 'form' });

  // Her açılışta istenen kapıyla başlar
  useEffect(() => {
    if (open) setCurrent(gate);
  }, [open, gate]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className={styles.root} key="manual-gate-panel">
          <motion.div className={styles.scrim} onClick={onClose} aria-hidden="true" {...modalSpring.backdrop} />
          <motion.aside
            ref={ref}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            {...panel}
          >
            <div className={styles.header}>
              <h2 id={titleId} className="h5 mb-0 d-flex align-items-center gap-2">
                <i aria-hidden="true" className="bi bi-sign-turn-right text-accent" />
                Manuel Geçiş
              </h2>
              <button type="button" className="btn-close" aria-label="Kapat" onClick={onClose} />
            </div>

            <div className={styles.body}>
              <div className="btn-group btn-group-sm w-100 mb-3" role="group" aria-label="Kapı">
                {[
                  { value: 'Entry', label: 'Giriş', icon: 'bi-box-arrow-in-right' },
                  { value: 'Exit', label: 'Çıkış', icon: 'bi-box-arrow-right' },
                ].map((g) => (
                  <button
                    key={g.value}
                    type="button"
                    className={`btn ${current === g.value ? 'btn-primary' : 'btn-outline-primary'}`}
                    aria-pressed={current === g.value}
                    onClick={() => setCurrent(g.value)}
                  >
                    <i aria-hidden="true" className={`bi ${g.icon} me-1`} />
                    {g.label}
                  </button>
                ))}
              </div>

              <GateForm
                key={`${current}-${current === gate ? plate : ''}`}
                gate={current}
                lotCode={lotCode}
                lotName={lotName}
                initialPlate={current === gate ? plate : ''}
              />

              <Link to={manualPrefillUrl({ lot: lotCode, plate, gate: current })} className="small d-inline-block mt-3" onClick={onClose}>
                Manuel Geçiş sayfasında aç (son manuel geçişler, izin kontrolü)
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
