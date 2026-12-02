import { Link } from 'react-router-dom';

/** Engelli park yeri seçeneği (yalnız onaylı izinli plakalar) */
export default function DisabledSlotToggle({ slotType, hasPermit, pendingPermit, onChange }) {
  const checked = slotType === 'Disabled';
  return (
    <div className={`border rounded-3 p-3 mb-3 ${checked ? 'border-primary bg-primary-subtle' : ''}`}>
      <div className="form-check form-switch mb-0">
        <input
          className="form-check-input"
          type="checkbox"
          role="switch"
          id="rz-disabled"
          checked={checked}
          disabled={!hasPermit}
          onChange={(e) => onChange(e.target.checked ? 'Disabled' : 'Standard')}
        />
        <label className="form-check-label fw-semibold" htmlFor="rz-disabled">
          <span aria-hidden="true">♿</span> Engelli park yeri
        </label>
      </div>
      {hasPermit ? (
        <div className="small text-secondary mt-1">
          Bu araç için onaylı engelli izniniz var. Girişe yakın, geniş engelli cebi rezerve edebilirsiniz.
        </div>
      ) : (
        <div className="small text-secondary mt-1">
          <i aria-hidden="true" className="bi bi-info-circle me-1" />
          Engelli park yerleri yalnızca <strong>onaylı engelli izni</strong> olan araçlar içindir.
          {pendingPermit ? (
            <> Bu plaka için başvurunuz yönetici onayı bekliyor.</>
          ) : (
            <>
              {' '}
              İzin için <Link to="/surucu">panelinizden</Link> başvurabilirsiniz.
            </>
          )}
        </div>
      )}
    </div>
  );
}
