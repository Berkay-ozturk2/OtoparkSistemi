import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import useParkingLive, { belongsToLot } from '../../realtime/useParkingLive';
import { applyViolationResolved } from '../../realtime/hubQuerySync';
import {
  queryKeys,
  useBackendAgents,
  useGateEvents,
  useOperatorQueue,
  useOverrideSlot,
  useViolations,
} from '../../hooks/queries';
import StaffLotPicker from '../../components/desktop/StaffLotPicker';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import PermitCheckBox from '../../components/PermitCheckBox';
import ViolationResolveModal from '../../components/ViolationResolveModal';
import { useLot } from '../../lot/LotContext';
import { isSoundOn, setSoundOn as storeSound } from '../../utils/sound';
import { playAlertSound as playAlert } from '../../platform/bridge';
import ParkingView from '../../components/ParkingView';
import { AnimatePresence } from 'motion/react';
import AnimatedNumber from '../../components/AnimatedNumber';
import StatCard from '../../components/StatCard';
import LiveBadge from '../../components/LiveBadge';
import BarrierIndicator from '../../components/BarrierIndicator';
import ErrorAlert from '../../components/ErrorAlert';
import { SkeletonMap } from '../../components/Skeleton';
import ConfirmModal from '../../components/ConfirmModal';
import { useToast } from '../../components/Toast';
import { BentoCell, BentoGrid } from '../../components/bento/BentoGrid';
import LiveEventItem from '../../components/operator/LiveEventItem';
import ViolationItem from '../../components/operator/ViolationItem';
import GateFeedFilter from '../../components/operator/GateFeedFilter';
import { formatTime, gateLabel, slotTypeLabel } from '../../utils/format';
import { agentStatusInfo } from '../../utils/agentStatus';
import { collapseGateEvents, matchesGateFilter } from '../../utils/gateFeed';
import { splitStaleReviews } from '../../utils/reviewQueue';
import styles from './CanliIzleme.module.css';

const BARRIER_OPEN_MS = 8000;
const GATE_EVENT_LIMIT = 30;
const EMPTY = [];
const CLOSED_BARRIERS = { Entry: { open: false, event: null }, Exit: { open: false, event: null } };

