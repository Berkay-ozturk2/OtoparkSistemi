import PlatePreview from '../../../components/PlatePreview';

/** Rezervasyonun yapılacağı araç (sürücünün kayıtlı araçları) */
export default function VehicleSelect({ vehicles, plate, onChange }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold" htmlFor="rz-plate">
        Araç
      </label>
      <select
        id="rz-plate"
        className="form-select"
        value={plate}
        onChange={(e) => onChange(e.target.value)}
        disabled={vehicles.length === 0}
      >
        {vehicles.map((v) => (
          <option key={v.id} value={v.plate}>
            {v.plate}
            {v.nickname ? ` — ${v.nickname}` : ''}
            {v.disabledPermitStatus === 'Approved' ? ' ♿' : ''}
          </option>
        ))}
      </select>
      {vehicles.length > 0 && <PlatePreview value={plate} size="md" />}
    </div>
  );
}
