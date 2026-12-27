import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getGateEvents } from '../../api/operator';
import useParkingHub from '../../realtime/useParkingHub';
import PageHeader from '../../components/PageHeader';
import StaffToolbar from '../../components/desktop/StaffToolbar';
import LotSelector from '../../components/LotSelector';
import StaffLotPicker from '../../components/desktop/StaffLotPicker';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import LiveBadge from '../../components/LiveBadge';
import PlateBadge from '../../components/PlateBadge';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import Loading from '../../components/Loading';
import BarrierPanel from '../../components/operator/BarrierPanel';
import CameraReadingTable from '../../components/operator/CameraReadingTable';
import PlateCameraBar from '../../components/operator/PlateCameraBar';
import WebcamPicker from '../../components/operator/WebcamPicker';
import SnapshotPreview from '../../features/operator/camera-test/components/SnapshotPreview';
import usePlateCameras from '../../hooks/usePlateCameras';
import { useLot } from '../../lot/LotContext';
import { isDesktop } from '../../platform/bridge';
import { decisionInfo, formatCurrency, formatTime, gateLabel, timeAgo } from '../../utils/format';

const READINGS = 30;

/**
 * Canlı kamera: plaka tanıma kamerası (görüntü işleme servisindeki giriş/çıkış ajanı) seçimi, başlat/durdur,
 * webcam kaynağı (telefonla Iriun Webcam), canlı MJPEG akışı, son plaka okumaları ve bariyer paneli.
 * Kameralar, okumalar ve bariyerler seçili otoparka aittir; okunan plaka o otoparka yazılır.
 * Akış doğrudan görüntü servisinden <img> ile alınır (CORS gerekmez); bariyer kontrolü yalnızca masaüstünde etkindir.
 */
export default function CanliKamera({ classic = false }) {
  const { lotCode, lotName } = useLot();
  const cam = usePlateCameras();
  const [events, setEvents] = useState([]);
  const activeLot = useRef(lotCode);

  const { selected } = cam;
  const selectedId = selected?.id || '';

  // Otopark değişince önceki otoparkın okumaları ekranda kalmasın
  useEffect(() => {
    activeLot.current = lotCode;
    setEvents([]);
  }, [lotCode]);

  const loadEvents = useCallback(async () => {
    try {
      const list = await getGateEvents(READINGS * 2, lotCode);
      if (activeLot.current === lotCode) setEvents(Array.isArray(list) ? list : []);
    } catch {
      // okumalar yüklenemezse akış yine gösterilir
    }
  }, [lotCode]);

  useEffect(() => {
    if (selectedId) loadEvents();
  }, [selectedId, loadEvents]);

  const { status } = useParkingHub(
    {
      onGateEvent: (ev) => {
        if (!ev || (ev.lotCode && ev.lotCode !== lotCode)) return;
        setEvents((cur) => [ev, ...cur.filter((e) => e.id == null || e.id !== ev.id)].slice(0, READINGS * 2));
      },
      onAgentsUpdated: () => cam.reload(),
      onReconnected: () => {
        cam.reload();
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

  if (cam.loading) return <Loading text="Kameralar yükleniyor…" />;

  const actions = (
    <>
      {/* Webde otopark üst bardan seçilir; masaüstünde üst bar olmadığından burada */}
      {classic ? <StaffLotPicker /> : isDesktop() && <LotSelector label="Otopark" />}
      <LiveBadge status={status} />
      <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-outline-primary'} onClick={cam.reload}>
        <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
        Yenile
      </button>
    </>
  );

  return (
    <div className={classic ? desktopStyles.workspace : undefined}>
      {classic ? <StaffToolbar title="Canlı Kamera">{actions}</StaffToolbar> : <PageHeader
        icon="bi-camera-video"
        title="Canlı Kamera"
        subtitle="Plaka tanıma kamerasının canlı görüntüsü, son plaka okumaları ve bariyer durumu."
        actions={actions}
      />}

      <ErrorAlert error={cam.error} onRetry={cam.reload} title="Görüntü işleme servisine ulaşılamıyor" className="mb-3" />

      {cam.cameras.length === 0 ? (
        <div className={classic ? desktopStyles.panel : 'card'}>
          {classic ? <p className={desktopStyles.status} role="status">{cam.error ? 'Kameralar alınamadı.' : 'Bu otoparkta plaka kamerası tanımlı değil.'}</p> : <EmptyState icon="bi-camera-video-off" title={cam.error ? 'Kameralar alınamadı' : 'Bu otoparkta plaka kamerası tanımlı değil'}>
            {cam.error
              ? 'Görüntü işleme servisini başlatın (scripts klasöründeki başlatıcı); kameralar burada listelenir.'
              : 'vision-service/config/cameras.yaml dosyasına giriş ya da çıkış kamerası (type: Gate) ekleyin.'}
          </EmptyState>}
        </div>
      ) : (
        <div className={classic ? desktopStyles.columns : 'row g-4'}>
          <div className={classic ? desktopStyles.cameraStack : 'col-xl-7'}>
            <div className={classic ? desktopStyles.panel : 'card mb-4'}>
              <div className={classic ? desktopStyles.panelHeader : 'card-header'}>
                <PlateCameraBar
                  cameras={cam.cameras}
                  selected={selected}
                  onSelect={cam.select}
                  running={cam.running}
                  active={cam.active}
                  busy={cam.busy}
                  onToggle={cam.toggle}
                />
              </div>
              <div className={classic ? desktopStyles.panelBody : 'card-body'}>
                <WebcamPicker
                  camera={selected}
                  busy={cam.busy}
                  webcams={cam.webcams}
                  scanning={cam.scanning}
                  onScan={cam.scan}
                  onChoose={cam.chooseWebcam}
                  onCloseScan={cam.closeScan}
                />
                <SnapshotPreview agentId={selectedId || null} running={cam.running} frameClassName={classic ? desktopStyles.cameraFrame : undefined} />
                {!cam.active && selected && (
                  <div className="small text-secondary mt-2">
                    <i aria-hidden="true" className="bi bi-info-circle me-1" />
                    Kamera durduruldu. Plaka okumak için <strong>Başlat</strong>'a basın.
                  </div>
                )}
                {cam.otherLot && (
                  <div className="alert alert-warning small d-flex flex-wrap align-items-center gap-2 mt-2 mb-0" role="status">
                    <span>
                      <i aria-hidden="true" className="bi bi-exclamation-triangle me-1" />
                      Bu kamera başka bir otoparka bağlı: {lotName(cam.otherLot)}. Okunan plakalar oraya yazılır.
                    </span>
                    <button type="button" className="btn btn-sm btn-outline-primary ms-auto" onClick={cam.rebind}>
                      Bu otoparka bağla
                    </button>
                  </div>
                )}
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
                  readings.length === 0
                    ? <p className={desktopStyles.status} role="status">Henüz plaka okuması yok.</p>
                    : <CameraReadingTable readings={readings} />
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
