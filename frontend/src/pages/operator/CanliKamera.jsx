import { useCallback, useEffect, useMemo, useState } from 'react';
import { getBackendAgents, getGateEvents } from '../../api/operator';
import useParkingHub from '../../realtime/useParkingHub';
import PageHeader from '../../components/PageHeader';
import StaffToolbar from '../../components/desktop/StaffToolbar';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import LiveBadge from '../../components/LiveBadge';
import PlateBadge from '../../components/PlateBadge';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import Loading from '../../components/Loading';
import BarrierPanel from '../../components/operator/BarrierPanel';
import CameraReadingTable from '../../components/operator/CameraReadingTable';
import SnapshotPreview from '../../features/operator/camera-test/components/SnapshotPreview';
import { decisionInfo, formatCurrency, formatTime, gateLabel, timeAgo } from '../../utils/format';

const READINGS = 30;

/** Kameranın görünen adı: giriş / çıkış / doluluk */
function cameraLabel(agent) {
  const type = String(agent?.type || '').toLowerCase();
  const kind = type === 'occupancy' ? 'Doluluk' : type === 'exit' ? 'Çıkış' : type === 'entry' ? 'Giriş' : agent?.type || 'Kamera';
  return `${agent?.id || '—'} · ${kind}${agent?.lotCode ? ` · ${agent.lotCode}` : ''}`;
}

/**
 * Canlı kamera: kamera seçimi, canlı MJPEG akışı, o kameranın son plaka okumaları ve bariyer paneli.
 * Akış doğrudan görüntü servisinden <img> ile
 * alınır (CORS gerekmez); bariyer kontrolü yalnızca masaüstünde etkindir.
 */
