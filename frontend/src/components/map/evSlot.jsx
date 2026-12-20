import styles from './EvSlot.module.css';

/**
 * Elektrikli araç (EA) şarj yeri yardımcıları — Konu 1.
 * Şarj ünitesi cep türünden (Standart / Engelli) bağımsız bir özelliktir: slot.hasCharger.
 * Yönetmeliğe göre park yerlerinin en az %10'u sunucuda atanır; yönetici krokiden değiştirebilir.
 */
export const isEvSlot = (slot) => slot?.hasCharger === true;

export const EV_LABEL = 'Elektrikli araç şarj yeri';
export const EV_SHORT = 'Şarj';

/** Şimşek simgesi (24×24 birim), (cx, cy) merkezli. Yazı tipinden bağımsız. */
export function BoltIcon({ cx, cy, size, className = styles.bolt }) {
  const k = size / 24;
  return (
    <path
      transform={`translate(${cx - size / 2} ${cy - size / 2}) scale(${k})`}
      d="M13.6 1.5 4.8 13.4h6.1L9.9 22.5l9.3-12.6h-6.2z"
      className={className}
      aria-hidden="true"
    />
  );
}

/**
 * 2D krokide şarjlı cebin işaretleri. g: {x, y, w, h}; st: 'free' | 'occupied' | 'reserved' | 'inactive'.
 * Boş cepte kesikli iç kenarlık çizilir (ana simge olarak şimşeği çağıran bileşen basar);
 * dolu/rezerve cepte köşede küçük şimşek rozeti çıkar.
 */
export function EvSlotMarks({ g, st, rx }) {
  if (st === 'inactive') return null;
  const short = Math.min(g.w, g.h);
  if (st === 'free') {
    if (short <= 20) return null;
    return <rect x={g.x + 4} y={g.y + 4} width={g.w - 8} height={g.h - 8} rx={Math.max(1, rx - 3)} className={styles.inner} />;
  }
  const r = Math.max(6, Math.min(short * 0.17, 12));
  const cx = g.x + r + 2;
  const cy = g.y + g.h - r - 2;
  return (
    <g aria-hidden="true">
      <circle cx={cx} cy={cy} r={r} className={styles.badgeBg} />
      <BoltIcon cx={cx} cy={cy} size={r * 1.5} className={styles.badgeBolt} />
    </g>
  );
}

/** Lejant öğesi: "⚡ Şarj yeri (2/3 boş)" */
export function EvLegendItem({ free, total }) {
  if (!total) return null;
  return (
    <span>
      <span className={`legend-dot ${styles.legendDot}`} /> Şarj yeri ({free}/{total} boş)
    </span>
  );
}

/** Rozet: detay kartı ve listelerde */
export function EvChip({ children = EV_SHORT, className = '', title = EV_LABEL }) {
  return (
    <span className={`badge ${styles.chip} ${className}`} title={title}>
      <span aria-hidden="true">⚡</span>
      {children}
    </span>
  );
}

/** Sınıf adları (kroki bileşeni rect/text'e ekler) */
export const evClass = styles;
