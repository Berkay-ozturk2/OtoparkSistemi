import { agentStatusInfo } from '../../utils/agentStatus';
import { plateCameraLabel } from '../../utils/plateCamera';

/**
 * Canlı Kamera kart başlığı: plaka kamerası seçimi, durum ve Başlat/Durdur.
 * cameras: görüntü servisindeki giriş/çıkış ajanları; running: görüntü veriyor; active: açık (hata verse de)
 */
export default function PlateCameraBar({ cameras, selected, onSelect, running, active, busy, onToggle }) {
  const status = selected ? agentStatusInfo(selected.status) : null;
  const fps = running && Number(selected?.fps) > 0 ? ` · ${Number(selected.fps).toFixed(1)} fps` : '';

  return (
    <div className="d-flex flex-wrap align-items-center gap-2">
      <label className="fw-semibold mb-0" htmlFor="ck-camera">
        Plaka kamerası
      </label>
      <select
        id="ck-camera"
        className="form-select form-select-sm w-auto"
        value={selected?.id || ''}
        onChange={(e) => onSelect(e.target.value)}
        disabled={busy}
      >
        {cameras.map((c) => (
          <option key={c.id} value={c.id}>
            {plateCameraLabel(c)}
          </option>
        ))}
      </select>
      {status && (
        <span className={`badge text-bg-${status.variant}`}>
          {status.label}
          {fps}
        </span>
      )}
      {selected && (
        <button
          type="button"
          className={`btn btn-sm ms-auto ${active ? 'btn-outline-danger' : 'btn-success'}`}
          onClick={onToggle}
          disabled={busy}
        >
          {busy ? (
            <span className="spinner-border spinner-border-sm me-1" aria-hidden="true" />
          ) : (
            <i aria-hidden="true" className={`bi ${active ? 'bi-stop-circle' : 'bi-play-circle'} me-1`} />
          )}
          {active ? 'Durdur' : 'Başlat'}
        </button>
      )}
    </div>
  );
}
