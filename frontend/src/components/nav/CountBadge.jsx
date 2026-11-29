/** Menü rozeti (açık ihlal, bekleyen izin/başvuru sayısı) */
export default function CountBadge({ count, variant = 'danger', className = '' }) {
  if (!count) return null;
  return <span className={`badge rounded-pill text-bg-${variant} nav-count-badge ${className}`}>{count > 99 ? '99+' : count}</span>;
}
