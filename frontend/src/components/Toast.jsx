import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import { toastSlide } from '../utils/motion';
import { setWebNotifier } from '../platform/bridge';
import styles from './Toast.module.css';

const ToastContext = createContext(null);

const ICONS = {
  success: CircleCheck,
  danger: CircleAlert,
  warning: TriangleAlert,
  info: Info,
};

/** Tek bildirim: üzerine gelince / odaklanınca süresi durur, kalan süre alttaki çubukta görünür */
function ToastItem({ toast, onDismiss }) {
  const { id, message, variant, timeout } = toast;
  const Icon = ICONS[variant] || ICONS.info;
  const [paused, setPaused] = useState(false);
  const remaining = useRef(timeout);
  const startedAt = useRef(0);

  useEffect(() => {
    if (!timeout || paused) return undefined;
    startedAt.current = Date.now();
    const t = setTimeout(() => onDismiss(id), remaining.current);
    return () => {
      clearTimeout(t);
      remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt.current));
    };
  }, [id, timeout, paused, onDismiss]);

  return (
    <motion.div
      {...toastSlide}
      className={`${styles.toast} ${styles[variant] || styles.info}`}
      role={variant === 'danger' ? 'alert' : 'status'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className={styles.icon} aria-hidden="true">
        <Icon size={20} strokeWidth={2.2} />
      </span>
      <div className={styles.message}>{message}</div>
      <button type="button" className={styles.close} aria-label="Kapat" onClick={() => onDismiss(id)}>
        <X size={16} aria-hidden="true" />
      </button>
      {timeout > 0 && (
        <span
          className={styles.progress}
          style={{ animationDuration: `${timeout}ms`, animationPlayState: paused ? 'paused' : 'running' }}
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
}

/** Bildirim (toast) sağlayıcısı: en çok 5 bildirim yığınlanır, yenisi altta belirir */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const show = useCallback((message, variant = 'success', timeout = 4000) => {
    idRef.current += 1;
    const id = idRef.current;
    setToasts((list) => [...list.slice(-4), { id, message, variant, timeout }]);
    return id;
  }, []);

  // Platform katmanı (platform/bridge.js → notify) web'de bu toast'ı kullanır
  useEffect(() => setWebNotifier(show), [show]);

  const value = useMemo(
    () => ({
      show,
      success: (m) => show(m, 'success'),
      error: (m) => show(typeof m === 'string' ? m : m?.message || 'İşlem tamamlanamadı. Tekrar deneyin.', 'danger', 6000),
      warning: (m) => show(m, 'warning'),
      info: (m) => show(m, 'info'),
      dismiss,
    }),
    [show, dismiss],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className={styles.stack} aria-live="polite" aria-relevant="additions">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <ToastItem key={t.id} toast={t} onDismiss={dismiss} />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast, ToastProvider içinde kullanılmalıdır.');
  return ctx;
}