/** UC-08 (anlık doluluk), UC-01/UC-02 (giriş/çıkış olayları) — operatör canlı izleme ekranı */
export default function CanliIzleme({ classic = false }) {
  const toast = useToast();
  const queryClient = useQueryClient();
  const { lotCode, lotName } = useLot();

  // Sunucu durumu: React Query (SignalR olayları önbelleği realtime/hubQuerySync.js üzerinden günceller)
  const eventsQ = useGateEvents({ limit: GATE_EVENT_LIMIT, lot: lotCode });
  const violationsQ = useViolations({ lot: lotCode, status: 'Open' });
  const queueQ = useOperatorQueue();
  const agentsQ = useBackendAgents();
  const overrideM = useOverrideSlot();
  const events = eventsQ.data || EMPTY;
  const violations = violationsQ.data || EMPTY;
  // Kapıda bekleyen okumalar; eski okumalar sayılmaz (utils/reviewQueue.js)
  const pendingCount = splitStaleReviews(queueQ.data || EMPTY).fresh.length;
  const agents = agentsQ.data || EMPTY;

  // Ekran durumu: bariyerin canlı açık/kapalı hâli (son olaydan gelir, 8 sn sonra kapanır)
  const [liveBarriers, setLiveBarriers] = useState(CLOSED_BARRIERS);
  const [soundOn, setSoundOn] = useState(isSoundOn);
  const [violationToResolve, setViolationToResolve] = useState(null);
  const [resolveAs, setResolveAs] = useState('Resolved');
  const lotRef = useRef(lotCode);
  lotRef.current = lotCode;
  const [newBadge, setNewBadge] = useState(0);
  const [slotToEdit, setSlotToEdit] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [feedFilter, setFeedFilter] = useState('all');
  const [, setTick] = useState(0);

  const closeTimers = useRef({});
  const screenRef = useRef(null);
  // Yeni plaka okuması / ihlal: LiveEventItem ve ViolationItem layout animasyonuyla girer ve kısa süre vurgulanır

  // Ses ayarı (yerel depoda); kapalıyken playAlert sessiz kalır
  const beep = useCallback((decision) => playAlert(decision), []);

  const applyBarrier = useCallback((ev) => {
    const gate = ev.gate === 'Exit' ? 'Exit' : 'Entry';
    const open = ev.decision === 'Allowed';
    setLiveBarriers((b) => ({ ...b, [gate]: { open, event: ev } }));
    if (closeTimers.current[gate]) clearTimeout(closeTimers.current[gate]);
    if (open) {
      closeTimers.current[gate] = setTimeout(() => {
        setLiveBarriers((b) => ({ ...b, [gate]: { ...b[gate], open: false } }));
      }, BARRIER_OPEN_MS);
    }
  }, []);

  // Bariyer göstergesi: bu otoparkta canlı olay geldiyse o; yoksa her kapının son olayı (kapalı)
  const barriers = useMemo(() => {
    const pick = (gate) => {
      const cur = liveBarriers[gate];
      if (cur.event && belongsToLot(cur.event, lotCode)) return cur;
      return { open: false, event: events.find((e) => e.gate === gate) || null };
    };
    return { Entry: pick('Entry'), Exit: pick('Exit') };
  }, [liveBarriers, events, lotCode]);

  const live = useParkingLive(
    {
      // Olay listesi, ihlaller, onay sayısı ve ajanlar önbellekten güncellenir; burada yalnızca yan etkiler var
      onGateEvent: (ev) => {
        if (!ev || !belongsToLot(ev, lotRef.current)) return; // başka otoparkın olayı
        applyBarrier(ev);
        beep(ev.decision);
        setNewBadge((n) => n + 1);
        if (ev.decision === 'PendingReview') {
          toast.warning(`Onay bekleyen okuma: ${ev.plate || 'okunamadı'} (${gateLabel(ev.gate)})`);
        }
      },
      onViolationDetected: (v) => {
        if (!v) return;
        playAlert('Violation');
        toast.show(
          `♿ İhlal: ${v.lotName || v.lotCode || ''} · ${v.slotCode} engelli cebine izinsiz araç park etti!`,
          'danger',
          9000,
        );
      },
    },
    { withAuth: true },
  );

  const { lot, summary, zones, slots, recommendation, loading, error, hubStatus, reload, setSlots, lastUpdate } = live;
  const violationCodes = violations.map((v) => v.slotCode);

  // Otopark değişince ekran durumu sıfırlanır (listeler zaten otopark başına ayrı sorgudur)
  useEffect(() => {
    setNewBadge(0);
    setLiveBarriers(CLOSED_BARRIERS);
  }, [lotCode]);

  // Göreli zaman etiketleri için 30 sn'de bir yeniden çizim; çıkarken bariyer zamanlayıcıları temizlenir
  useEffect(() => {
    const t = setInterval(() => setTick((x) => x + 1), 30000);
    const timers = closeTimers.current;
    return () => {
      clearInterval(t);
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  const refreshAll = () => {
    reload();
    queryClient.invalidateQueries({ queryKey: queryKeys.operator.all });
  };

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    storeSound(next);
    if (next) playAlert('Allowed'); // kullanıcı etkileşimiyle ses bağlamını aç
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      screenRef.current?.requestFullscreen?.().catch(() => {});
    }
  };

  const doOverride = () => {
    if (!slotToEdit) return;
    const { code } = slotToEdit;
    const occupied = !slotToEdit.isOccupied;
    overrideM.mutate(
      { code, occupied, lot: lotCode },
      {
        onSuccess: (slot) => {
          if (!occupied && slot?.isOccupied) toast.info(`${code} cebinin rezervasyon saati geldi; rezervasyon bitene kadar dolu görünür.`);
          else toast.success(`${code} cebi ${occupied ? 'DOLU' : 'BOŞ'} olarak işaretlendi.`);
          setSlotToEdit(null);
        },
        onError: (err) => toast.error(err),
      },
    );
  };

  const rate = summary?.occupancyRate ?? 0;
  // Son geçiş olayları: filtre + art arda gelen aynı olayların tek satırda toplanması
  const feedRows = useMemo(() => collapseGateEvents(events.filter((e) => matchesGateFilter(e, feedFilter))), [events, feedFilter]);

  return (
    <div ref={screenRef} className={`live-screen ${isFullscreen ? 'fullscreen-mode' : ''} ${classic ? desktopStyles.workspace : ''}`}>
      <div className={classic ? desktopStyles.toolbar : 'd-flex flex-wrap align-items-center justify-content-between gap-2 mb-3'}>
        <div className="d-flex align-items-center gap-3">
          {!classic && <div className="page-header-icon">
            <i aria-hidden="true" className="bi bi-broadcast" />
          </div>}
          <div>
            <h1 className="h3 mb-0">Canlı İzleme</h1>
            {!classic && <div className="small text-secondary">
              {lot?.name || lotName(lotCode)} · doluluk, bariyer, ihlal ve giriş-çıkış olayları anlık güncellenir.
            </div>}
          </div>
        </div>
        <div className="d-flex flex-wrap align-items-center gap-2">
          {/* Webde otopark üst bardan seçilir; masaüstünde üst bar olmadığından burada */}
          {classic && <StaffLotPicker />}
          <LiveBadge status={hubStatus} />
          <button type="button" className={classic ? desktopStyles.toolButton : `btn btn-sm ${soundOn ? 'btn-accent' : 'btn-outline-secondary'}`} onClick={toggleSound} title="Yeni olayda sesli uyarı">
            <i aria-hidden="true" className={`bi ${soundOn ? 'bi-volume-up-fill' : 'bi-volume-mute'} me-1`} />
            Ses {soundOn ? 'açık' : 'kapalı'}
          </button>
          <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-sm btn-outline-secondary'} onClick={toggleFullscreen}>
            <i aria-hidden="true" className={`bi ${isFullscreen ? 'bi-fullscreen-exit' : 'bi-arrows-fullscreen'} me-1`} />
            {isFullscreen ? 'Küçült' : 'Tam ekran'}
          </button>
          <button
            type="button"
            className={classic ? desktopStyles.toolButton : 'btn btn-sm btn-outline-primary'}
            aria-label="Verileri yenile"
            title="Verileri yenile"
            onClick={refreshAll}
          >
            <i aria-hidden="true" className="bi bi-arrow-clockwise" />
          </button>
        </div>
      </div>

      <ErrorAlert error={error} onRetry={reload} className="mb-3" />

      {/* Bento: özet karoları + kroki + yan sütun (ihlal, bariyer, olay akışı) */}
      <BentoGrid dense stagger={0.04}>
        {classic ? (
          <BentoCell span={12} className={desktopStyles.panel}>
            <div className={desktopStyles.toolbar}>
              <span>Boş <strong>{summary?.free ?? '—'}</strong></span>
              <span>Dolu <strong>{summary?.occupied ?? '—'}</strong></span>
              <span>Rezerve <strong>{summary?.reserved ?? '—'}</strong></span>
              <span>Engelli boş <strong>{summary?.disabledFree ?? '—'}</strong></span>
              <span>Açık ihlal <strong>{violations.length}</strong></span>
              <Link to="/operator/onay-kuyrugu" className={desktopStyles.toolButton}>Onay bekleyen {pendingCount}</Link>
            </div>
          </BentoCell>
        ) : <>
        <BentoCell span={6} md={4} xl={2}>
          <StatCard className={styles.stat} icon="bi-check2-circle" label="Boş" value={summary?.free ?? '—'} variant="success" size="lg" loading={loading} />
        </BentoCell>
        <BentoCell span={6} md={4} xl={2}>
          <StatCard className={styles.stat} icon="bi-car-front-fill" label="Dolu" value={summary?.occupied ?? '—'} variant="danger" size="lg" loading={loading} />
        </BentoCell>
        <BentoCell span={6} md={4} xl={2}>
          <StatCard className={styles.stat} icon="bi-bookmark-star" label="Rezerve" value={summary?.reserved ?? '—'} variant="warning" size="lg" loading={loading} />
        </BentoCell>
        <BentoCell span={6} md={4} xl={2}>
          <StatCard
            className={styles.stat}
            icon="bi-person-wheelchair"
            label="Engelli boş"
            value={summary ? `${summary.disabledFree ?? 0}/${summary.disabledTotal ?? 0}` : '—'}
            sub={violations.length ? `${violations.length} açık ihlal` : 'ihlal yok'}
            variant={violations.length ? 'danger' : 'info'}
            size="lg"
            loading={loading}
          />
        </BentoCell>
        <BentoCell span={6} md={4} xl={2}>
          <StatCard
            className={styles.stat}
            icon="bi-pie-chart"
            label="Doluluk"
            value={summary ? <AnimatedNumber value={rate * 100} format={(v) => `%${Math.round(v)}`} /> : '—'}
            sub={summary ? `${summary.occupied}/${summary.total} cep` : null}
            variant="primary"
            size="lg"
            loading={loading}
          />
        </BentoCell>
        <BentoCell span={6} md={4} xl={2}>
          <Link to="/operator/onay-kuyrugu" className="text-decoration-none d-block h-100">
            <StatCard
              className={styles.stat}
              icon="bi-ui-checks"
              label="Onay bekleyen"
              value={
                <span className="d-inline-flex align-items-center gap-2">
                  {pendingCount}
                  {pendingCount > 0 && <span className="badge rounded-pill text-bg-warning pulse-badge fs-6">İncele</span>}
                </span>
              }
              sub="Düşük güvenli plaka okumaları"
              variant={pendingCount > 0 ? 'warning' : 'secondary'}
              size="lg"
              interactive
            />
          </Link>
        </BentoCell>
        </>}

        {/* Kroki: geniş ve üç satır boyunca */}
        <BentoCell span={12} xl={8} rowsXl={3} className={classic ? desktopStyles.panel : 'card'}>
          <div className={classic ? desktopStyles.panelHeader : 'card-header d-flex flex-wrap justify-content-between align-items-center gap-2'}>
            <span>
              <i aria-hidden="true" className="bi bi-map me-2 text-accent" />
              Otopark Krokisi
            </span>
            <span className="small text-secondary fw-normal">
              {recommendation ? (
                <>
                  Önerilen: <strong className="text-accent">{recommendation.zoneCode}</strong> ({recommendation.freeSlots} boş) ·{' '}
                </>
              ) : null}
              Cebe tıklayın: ayrıntı, araç atama, durum düzeltme
              {lastUpdate ? ` · Son güncelleme ${formatTime(lastUpdate, true)}` : ''}
            </span>
          </div>
          <div className={classic ? desktopStyles.panelBody : 'card-body'}>
            {loading ? (
              <SkeletonMap label="Kroki yükleniyor…" />
            ) : (
              <ParkingView
                lot={lot}
                lotCode={lotCode}
                slots={slots}
                zones={zones}
                recommendedZone={recommendation?.zoneCode}
                highlightSlot={recommendation?.slotCode}
                violationSlots={violationCodes}
                canManage
                onOverride={setSlotToEdit}
                onSlotsPatched={(code, patch) => setSlots((list) => list.map((s) => (s.code === code ? { ...s, ...patch } : s)))}
              />
            )}

            <div className="row g-2 mt-2">
              {zones.map((z) => (
                <div className="col-sm-6 col-lg-4" key={z.code}>
                  <div className="border rounded-3 px-3 py-2 d-flex justify-content-between align-items-center">
                    <span className="fw-semibold">
                      <span className="badge text-bg-primary me-2">{z.code}</span>
                      <span className="small">{z.name}</span>
                    </span>
                    <span className="fw-bold text-nowrap">
                      {z.freeSlots}
                      <span className="text-secondary fw-normal small">/{z.totalSlots}</span>
                      {z.disabledTotal > 0 && (
                        <span className="badge badge-disabled-soft ms-1" title="Boş engelli yeri">
                          <span aria-hidden="true">♿</span> {z.disabledFree ?? 0}
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {agents.length > 0 && (
              <div className="mt-3">
                <div className="small text-secondary fw-semibold mb-1">
                  <i aria-hidden="true" className="bi bi-cpu me-1" />
                  Görüntü ajanları
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {agents.map((a) => (
                    <span key={a.id} className="border rounded-pill px-3 py-1 small d-inline-flex align-items-center gap-2" title={a.lastError || ''}>
                      <span className={`badge rounded-pill text-bg-${agentStatusInfo(a.status).variant}`}>{agentStatusInfo(a.status).label}</span>
                      <strong>{a.id}</strong>
                      {a.fps != null && <span className="text-secondary">{Number(a.fps).toFixed(1)} fps</span>}
                      {a.lastError && <i aria-hidden="true" className="bi bi-exclamation-triangle text-danger" />}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </BentoCell>

        {/* İhlaller */}
        <BentoCell span={12} md={6} xl={4} className={classic ? desktopStyles.panel : `card ${violations.length ? 'border-danger' : ''}`}>
          <div className={classic ? desktopStyles.panelHeader : `card-header d-flex justify-content-between align-items-center ${violations.length ? 'bg-danger-subtle' : ''}`}>
            <span>
              <i aria-hidden="true" className={`bi bi-exclamation-diamond me-2 ${violations.length ? 'text-danger' : 'text-accent'}`} />
              Engelli Yeri İhlalleri
              {violations.length > 0 && <span className="badge rounded-pill text-bg-danger ms-2 pulse-badge">{violations.length}</span>}
            </span>
            <Link to="/operator/ihlaller" className="btn btn-sm btn-light">
              Tümü
            </Link>
          </div>
          <div className="card-body py-2" style={{ maxHeight: 260, overflowY: 'auto' }} role="log" aria-live="assertive" aria-relevant="additions" aria-label="Açık ihlaller">
            {violations.length === 0 && (
              <div className="text-secondary small py-2 text-center">
                <i aria-hidden="true" className="bi bi-shield-check text-success me-1" />
                Bu otoparkta açık ihlal yok.
              </div>
            )}
            <AnimatePresence initial={false}>
              {violations.map((v) => (
                <ViolationItem
                  key={v.id}
                  violation={v}
                  isNew={!!v._new}
                  onResolve={(x) => {
                    setResolveAs('Resolved');
                    setViolationToResolve(x);
                  }}
                  onFalseAlarm={(x) => {
                    setResolveAs('FalseAlarm');
                    setViolationToResolve(x);
                  }}
                />
              ))}
            </AnimatePresence>
          </div>
        </BentoCell>

        {/* Bariyerler */}
        <BentoCell span={6} md={3} xl={2}>
          <BarrierIndicator gate="Entry" open={barriers.Entry.open} event={barriers.Entry.event} size="lg" />
        </BentoCell>
        <BentoCell span={6} md={3} xl={2}>
          <BarrierIndicator gate="Exit" open={barriers.Exit.open} event={barriers.Exit.event} size="lg" />
        </BentoCell>

        {/* Olay akışı */}
        <BentoCell span={12} xl={4} className={classic ? desktopStyles.panel : 'card'}>
          <div className={classic ? desktopStyles.panelHeader : 'card-header d-flex flex-wrap justify-content-between align-items-center gap-2'}>
            <span>
              <i aria-hidden="true" className="bi bi-activity me-2 text-accent" />
              Son Geçiş Olayları
              {newBadge > 0 && (
                <button type="button" className="badge rounded-pill text-bg-danger ms-2 border-0" onClick={() => setNewBadge(0)} title="Okundu say">
                  {newBadge} yeni
                </button>
              )}
            </span>
            <Link to="/operator/manuel-gecis" className="btn btn-sm btn-light">
              <i aria-hidden="true" className="bi bi-sign-turn-right me-1" />
              Manuel
            </Link>
            <GateFeedFilter value={feedFilter} onChange={setFeedFilter} className="w-100" />
          </div>
          <div className="card-body event-feed" role="log" aria-live="polite" aria-relevant="additions" aria-label="Son geçiş olayları" onMouseEnter={() => setNewBadge(0)}>
            <ErrorAlert error={eventsQ.error} onRetry={() => eventsQ.refetch()} />
            {events.length === 0 && !eventsQ.error && (
              <div className="text-center text-secondary py-4">
                <i aria-hidden="true" className="bi bi-hourglass d-block fs-2 mb-2" />
                Henüz geçiş olayı yok. Kameralar plaka okudukça burada görünecek.
              </div>
            )}
            {events.length > 0 && feedRows.length === 0 && (
              <div className="text-center text-secondary small py-4">Bu filtreye uyan olay yok.</div>
            )}
            <AnimatePresence initial={false}>
              {feedRows.map(({ ev, repeat, oldest }) => (
                <LiveEventItem key={ev._key || ev.id} ev={ev} isNew={!!ev._new} repeat={repeat} oldest={oldest} />
              ))}
            </AnimatePresence>
          </div>
        </BentoCell>

        <BentoCell span={12} md={6} xl={4}>
          <PermitCheckBox compact />
        </BentoCell>
      </BentoGrid>

      <ViolationResolveModal
        violation={violationToResolve}
        initialStatus={resolveAs}
        onClose={() => setViolationToResolve(null)}
        onResolved={(v) => applyViolationResolved(queryClient, v)}
      />

      <ConfirmModal
        show={!!slotToEdit}
        title="Cep durumunu düzelt"
        icon="bi-pencil-square"
        variant={slotToEdit?.isOccupied ? 'success' : 'danger'}
        confirmText={slotToEdit?.isOccupied ? 'BOŞ olarak işaretle' : 'DOLU olarak işaretle'}
        busy={overrideM.isPending}
        onConfirm={doOverride}
        onCancel={() => setSlotToEdit(null)}
      >
        {slotToEdit && (
          <>
            <p className="mb-2">
              <strong>{slotToEdit.code}</strong> ({slotTypeLabel(slotToEdit.type)}
              {slotToEdit.type === 'Disabled' ? ' ♿' : ''}) cebi şu anda <strong>{slotToEdit.isOccupied ? 'DOLU' : 'BOŞ'}</strong>{' '}
              görünüyor. Kamera hatalı algıladıysa durumu el ile düzeltebilirsiniz. Bu işlem denetim kaydına yazılır.
            </p>
            {slotToEdit.isActive === false && (
              <div className="alert alert-secondary py-2 small mb-2">Bu cep yönetici tarafından kullanım dışı bırakılmış.</div>
            )}
            {(() => {
              const v = violations.find((x) => x.slotCode === slotToEdit.code);
              if (!v && !slotToEdit.hasViolation) return null;
              return (
                <div className="alert alert-danger py-2 small mb-0 d-flex align-items-center gap-2">
                  <i aria-hidden="true" className="bi bi-exclamation-triangle-fill" />
                  Bu cepte açık engelli yeri ihlali var.
                  {v && (
                    <button
                      type="button"
                      className="btn btn-sm btn-danger ms-auto"
                      onClick={() => {
                        setSlotToEdit(null);
                        setResolveAs('Resolved');
                        setViolationToResolve(v);
                      }}
                    >
                      İhlali kapat
                    </button>
                  )}
                </div>
              );
            })()}
          </>
        )}
      </ConfirmModal>
    </div>
  );
}
