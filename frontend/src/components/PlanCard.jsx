/*
  From Uiverse.io by Yaya12085 - https://uiverse.io/Yaya12085/splendid-firefox-37
  MIT License, Copyright (c) Yaya12085 (Yaya Mohamed)
*/
import styles from './PlanCard.module.css';

function Check() {
  return (
    <span className={styles.icon} aria-hidden="true">
      <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 0h24v24H0z" fill="none" />
        <path fill="currentColor" d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z" />
      </svg>
    </span>
  );
}

/**
 * Abonelik paket kartı (radyo seçeneği). Kartın tamamı <label>; içindeki gizli
 * radio formun parçasıdır, "Paketi seç" düğmesi yalnızca görseldir.
 *  price, per   : fiyat etiketi ("₺1.200,00" / "ay")
 *  title, info  : paket adı ve kısa açıklama
 *  features     : [ReactNode] tikli satırlar
 *  checked, invalid, inputProps : radio durumu ve özellikleri (name, value, onChange…)
 */
export default function PlanCard({ price, per, title, info, features = [], checked = false, invalid = false, inputProps }) {
  return (
    <label className={`${styles.plan} ${checked ? styles.checked : ''} ${invalid ? styles.invalid : ''}`}>
      <input type="radio" className="visually-hidden" checked={checked} {...inputProps} />
      <span className={styles.inner}>
        <span className={styles.pricing}>
          <span>
            {price} {per && <small>/ {per}</small>}
          </span>
        </span>
        <span className={styles.title}>{title}</span>
        {info && <span className={styles.info}>{info}</span>}
        {features.length > 0 && (
          <span className={styles.features} role="list">
            {features.map((f, i) => (
              <span key={i} className={styles.feature} role="listitem">
                <Check />
                <span>{f}</span>
              </span>
            ))}
          </span>
        )}
        <span className={styles.action}>
          <span className={styles.button} aria-hidden="true">
            {checked ? (
              <>
                <i className="bi bi-check-lg" /> Seçildi
              </>
            ) : (
              'Paketi seç'
            )}
          </span>
        </span>
      </span>
    </label>
  );
}
