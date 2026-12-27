/*
  From Uiverse.io by EddyBel - https://uiverse.io/EddyBel/slimy-penguin-36
  MIT License, Copyright (c) EddyBel (Eduardo Rangel)
*/
import { useTheme } from '../theme/theme';
import styles from './ThemeToggle.module.css';

/**
 * Açık/koyu mod anahtarı (arkasında renkli ışıma, yavaşça süzülen kapsül).
 * İşaretli = koyu mod. Klavyeyle Boşluk tuşu ile değişir.
 */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  const label = dark ? 'Açık moda geç' : 'Koyu moda geç';
  return (
    <label className={`${styles.switch} ${className}`} title={label}>
      <input
        type="checkbox"
        role="switch"
        className={styles.checkbox}
        checked={dark}
        onChange={toggle}
        aria-label="Koyu mod"
      />
      <span className={styles.slider} aria-hidden="true" />
    </label>
  );
}
