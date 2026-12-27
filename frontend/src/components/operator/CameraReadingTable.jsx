import PlateBadge from '../PlateBadge';
import styles from '../desktop/StaffWorkspace.module.css';
import { decisionInfo, formatCurrency, formatTime, gateLabel } from '../../utils/format';

export default function CameraReadingTable({ readings }) {
  return (
    <div className={styles.tableArea}>
      <table className={styles.table} aria-label="Son plaka okumaları">
        <thead>
          <tr>
            <th scope="col">Saat</th>
            <th scope="col">Yön</th>
            <th scope="col">Plaka</th>
            <th scope="col">Karar</th>
            <th scope="col">Ücret / açıklama</th>
          </tr>
        </thead>
        <tbody>
          {readings.map((event) => (
            <tr key={event.id ?? `${event.createdAt}-${event.plate}`}>
              <td className="text-nowrap">{formatTime(event.createdAt, true)}</td>
              <td>{gateLabel(event.gate)}</td>
              <td className="text-nowrap"><PlateBadge plate={event.plate} size="sm" /></td>
              <td>{decisionInfo(event.decision).label}</td>
              <td>
                {Number(event.fee) > 0 && <strong>{formatCurrency(event.fee)} </strong>}
                {event.message || (Number(event.fee) > 0 ? null : '—')}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
