import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  cancelReservation,
  createReservation,
  getMyPermits,
  getMyReservations,
  getMyVehicles,
  getReservationSlots,
  quoteReservation,
} from '../../../api/driver';
import { getZones } from '../../../api/parking';
import { pay } from '../../../api/payments';
import { useLot } from '../../../lot/LotContext';
import { useToast } from '../../../components/Toast';
import { normalizePlate } from '../../../utils/plate';
import { formatCurrency, formatTime, fromDateTimeInput, isPermitValid, nextRoundHour, toDateTimeInput } from '../../../utils/format';
import { isAwaitingPayment } from '../utils';
import { FLOW_STEP, MAX_DURATION_MIN, MIN_DURATION_MIN, QUOTE_DEBOUNCE_MS, SLOTS_DEBOUNCE_MS } from '../constants';

/**
 * UC-04 rezervasyon akışının tüm durumu ve yan etkileri: seçim → ön ödeme → onay.
 * Görsel bileşenler (features/reservation/components) yalnızca bu hook'un döndürdüğü
 * değerleri ve işleyicileri prop olarak alır; API çağrıları burada kalır.
 */
export function useReservationFlow() {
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
  const [start, setStart] = useState(() => toDateTimeInput(nextRoundHour(1)));
  const [end, setEnd] = useState(() => toDateTimeInput(nextRoundHour(3)));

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
  const pendingPermit =
    platePermits.some((p) => p.status === 'Pending') || selectedVehicle?.disabledPermitStatus === 'Pending';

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
    if (slotType === 'Disabled' && selectedZone && !(selectedZone.disabledTotal > 0))
      return 'Seçilen bölgede engelli park yeri yok.';
    if (!startIso || !endIso) return 'Başlangıç ve bitiş zamanını girin.';
    if (new Date(startIso) < new Date(Date.now() - 5 * 60000)) return 'Başlangıç zamanı geçmişte olamaz.';
    if (durationMin <= 0) return 'Bitiş zamanı başlangıçtan sonra olmalıdır.';
    if (durationMin < MIN_DURATION_MIN) return 'Rezervasyon en az 30 dakika olmalıdır.';
    if (durationMin > MAX_DURATION_MIN) return 'Rezervasyon en fazla 24 saat olabilir.';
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
    }, SLOTS_DEBOUNCE_MS);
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
    }, QUOTE_DEBOUNCE_MS);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [resLot, zoneCode, slotType, startIso, endIso, slotMode, slotCode, formError]);

  const openPayment = (r) => {
    setPaidResult(null);
    setPayError(null);
    setPayFor(r);
  };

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
      openPayment(r);
      toast.info(`Yeriniz ayrıldı. Ön ödemeyi ${formatTime(r.paymentDueAt)} saatine kadar tamamlayın.`);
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
      if (err.status === 409) load(); // ödeme süresi dolmuş: liste güncel durumu göstersin
    } finally {
      setPaying(false);
    }
  };

  const onCancel = async () => {
    setCancelling(true);
    try {
      const updated = await cancelReservation(toCancel.id);
      setReservations((list) => list.map((r) => (r.id === toCancel.id ? { ...r, ...updated, status: 'Cancelled' } : r)));
      toast.success(
        updated?.refundedAt ? `Rezervasyon iptal edildi, ${formatCurrency(updated.amount)} kartınıza iade edildi.` : 'Rezervasyon iptal edildi.',
      );
      setToCancel(null);
    } catch (err) {
      toast.error(err);
    } finally {
      setCancelling(false);
    }
  };

  // Akış adımı: seçim → ön ödeme → onay
  const flowStep = paidResult ? FLOW_STEP.confirmed : payFor ? FLOW_STEP.payment : FLOW_STEP.selection;
  const sortedReservations = useMemo(
    () =>
      [...reservations].sort(
        (a, b) => new Date(b.createdAt || b.startTime) - new Date(a.createdAt || a.startTime),
      ),
    [reservations],
  );

  return {
    // sayfa
    loading,
    error,
    reload: load,
    flowStep,
    lotName,

    // 1) seçim adımı
    selection: {
      lotCode: resLot,
      onLotChange,
      vehicles,
      plate,
      setPlate,
      slotType,
      setSlotType,
      hasPermit,
      pendingPermit,
      zones,
      zonesLoading,
      zoneCode,
      setZoneCode,
      start,
      end,
      setStart,
      setEnd,
      durationMin,
      baseFormError,
      formError,
      slotMode,
      setSlotMode,
      slotCode,
      setSlotCode,
      slotOptions,
      slotsLoading,
      slotsError,
      selectionFee,
      quote,
      quoting,
      quoteError,
      creating,
      onCreate,
      unpaid: reservations.find((r) => isAwaitingPayment(r)),
      onPayUnpaid: openPayment,
    },

    // 2–3) ön ödeme ve onay adımları
    payment: {
      reservation: payFor,
      paying,
      payError,
      paidResult,
      open: openPayment,
      close: () => setPayFor(null),
      clearError: () => setPayError(null),
      onPay,
    },

    // rezervasyon listesi ve iptal
    reservations: sortedReservations,
    cancel: {
      target: toCancel,
      cancelling,
      request: setToCancel,
      dismiss: () => setToCancel(null),
      confirm: onCancel,
    },
  };
}
