import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../EmptyState';
import ReviewRow from './ReviewRow';
import { REVIEW_STALE_MINUTES, groupReviews, splitStaleReviews } from '../../utils/reviewQueue';

/**
 * Onay kuyruğu listesi (kompakt satırlar). Aynı plaka tek satırda toplanır; eski okumalar varsayılan olarak
 * gizlenir ve "Eski okumaları göster" ile açılır.
 *  items       : bekleyen okumalar
 *  now         : şimdiki zaman (ms) — hooks/useNow
 *  onResolved  : (id) => void
 *  onManual    : (plate, item) => void (isteğe bağlı)
 *  lotLabelFor : (item) => string|null (tüm otoparklar gösteriliyorsa)
 *  limit       : en çok gösterilecek satır (verilmezse hepsi); kalanlar için moreTo bağlantısı
 */
export default function ReviewQueueList({ items, now, onResolved, onManual, lotLabelFor, limit, moreTo }) {
  const [showStale, setShowStale] = useState(false);
  const { fresh, stale } = useMemo(() => splitStaleReviews(items, now), [items, now]);
  const freshGroups = useMemo(() => groupReviews(fresh), [fresh]);
  const staleGroups = useMemo(() => groupReviews(stale), [stale]);
  const shown = limit ? freshGroups.slice(0, limit) : freshGroups;
  const hiddenGroups = freshGroups.length - shown.length;

  const row = (g, isStale) => (
    <ReviewRow
      key={g.key}
      group={g}
      stale={isStale}
      onResolved={onResolved}
      onManual={onManual}
      lotLabel={lotLabelFor ? lotLabelFor(g.item) : null}
    />
  );

  return (
    <>
      {freshGroups.length === 0 ? (
        <EmptyState icon="bi-check2-all" title="Bekleyen okuma yok">
          Kapıda bekleyen düşük güvenli plaka okuması yok. Yeni okuma geldiğinde liste kendiliğinden güncellenir.
        </EmptyState>
      ) : (
        <ul className="list-group list-group-flush">{shown.map((g) => row(g, false))}</ul>
      )}

      {hiddenGroups > 0 && moreTo && (
        <div className="small text-secondary px-3 py-2">
          {hiddenGroups} okuma daha bekliyor — <Link to={moreTo}>Onay Kuyruğu</Link>
        </div>
      )}

      {stale.length > 0 && (
        <div className="border-top">
          <button
            type="button"
            className="btn btn-link btn-sm text-secondary text-decoration-none px-3 py-2"
            aria-expanded={showStale}
            onClick={() => setShowStale((s) => !s)}
          >
            <i aria-hidden="true" className={`bi ${showStale ? 'bi-chevron-up' : 'bi-chevron-down'} me-1`} />
            {showStale ? 'Eski okumaları gizle' : `Eski okumaları göster (${stale.length})`}
            <span className="ms-1">· {REVIEW_STALE_MINUTES} dakikadan eski</span>
          </button>
          {showStale && <ul className="list-group list-group-flush">{staleGroups.map((g) => row(g, true))}</ul>}
        </div>
      )}
    </>
  );
}
