import PlateBadge from '../PlateBadge';
import { formatDateTime } from '../../utils/format';
import styles from '../desktop/StaffWorkspace.module.css';

export default function PlateSearch({ query, onQueryChange, onSubmit, searching, result, onManual, compact, classic = false }) {
  return (
    <div>
      <form onSubmit={onSubmit} noValidate className={classic ? 'd-flex gap-1' : `input-group ${compact ? 'input-group-sm' : ''}`}>
        <input
          className={classic ? `${styles.field} w-100 font-monospace` : `form-control ${compact ? '' : 'plate-input'}`}
          placeholder="34 ABC 123"
          aria-label="Hızlı plaka arama"
          maxLength={12}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <button type="submit" className={classic ? `${styles.toolButton} text-nowrap` : 'btn btn-primary'} disabled={searching}>
          {searching && <span className="spinner-border spinner-border-sm me-2" />}
          Plaka ara
        </button>
      </form>
      {result?.error && <div role="alert" className="text-danger small mt-2">{result.error}</div>}
      {result?.plate && (
        <div className="d-flex flex-wrap align-items-center gap-2 small mt-2" role="status">
          <PlateBadge plate={result.plate} size="sm" />
          <span>{result.session ? `İçeride · Giriş ${formatDateTime(result.session.entryTime)}` : 'Açık giriş bulunamadı.'}</span>
          <button type="button" className={classic ? styles.toolButton : 'btn btn-sm btn-outline-primary'}
            onClick={() => onManual(result.plate, result.session ? 'Exit' : 'Entry')}>
            Manuel geçiş
          </button>
        </div>
      )}
    </div>
  );
}
