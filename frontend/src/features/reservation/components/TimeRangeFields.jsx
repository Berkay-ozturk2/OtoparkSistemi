import { formatDuration, toDateTimeInput } from '../../../utils/format';

/** Başlangıç / bitiş zamanı; aralık geçerliyse süreyi gösterir */
export default function TimeRangeFields({ start, end, onStartChange, onEndChange, durationMin, showDuration }) {
  return (
    <div className="row g-2 mb-3">
      <div className="col-sm-6">
        <label className="form-label fw-semibold" htmlFor="rz-start">
          Başlangıç
        </label>
        <input
          id="rz-start"
          type="datetime-local"
          className="form-control"
          value={start}
          min={toDateTimeInput(new Date())}
          onChange={(e) => onStartChange(e.target.value)}
        />
      </div>
      <div className="col-sm-6">
        <label className="form-label fw-semibold" htmlFor="rz-end">
          Bitiş
        </label>
        <input
          id="rz-end"
          type="datetime-local"
          className="form-control"
          value={end}
          min={start}
          onChange={(e) => onEndChange(e.target.value)}
        />
      </div>
      {showDuration && <div className="col-12 small text-secondary">Süre: {formatDuration(durationMin)}</div>}
    </div>
  );
}
