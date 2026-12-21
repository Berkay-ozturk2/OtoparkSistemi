import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { getActiveSessions } from '../../api/operator';
import useParkingLive from '../../realtime/useParkingLive';
import { useBackendAgents, useGateEvents, useOperatorQueue } from '../../hooks/queries/operator';
import { queryKeys } from '../../hooks/queries/keys';
import { useLot } from '../../lot/LotContext';
import { useAuth } from '../../auth/AuthContext';
import { ROLES } from '../../auth/roles';
import { isDesktop } from '../../platform/bridge';
import PageHeader from '../../components/PageHeader';
import LotSelector from '../../components/LotSelector';
import StaffLotPicker from '../../components/desktop/StaffLotPicker';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import LiveBadge from '../../components/LiveBadge';
import PlateBadge from '../../components/PlateBadge';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import ParkingMap from '../../components/ParkingMap';
import PlateSearch from '../../components/operator/PlateSearch';
import styles from './CanliOperasyon.module.css';
import ParkingView from '../../components/ParkingView';
import { SkeletonMap } from '../../components/Skeleton';
import ReviewCard from '../../components/operator/ReviewCard';
import DesktopReviewTable from '../../components/operator/DesktopReviewTable';
import SnapshotPreview from '../../features/operator/camera-test/components/SnapshotPreview';
import { createLatest } from '../../utils/latest';
import { findActiveSession, manualPrefillUrl } from '../../utils/manualPrefill';
import { normalizePlate, plateError } from '../../utils/plate';
import { decisionInfo, formatPercent, formatTime, gateLabel } from '../../utils/format';

const EMPTY = [];
const QUEUE_PREVIEW = 4;

function cameraKind(agent) {
  const type = String(agent?.type || '').toLowerCase();
  return type === 'occupancy' ? 'Doluluk' : type === 'exit' ? 'Çıkış' : type === 'entry' ? 'Giriş' : agent?.type || 'Kamera';
}

/**
 * Canlı Operasyon: görevlinin tek ekranda çalıştığı yer — seçili otoparkın kamerası ve son okuması,
 * hızlı plaka arama, onay kuyruğu ve doluluk krokisi. Plaka, Manuel Geçiş formuna aktarılabilir
 * (yalnızca doldurur, göndermez).
 */
