import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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
import ParkingMap from '../../components/ParkingMap';
import PlateSearch from '../../components/operator/PlateSearch';
import styles from './CanliOperasyon.module.css';
import ParkingView from '../../components/ParkingView';
import { SkeletonMap } from '../../components/Skeleton';
import ReviewQueueList from '../../components/operator/ReviewQueueList';
import ReviewCard from '../../components/operator/ReviewCard';
import DesktopReviewTable from '../../components/operator/DesktopReviewTable';
import DesktopOccupancySummary from '../../components/operator/DesktopOccupancySummary';
import ManualGatePanel from '../../components/operator/ManualGatePanel';
import useNow from '../../hooks/useNow';
import SnapshotPreview from '../../features/operator/camera-test/components/SnapshotPreview';
import { createLatest } from '../../utils/latest';
import { findActiveSession } from '../../utils/manualPrefill';
import { normalizePlate, plateError } from '../../utils/plate';
import { splitStaleReviews } from '../../utils/reviewQueue';
import { agentStatusInfo, cameraKind } from '../../utils/agentStatus';
import { isCameraRunning } from '../../utils/plateCamera';
import { decisionInfo, formatDateTime, formatPercent, formatTime, gateLabel } from '../../utils/format';

const EMPTY = [];
const QUEUE_PREVIEW = 6;
const DATA_CONNECTION_LABELS = {
  connected: 'Veri bağlantısı açık',
  connecting: 'Veri bağlantısı kuruluyor…',
  reconnecting: 'Veri bağlantısı yeniden kuruluyor…',
  disconnected: 'Veri bağlantısı kapalı',
};

function cameraStatus(camera, query) {
  if (query.isPending) return 'Kameralar yükleniyor…';
  if (query.error) return 'Kamera durumu alınamadı';
  if (!camera) return 'Kamera bulunamadı';
  if (!camera.isOnline) return 'Kamera çevrim dışı';
  return `Kamera durumu · ${agentStatusInfo(camera.status).label}`;
}

function cameraPriority(camera) {
  return Number(!camera.isOnline || !isCameraRunning(camera)) * 2 + Number(cameraKind(camera) !== 'Giriş');
}

/**
 * Canlı Operasyon: görevlinin açılış ekranı ve tek ekranda çalıştığı yer — seçili otoparkın kamerası ve
 * son okuması, hızlı plaka arama, onay kuyruğu ve doluluk krokisi. Otopark üst bardan seçilir. Manuel geçiş
 * aynı ekranda yan panelde açılır; aktarılan plaka yalnızca formu doldurur, göndermez.
 */
