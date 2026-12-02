import { formatCurrency } from '../../../utils/format';

/** Park yeri: otomatik atama (ücretsiz) ya da kendi seçimi (yer seçim ücreti). Seçim ızgarası children olarak gelir. */
export default function SlotModePicker({ slotMode, selectionFee, onChange, children }) {
  const modes = [
    { key: 'auto', icon: 'bi-magic', title: 'Otomatik ata', note: 'Ücretsiz · uygun ilk yer ayrılır' },
    {
      key: 'choose',
      icon: 'bi-hand-index',
      title: 'Kendim seçeyim',
      note: selectionFee != null ? `+${formatCurrency(selectionFee)} yer seçim ücreti` : 'Ek ücretli',
    },
  ];
  return (
    <fieldset className="mb-3">
      <legend className="form-label fw-semibold fs-6 mb-2">Park yeri</legend>
      <div className="row g-2" role="radiogroup">
        {modes.map((o) => (
          <div className="col-sm-6" key={o.key}>
            <label
              className={`border rounded-3 p-2 px-3 d-flex align-items-start gap-2 h-100 ${slotMode === o.key ? 'border-2 border-info bg-accent-soft' : ''}`}
              style={{ cursor: 'pointer' }}
            >
              <input
                type="radio"
                className="form-check-input mt-1"
                name="slotMode"
                value={o.key}
                checked={slotMode === o.key}
                onChange={() => onChange(o.key)}
              />
              <span className="min-w-0">
                <span className="d-block fw-semibold">
                  <i aria-hidden="true" className={`bi ${o.icon} me-1`} />
                  {o.title}
                </span>
                <span className="d-block small text-secondary">{o.note}</span>
              </span>
            </label>
          </div>
        ))}
      </div>

      {slotMode === 'choose' && <div className="mt-2">{children}</div>}
    </fieldset>
  );
}
