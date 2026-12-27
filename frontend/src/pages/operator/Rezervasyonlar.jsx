import { useEffect, useState } from 'react';
import { keepPreviousData } from '@tanstack/react-query';
import useParkingHub from '../../realtime/useParkingHub';
import { useStaffReservations } from '../../hooks/queries/operator';
import PageHeader from '../../components/PageHeader';
import StaffToolbar from '../../components/desktop/StaffToolbar';
import LotSelector from '../../components/LotSelector';
import StaffLotPicker from '../../components/desktop/StaffLotPicker';
import desktopStyles from '../../components/desktop/StaffWorkspace.module.css';
import AllLotsSwitch from '../../components/operator/AllLotsSwitch';
import ReservationTable from '../../components/operator/ReservationTable';
import LiveBadge from '../../components/LiveBadge';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import { useLot } from '../../lot/LotContext';
import { isDesktop } from '../../platform/bridge';
import { formatPlate, normalizePlate } from '../../utils/plate';

const PERIODS = [
  { value: 'Today', label: 'Bugün', empty: 'Bugün için rezervasyon yok' },
  { value: 'Upcoming', label: 'Yaklaşan', title: 'Yarın ve sonrası', empty: 'Yaklaşan rezervasyon yok' },
  { value: 'Past', label: 'Geçmiş', title: 'Bugünden önce bitenler', empty: 'Geçmiş rezervasyon yok' },
  { value: '', label: 'Tümü', title: 'Tüm tarihler', empty: 'Rezervasyon yok' },
];
const MAX_ROWS = 500; // sunucunun döndürdüğü en çok kayıt (ReservationService.MaxStaffList)
const REFRESH_MS = 30000; // yeni rezervasyon için canlı olay yok; liste düzenli tazelenir
const SEARCH_DELAY_MS = 300;

/**
 * Görevli ve yönetici için rezervasyon listesi (salt okunur). Onay ödemeyle otomatik verilir, iptali sürücü yapar;
 * bu ekranda bilerek kabul ya da iptal işlemi yoktur.
 */
export default function Rezervasyonlar({ classic = false }) {
  // Otopark üst bardan seçilir; "Tüm otoparklar" anahtarı hepsini listeler
  const { lotCode, lotName, setLotCode } = useLot();
  const [allLots, setAllLots] = useState(false);
  const lot = allLots ? '' : lotCode; // '' = tüm otoparklar
  // Masaüstünde üst bar yok: otopark bu sayfadaki seçiciden değişir
  const pickLot = (code) => {
    setAllLots(!code);
    if (code) setLotCode(code);
  };
  const [period, setPeriod] = useState('Today');
  const [query, setQuery] = useState('');
  const [plate, setPlate] = useState(''); // yazma durunca sunucuda aranan plaka

  useEffect(() => {
    const timer = setTimeout(() => setPlate(normalizePlate(query)), SEARCH_DELAY_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const { data, error, isPending, isPlaceholderData, refetch } = useStaffReservations(
    { lot: lot || undefined, when: period || undefined, plate: plate || undefined },
    { refetchInterval: REFRESH_MS, placeholderData: keepPreviousData },
  );
  const rows = data || [];
  const { status } = useParkingHub({ onReconnected: () => refetch() }, { withAuth: true });

  const narrowed = Boolean(plate && (lot || period)); // arama yalnızca bir bölüme bakıyor
  const emptyTitle = plate ? `${formatPlate(plate)} için rezervasyon bulunamadı` : PERIODS.find((p) => p.value === period).empty;
  const searchEverywhere = () => {
    setPeriod('');
    setAllLots(true);
  };

  const actions = (
    <>
      {classic && <StaffLotPicker value={lot} onChange={pickLot} allowAll />}
      {!classic && (isDesktop()
        ? <LotSelector value={lot} onChange={pickLot} allowAll label="Otopark" />
        : <AllLotsSwitch id="rz-all-lots" checked={allLots} onChange={setAllLots} />)}
      <LiveBadge status={status} />
      <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-outline-primary'} onClick={() => refetch()}>
        <i aria-hidden="true" className="bi bi-arrow-clockwise me-1" />
        Yenile
      </button>
    </>
  );

  return (
    <div className={classic ? desktopStyles.workspace : undefined}>
      {classic ? <StaffToolbar title="Rezervasyonlar">{actions}</StaffToolbar> : <PageHeader
        icon="bi-calendar-check"
        title="Rezervasyonlar"
        badge={<span className="badge rounded-pill text-bg-primary fs-6">{rows.length}</span>}
        subtitle="Sürücülerin rezervasyonları. Onay, ödemeyle otomatik verilir; bu ekran yalnızca bilgi içindir."
        actions={actions}
      />}

      <div className={classic ? desktopStyles.panel : 'card mb-3'}>
        <div className={classic ? desktopStyles.filters : 'card-body d-flex flex-wrap align-items-center gap-3'}>
          <div role="group" aria-label="Dönem" className={classic ? 'd-flex gap-1' : 'btn-group'}>
            {PERIODS.map((p) => (
              <button
                key={p.value}
                type="button"
                title={p.title}
                aria-pressed={period === p.value}
                className={classic ? desktopStyles.toolButton : `btn ${period === p.value ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setPeriod(p.value)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className={classic ? 'd-flex gap-1' : 'input-group flex-grow-1 w-auto'}>
            {!classic && <span className="input-group-text">
              <i aria-hidden="true" className="bi bi-search" />
            </span>}
            <input
              className={classic ? 'text-uppercase' : 'form-control text-uppercase'}
              placeholder="Plaka ara…"
              value={query}
              maxLength={15}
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
          {classic && <span className="ms-auto small">{rows.length} rezervasyon</span>}
        </div>
      </div>

      <ErrorAlert error={error} onRetry={refetch} className="mb-3" />

      <div className={classic ? desktopStyles.panel : 'card'}>
        <div className={`${classic ? '' : 'card-body p-0'} ${isPlaceholderData ? 'opacity-50' : ''}`} aria-busy={isPlaceholderData}>
          {isPending ? (
            <Loading />
          ) : rows.length > 0 ? (
            <ReservationTable reservations={rows} showLot={!lot} lotName={lotName} classic={classic} />
          ) : error ? null : (
            <EmptyState
              icon="bi-calendar-x"
              title={emptyTitle}
              action={narrowed && (
                <button type="button" className={classic ? desktopStyles.toolButton : 'btn btn-outline-primary'} onClick={searchEverywhere}>
                  Tüm tarih ve otoparklarda ara
                </button>
              )}
            >
              {narrowed && 'Rezervasyon başka bir tarihte ya da otoparkta olabilir.'}
            </EmptyState>
          )}
        </div>
        {rows.length >= MAX_ROWS && (
          <p className="small text-secondary px-3 py-2 mb-0" role="status">
            Yalnızca ilk {MAX_ROWS} kayıt gösteriliyor. Aradığınızı bulmak için plaka yazın.
          </p>
        )}
      </div>
    </div>
  );
}
