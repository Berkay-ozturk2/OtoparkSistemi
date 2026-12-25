import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useParkingLive from '../../realtime/useParkingLive';
import { getFeeRules, getPublicTariffs } from '../../api/parking';
import ParkingView from '../../components/ParkingView';
import MeterBar from '../../components/MeterBar';
import LiveBadge from '../../components/LiveBadge';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import LotCards from '../../components/LotCards';
import LotSelector from '../../components/LotSelector';
import HomeHero from '../../components/home/HomeHero';
import RecommendationActions from '../../components/home/RecommendationActions';
import { Reveal, RevealItem } from '../../components/motion/Reveal';
import { useAuth } from '../../auth/AuthContext';
import { useLot } from '../../lot/LotContext';
import { floorLabel, formatCurrency, formatDuration, formatPercent } from '../../utils/format';

/** UC-05: Boş park yeri durumunu görüntüle (herkese açık, SignalR ile anlık) */
export default function AnaSayfa() {
  const { lot, summary, zones, slots, recommendation, loading, error, lastUpdate, hubStatus, reload } = useParkingLive();
  const { currentLot } = useLot();
  const mapRef = useRef(null);
  const lotName = lot?.name || currentLot?.name;
  const floorName = (f) => floorLabel(f, lot?.floors);
  const { user } = useAuth();
  const isStaff = user?.role === 'Operator' || user?.role === 'Admin';
  const [tariffs, setTariffs] = useState([]);
  const [tariffError, setTariffError] = useState(null);
  const [feeRules, setFeeRules] = useState(null);
  const navigate = useNavigate();
  // Önerilen cebi krokide seçtirme isteği (ParkingView'daki "Park yeri seç…" state'ini sürer) ve krokideki seçim
  const [focusReq, setFocusReq] = useState(null);
  const [mapSelected, setMapSelected] = useState(null);

  const showRecommended = () => {
    setFocusReq({ code: recommendation.slotCode, nonce: Date.now() });
    mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  const reserveRecommended = () => {
    const q = new URLSearchParams();
    const lotCode = lot?.code || currentLot?.code;
    if (lotCode) q.set('lot', lotCode);
    if (recommendation.zoneCode) q.set('zone', recommendation.zoneCode);
    q.set('slot', recommendation.slotCode);
    const target = `/surucu/rezervasyon?${q}`;
    // Giriş yoksa ProtectedRoute'un yapacağı yönlendirme doğrudan yapılır (aynı state.from); sayfa geçişi sırasında
    // korunan rota yeniden çizilip from'u '/giris' ile ezmesin, girişten sonra ön seçimli rezervasyona dönülsün.
    if (!user) navigate('/giris', { state: { from: target } });
    else navigate(target);
  };

  useEffect(() => {
    getPublicTariffs()
      .then((t) => setTariffs(Array.isArray(t) ? [...t].sort((a, b) => a.minMinutes - b.minMinutes) : []))
      .catch(setTariffError);
    getFeeRules()
      .then(setFeeRules)
      .catch(() => {});
  }, []);

  const rate = summary?.occupancyRate ?? (summary && summary.total ? summary.occupied / summary.total : 0);
  const isFull = summary && summary.free === 0;
  // Otopark dolunca sunucu boş (zoneCode = null) bir öneri nesnesi döndürür
  const hasRecommendation = !!recommendation?.zoneCode;

  return (
    <div>
      {/* Üst bölüm: başlık + aksiyonlar ve seçili otoparkın canlı kartı */}
      <HomeHero
        hubStatus={hubStatus}
        lastUpdate={lastUpdate}
        lotName={lotName}
        summary={summary}
        rate={rate}
        reservationPath={user?.role === 'Driver' ? '/surucu/rezervasyon' : '/giris'}
      />

      {/* Otoparklar */}
      <Reveal as="section" className="mb-4">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-1 mb-3">
          <h2 className="h5 mb-0">
            <i aria-hidden="true" className="bi bi-buildings me-2 text-accent" />
            Otoparklar
          </h2>
          <span className="small text-secondary">Boş yer sayıları normal araçlar içindir; ♿ engelli park yerleri ayrıca gösterilir.</span>
        </div>
        <LotCards onShowMap={() => setTimeout(() => mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)} />
      </Reveal>

      <ErrorAlert error={error} onRetry={reload} className="mb-4" />

      <Reveal className="row g-4" amount={0.1}>
        {/* Kroki */}
        <div className="col-xl-8" ref={mapRef} style={{ scrollMarginTop: 80 }}>
          <div className="card h-100">
            <div className="card-header d-flex flex-wrap align-items-center justify-content-between gap-2">
              <span>
                <i aria-hidden="true" className="bi bi-map me-2 text-accent" />
                Otopark Krokisi
              </span>
              <div className="d-flex flex-wrap align-items-center gap-2 min-w-0">
                <LotSelector className="min-w-0" />
                <LiveBadge status={hubStatus} />
              </div>
            </div>
            <div className="card-body">
              {loading ? (
                <Loading text="Kroki yükleniyor…" />
              ) : slots.length === 0 && !error ? (
                <EmptyState icon="bi-map" title="Kroki verisi yok">
                  Cep bilgileri henüz tanımlanmamış.
                </EmptyState>
              ) : (
                <ParkingView
                  lot={lot}
                  canManage={isStaff}
                  slots={slots}
                  zones={zones}
                  recommendedZone={recommendation?.zoneCode}
                  highlightSlot={recommendation?.slotCode}
                  focusRequest={focusReq}
                  onSelectedChange={setMapSelected}
                />
              )}
            </div>
          </div>
        </div>

        {/* Öneri + bölgeler */}
        <div className="col-xl-4 d-flex flex-column gap-4">
          <div className="card rec-card">
            <div className="card-body">
              <div className="text-secondary small fw-semibold text-uppercase mb-2">
                <i aria-hidden="true" className="bi bi-stars me-1 text-accent" />
                Önerilen bölge
              </div>
              {hasRecommendation ? (
                <div className="d-flex flex-wrap align-items-center gap-3">
                  <div className="rec-zone-letter">{recommendation.zoneCode}</div>
                  <div>
                    <div className="fw-bold fs-5">{recommendation.zoneName}</div>
                    <div className="text-secondary">
                      {lot?.floors?.length > 1 && recommendation.floor != null && <>{floorName(recommendation.floor)} · </>}
                      {recommendation.freeSlots} boş yer
                      {recommendation.slotCode && (
                        <>
                          {' · '}ilk boş cep <strong>{recommendation.slotCode}</strong>
                        </>
                      )}
                    </div>
                  </div>
                  {recommendation.freeSlots > 0 && (
                    <RecommendationActions
                      slotCode={recommendation.slotCode}
                      selected={!!recommendation.slotCode && mapSelected === recommendation.slotCode}
                      onShow={showRecommended}
                      onReserve={reserveRecommended}
                    />
                  )}
                </div>
              ) : isFull ? (
                <div className="text-danger fw-semibold">
                  <i aria-hidden="true" className="bi bi-x-octagon me-2" />
                  Otopark şu anda dolu.
                  {summary?.disabledFree > 0 && (
                    <div className="small text-secondary fw-normal mt-1">
                      Kalan <span aria-hidden="true">♿</span> {summary.disabledFree} yer engelli araçlara ayrılmıştır.
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-secondary">{loading ? 'Hesaplanıyor…' : 'Şu an öneri bulunmuyor.'}</div>
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <i aria-hidden="true" className="bi bi-layers me-2 text-accent" />
              Bölgeler
            </div>
            <ul className="list-group list-group-flush">
              {zones.length === 0 && <li className="list-group-item text-secondary">{loading ? 'Yükleniyor…' : 'Bölge bilgisi yok.'}</li>}
              {zones.map((z) => {
                const occ = z.totalSlots ? (z.totalSlots - z.freeSlots) / z.totalSlots : 0;
                const variant = occ >= 0.9 ? 'bg-danger' : occ >= 0.6 ? 'bg-warning' : 'bg-info';
                return (
                  <li key={z.id ?? z.code} className="list-group-item py-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="fw-semibold">
                        <span className="badge text-bg-primary me-2">{z.code}</span>
                        {z.name}
                      </span>
                      <span className="small text-secondary">{floorName(z.floor)}</span>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <MeterBar className="zone-progress flex-grow-1" value={occ} label={`${z.name} doluluk`} barClassName={variant} />
                      <span className="small fw-semibold text-nowrap">
                        {z.freeSlots}/{z.totalSlots} boş
                      </span>
                      {z.disabledTotal > 0 && (
                        <span className="badge badge-disabled-soft" title="Boş engelli yeri / toplam">
                          <span aria-hidden="true">♿</span> {z.disabledFree ?? 0}/{z.disabledTotal}
                        </span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>

      {/* Tarifeler */}
      <Reveal className="row g-4 mt-1" amount={0.15}>
        <RevealItem className="col-lg-7">
          <div className="card h-100">
            <div className="card-header">
              <i aria-hidden="true" className="bi bi-tags me-2 text-accent" />
              Ücret Tarifesi
            </div>
            <div className="card-body p-0">
              <ErrorAlert error={tariffError} className="m-3" />
              {tariffs.length === 0 && !tariffError ? (
                <EmptyState icon="bi-tags" title="Tarife bilgisi yok" />
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Dilim</th>
                        <th>Süre</th>
                        <th className="text-end">Ücret</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tariffs.map((t) => (
                        <tr key={t.id}>
                          <td className="fw-semibold">{t.name}</td>
                          <td>
                            {formatDuration(t.minMinutes)} – {formatDuration(t.maxMinutes)}
                          </td>
                          <td className="text-end fw-bold">{formatCurrency(t.price)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <div className="small text-secondary px-3 py-2 border-top">
                <i aria-hidden="true" className="bi bi-info-circle me-1" />
                {feeRules?.freeMinutes > 0 && `İlk ${feeRules.freeMinutes} dakika ücretsizdir; `}24 saati aşan sürelerde günlük tavan ücret uygulanır.
              </div>
            </div>
          </div>
        </RevealItem>
        <RevealItem className="col-lg-5">
          <div className="row g-3">
            {[
              { to: '/aracim-nerede', icon: 'bi-geo-alt', title: 'Aracım Nerede?', text: 'Plakanızla aracınızın bölgesini ve güncel ücretini öğrenin.' },
              { to: '/ucret-ode', icon: 'bi-credit-card-2-front', title: 'Çevrimiçi Ödeme', text: 'Gişeye uğramadan kartla ödeyin, çıkışta bariyer otomatik açılsın.' },
              { to: '/kvkk', icon: 'bi-shield-check', title: 'KVKK', text: 'Plaka verileriniz nasıl işleniyor? Aydınlatma metni ve başvuru formu.' },
            ].map((q) => (
              <div className="col-12" key={q.to}>
                <Link to={q.to} className="card card-hover quick-link-card">
                  <div className="card-body d-flex gap-3 align-items-center">
                    <span className="qi">
                      <i aria-hidden="true" className={`bi ${q.icon}`} />
                    </span>
                    <div>
                      <div className="fw-semibold">{q.title}</div>
                      <div className="small text-secondary">{q.text}</div>
                    </div>
                    <i aria-hidden="true" className="bi bi-chevron-right ms-auto text-secondary" />
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </RevealItem>
      </Reveal>
    </div>
  );
}
