// Açık / koyu mod yönetimi.
// Seçim localStorage'da saklanır; seçim yoksa koyu mod (varsayılan) kullanılır.
// İlk boyamadan önce index.html içindeki küçük betik aynı kuralı uygular (parlama olmaz).

import { useCallback, useEffect, useState } from 'react';

export const THEME_KEY = 'akillipark_theme';
export const THEME_EVENT = 'akillipark:theme';

/** Kullanıcı seçim yapmadıysa uygulanan mod */
export const DEFAULT_THEME = 'dark';

function storedTheme() {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

/** Kayıtlı seçim yoksa varsayılan mod (koyu). */
export function systemTheme() {
  return DEFAULT_THEME;
}

export function currentTheme() {
  return document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'dark' : 'light';
}

function applyTheme(mode) {
  const root = document.documentElement;
  root.setAttribute('data-bs-theme', mode);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', getComputedStyle(root).getPropertyValue('--ap-chrome-1').trim() || '#080402');
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: mode }));
}

/** CSS token değerini okur (grafik, harita gibi JS ile boyanan yerler için). */
export function cssToken(name, fallback = '') {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/** Tema durumu ve değiştirici. Seçim yapılmadıkça koyu mod kullanılır. */
export function useTheme() {
  const [theme, setThemeState] = useState(currentTheme);

  useEffect(() => {
    const onTheme = (e) => setThemeState(e.detail);
    window.addEventListener(THEME_EVENT, onTheme);
    // Kayıtlı seçim yoksa varsayılanı uygula (index.html betiği zaten uyguladı; bu yalnızca güvence)
    if (!storedTheme() && currentTheme() !== DEFAULT_THEME) applyTheme(DEFAULT_THEME);
    return () => window.removeEventListener(THEME_EVENT, onTheme);
  }, []);

  const setTheme = useCallback((mode) => {
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch {
      /* gizli sekme: yalnızca bu oturumda uygulanır */
    }
    applyTheme(mode);
  }, []);

  const toggle = useCallback(() => setTheme(currentTheme() === 'dark' ? 'light' : 'dark'), [setTheme]);

  return { theme, setTheme, toggle };
}
