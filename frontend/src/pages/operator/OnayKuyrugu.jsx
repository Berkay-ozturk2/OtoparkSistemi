import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getReviewQueue } from '../../api/operator';
import useParkingHub from '../../realtime/useParkingHub';
import PageHeader from '../../components/PageHeader';
import LiveBadge from '../../components/LiveBadge';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import LotSelector from '../../components/LotSelector';
import { useLot } from '../../lot/LotContext';
import ReviewCard from '../../components/operator/ReviewCard';
import { createLatest } from '../../utils/latest';
import { manualPrefillUrl } from '../../utils/manualPrefill';

/** UC-07: Plaka okumasını manuel düzelt */
export default function OnayKuyrugu() {
  const { lotCode: ctxLot, lotName } = useLot();
  const [lot, setLot] = useState(ctxLot); // '' = tüm otoparklar
  const [items, setItems] = useState([]);
  const [totalAll, setTotalAll] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  // Otopark hızla değişirse eski yanıt yenisinin üzerine yazılmasın
  const latest = useRef(createLatest()).current;

  const load = useCallback(async () => {
    const ticket = latest.next();
    setError(null);
    try {
      const [q, all] = await Promise.all([getReviewQueue(lot || undefined), lot ? getReviewQueue().catch(() => null) : null]);
      if (!ticket.isCurrent()) return;
      const list = Array.isArray(q) ? [...q].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)) : [];
      setItems(list);
      setTotalAll(Array.isArray(all) ? all.length : list.length);
    } catch (err) {
      if (ticket.isCurrent()) setError(err);
    } finally {
      if (ticket.isCurrent()) setLoading(false);
    }
  }, [lot, latest]);

  useEffect(() => {
    load();
  }, [load]);

  const { status } = useParkingHub(
    {
      onReviewQueueChanged: () => load(),
      onReconnected: () => load(),
    },
    { withAuth: true },
  );

  const onResolved = (id) => setItems((list) => list.filter((i) => i.id !== id));

  return (
    <div>
      <PageHeader
        icon="bi-ui-checks"
        title="Onay Kuyruğu"
        badge={items.length > 0 ? <span className="badge rounded-pill text-bg-warning fs-6">{items.length}</span> : null}
        subtitle="Güven eşiğinin altında kalan veya TR plaka biçimine uymayan okumalar. Plakayı kontrol edip onaylayın ya da reddedin."
        actions={
          <>
            <LotSelector value={lot} onChange={setLot} allowAll />
            <LiveBadge status={status} />
            <button type="button" className="btn btn-outline-primary" onClick={load}>
              <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
              Yenile
            </button>
          </>
        }
      />

      <ErrorAlert error={error} onRetry={load} className="mb-4" />

      {lot && totalAll != null && totalAll > items.length && (
        <div className="alert alert-warning d-flex align-items-center gap-2 py-2">
          <i aria-hidden="true" className="bi bi-info-circle" />
          Diğer otoparklarda {totalAll - items.length} okuma daha onay bekliyor.
          <button type="button" className="btn btn-sm btn-warning ms-auto" onClick={() => setLot('')}>
            Tümünü göster
          </button>
        </div>
      )}

      {loading ? (
        <Loading text="Kuyruk yükleniyor…" />
      ) : items.length === 0 && !error ? (
        <div className="card">
          <EmptyState icon="bi-check2-all" title="Bekleyen okuma yok">
            Tüm plaka okumaları otomatik olarak işlendi. Yeni bir düşük güvenli okuma geldiğinde liste kendiliğinden
            güncellenir.
          </EmptyState>
        </div>
      ) : (
        <div className="row g-3">
          {items.map((item) => (
            <div className="col-sm-6 col-lg-4 col-xxl-3" key={item.id}>
              <ReviewCard
                item={item}
                onResolved={onResolved}
                lotLabel={!lot && item.lotCode ? lotName(item.lotCode) : null}
                onManual={(plate, it) => navigate(manualPrefillUrl({ lot: it.lotCode || lot, plate, gate: it.gate }))}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