export default function CanliKamera({ classic = false }) {
  const [agents, setAgents] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const selected = agents.find((a) => a.id === selectedId) || null;
  const lotCode = selected?.lotCode || undefined;

  const loadAgents = useCallback(async () => {
    setError(null);
    try {
      const list = (await getBackendAgents()) || [];
      const sorted = [...list].sort((a, b) => Number(!!b.isOnline) - Number(!!a.isOnline) || String(a.id).localeCompare(String(b.id)));
      setAgents(sorted);
      setSelectedId((cur) => (cur && sorted.some((a) => a.id === cur) ? cur : sorted[0]?.id || ''));
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadEvents = useCallback(async () => {
    try {
      const list = await getGateEvents(READINGS * 2, lotCode);
      setEvents(Array.isArray(list) ? list : []);
    } catch {
      // okumalar yüklenemezse akış yine gösterilir
    }
  }, [lotCode]);

  useEffect(() => {
    loadAgents();
  }, [loadAgents]);

  useEffect(() => {
    if (selectedId) loadEvents();
  }, [selectedId, loadEvents]);

  const { status } = useParkingHub(
    {
      onGateEvent: (ev) => {
        if (!ev || (lotCode && ev.lotCode && ev.lotCode !== lotCode)) return;
        setEvents((cur) => [ev, ...cur.filter((e) => e.id == null || e.id !== ev.id)].slice(0, READINGS * 2));
      },
      onAgentsUpdated: () => loadAgents(),
      onReconnected: () => {
        loadAgents();
        loadEvents();
      },
    },
    { withAuth: true },
  );

  // Kameranın kendi okumaları (olay kamera kimliği taşımıyorsa otoparka göre)
  const readings = useMemo(
    () => events.filter((e) => !selected || !e.cameraId || e.cameraId === selected.id).slice(0, READINGS),
    [events, selected],
  );
  const lastByGate = useMemo(
    () => ({ Entry: events.find((e) => e.gate === 'Entry'), Exit: events.find((e) => e.gate === 'Exit') }),
    [events],
  );

  if (loading) return <Loading text="Kameralar yükleniyor…" />;

  const actions = (
    <>
      <LiveBadge status={status} />
      <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-outline-primary'} onClick={loadAgents}>
        <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
        Yenile
      </button>
    </>
  );
  const occupancy = String(selected?.type || '').toLowerCase() === 'occupancy';

  return (
    <div className={classic ? desktopStyles.workspace : undefined}>
      {classic ? <StaffToolbar title="Canlı Kamera">{actions}</StaffToolbar> : <PageHeader
        icon="bi-camera-video"
        title="Canlı Kamera"
        subtitle="Kameranın canlı görüntüsü, son plaka okumaları ve bariyer durumu."
        actions={actions}
      />}

      <ErrorAlert error={error} onRetry={loadAgents} className="mb-3" />

      {agents.length === 0 ? (
        <div className={classic ? desktopStyles.panel : 'card'}>
          {classic ? <p className={desktopStyles.status} role="status">Kayıtlı kamera yok.</p> : <EmptyState icon="bi-camera-video-off" title="Kayıtlı kamera yok">
            Görüntü işleme servisi çalıştığında kameralar burada listelenir.
          </EmptyState>}
        </div>
      ) : (
        <div className={classic ? desktopStyles.columns : 'row g-4'}>
          <div className={classic ? desktopStyles.cameraStack : 'col-xl-7'}>
            <div className={classic ? desktopStyles.panel : 'card mb-4'}>
              <div className={classic ? desktopStyles.panelHeader : 'card-header d-flex flex-wrap align-items-center gap-2'}>
                <label className="fw-semibold mb-0" htmlFor="ck-camera">
                  Kamera
                </label>
                <select id="ck-camera" className={classic ? desktopStyles.field : 'form-select form-select-sm w-auto'} value={selectedId} onChange={(e) => setSelectedId(e.target.value)}>
                  {agents.map((a) => (
                    <option key={a.id} value={a.id}>
                      {cameraLabel(a)}
                      {a.isOnline ? '' : ' (çevrim dışı)'}
                    </option>
                  ))}
                </select>
                {selected && (
                  <span className={`badge ms-auto ${selected.isOnline ? 'text-bg-success' : 'text-bg-secondary'}`}>
                    {selected.isOnline ? `Çevrim içi${selected.fps ? ` · ${Number(selected.fps).toFixed(1)} fps` : ''}` : 'Çevrim dışı'}
                  </span>
                )}
              </div>
              <div className={classic ? desktopStyles.panelBody : 'card-body'}>
                <SnapshotPreview agentId={selectedId || null} running={!!selected?.isOnline} frameClassName={classic ? desktopStyles.cameraFrame : undefined} />
                {selected?.lastError && (
                  <div className="alert alert-warning small mt-2 mb-0">
                    <i aria-hidden="true" className="bi bi-exclamation-triangle me-1" />
                    {selected.lastError}
                  </div>
                )}
              </div>
            </div>
            <BarrierPanel lotCode={lotCode} events={lastByGate} classic={classic} />
          </div>

          <div className={classic ? undefined : 'col-xl-5'}>
            <div className={classic ? desktopStyles.panel : 'card h-100'}>
              <div className={classic ? desktopStyles.panelHeader : 'card-header'}>
                <i aria-hidden="true" className="bi bi-list-ul me-2 text-accent" />
                Son okumalar
              </div>
              <div className="card-body p-0">
                {classic ? (
                  occupancy || readings.length === 0
                    ? <p className={desktopStyles.status} role="status">{occupancy ? 'Doluluk kamerası plaka okumaz.' : 'Henüz plaka okuması yok.'}</p>
                    : <CameraReadingTable readings={readings} />
                ) : occupancy ? (
                  <EmptyState icon="bi-grid-3x3" title="Doluluk kamerası">
                    Bu kamera plaka okumaz; cep doluluğunu günceller.
                  </EmptyState>
                ) : readings.length === 0 ? (
                  <EmptyState icon="bi-card-text" title="Henüz okuma yok">
                    Kamera plaka okudukça burada listelenir.
                  </EmptyState>
                ) : (
                  <ul className="list-group list-group-flush">
                    {readings.map((ev) => {
                      const info = decisionInfo(ev.decision);
                      return (
                        <li key={ev.id ?? `${ev.createdAt}-${ev.plate}`} className="list-group-item d-flex align-items-center gap-2 flex-wrap">
                          <span className="small text-secondary text-nowrap" title={timeAgo(ev.createdAt)}>
                            {formatTime(ev.createdAt, true)}
                          </span>
                          <span className={`badge text-bg-${ev.gate === 'Exit' ? 'dark' : 'primary'}`}>{gateLabel(ev.gate)}</span>
                          <PlateBadge plate={ev.plate} size="sm" />
                          <span className={`badge text-bg-${info.variant}`}>{info.label}</span>
                          {Number(ev.fee) > 0 && <span className="small">{formatCurrency(ev.fee)}</span>}
                          {ev.message && <span className="small text-secondary w-100 text-truncate">{ev.message}</span>}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
