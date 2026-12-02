import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { ROLES } from '../auth/roles';
import { isDesktop } from './bridge';

// Masaüstü kabuğunun global kısayollar için window üzerinde yayınladığı olaylar
export const SHORTCUT_EVENTS = {
  manualGate: 'sharkpark:shortcut:manual-gate',
  plateSearch: 'sharkpark:shortcut:plate-search',
};

const MANUAL_GATE_PATH = '/operator/manuel-gecis';
const PLATE_SEARCH_PATH = '/operator/aktif-araclar';
const PLATE_SEARCH_SELECTOR = '[data-shortcut="plate-search"]';

/** Plaka arama alanını bulup odaklar; alan sayfa yüklenene kadar kısa süre beklenir. */
function focusPlateSearch(timeoutMs = 2000) {
  const started = performance.now();
  const tryFocus = () => {
    const el = document.querySelector(PLATE_SEARCH_SELECTOR);
    if (el) {
      el.focus();
      if (typeof el.select === 'function') el.select();
      return;
    }
    if (performance.now() - started < timeoutMs) requestAnimationFrame(tryFocus);
  };
  requestAnimationFrame(tryFocus);
}

/**
 * Masaüstü global kısayol dinleyicisi (yalnızca masaüstünde etkin; web'de hiçbir şey yapmaz).
 *  - sharkpark:shortcut:manual-gate  → Manuel Geçiş ekranı
 *  - sharkpark:shortcut:plate-search → sayfada plaka arama alanı varsa ona odaklanır, yoksa Aktif
 *                                      Araçlar'a gidip arama alanına odaklanır
 * Yalnızca Operatör / Yönetici oturumunda çalışır.
 */
export default function useDesktopShortcuts() {
  const navigate = useNavigate();
  const location = useLocation();
  const { role } = useAuth();
  const allowed = role === ROLES.Operator || role === ROLES.Admin;
  const desktop = isDesktop();
  const pathname = location.pathname;

  useEffect(() => {
    if (!desktop || !allowed) return undefined;

    const onManualGate = () => {
      if (pathname !== MANUAL_GATE_PATH) navigate(MANUAL_GATE_PATH);
    };
    const onPlateSearch = () => {
      if (!document.querySelector(PLATE_SEARCH_SELECTOR) && pathname !== PLATE_SEARCH_PATH) {
        navigate(PLATE_SEARCH_PATH);
      }
      focusPlateSearch();
    };

    window.addEventListener(SHORTCUT_EVENTS.manualGate, onManualGate);
    window.addEventListener(SHORTCUT_EVENTS.plateSearch, onPlateSearch);
    return () => {
      window.removeEventListener(SHORTCUT_EVENTS.manualGate, onManualGate);
      window.removeEventListener(SHORTCUT_EVENTS.plateSearch, onPlateSearch);
    };
  }, [desktop, allowed, navigate, pathname]);
}
