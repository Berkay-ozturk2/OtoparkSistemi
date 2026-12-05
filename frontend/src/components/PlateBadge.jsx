import { ANONYMOUS_PLATE_LABEL, formatPlate, isAnonymizedPlate } from '../utils/plate';

/**
 * Türk plakası görünümlü rozet: solda mavi "TR" şeridi, sağda "34 ABC 123".
 * size: 'sm' | 'md' | 'lg' | 'xl'
 */
export default function PlateBadge({ plate, size = 'md', className = '', title }) {
  // Anonimleştirilmiş değerler (HMAC:/ANON:/HASH:) plaka gibi biçimlenmez; belirteç gösterilmez
  if (isAnonymizedPlate(plate)) {
    return (
      <span
        className={`plate-badge plate-${size} ${className}`}
        title={title || 'Plaka anonimleştirildi'}
        aria-label="Anonimleştirilmiş plaka"
      >
        <span className="plate-tr" aria-hidden="true">
          <i className="bi bi-incognito" />
        </span>
        <span className="plate-text">{ANONYMOUS_PLATE_LABEL}</span>
      </span>
    );
  }
  const text = formatPlate(plate) || '—';
  return (
    <span className={`plate-badge plate-${size} ${className}`} title={title || text} aria-label={`Plaka ${text}`}>
      <span className="plate-tr" aria-hidden="true">
        <span className="plate-stars">★</span>
        TR
      </span>
      <span className="plate-text">{text}</span>
    </span>
  );
}
