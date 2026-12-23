/**
 * "Tüm otoparklar" anahtarı: kapalıyken liste üst bardaki seçili otoparkı gösterir,
 * açıkken bütün otoparkları. (Otopark seçimi üst barda tek yerdedir.)
 */
export default function AllLotsSwitch({ id, checked, onChange, className = '' }) {
  return (
    <div className={`form-check form-switch mb-0 ${className}`}>
      <input
        className="form-check-input"
        type="checkbox"
        role="switch"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <label className="form-check-label small text-nowrap" htmlFor={id}>
        Tüm otoparklar
      </label>
    </div>
  );
}
