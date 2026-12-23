import Loading from '../../../components/Loading';
import { floorLabel } from '../../../utils/format';

/** Bölge seçimi: her bölgenin boş/toplam (engelli modunda ♿ boş/toplam) cep sayısıyla */
export default function ZonePicker({ zones, floors, loading, zoneCode, slotType, onChange }) {
  const disabledMode = slotType === 'Disabled';
  return (
    <div className="mb-3">
      <label className="form-label fw-semibold">Bölge</label>
      <div className="d-flex flex-column gap-2">
        {loading && zones.length === 0 && <Loading inline text="Bölgeler yükleniyor…" />}
        {zones.map((z) => {
          const noDisabled = disabledMode && !(z.disabledTotal > 0);
          return (
            <label
              key={z.code}
              className={`border rounded-3 p-2 px-3 d-flex align-items-center gap-3 ${zoneCode === z.code ? 'border-2 border-info bg-accent-soft' : ''} ${noDisabled ? 'opacity-50' : ''}`}
              style={{ cursor: noDisabled ? 'not-allowed' : 'pointer' }}
            >
              <input
                type="radio"
                className="form-check-input mt-0"
                name="zone"
                value={z.code}
                checked={zoneCode === z.code}
                disabled={noDisabled}
                onChange={() => onChange(z.code)}
              />
              <span className="badge text-bg-primary fs-6">{z.code}</span>
              <span className="flex-grow-1 min-w-0">
                <span className="d-block fw-semibold">{z.name}</span>
                <span className="d-block small text-secondary">{floorLabel(z.floor, floors)}</span>
              </span>
              <span className="small text-nowrap text-end">
                {disabledMode ? (
                  <>
                    <span aria-hidden="true">♿</span> <strong>{z.disabledFree ?? 0}</strong>/{z.disabledTotal ?? 0} boş
                  </>
                ) : (
                  <>
                    <strong>{z.freeSlots}</strong>/{z.totalSlots} boş
                    {z.disabledTotal > 0 && (
                      <span className="d-block text-secondary">
                        <span aria-hidden="true">♿</span> {z.disabledFree ?? 0}/{z.disabledTotal}
                      </span>
                    )}
                  </>
                )}
              </span>
            </label>
          );
        })}
        {!loading && zones.length === 0 && <div className="text-secondary small">Bölge bilgisi alınamadı.</div>}
      </div>
    </div>
  );
}
