import CarLoader from './loader/CarLoader';

/** Yükleme göstergesi: yolda giden araç + metin. inline=true ise satır içi küçük spinner (araç sığmaz). */
export default function Loading({ text = 'Yükleniyor…', inline = false, className = '' }) {
  if (inline) {
    return (
      <span className={`d-inline-flex align-items-center gap-2 text-secondary ${className}`}>
        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
        <span>{text}</span>
      </span>
    );
  }
  return (
    // Blok 250 ms sonra belirir (sp-loader--delayed): kısa yüklemelerde araç ve metin yanıp sönmez
    <div className={`loading-block sp-loader--delayed d-flex flex-column align-items-center text-center text-secondary py-5 ${className}`} role="status">
      <CarLoader width={160} delayed={false} />
      <div className="mt-3">{text}</div>
    </div>
  );
}

// İçeriğin şeklini gösteren iskeletler (kart, tablo, kroki): import { SkeletonCard } from './Loading'
export { Skeleton, SkeletonText, SkeletonCard, SkeletonTable, SkeletonMap } from './Skeleton';