export default function CanliOperasyon() {
  const { role } = useAuth();
  const queryClient = useQueryClient();
  const now = useNow();
  const { lotCode, lotName } = useLot();

  const live = useParkingLive({}, { withAuth: true });
  const { lot, slots, zones, summary, loading: mapLoading, error: mapError, lastUpdate, hubStatus, reload } = live;
  const queueQ = useOperatorQueue(lotCode);
  const eventsQ = useGateEvents({ limit: 50, lot: lotCode });
  const agentsQ = useBackendAgents();

  const queue = useMemo(
    () => [...(queueQ.data || EMPTY)].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [queueQ.data],
  );
  // Eski okumalar kendiliğinden düşer (utils/reviewQueue.js); sayaç kapıda bekleyenleri gösterir
  const freshCount = useMemo(() => splitStaleReviews(queue, now).fresh.length, [queue, now]);
  const events = eventsQ.data || EMPTY;
  const cameras = useMemo(
    () =>
      (agentsQ.data || EMPTY)
        .filter((a) => !lotCode || !a.lotCode || String(a.lotCode).toUpperCase() === String(lotCode).toUpperCase())
        .sort((a, b) => cameraPriority(a) - cameraPriority(b) || String(a.id).localeCompare(String(b.id))),
    [agentsQ.data, lotCode],
  );

  // Elle seçilen kamera aynı otoparkta korunur; varsayılan seçim ajan durumu değiştikçe güncellenir.
  const [cameraSelection, setCameraSelection] = useState(null);
  const preferredCamera = cameraSelection?.lotCode === lotCode
    ? cameras.find((c) => c.id === cameraSelection?.id)
    : null;
  const camera = preferredCamera || cameras[0];
  const cameraId = camera?.id || '';
  const cameraRunning = Boolean(camera?.isOnline && isCameraRunning(camera));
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

  // Manuel geçiş yan paneli (ekran değiştirmeden)
  const [manual, setManual] = useState(null); // { plate, gate }
  const openManual = (plate, gate = 'Exit') => setManual({ plate: plate || '', gate: gate === 'Entry' ? 'Entry' : 'Exit' });

  const onResolved = (id) =>
    queryClient.setQueryData(queryKeys.operator.reviewQueue(lotCode), (list) =>
      Array.isArray(list) ? list.filter((i) => i.id !== id) : list,
    );

  // Masaüstü: kendi araç çubuğu ve yerleşimi (webde üst bar + sayfa başlığı kullanılır)
  const desktop = isDesktop();
  const classic = desktop && role === ROLES.Operator;
  const panel = desktop ? styles.panel : 'card';
  const panelHeader = desktop ? styles.panelHeader : 'card-header';
  const parkingMap = (
    <div className={panel}>
      <div className={`${panelHeader} d-flex flex-wrap align-items-center gap-2`}>
        <i aria-hidden="true" className="bi bi-map text-accent" />
        Doluluk krokisi
        <span className="small text-secondary fw-normal ms-auto">
          {lastUpdate ? `Son güncelleme ${formatTime(lastUpdate, true)}` : 'Kroki verisi bekleniyor…'}
        </span>
        <Link to="/operator" className={classic ? desktopStyles.toolButton : 'btn btn-sm btn-light'}>
          {desktop ? 'Krokiyi aç' : "Canlı İzleme'de aç"}
        </Link>
      </div>
      <div className={desktop ? styles.mapBody : 'card-body'}>
        <ErrorAlert error={mapError} onRetry={reload} className="mb-3" />
        {desktop && <DesktopOccupancySummary summary={summary} />}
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
          <LiveBadge status={hubStatus} labels={DATA_CONNECTION_LABELS} />
          {classic && (
            <button type="button" className={desktopStyles.toolButton} onClick={() => openManual('', 'Entry')}>
              <i aria-hidden="true" className="bi bi-sign-turn-right" /> Manuel Geçiş
            </button>
          )}
          <div className={styles.search}>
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
              compact
              classic={classic}
            />
          </div>
        </header>
      ) : <PageHeader
        icon="bi-activity"
        title="Canlı Operasyon"
        subtitle={`${lot?.name || lotName(lotCode)} · kamera, onay kuyruğu, hızlı plaka arama ve kroki tek ekranda.`}
        badge={freshCount > 0 ? <span className="badge rounded-pill text-bg-warning fs-6">{freshCount} onay bekliyor</span> : null}
        actions={<LiveBadge status={hubStatus} />}
      />}

      <div className={desktop ? styles.workspace : 'row g-4 mb-4'}>
        <div className={desktop ? styles.monitor : 'col-xl-5 d-flex flex-column gap-4'}>
          {!desktop && <div className="card">
            <div className="card-header">
              <i aria-hidden="true" className="bi bi-search me-2 text-accent" />
              Hızlı plaka arama
            </div>
            <div className="card-body">
              <form onSubmit={runSearch} noValidate className="input-group">
                <input
                  className="form-control plate-input"
                  placeholder="34 ABC 123"
                  aria-label="Hızlı plaka arama"
                  maxLength={12}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value.toUpperCase());
                    latest.invalidate();
                    setSearch(null);
                    setSearching(false);
                  }}
                />
                <button type="submit" className="btn btn-primary" disabled={searching}>
                  {searching ? <span className="spinner-border spinner-border-sm" /> : <i aria-hidden="true" className="bi bi-search" />}
                  <span className="ms-2">Ara</span>
                </button>
              </form>
              {search?.error && <div className="text-danger small mt-2">{search.error}</div>}
              {search?.plate && (
                <div className={`alert ${search.session ? 'alert-success' : 'alert-secondary'} mt-3 mb-0 d-flex flex-wrap align-items-center gap-2`}>
                  <PlateBadge plate={search.plate} size="sm" />
                  <span className="me-auto">
                    {search.session
                      ? `Araç içeride · Giriş ${formatDateTime(search.session.entryTime)}`
                      : 'Bu plakaya ait açık giriş bulunamadı.'}
                  </span>
                  <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => openManual(search.plate, search.session ? 'Exit' : 'Entry')}>
                    <i aria-hidden="true" className="bi bi-sign-turn-right me-1" />
                    Manuel Geçiş&apos;te aç
                  </button>
                </div>
              )}
            </div>
          </div>}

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
                onChange={(e) => setCameraSelection({ lotCode, id: e.target.value })}
                disabled={!cameras.length}
                aria-label="Seçili otoparkın kamerası"
              >
                {cameras.length === 0 && <option value="">Kamera yok</option>}
                {cameras.map((c) => (
                  <option key={c.id} value={c.id}>
                    {cameraKind(c)} · {c.id}
                    {c.isOnline ? ` · ${agentStatusInfo(c.status).label}` : ' · Çevrim dışı'}
                  </option>
                ))}
              </select>
              <Link to="/operator/kamera" className="ms-auto small">
                Canlı Kamera
              </Link>
            </div>
            <div className={desktop ? styles.cameraBody : 'card-body'}>
              {desktop && <p role="status" className="small fw-semibold mb-2">{cameraStatus(camera, agentsQ)}</p>}
              {(!desktop || camera) && (
                <SnapshotPreview
                  agentId={cameraId || null}
                  running={cameraRunning}
                  frameClassName={desktop ? styles.cameraFrame : undefined}
                />
              )}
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
              <span className="badge rounded-pill text-bg-warning">{desktop ? queue.length : freshCount}</span>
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
            <div className={desktop ? styles.queueBody : 'card-body p-0'} tabIndex={desktop ? 0 : undefined} aria-label={desktop ? 'Bekleyen okumalar' : undefined}>
              <ErrorAlert error={queueQ.error} onRetry={() => queueQ.refetch()} className={desktop ? 'm-2' : 'm-3'} />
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
              ) : (
                <ReviewQueueList
                  items={queue}
                  now={now}
                  onResolved={onResolved}
                  onManual={(plate, it) => openManual(plate, it.gate)}
                  limit={QUEUE_PREVIEW}
                  moreTo="/operator/onay-kuyrugu"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {!desktop && parkingMap}

      <ManualGatePanel
        open={!!manual}
        onClose={() => setManual(null)}
        gate={manual?.gate}
        plate={manual?.plate}
        lotCode={lotCode}
        lotName={lot?.name || lotName(lotCode)}
      />
    </div>
  );
}
