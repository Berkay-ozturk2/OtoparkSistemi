import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { cashPayment, getActiveSessions, manualExit } from '../../api/operator';
import useParkingHub from '../../realtime/useParkingHub';
import PageHeader from '../../components/PageHeader';
import StaffToolbar from '../../components/desktop/StaffToolbar';
import StaffLotPicker from '../../components/desktop/StaffLotPicker';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import PlateBadge from '../../components/PlateBadge';
import LiveBadge from '../../components/LiveBadge';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import ConfirmModal from '../../components/ConfirmModal';
import AllLotsSwitch from '../../components/operator/AllLotsSwitch';
import { useLot } from '../../lot/LotContext';
import { useToast } from '../../components/Toast';
import { normalizePlate } from '../../utils/plate';
import ReceiptButton from '../../components/ReceiptButton';
import { buildExitReceipt, buildPaymentReceipt } from '../../utils/receipt';
import { canPrintReceipt } from '../../platform/bridge';
import { decisionInfo, formatCurrency, formatDateTime, formatDuration, minutesSince } from '../../utils/format';

/** Aktif oturumlar: arama, nakit ödeme (UC-03 gişe), manuel çıkış */
export default function AktifAraclar({ classic = false }) {
  const toast = useToast();
  // Otopark üst bardan seçilir; "Tüm otoparklar" anahtarı hepsini listeler
  const { lotCode: ctxLot, lotName, setLotCode } = useLot();
  const [allLots, setAllLots] = useState(false);
  const lot = allLots ? '' : ctxLot; // '' = tüm otoparklar
  // Masaüstünde üst bar yok: otopark bu sayfadaki seçiciden değişir ('' = tüm otoparklar)
  const pickLot = (code) => {
    setAllLots(!code);
    if (code) setLotCode(code);
  };
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all | unpaid | paid
  const [sort, setSort] = useState('entryDesc');
  const [cashFor, setCashFor] = useState(null);
  const [exitFor, setExitFor] = useState(null);
  const [busy, setBusy] = useState(false);
  // Masaüstünde son ödeme / çıkış için "Fiş Yazdır" (web'de gösterilmez)
  const [lastReceipt, setLastReceipt] = useState(null);
  const [, setTick] = useState(0);
  const reloadTimer = useRef(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const s = await getActiveSessions(lot || undefined);
      setSessions(Array.isArray(s) ? s : []);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [lot]);

  useEffect(() => {
    load();
    const poll = setInterval(load, 60000);
    const tick = setInterval(() => setTick((x) => x + 1), 30000);
    return () => {
      clearInterval(poll);
      clearInterval(tick);
      if (reloadTimer.current) clearTimeout(reloadTimer.current);
    };
  }, [load]);

  // Giriş/çıkış olduğunda listeyi kısa gecikmeyle tazele
  const { status } = useParkingHub(
    {
      onGateEvent: () => {
        if (reloadTimer.current) clearTimeout(reloadTimer.current);
        reloadTimer.current = setTimeout(load, 700);
      },
      onReconnected: () => load(),
    },
    { withAuth: true },
  );

  const rows = useMemo(() => {
    const q = normalizePlate(query);
    let list = sessions.filter((s) => !q || normalizePlate(s.plate).includes(q));
    if (filter === 'unpaid') list = list.filter((s) => !s.isPaid);
    if (filter === 'paid') list = list.filter((s) => s.isPaid);
    if (filter === 'disabled') list = list.filter((s) => s.isDisabledPermit);
    const sorted = [...list];
    if (sort === 'entryDesc') sorted.sort((a, b) => new Date(b.entryTime) - new Date(a.entryTime));
    if (sort === 'entryAsc') sorted.sort((a, b) => new Date(a.entryTime) - new Date(b.entryTime));
    if (sort === 'feeDesc') sorted.sort((a, b) => (Number(b.fee) || 0) - (Number(a.fee) || 0));
    return sorted;
  }, [sessions, query, filter, sort]);

  const unpaidTotal = sessions.filter((s) => !s.isPaid).reduce((sum, s) => sum + Math.max(0, (Number(s.fee) || 0) - (Number(s.paidAmount) || 0)), 0);

  const doCash = async () => {
    setBusy(true);
    try {
      const res = await cashPayment(cashFor.id);
      if (res?.status === 'Success' || res?.status === undefined) {
        toast.success(res?.message || `${formatCurrency(res?.amount ?? cashFor.fee)} nakit ödeme alındı.`);
        const amount = res?.amount ?? due(cashFor);
        setLastReceipt({
          text: `${cashFor.plate} · ${formatCurrency(amount)} nakit ödeme`,
          receipt: buildPaymentReceipt({
            plate: cashFor.plate,
            lotCode: cashFor.lotCode,
            lotName: cashFor.lotCode ? lotName(cashFor.lotCode) : undefined,
            entryTime: cashFor.entryTime,
            amount,
            paymentId: res?.paymentId,
          }),
        });
      } else {
        toast.warning(res?.message || 'Ödeme kaydedilemedi.');
      }
      setCashFor(null);
      load();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(false);
    }
  };

  const doExit = async () => {
    setBusy(true);
    try {
      const res = await manualExit(normalizePlate(exitFor.plate), exitFor.lotCode || lot || undefined);
      const info = decisionInfo(res?.decision);
      const msg = res?.message || info.label;
      if (res?.decision === 'Allowed') {
        toast.success(`Çıkış yapıldı: ${msg}`);
        const lotCode = exitFor.lotCode || lot || undefined;
        setLastReceipt({
          text: `${exitFor.plate} çıkış yaptı`,
          receipt: buildExitReceipt({
            plate: exitFor.plate,
            lotCode,
            lotName: lotCode ? lotName(lotCode) : undefined,
            fee: res?.fee ?? exitFor.fee,
            sessionId: res?.sessionId ?? exitFor.id,
          }),
        });
      } else toast.warning(`${info.label}: ${msg}`);
      setExitFor(null);
      load();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(false);
    }
  };

  const due = (s) => Math.max(0, (Number(s.fee) || 0) - (Number(s.paidAmount) || 0));
  const actions = (
    <>
      {classic ? <StaffLotPicker value={lot} onChange={pickLot} allowAll /> : <AllLotsSwitch id="aa-all-lots" checked={allLots} onChange={setAllLots} />}
      <LiveBadge status={status} />
      <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-outline-primary'} onClick={load}>
        <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
        Yenile
      </button>
    </>
  );

  return (
    <div className={classic ? desktopStyles.workspace : undefined}>
      {classic ? <StaffToolbar title="Aktif Araçlar">{actions}</StaffToolbar> : <PageHeader
        icon="bi-car-front"
        title="Aktif Araçlar"
        badge={<span className="badge rounded-pill text-bg-primary fs-6">{sessions.length}</span>}
        subtitle="Otoparkta bulunan araçlar. Gişede nakit ödeme alabilir veya manuel çıkış yapabilirsiniz."
        actions={actions}
      />}

      {lastReceipt && canPrintReceipt() && (
        <div className="alert alert-success d-flex align-items-center gap-2 py-2" role="status">
          <i aria-hidden="true" className="bi bi-receipt" />
          <span className="me-auto">Son işlem: {lastReceipt.text}</span>
          <ReceiptButton receipt={lastReceipt.receipt} />
          <button type="button" className="btn-close" aria-label="Kapat" onClick={() => setLastReceipt(null)} />
        </div>
      )}

      <div className={classic ? desktopStyles.panel : 'card mb-3'}>
        <div className={classic ? undefined : 'card-body'}>
          <div className={classic ? desktopStyles.filters : 'row g-2 align-items-center'}>
            <div className={classic ? undefined : 'col-md-5'}>
              <div className={classic ? 'd-flex gap-1' : 'input-group'}>
                {!classic && <span className="input-group-text">
                  <i aria-hidden="true" className="bi bi-search" />
                </span>}
                <input
                  className={classic ? 'text-uppercase' : 'form-control text-uppercase'}
                  placeholder="Plaka ara…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Plaka ara"
                  data-shortcut="plate-search"
                />
                {query && (
                  <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-outline-secondary'} onClick={() => setQuery('')} aria-label="Temizle">
                    <i aria-hidden="true" className="bi bi-x" />
                  </button>
                )}
              </div>
            </div>
            <div className={classic ? undefined : 'col-6 col-md-3'}>
              <select className={classic ? undefined : 'form-select'} value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Ödeme filtresi">
                <option value="all">Tümü</option>
                <option value="unpaid">Ödenmemiş</option>
                <option value="paid">Ödenmiş</option>
                <option value="disabled">♿ Engelli izinli</option>
              </select>
            </div>
            <div className={classic ? undefined : 'col-6 col-md-2'}>
              <select className={classic ? undefined : 'form-select'} value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sıralama">
                <option value="entryDesc">En yeni giriş</option>
                <option value="entryAsc">En eski giriş</option>
                <option value="feeDesc">En yüksek ücret</option>
              </select>
            </div>
            {classic ? <span className="ms-auto small">{rows.length} araç · Tahsil edilecek <strong>{formatCurrency(unpaidTotal)}</strong></span> : (
              <div className="col-md-2 text-md-end small">
                <div className="text-secondary">Tahsil edilecek</div>
                <div className="fw-bold">{formatCurrency(unpaidTotal)}</div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ErrorAlert error={error} onRetry={load} className="mb-3" />

      <div className={classic ? desktopStyles.panel : 'card'}>
        <div className={classic ? undefined : 'card-body p-0'}>
          {loading ? (
            <Loading />
          ) : rows.length === 0 ? classic ? (
            <p className={desktopStyles.status} role="status">{sessions.length ? 'Aramaya uyan araç yok.' : 'Otoparkta araç yok.'}</p>
          ) : (
            <EmptyState icon="bi-car-front" title={sessions.length === 0 ? 'Otoparkta araç yok' : 'Aramaya uyan araç yok'}>
              {sessions.length === 0 ? 'Yeni giriş olduğunda liste otomatik güncellenir.' : 'Arama veya filtre ölçütlerini değiştirin.'}
            </EmptyState>
          ) : (
            <div className={classic ? desktopStyles.tableArea : 'table-responsive'}>
              <table className={classic ? desktopStyles.table : 'table table-hover'} aria-label={classic ? 'Aktif araç listesi' : undefined}>
                <thead>
                  <tr>
                    <th>Plaka</th>
                    {!lot && <th>Otopark</th>}
                    <th>Bölge</th>
                    <th>Giriş</th>
                    <th>Süre</th>
                    <th className="text-end">Ücret</th>
                    <th className="text-end">Ödenen</th>
                    <th>Durum</th>
                    <th className="text-end">İşlemler</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((s) => (
                    <tr key={s.id}>
                      <td className="text-nowrap">
                        <PlateBadge plate={s.plate} size={classic ? 'sm' : undefined} />
                        {s.isDisabledPermit && (
                          <span className="badge badge-disabled ms-1" title="Engelli izinli araç">
                            <span aria-hidden="true">♿</span>
                          </span>
                        )}
                      </td>
                      {!lot && <td className="small">{s.lotName || lotName(s.lotCode)}</td>}
                      <td>{s.zoneCode ? <span className="badge text-bg-primary">{s.zoneCode}</span> : '—'}</td>
                      <td className="text-nowrap small">{formatDateTime(s.entryTime)}</td>
                      <td className="text-nowrap">{formatDuration(minutesSince(s.entryTime))}</td>
                      <td className="text-end fw-semibold">{formatCurrency(s.fee)}</td>
                      <td className="text-end">{formatCurrency(s.paidAmount)}</td>
                      <td>
                        {s.isPaid ? (
                          <span className="badge text-bg-success">Ödendi</span>
                        ) : s.isSubscriber ? (
                          <span className="badge text-bg-success">Abone</span>
                        ) : due(s) <= 0 ? (
                          <span className="badge text-bg-info">Ücret yok</span>
                        ) : (
                          <span className="badge text-bg-warning">Ödenmedi</span>
                        )}
                      </td>
                      <td className="text-end text-nowrap">
                        {!s.isPaid && due(s) > 0 && (
                          <button type="button" className={classic ? `${desktopStyles.toolButton} me-1` : 'btn btn-sm btn-success me-1'} onClick={() => setCashFor(s)}>
                            <i aria-hidden="true" className="bi bi-cash-coin me-1" />
                            Nakit Al
                          </button>
                        )}
                        <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-sm btn-outline-primary'} onClick={() => setExitFor(s)}>
                          <i aria-hidden="true" className="bi bi-box-arrow-right me-1" />
                          Çıkış
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        show={!!cashFor}
        title="Nakit ödeme al"
        icon="bi-cash-coin"
        variant="success"
        confirmText="Ödemeyi kaydet"
        busy={busy}
        onConfirm={doCash}
        onCancel={() => setCashFor(null)}
      >
        {cashFor && (
          <div className="text-center">
            <PlateBadge plate={cashFor.plate} size="lg" />
            <div className="mt-3 text-secondary">
              Giriş: {formatDateTime(cashFor.entryTime)} · {formatDuration(minutesSince(cashFor.entryTime))}
            </div>
            <div className="display-6 fw-bold mt-2">{formatCurrency(due(cashFor))}</div>
            <div className="small text-secondary">Gişede nakit tahsil edildiğini onaylıyor musunuz?</div>
          </div>
        )}
      </ConfirmModal>

      <ConfirmModal
        show={!!exitFor}
        title="Manuel çıkış"
        icon="bi-box-arrow-right"
        variant="primary"
        confirmText="Çıkış yap"
        busy={busy}
        onConfirm={doExit}
        onCancel={() => setExitFor(null)}
      >
        {exitFor && (
          <>
            <p>
              <PlateBadge plate={exitFor.plate} size="sm" /> plakalı araç için manuel çıkış işlemi yapılacak.
            </p>
            {!exitFor.isPaid && due(exitFor) > 0 && (
              <div className="alert alert-warning small mb-0">
                <i aria-hidden="true" className="bi bi-exclamation-triangle me-1" />
                Bu aracın {formatCurrency(due(exitFor))} ödenmemiş ücreti var; sistem çıkışı reddedebilir. Önce nakit
                ödeme alın.
              </div>
            )}
          </>
        )}
      </ConfirmModal>
    </div>
  );
}
