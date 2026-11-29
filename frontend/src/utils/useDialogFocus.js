import { useEffect, useRef } from 'react';

export const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal ve çekmece için ortak erişilebilirlik davranışı:
 *  - açılınca odak pencereye (ilk odaklanabilir öğeye) taşınır, kapanınca açan öğeye döner
 *  - Tab pencere içinde döner, Escape kapatır (closeOnEscape=false ise kapatmaz)
 *  - açıkken sayfa kaydırması kilitlenir (body.modal-open)
 *
 * firstSelector: önce odaklanacak bölge (ör. '.modal-body'); bulunamazsa pencerenin ilk öğesi.
 */
export default function useDialogFocus(ref, open, onClose, { closeOnEscape = true, firstSelector } = {}) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const opener = document.activeElement;
    const root = ref.current;
    const first = (firstSelector && root?.querySelector(`${firstSelector} ${FOCUSABLE}`)) || root?.querySelector(FOCUSABLE);
    (first || root)?.focus();
    document.body.classList.add('modal-open');
    return () => {
      document.body.classList.remove('modal-open');
      if (opener && typeof opener.focus === 'function' && document.contains(opener)) opener.focus();
    };
  }, [open, ref, firstSelector]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape' && closeOnEscape) {
        onCloseRef.current?.();
        return;
      }
      if (e.key !== 'Tab' || !ref.current) return;
      const items = [...ref.current.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, ref, closeOnEscape]);
}
