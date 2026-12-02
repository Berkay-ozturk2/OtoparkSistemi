import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  cancelReservation,
  createReservation,
  getMyPermits,
  getMyReservations,
  getMyVehicles,
  getReservationSlots,
  quoteReservation,
} from '../../api/driver';
import { getZones } from '../../api/parking';
import { pay } from '../../api/payments';
import PageHeader from '../../components/PageHeader';
import PlateBadge from '../../components/PlateBadge';
import Loading from '../../components/Loading';
import ErrorAlert from '../../components/ErrorAlert';
import EmptyState from '../../components/EmptyState';
import ConfirmModal from '../../components/ConfirmModal';
import Modal from '../../components/Modal';
import CardPaymentForm from '../../components/CardPaymentForm';
import LotSelector from '../../components/LotSelector';
import PlatePreview from '../../components/PlatePreview';
import Stepper from '../../components/flow/Stepper';
import ReservationTicket from '../../components/reservation/ReservationTicket';
import SuccessCheck from '../../components/flow/SuccessCheck';
import { Reveal, RevealItem } from '../../components/motion/Reveal';
import { useLot } from '../../lot/LotContext';
import { useToast } from '../../components/Toast';
import { normalizePlate } from '../../utils/plate';
import {
  formatCurrency,
  formatDateTime,
  formatDuration,
  fromDateTimeInput,
  isPermitValid,
  nextRoundHour,
  reservationStatus,
  toDateTimeInput,
} from '../../utils/format';

const RES_STEPS = ['Seçim', 'Ön ödeme', 'Onay'];

