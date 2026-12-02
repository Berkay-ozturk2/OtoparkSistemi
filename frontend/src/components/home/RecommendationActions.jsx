import styles from './RecommendationActions.module.css';

/**
 * "Önerilen bölge" kartının aksiyonları: önerilen cebi krokide göster + rezervasyona git.
 * Veri ve davranış sayfadan gelir; bu bileşen yalnızca iki düğmeyi çizer.
 *  slotCode  : önerilen ilk boş cep (ör. 'B01'); yoksa hiçbir şey çizilmez
 *  selected  : bu cep krokide şu an seçili mi (düğme "B01 Seçili" görünümüne geçer)
 *  onShow    : () => void — krokide cebi seç/odakla
 *  onReserve : () => void — rezervasyon sayfasına git
 */
export default function RecommendationActions({ slotCode, selected = false, onShow, onReserve }) {
  if (!slotCode) return null;

  return (
    <div className={styles.actions}>
      <button
        type="button"
        className={`${styles.btn} ${styles.primary} ${selected ? styles.active : ''}`}
        onClick={onShow}
        aria-pressed={selected}
        title={selected ? `${slotCode} krokide seçili` : `${slotCode} cebini krokide göster`}
      >
        <i aria-hidden="true" className={`bi ${selected ? 'bi-check2-circle' : 'bi-crosshair'}`} />
        {selected ? `${slotCode} Seçili` : `${slotCode}'i Göster`}
      </button>
      <button type="button" className={`${styles.btn} ${styles.ghost}`} onClick={onReserve}>
        <i aria-hidden="true" className="bi bi-calendar-check" />
        Rezerve Et
      </button>
    </div>
  );
}
