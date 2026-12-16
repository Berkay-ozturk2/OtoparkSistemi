import { GATE_FEED_FILTERS } from '../../utils/gateFeed';

/** Son geçiş olayları filtresi (Tümü / Giriş / Çıkış / Reddedilen / Onay bekleyen) */
export default function GateFeedFilter({ value, onChange, className = '' }) {
  return (
    <div className={`btn-group btn-group-sm flex-wrap ${className}`} role="group" aria-label="Olay filtresi">
      {GATE_FEED_FILTERS.map((f) => (
        <button
          key={f.value}
          type="button"
          className={`btn ${value === f.value ? 'btn-primary' : 'btn-outline-primary'}`}
          aria-pressed={value === f.value}
          onClick={() => onChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