/** UC-04: Çevrimiçi yer rezerve et */
export default function Rezervasyon() {
  const toast = useToast();
  const { lotCode: ctxLot, setLotCode: setCtxLot, lotName } = useLot();
  // İsteğe bağlı ön seçim (ör. ana sayfa "Rezerve Et"): ?lot=GAZI&zone=B&slot=B01 — yalnızca ilk açılışta uygulanır
  const [searchParams] = useSearchParams();
  const [preset] = useState(() => ({
    lot: searchParams.get('lot') || '',
    zone: searchParams.get('zone') || '',
    slot: searchParams.get('slot') || '',
  }));
  const [resLot, setResLot] = useState(preset.lot || ctxLot);
  const [slotType, setSlotType] = useState('Standard');
  const [permits, setPermits] = useState([]);
  const [zonesLoading, setZonesLoading] = useState(false);
  const [zones, setZones] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [zoneCode, setZoneCode] = useState(preset.zone);
  const [plate, setPlate] = useState('');
  const [start, setStart] = useState(toDateTimeInput(nextRoundHour(1)));
  const [end, setEnd] = useState(toDateTimeInput(nextRoundHour(3)));

  // Park yeri: 'auto' → sistem atar (ücretsiz), 'choose' → sürücü seçer (yer seçim ücreti)
  const [slotMode, setSlotMode] = useState(preset.slot ? 'choose' : 'auto');
  const [slotCode, setSlotCode] = useState(preset.slot);

  // Ön seçilen otopark genel seçimden farklıysa genel seçili otopark da ona geçer (onLotChange ile aynı davranış)
  useEffect(() => {
    if (preset.lot && preset.lot !== ctxLot) setCtxLot(preset.lot);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- yalnızca ilk açılış
  }, []);
  const [slotOptions, setSlotOptions] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);
  const [selectionFee, setSelectionFee] = useState(null);

  const [quote, setQuote] = useState(null);
  const [quoting, setQuoting] = useState(false);
  const [quoteError, setQuoteError] = useState(null);
  const [creating, setCreating] = useState(false);

  const [payFor, setPayFor] = useState(null); // ödeme adımındaki rezervasyon
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState(null);
  const [paidResult, setPaidResult] = useState(null);

  const [toCancel, setToCancel] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [v, r, p] = await Promise.all([getMyVehicles(), getMyReservations(), getMyPermits().catch(() => [])]);
      const vl = Array.isArray(v) ? v : [];
      setVehicles(vl);
      setReservations(Array.isArray(r) ? r : []);
      setPermits(Array.isArray(p) ? p : []);
      setPlate((cur) => cur || vl[0]?.plate || '');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Seçilen otoparkın bölgeleri
  useEffect(() => {
    let cancelled = false;
    setZonesLoading(true);
    getZones(resLot)
      .then((z) => {
        if (cancelled) return;
        const zl = Array.isArray(z) ? z : [];
        setZones(zl);
        setZoneCode((cur) => (zl.some((x) => x.code === cur) ? cur : zl[0]?.code || ''));
      })
      .catch((err) => !cancelled && setError(err))
      .finally(() => !cancelled && setZonesLoading(false));
    return () => {
      cancelled = true;
    };
  }, [resLot]);

  const onLotChange = (code) => {
    setResLot(code);
    setCtxLot(code); // genel seçili otoparkı da güncelle
    setZoneCode('');
  };

  // Seçilen plakanın geçerli (onaylı, süresi dolmamış) engelli izni var mı?
  const selectedVehicle = vehicles.find((v) => normalizePlate(v.plate) === normalizePlate(plate));
  const platePermits = permits.filter((p) => normalizePlate(p.plate) === normalizePlate(plate));
  const hasPermit = platePermits.length
    ? platePermits.some((p) => isPermitValid(p))
    : selectedVehicle?.disabledPermitStatus === 'Approved';
  const pendingPermit = platePermits.some((p) => p.status === 'Pending') || selectedVehicle?.disabledPermitStatus === 'Pending';

  useEffect(() => {
    if (!hasPermit && slotType === 'Disabled') setSlotType('Standard');
  }, [hasPermit, slotType]);

  const selectedZone = zones.find((z) => z.code === zoneCode);

  const startIso = fromDateTimeInput(start);
  const endIso = fromDateTimeInput(end);
  const durationMin = startIso && endIso ? (new Date(endIso) - new Date(startIso)) / 60000 : 0;

  const baseFormError = useMemo(() => {
    if (!zoneCode) return 'Bölge seçin.';
    if (slotType === 'Disabled' && !hasPermit) return 'Engelli park yeri için onaylı engelli izni gerekir.';
    if (slotType === 'Disabled' && selectedZone && !(selectedZone.disabledTotal > 0)) return 'Seçilen bölgede engelli park yeri yok.';
    if (!startIso || !endIso) return 'Başlangıç ve bitiş zamanını girin.';
    if (new Date(startIso) < new Date(Date.now() - 5 * 60000)) return 'Başlangıç zamanı geçmişte olamaz.';
    if (durationMin <= 0) return 'Bitiş zamanı başlangıçtan sonra olmalıdır.';
    if (durationMin < 30) return 'Rezervasyon en az 30 dakika olmalıdır.';
    if (durationMin > 24 * 60) return 'Rezervasyon en fazla 24 saat olabilir.';
    return null;
  }, [zoneCode, startIso, endIso, durationMin, slotType, hasPermit, selectedZone]);
  const formError = baseFormError || (slotMode === 'choose' && !slotCode ? 'Park yerinizi seçin.' : null);

  // "Kendim seçeyim": bölge, tür ve zaman değişince seçilebilir cepler yeniden alınır
  useEffect(() => {
    setSlotsError(null);
    if (slotMode !== 'choose' || baseFormError) {
      setSlotOptions([]);
      return undefined;
    }
    let cancelled = false;
    const t = setTimeout(async () => {
      setSlotsLoading(true);
      try {
        const list = await getReservationSlots({ lotCode: resLot, zoneCode, slotType, startTime: startIso, endTime: endIso });
        if (cancelled) return;
        const opts = Array.isArray(list) ? list : [];
        setSlotOptions(opts);
        // Seçili cep artık uygun değilse seçim kalkar
        setSlotCode((cur) => (opts.some((o) => o.code === cur && o.available) ? cur : ''));
      } catch (err) {
        if (!cancelled) setSlotsError(err);
      } finally {
        if (!cancelled) setSlotsLoading(false);
      }
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [slotMode, resLot, zoneCode, slotType, startIso, endIso, baseFormError]);

  // Fiyat teklifi: form değiştikçe (kısa gecikmeyle) otomatik alınır
  useEffect(() => {
    setQuote(null);
    setQuoteError(null);
    if (formError) return undefined;
    let cancelled = false;
    const t = setTimeout(async () => {
      setQuoting(true);
      try {
        const q = await quoteReservation({
          lotCode: resLot,
          zoneCode,
          slotType,
          startTime: startIso,
          endTime: endIso,
          slotCode: slotMode === 'choose' ? slotCode : null,
        });
        if (!cancelled) {
          setQuote(q);
          if (q?.selectionFee != null) setSelectionFee(q.selectionFee);
        }
      } catch (err) {
        if (!cancelled) setQuoteError(err);
      } finally {
        if (!cancelled) setQuoting(false);
      }
    }, 450);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [resLot, zoneCode, slotType, startIso, endIso, slotMode, slotCode, formError]);

  const onCreate = async (e) => {
    e.preventDefault();
    if (formError || !quote?.available) return;
    const p = normalizePlate(plate);
    if (!p) {
      toast.warning('Önce panelinizden bir araç ekleyin.');
      return;
    }
    setCreating(true);
    try {
      const r = await createReservation({
        plate: p,
        lotCode: resLot,
        zoneCode,
        slotType,
        startTime: startIso,
        endTime: endIso,
        slotCode: slotMode === 'choose' ? slotCode : null,
      });
      setReservations((list) => [r, ...list]);
      setSlotCode('');
      setPaidResult(null);
      setPayError(null);
      setPayFor(r);
      toast.info('Rezervasyon oluşturuldu. Onaylanması için ön ödemeyi tamamlayın.');
    } catch (err) {
      toast.error(err);
    } finally {
      setCreating(false);
    }
  };

  const onPay = async (card) => {
    setPaying(true);
    setPayError(null);
    try {
      const res = await pay({ sessionId: null, reservationId: payFor.id, card });
      if (res?.status === 'Success') {
        setPaidResult(res);
        toast.success('Ödeme başarılı, rezervasyonunuz onaylandı.');
        const r = await getMyReservations().catch(() => null);
        if (Array.isArray(r)) setReservations(r);
      } else {
        setPayError(res?.message || 'Ödeme başarısız oldu.');
      }
    } catch (err) {
      setPayError(err);
    } finally {
      setPaying(false);
    }
  };

  const onCancel = async () => {
    setCancelling(true);
    try {
      await cancelReservation(toCancel.id);
      setReservations((list) => list.map((r) => (r.id === toCancel.id ? { ...r, status: 'Cancelled' } : r)));
      toast.success('Rezervasyon iptal edildi.');
      setToCancel(null);
    } catch (err) {
      toast.error(err);
    } finally {
      setCancelling(false);
    }
  };

  // Akış adımı: seçim → ön ödeme → onay
  const flowStep = paidResult ? 2 : payFor ? 1 : 0;
  const sorted = [...reservations].sort((a, b) => new Date(b.createdAt || b.startTime) - new Date(a.createdAt || a.startTime));

  if (loading) return <Loading text="Rezervasyon bilgileri yükleniyor…" />;

  return (
    <div>
      <PageHeader
        icon="bi-calendar-check"
        title="Yer Rezervasyonu"
        subtitle="Otopark, bölge ve zaman aralığı seçin, fiyat teklifini görün, ön ödemeyle yerinizi garantileyin."
      />

      <ErrorAlert error={error} onRetry={load} className="mb-4" />

      <Reveal className="row g-4" amount={0.05}>
        <RevealItem className="col-lg-5">
          <div className="card">
            <div className="card-header">
              <i aria-hidden="true" className="bi bi-calendar-plus me-2 text-accent" />
              Yeni Rezervasyon
            </div>
            <div className="card-body">
              <Stepper steps={RES_STEPS} current={flowStep} label="Rezervasyon adımları" />
              {vehicles.length === 0 && (
                <div className="alert alert-warning small">
                  <i aria-hidden="true" className="bi bi-exclamation-triangle me-1" />
                  Rezervasyon için önce <Link to="/surucu">panelinizden</Link> bir araç eklemelisiniz.
                </div>
              )}
              <form onSubmit={onCreate} noValidate>
                <div className="mb-3">
                  <label className="form-label fw-semibold d-block">Otopark</label>
                  <LotSelector value={resLot} onChange={onLotChange} size="" align="start" className="w-100" />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold" htmlFor="rz-plate">
                    Araç
                  </label>
                  <select id="rz-plate" className="form-select" value={plate} onChange={(e) => setPlate(e.target.value)} disabled={vehicles.length === 0}>
                    {vehicles.map((v) => (
                      <option key={v.id} value={v.plate}>
                        {v.plate}
                        {v.nickname ? ` — ${v.nickname}` : ''}
                        {v.disabledPermitStatus === 'Approved' ? ' ♿' : ''}
                      </option>
                    ))}
                  </select>
                  {vehicles.length > 0 && <PlatePreview value={plate} size="md" />}
                </div>

                {/* Engelli park yeri seçeneği (yalnız onaylı izinli plakalar) */}
                <div className={`border rounded-3 p-3 mb-3 ${slotType === 'Disabled' ? 'border-primary bg-primary-subtle' : ''}`}>
                  <div className="form-check form-switch mb-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      role="switch"
                      id="rz-disabled"
                      checked={slotType === 'Disabled'}
                      disabled={!hasPermit}
                      onChange={(e) => setSlotType(e.target.checked ? 'Disabled' : 'Standard')}
                    />
                    <label className="form-check-label fw-semibold" htmlFor="rz-disabled">
                      <span aria-hidden="true">♿</span> Engelli park yeri
                    </label>
                  </div>
                  {hasPermit ? (
                    <div className="small text-secondary mt-1">
                      Bu araç için onaylı engelli izniniz var. Girişe yakın, geniş engelli cebi rezerve edebilirsiniz.
                    </div>
                  ) : (
                    <div className="small text-secondary mt-1">
                      <i aria-hidden="true" className="bi bi-info-circle me-1" />
                      Engelli park yerleri yalnızca <strong>onaylı engelli izni</strong> olan araçlar içindir.
                      {pendingPermit ? (
                        <> Bu plaka için başvurunuz yönetici onayı bekliyor.</>
                      ) : (
                        <>
                          {' '}
                          İzin için <Link to="/surucu">panelinizden</Link> başvurabilirsiniz.
                        </>
                      )}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Bölge</label>
                  <div className="d-flex flex-column gap-2">
                    {zonesLoading && zones.length === 0 && <Loading inline text="Bölgeler yükleniyor…" />}
                    {zones.map((z) => {
                      const noDisabled = slotType === 'Disabled' && !(z.disabledTotal > 0);
                      return (
                        <label
                          key={z.code}
                          className={`border rounded-3 p-2 px-3 d-flex align-items-center gap-3 ${zoneCode === z.code ? 'border-2 border-info bg-accent-soft' : ''} ${noDisabled ? 'opacity-50' : ''}`}
                          style={{ cursor: noDisabled ? 'not-allowed' : 'pointer' }}
                        >
                          <input
                            type="radio"
                            className="form-check-input mt-0"
                            name="zone"
                            value={z.code}
                            checked={zoneCode === z.code}
                            disabled={noDisabled}
                            onChange={() => setZoneCode(z.code)}
                          />
                          <span className="badge text-bg-primary fs-6">{z.code}</span>
                          <span className="flex-grow-1 min-w-0">
                            <span className="d-block fw-semibold">{z.name}</span>
                            <span className="d-block small text-secondary">Kat {z.floor}</span>
                          </span>
                          <span className="small text-nowrap text-end">
                            {slotType === 'Disabled' ? (
                              <>
                                <span aria-hidden="true">♿</span> <strong>{z.disabledFree ?? 0}</strong>/{z.disabledTotal ?? 0} boş
                              </>
                            ) : (
                              <>
                                <strong>{z.freeSlots}</strong>/{z.totalSlots} boş
                                {z.disabledTotal > 0 && (
                                  <span className="d-block text-secondary">
                                    <span aria-hidden="true">♿</span> {z.disabledFree ?? 0}/{z.disabledTotal}
                                  </span>
                                )}
                              </>
                            )}
                          </span>
                        </label>
                      );
                    })}
                    {!zonesLoading && zones.length === 0 && <div className="text-secondary small">Bölge bilgisi alınamadı.</div>}
                  </div>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-sm-6">
                    <label className="form-label fw-semibold" htmlFor="rz-start">
                      Başlangıç
                    </label>
                    <input id="rz-start" type="datetime-local" className="form-control" value={start} min={toDateTimeInput(new Date())} onChange={(e) => setStart(e.target.value)} />
                  </div>
                  <div className="col-sm-6">
                    <label className="form-label fw-semibold" htmlFor="rz-end">
                      Bitiş
                    </label>
                    <input id="rz-end" type="datetime-local" className="form-control" value={end} min={start} onChange={(e) => setEnd(e.target.value)} />
                  </div>
                  {!baseFormError && <div className="col-12 small text-secondary">Süre: {formatDuration(durationMin)}</div>}
                </div>

                {/* Park yeri: otomatik atama (ücretsiz) ya da kendi seçimi (yer seçim ücreti) */}
                <fieldset className="mb-3">
                  <legend className="form-label fw-semibold fs-6 mb-2">Park yeri</legend>
                  <div className="row g-2" role="radiogroup">
                    {[
                      { key: 'auto', icon: 'bi-magic', title: 'Otomatik ata', note: 'Ücretsiz · uygun ilk yer ayrılır' },
                      {
                        key: 'choose',
                        icon: 'bi-hand-index',
                        title: 'Kendim seçeyim',
                        note: selectionFee != null ? `+${formatCurrency(selectionFee)} yer seçim ücreti` : 'Ek ücretli',
                      },
                    ].map((o) => (
                      <div className="col-sm-6" key={o.key}>
                        <label
                          className={`border rounded-3 p-2 px-3 d-flex align-items-start gap-2 h-100 ${slotMode === o.key ? 'border-2 border-info bg-accent-soft' : ''}`}
                          style={{ cursor: 'pointer' }}
                        >
                          <input
                            type="radio"
                            className="form-check-input mt-1"
                            name="slotMode"
                            value={o.key}
                            checked={slotMode === o.key}
                            onChange={() => setSlotMode(o.key)}
                          />
                          <span className="min-w-0">
                            <span className="d-block fw-semibold">
                              <i aria-hidden="true" className={`bi ${o.icon} me-1`} />
                              {o.title}
                            </span>
                            <span className="d-block small text-secondary">{o.note}</span>
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>

                  {slotMode === 'choose' && (
                    <div className="mt-2">
                      {baseFormError ? (
                        <div className="small text-secondary">Yerleri görmek için bölge ve zaman aralığını tamamlayın.</div>
                      ) : slotsLoading && slotOptions.length === 0 ? (
                        <Loading inline text="Yerler yükleniyor…" />
                      ) : slotsError ? (
                        <div className="text-danger small">{slotsError.message}</div>
                      ) : slotOptions.length === 0 ? (
                        <div className="small text-secondary">Bu bölgede seçilebilecek {slotType === 'Disabled' ? 'engelli park yeri' : 'yer'} yok.</div>
                      ) : (
                        <>
                          <div className="d-flex flex-wrap gap-2" role="radiogroup" aria-label="Park yeri seçin">
                            {slotOptions.map((o) => {
                              const selected = slotCode === o.code;
                              return (
                                <button
                                  key={o.code}
                                  type="button"
                                  role="radio"
                                  aria-checked={selected}
                                  className={`btn btn-sm font-monospace ${selected ? 'btn-primary' : o.available ? 'btn-outline-primary' : 'btn-outline-secondary'}`}
                                  style={{ minWidth: '3.75rem' }}
                                  disabled={!o.available}
                                  title={o.available ? `${o.code} cebini seç` : `${o.code}: ${o.reason}`}
                                  onClick={() => setSlotCode(o.code)}
                                >
                                  {o.type === 'Disabled' && <span aria-hidden="true">♿ </span>}
                                  {o.code}
                                </button>
                              );
                            })}
                          </div>
                          <div className="small text-secondary mt-2">
                            {slotCode ? (
                              <>
                                Seçilen yer: <strong>{slotCode}</strong>
                              </>
                            ) : (
                              'Bir yer seçin. Soluk yerler bu aralıkta ayrılmış ya da şu an dolu.'
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </fieldset>

                {/* Fiyat teklifi */}
                <div className="border rounded-3 p-3 mb-3 bg-light">
                  {formError ? (
                    <div className="text-danger small">
                      <i aria-hidden="true" className="bi bi-exclamation-circle me-1" />
                      {formError}
                    </div>
                  ) : quoting ? (
                    <Loading inline text="Fiyat hesaplanıyor…" />
                  ) : quoteError ? (
                    <div className="text-danger small">{quoteError.message}</div>
                  ) : quote ? (
                    <div className="d-flex align-items-center justify-content-between gap-2">
                      <div>
                        <div className={`small fw-semibold ${quote.available ? 'text-success' : 'text-danger'}`}>
                          <i aria-hidden="true" className={`bi ${quote.available ? 'bi-check-circle' : 'bi-x-circle'} me-1`} />
                          {quote.available ? 'Bu aralıkta yer müsait' : 'Bu aralıkta yer yok'}
                        </div>
                        {quote.message && <div className="small text-secondary">{quote.message}</div>}
                        {quote.slotFee > 0 && (
                          <div className="small text-secondary mt-1">
                            Rezervasyon {formatCurrency(quote.baseAmount)} + yer seçimi {formatCurrency(quote.slotFee)}
                          </div>
                        )}
                      </div>
                      <div className="fs-3 fw-bold text-primary text-nowrap">{formatCurrency(quote.amount)}</div>
                    </div>
                  ) : (
                    <div className="small text-secondary">Fiyat teklifi bekleniyor…</div>
                  )}
                </div>

                <button
                  type="submit"
                  className="btn btn-accent btn-lg w-100"
                  disabled={!!formError || !quote?.available || creating || vehicles.length === 0}
                >
                  {creating ? <span className="spinner-border spinner-border-sm me-2" /> : <i aria-hidden="true" className="bi bi-arrow-right-circle me-2" />}
                  Rezervasyon Oluştur ve Öde
                </button>
                <div className="small text-secondary mt-2">
                  <i aria-hidden="true" className="bi bi-info-circle me-1" />
                  Ön ödenen rezervasyon tutarı, çıkışta park ücretinizden düşülür (yer seçim ücreti düşülmez).
                </div>
              </form>
            </div>
          </div>
        </RevealItem>

        <RevealItem className="col-lg-7">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <span>
                <i aria-hidden="true" className="bi bi-list-check me-2 text-accent" />
                Rezervasyonlarım
              </span>
              <button type="button" className="btn btn-sm btn-light" onClick={load} title="Yenile" aria-label="Yenile">
                <i aria-hidden="true" className="bi bi-arrow-clockwise" />
              </button>
            </div>
            <div className="card-body">
              {sorted.length === 0 ? (
                <EmptyState icon="bi-calendar-x" title="Henüz rezervasyonunuz yok">
                  Soldaki formdan ilk rezervasyonunuzu oluşturabilirsiniz.
                </EmptyState>
              ) : (
                <div className="row row-cols-1 row-cols-md-2 g-4 py-2">
                  {sorted.map((r) => {
                    const st = reservationStatus(r.status);
                    const cancellable = r.status === 'PendingPayment' || r.status === 'Confirmed';
                    const showRoute = ['PendingPayment', 'Confirmed', 'CheckedIn'].includes(r.status) && r.lotCode;
                    return (
                      <div className="col" key={r.id}>
                        <ReservationTicket reservation={r} lotLabel={r.lotName || lotName(r.lotCode)} statusLabel={st.label}>
                          {r.status === 'PendingPayment' && (
                            <button
                              type="button"
                              className="btn btn-sm btn-accent"
                              onClick={() => {
                                setPaidResult(null);
                                setPayError(null);
                                setPayFor(r);
                              }}
                            >
                              Öde
                            </button>
                          )}
                          {showRoute && (
                            <Link className="btn btn-sm btn-outline-primary" to={`/yol-tarifi?lot=${r.lotCode}`} title="Otoparka yol tarifi">
                              <i aria-hidden="true" className="bi bi-signpost-split me-1" />
                              Yol tarifi
                            </Link>
                          )}
                          {cancellable && (
                            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setToCancel(r)}>
                              İptal
                            </button>
                          )}
                        </ReservationTicket>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </RevealItem>
      </Reveal>

      {/* Ödeme adımı */}
      <Modal
        show={!!payFor}
        title={paidResult ? 'Rezervasyon onaylandı' : 'Rezervasyon ön ödemesi'}
        icon={paidResult ? 'bi-check-circle' : 'bi-credit-card'}
        onClose={paying ? undefined : () => setPayFor(null)}
        staticBackdrop={paying}
        size="lg"
      >
        <Stepper steps={RES_STEPS} current={flowStep} label="Rezervasyon adımları" />
        {payFor && !paidResult && (
          <div className="row g-4">
            <div className="col-md-5">
              <div className="border rounded-3 p-3 h-100">
                <div className="text-center mb-3">
                  <PlateBadge plate={payFor.plate} size="lg" />
                </div>
                <div className="small text-secondary">Bölge</div>
                <div className="fw-semibold mb-2">{payFor.zoneName || payFor.zoneCode}</div>
                {payFor.slotCode && (
                  <>
                    <div className="small text-secondary">Park yeri</div>
                    <div className="fw-semibold mb-2">
                      {payFor.slotCode}
                      <span className="small fw-normal text-secondary"> · {payFor.slotChosen ? 'sizin seçiminiz' : 'otomatik atandı'}</span>
                    </div>
                  </>
                )}
                <div className="small text-secondary">Zaman aralığı</div>
                <div className="fw-semibold mb-2">
                  {formatDateTime(payFor.startTime)} – {formatDateTime(payFor.endTime)}
                </div>
                <hr />
                {payFor.slotChosen && payFor.slotSelectionFee > 0 && (
                  <div className="d-flex justify-content-between small text-secondary mb-1">
                    <span>Yer seçim ücreti</span>
                    <span>{formatCurrency(payFor.slotSelectionFee)}</span>
                  </div>
                )}
                <div className="d-flex justify-content-between align-items-center">
                  <span>Tutar</span>
                  <span className="fs-4 fw-bold text-primary">{formatCurrency(payFor.amount)}</span>
                </div>
              </div>
            </div>
            <div className="col-md-7">
              <ErrorAlert error={payError} title="Ödeme başarısız" className="mb-3" onClose={() => setPayError(null)} />
              <CardPaymentForm amount={payFor.amount} onPay={onPay} busy={paying} />
            </div>
          </div>
        )}
        {paidResult && (
          <div className="text-center py-3" role="status">
            <SuccessCheck title="Rezervasyon onaylandı" />
            <h3 className="h5 mt-3">Yeriniz ayrıldı!</h3>
            <p className="text-secondary">
              {paidResult.message || 'Rezervasyonunuz onaylandı. Girişte plakanız tanınarak bariyer otomatik açılacaktır.'}
            </p>
            <div className="receipt d-inline-block text-start">
              <div>
                Tutar: <strong>{formatCurrency(paidResult.amount)}</strong>
              </div>
              <div>Ödeme no: #{paidResult.paymentId}</div>
              {paidResult.transactionId && (
                <div>
                  İşlem kodu: <code>{paidResult.transactionId}</code>
                </div>
              )}
            </div>
            <div className="mt-4">
              <button type="button" className="btn btn-primary" onClick={() => setPayFor(null)}>
                Tamam
              </button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmModal
        show={!!toCancel}
        title="Rezervasyonu iptal et"
        icon="bi-x-circle"
        variant="danger"
        confirmText="Rezervasyonu iptal et"
        cancelText="Rezervasyonu tut"
        busy={cancelling}
        onConfirm={onCancel}
        onCancel={() => setToCancel(null)}
      >
        {toCancel && (
          <p className="mb-0">
            #{toCancel.id} numaralı ({toCancel.zoneCode} bölgesi, {formatDateTime(toCancel.startTime)}) rezervasyon
            iptal edilecek.
            {toCancel.status === 'Confirmed' && ' İade koşulları işletme politikasına bağlıdır.'}
          </p>
        )}
      </ConfirmModal>
    </div>
  );
}
