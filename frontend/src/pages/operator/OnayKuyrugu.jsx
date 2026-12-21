import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getReviewQueue } from '../../api/operator';
import useParkingHub from '../../realtime/useParkingHub';
import PageHeader from '../../components/PageHeader';
import StaffToolbar from '../../components/desktop/StaffToolbar';
import StaffLotPicker from '../../components/desktop/StaffLotPicker';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import LiveBadge from '../../components/LiveBadge';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import AllLotsSwitch from '../../components/operator/AllLotsSwitch';
import ReviewQueueList from '../../components/operator/ReviewQueueList';
import DesktopReviewTable from '../../components/operator/DesktopReviewTable';
import { useLot } from '../../lot/LotContext';
import useNow from '../../hooks/useNow';
import { createLatest } from '../../utils/latest';
import { manualPrefillUrl } from '../../utils/manualPrefill';
import { splitStaleReviews } from '../../utils/reviewQueue';

/** UC-07: Plaka okumasını manuel düzelt. Otopark üst bardan seçilir; "Tüm otoparklar" ile hepsi görülür. */
export default function OnayKuyrugu({ classic = false }) {
  const { lotCode: ctxLot, lotName, setLotCode } = useLot();
  const [allLots, setAllLots] = useState(false);
  const lot = allLots ? '' : ctxLot; // '' = tüm otoparklar
  // Masaüstünde üst bar yok: otopark bu sayfadaki seçiciden değişir ('' = tüm otoparklar)
  const pickLot = (code) => {
    setAllLots(!code);
    if (code) setLotCode(code);
  };
  const now = useNow();
  const [items, setItems] = useState([]);
  const [allItems, setAllItems] = useState(null);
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
      setAllItems(Array.isArray(all) ? all : list);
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

  const onResolved = (id) => {
    setItems((list) => list.filter((i) => i.id !== id));
    setAllItems((list) => (Array.isArray(list) ? list.filter((i) => i.id !== id) : list));
  };

  // Sayaçlar kapıda bekleyen (eski olmayan) okumaları sayar; eskiler listede ayrıca açılabilir
  const freshCount = useMemo(() => splitStaleReviews(items, now).fresh.length, [items, now]);
  const freshAll = useMemo(() => (allItems ? splitStaleReviews(allItems, now).fresh.length : null), [allItems, now]);
  const openManual = (plate, item) => navigate(manualPrefillUrl({ lot: item.lotCode || lot, plate, gate: item.gate }));

  if (classic) {
    return (
      <div className={desktopStyles.workspace}>
        <StaffToolbar title="Onay Kuyruğu">
          <StaffLotPicker value={lot} onChange={pickLot} allowAll />
          <LiveBadge status={status} />
          <button type="button" className={desktopStyles.toolButton} onClick={load}>Yenile</button>
        </StaffToolbar>
        <ErrorAlert error={error} onRetry={load} />
        {lot && freshAll != null && freshAll > freshCount && (
          <div className={desktopStyles.toolbar}>
            <span>Diğer otoparklarda {freshAll - freshCount} okuma bekliyor.</span>
            <button type="button" className={desktopStyles.toolButton} onClick={() => setAllLots(true)}>Tümünü göster</button>
          </div>
        )}
        <div className={`${desktopStyles.panel} ${desktopStyles.tableArea}`}>
          <DesktopReviewTable key={lot} queue={items} pending={loading} error={error} onResolved={onResolved} onManual={openManual} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        icon="bi-ui-checks"
        title="Onay Kuyruğu"
        badge={freshCount > 0 ? <span className="badge rounded-pill text-bg-warning fs-6">{freshCount}</span> : null}
        subtitle="Güven eşiğinin altında kalan veya TR plaka biçimine uymayan okumalar. Plakayı kontrol edip onaylayın ya da reddedin."
        actions={
          <>
            <AllLotsSwitch id="oq-all-lots" checked={allLots} onChange={setAllLots} />
            <LiveBadge status={status} />
            <button type="button" className="btn btn-outline-primary" onClick={load}>
              <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
              Yenile
            </button>
          </>
        }
      />

      <ErrorAlert error={error} onRetry={load} className="mb-4" />

      {lot && freshAll != null && freshAll > freshCount && (
        <div className="alert alert-warning d-flex align-items-center gap-2 py-2">
          <i aria-hidden="true" className="bi bi-info-circle" />
          Diğer otoparklarda {freshAll - freshCount} okuma daha onay bekliyor.
          <button type="button" className="btn btn-sm btn-warning ms-auto" onClick={() => setAllLots(true)}>
            Tümünü göster
          </button>
        </div>
      )}

      {loading ? (
        <Loading text="Kuyruk yükleniyor…" />
      ) : items.length === 0 && error ? null : (
        <div className="card">
          <ReviewQueueList
            items={items}
            now={now}
            onResolved={onResolved}
            lotLabelFor={!lot ? (item) => (item.lotCode ? lotName(item.lotCode) : null) : null}
            onManual={openManual}
          />
        </div>
      )}
    </div>
  );
}