export default function CanliOperasyon() {
  const navigate = useNavigate();
  const { role } = useAuth();
  const queryClient = useQueryClient();
  const { lotCode, lotName } = useLot();

  const live = useParkingLive({}, { withAuth: true });
  const { lot, slots, zones, loading: mapLoading, error: mapError, lastUpdate, hubStatus, reload } = live;
  const queueQ = useOperatorQueue(lotCode);
  const eventsQ = useGateEvents({ limit: 50, lot: lotCode });
  const agentsQ = useBackendAgents();

  const queue = useMemo(
    () => [...(queueQ.data || EMPTY)].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [queueQ.data],
  );
  const events = eventsQ.data || EMPTY;
  const cameras = useMemo(
    () =>
      (agentsQ.data || EMPTY)
        .filter((a) => !lotCode || !a.lotCode || String(a.lotCode).toUpperCase() === String(lotCode).toUpperCase())
        .sort((a, b) => Number(cameraKind(b) === 'Giriş') - Number(cameraKind(a) === 'Giriş') || String(a.id).localeCompare(String(b.id))),
    [agentsQ.data, lotCode],
  );

  // Kamera seçimi: otopark değişince ya da seçili kamera kaybolunca ilk (tercihen giriş) kamerası
  const [cameraId, setCameraId] = useState('');
  useEffect(() => {
    if (!cameras.some((c) => c.id === cameraId)) setCameraId(cameras[0]?.id || '');
  }, [cameras, cameraId]);
  const camera = cameras.find((c) => c.id === cameraId) || null;
  const lastReading = useMemo(() => events.find((e) => camera && e.cameraId === camera.id) || null, [events, camera]);

  // Hızlı plaka arama (otopark değişince ya da yazınca sonuç temizlenir; eski yanıt yenisini ezmez)
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState(null); // { plate, session } | { error }
  const [searching, setSearching] = useState(false);
  const latest = useRef(createLatest()).current;
  useEffect(() => {
    latest.invalidate();
    setSearch(null);
    setSearching(false);
  }, [lotCode, latest]);

  const runSearch = async (e) => {
    e.preventDefault();
    const invalid = plateError(query);
    if (invalid) {
      setSearch({ error: invalid });
      return;
    }
    const plate = normalizePlate(query);
    const ticket = latest.next();
    setSearching(true);
    setSearch(null);
    try {
      const sessions = await getActiveSessions(lotCode || undefined);
      if (!ticket.isCurrent()) return;
      setSearch({ plate, session: findActiveSession(sessions, plate) });
    } catch (err) {
      if (ticket.isCurrent()) setSearch({ error: err?.message || 'Arama yapılamadı.' });
    } finally {
      if (ticket.isCurrent()) setSearching(false);
    }
  };

  const openManual = (plate, gate = 'Exit') => navigate(manualPrefillUrl({ lot: lotCode, plate, gate }));

  const onResolved = (id) =>
    queryClient.setQueryData(queryKeys.operator.reviewQueue(lotCode), (list) =>
      Array.isArray(list) ? list.filter((i) => i.id !== id) : list,
    );

  const desktop = isDesktop();
  const classic = desktop && role === ROLES.Operator;
  const panel = desktop ? styles.panel : 'card';
  const panelHeader = desktop ? styles.panelHeader : 'card-header';
  const plateSearch = (
    <PlateSearch
      query={query}
      onQueryChange={(value) => {
        setQuery(value.toUpperCase());
        latest.invalidate();
        setSearch(null);
        setSearching(false);
      }}
      onSubmit={runSearch}
      searching={searching}
      result={search}
      onManual={openManual}
      compact={desktop}
      classic={classic}
    />
  );
  const parkingMap = (
    <div className={panel}>
      <div className={`${panelHeader} d-flex flex-wrap align-items-center gap-2`}>
        <i aria-hidden="true" className="bi bi-map text-accent" />
        Doluluk krokisi
        <span className="small text-secondary fw-normal ms-auto">
          {lastUpdate ? `Son güncelleme ${formatTime(lastUpdate, true)}` : 'Kroki verisi bekleniyor…'}
        </span>
        <Link to="/operator" className={classic ? desktopStyles.toolButton : 'btn btn-sm btn-light'}>
          {desktop ? 'Krokiyi aç' : 'Canlı İzleme’de aç'}
        </Link>
      </div>
      <div className={desktop ? styles.mapBody : 'card-body'}>
        <ErrorAlert error={mapError} onRetry={reload} className="mb-3" />
        {mapLoading ? <SkeletonMap label="Kroki yükleniyor…" /> : desktop ? (
          <ParkingMap lot={lot} slots={slots} zones={zones} minWidth={0} showControls={false} showLegend={false} />
        ) : <ParkingView lot={lot} lotCode={lotCode} slots={slots} zones={zones} />}
      </div>
    </div>
  );

  return (
    <div className={desktop ? `${styles.desktop} ${classic ? styles.classic : ''}` : undefined}>
      {desktop ? (
        <header className={styles.toolbar}>
          <h1>Canlı Operasyon</h1>
          {classic ? <StaffLotPicker /> : <LotSelector label="Otopark" />}
          <LiveBadge status={hubStatus} />
          {classic && (
            <button type="button" className={desktopStyles.toolButton} onClick={() => openManual('', 'Entry')}>
              <i aria-hidden="true" className="bi bi-sign-turn-right" /> Manuel Geçiş
            </button>
          )}
          <div className={styles.search}>{plateSearch}</div>
        </header>
      ) : <PageHeader
        icon="bi-activity"
        title="Canlı Operasyon"
        subtitle={`${lot?.name || lotName(lotCode)} · kamera, onay kuyruğu, hızlı plaka arama ve kroki tek ekranda.`}
        badge={queue.length > 0 ? <span className="badge rounded-pill text-bg-warning fs-6">{queue.length} onay bekliyor</span> : null}
        actions={
          <>
            <LotSelector label="Otopark" />
            <LiveBadge status={hubStatus} />
          </>
        }
      />}

      <div className={desktop ? styles.workspace : 'row g-4 mb-4'}>
        <div className={desktop ? styles.monitor : 'col-xl-5 d-flex flex-column gap-4'}>
          {!desktop && (
            <div className="card">
              <div className="card-header">
                <i aria-hidden="true" className="bi bi-search me-2 text-accent" />
                Hızlı plaka arama
              </div>
              <div className="card-body">{plateSearch}</div>
            </div>
          )}

          <div className={panel}>
            <div className={`${panelHeader} d-flex flex-wrap align-items-center gap-2`}>
              <i aria-hidden="true" className="bi bi-camera-video text-accent" />
              <label className="fw-semibold mb-0" htmlFor="co-camera">
                Kamera
              </label>
              <select
                id="co-camera"
                className={classic ? desktopStyles.field : 'form-select form-select-sm w-auto'}
                value={cameraId}
                onChange={(e) => setCameraId(e.target.value)}
                disabled={!cameras.length}
                aria-label="Seçili otoparkın kamerası"
              >
                {cameras.length === 0 && <option value="">Kamera yok</option>}
                {cameras.map((c) => (
                  <option key={c.id} value={c.id}>
                    {cameraKind(c)} · {c.id}
                    {c.isOnline ? '' : ' (çevrim dışı)'}
                  </option>
                ))}
              </select>
              <Link to="/operator/kamera" className="ms-auto small">
                Canlı Kamera
              </Link>
            </div>
            <div className={desktop ? styles.cameraBody : 'card-body'}>
              {desktop && !camera ? (
                <p className="small text-secondary mb-0">Bu otopark için kamera tanımlanmamış.</p>
              ) : <SnapshotPreview agentId={cameraId || null} running={!!camera?.isOnline} frameClassName={desktop ? styles.cameraFrame : undefined} />}
              <div className={`d-flex flex-wrap align-items-center gap-2 ${desktop ? 'mt-2' : 'mt-3'}`}>
                <span className="small text-secondary">Son okuma:</span>
                {lastReading ? (
                  <>
                    <PlateBadge plate={lastReading.plate} size="sm" />
                    <span className="small">{formatTime(lastReading.createdAt, true)}</span>
                    {lastReading.confidence != null && <span className="small text-secondary">{formatPercent(lastReading.confidence)} güven</span>}
                    <span className={`badge text-bg-${decisionInfo(lastReading.decision).variant}`}>{decisionInfo(lastReading.decision).label}</span>
                    <span className="badge text-bg-light border">{gateLabel(lastReading.gate)}</span>
                  </>
                ) : (
                  <span className="small text-secondary">Son okuma bekleniyor</span>
                )}
              </div>
            </div>
          </div>
          {desktop && parkingMap}
        </div>

        <div className={desktop ? styles.queue : 'col-xl-7'}>
          <div className={`${panel} h-100`}>
            <div className={`${panelHeader} d-flex flex-wrap align-items-center gap-2`}>
              <i aria-hidden="true" className="bi bi-ui-checks text-accent" />
              Onay Kuyruğu
              <span className="badge rounded-pill text-bg-warning">{queue.length}</span>
              <div className="ms-auto d-flex gap-2">
                {!classic && <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => openManual('', 'Entry')}>
                  <i aria-hidden="true" className="bi bi-sign-turn-right me-1" />
                  Manuel Geçiş
                </button>}
                {!desktop && <Link to="/operator/onay-kuyrugu" className="btn btn-sm btn-light">
                  Tümü
                </Link>}
              </div>
            </div>
            <div className={desktop ? styles.queueBody : 'card-body'} tabIndex={desktop ? 0 : undefined} aria-label={desktop ? 'Bekleyen okumalar' : undefined}>
              <ErrorAlert error={queueQ.error} onRetry={() => queueQ.refetch()} className={desktop ? 'm-2' : 'mb-3'} />
              {classic ? (
                <DesktopReviewTable
                  key={lotCode}
                  queue={queue}
                  pending={queueQ.isPending}
                  error={queueQ.error}
                  onResolved={onResolved}
                  onManual={(plate, item) => openManual(plate, item.gate)}
                />
              ) : desktop ? (
                queue.length ? (
                  <ul className={styles.queueList}>
                    {queue.map((item) => (
                      <ReviewCard key={item.id} item={item} compact onResolved={onResolved} onManual={(plate, it) => openManual(plate, it.gate)} />
                    ))}
                  </ul>
                ) : !queueQ.error && <p className={styles.queueStatus} role="status">{queueQ.isPending ? 'Kuyruk yükleniyor…' : 'Bekleyen okuma yok.'}</p>
              ) : queue.length === 0 ? (
                <EmptyState icon="bi-check2-all" title="Bekleyen okuma yok">
                  Bu otoparkta onay bekleyen plaka okuması yok.
                </EmptyState>
              ) : (
                <div className="row g-3">
                  {queue.slice(0, QUEUE_PREVIEW).map((item) => (
                    <div className="col-md-6" key={item.id}>
                      <ReviewCard item={item} onResolved={onResolved} onManual={(plate, it) => openManual(plate, it.gate)} />
                    </div>
                  ))}
                  {queue.length > QUEUE_PREVIEW && (
                    <div className="col-12 small text-secondary">
                      {queue.length - QUEUE_PREVIEW} okuma daha bekliyor — <Link to="/operator/onay-kuyrugu">Onay Kuyruğu</Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {!desktop && parkingMap}
    </div>
  );
}
