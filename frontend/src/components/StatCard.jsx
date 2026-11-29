import AnimatedNumber from './AnimatedNumber';
import styles from './StatCard.module.css';

/**
 * Özet kartı.
 * variant: 'primary' | 'teal' | 'success' | 'danger' | 'warning' | 'info' | 'secondary'
 * value sayıysa değişimde eski değerden yenisine sayar (azaltılmış harekette anında).
 * interactive: kart bir bağlantının içindeyse üzerine gelince hafifçe yükselir.
 * hero: Bento ızgarasında büyük (iki satırlık) karo; içerik dikey yerleşir.
 */
export default function StatCard({
  icon = 'bi-bar-chart',
  label,
  value,
  sub,
  variant = 'primary',
  size = 'md',
  loading = false,
  interactive = false,
  hero = false,
  children,
  className = '',
}) {
  const shown = typeof value === 'number' && Number.isFinite(value) ? <AnimatedNumber value={value} /> : value;
  return (
    <div
      className={`card stat-card stat-${variant} stat-size-${size} h-100 ${styles.card} ${interactive ? styles.interactive : ''} ${hero ? styles.hero : ''} ${className}`}
    >
      <div className={`card-body d-flex gap-3 ${hero ? styles.heroBody : 'align-items-center'}`}>
        <div className="stat-icon flex-shrink-0" aria-hidden="true">
          <i aria-hidden="true" className={`bi ${icon}`} />
        </div>
        <div className="flex-grow-1 min-w-0">
          <div className="stat-label text-truncate">{label}</div>
          <div className={`stat-value ${hero ? styles.heroValue : ''}`}>
            {loading ? (
              <span className="placeholder-glow">
                <span className="placeholder col-6" />
                <span className="visually-hidden">Yükleniyor…</span>
              </span>
            ) : (
              shown
            )}
          </div>
          {sub && <div className="stat-sub text-truncate">{sub}</div>}
          {children}
        </div>
      </div>
    </div>
  );
}
