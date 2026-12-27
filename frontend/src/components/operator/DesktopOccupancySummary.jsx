import styles from './DesktopOccupancySummary.module.css';

const COUNTS = [
  ['free', 'Boş'],
  ['occupied', 'Dolu'],
  ['reserved', 'Rezerve'],
  ['disabledFree', 'Engelli boş'],
];

export default function DesktopOccupancySummary({ summary }) {
  return (
    <dl className={styles.summary} aria-label="Doluluk özeti">
      {COUNTS.map(([key, label]) => (
        <div key={key}>
          <dt>{label}</dt>
          <dd>{summary?.[key] ?? '—'}</dd>
        </div>
      ))}
    </dl>
  );
}
