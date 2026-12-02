import { useCallback, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useLot } from '../lot/LotContext';
import { queryKeys } from '../hooks/queries/keys';
import { useLotLayout, useLotRecommendation, useLotSummary, useLotZones } from '../hooks/queries/parking';
import useParkingHub from './useParkingHub';

// Eski içe aktarımlar kırılmasın: yardımcılar realtime/lotEvents.js'e taşındı
export { belongsToLot, mergeSlots } from './lotEvents';

const EMPTY = [];

/**
 * Seçili otoparkın canlı verisi: kroki düzeni (lot + cepler), özet, bölgeler, öneri.
 * Veri React Query'den gelir (önbellekli, otopark başına ayrı anahtar). SignalR olayları
 * useParkingHub → realtime/hubQuerySync.js üzerinden aynı önbelleği günceller:
 *   SlotsUpdated   → kroki cepleri yerinde birleştirilir; bölgeler + öneri kısa gecikmeyle tazelenir
 *   SummaryUpdated → özet yerinde değiştirilir; otopark listesi (rozetler) tazelenir
 * Sunucu kesintisi bitince tüm aktif sorgular tazelenir (queryClient.js).
 *
 * @param {object} extraHandlers  useParkingHub'a geçirilecek ek işleyiciler (GateEvent, ViolationDetected vb.)
 * @param {object} options        { withAuth, lotCode, enabled } — lotCode verilmezse genel seçili otopark
 */
export default function useParkingLive(extraHandlers = {}, options = {}) {
  const { lotCode: ctxLot } = useLot();
  const lotCode = options.lotCode || ctxLot;
  const queryClient = useQueryClient();

  const layoutQ = useLotLayout(lotCode);
  const summaryQ = useLotSummary(lotCode);
  const zonesQ = useLotZones(lotCode);
  const recQ = useLotRecommendation(lotCode);

  const { status: hubStatus } = useParkingHub(extraHandlers, { withAuth: options.withAuth, enabled: options.enabled });

  // Bölge listesi ile düzendeki bölgeler (kat bilgisi) birleştirilir
  const zones = useMemo(() => {
    const list = zonesQ.data || EMPTY;
    const layoutZones = layoutQ.data?.zones || EMPTY;
    return list.length ? list.map((z) => ({ ...(layoutZones.find((lz) => lz.code === z.code) || {}), ...z })) : layoutZones;
  }, [zonesQ.data, layoutQ.data]);

  /** Kroki cep listesini önbellekte günceller (setState gibi: dizi ya da (eski) => yeni) */
  const setSlots = useCallback(
    (updater) => {
      queryClient.setQueryData(queryKeys.parking.layout(lotCode), (old) => {
        if (!old) return old;
        const slots = typeof updater === 'function' ? updater(old.slots || EMPTY) : updater;
        return { ...old, slots: Array.isArray(slots) ? slots : EMPTY };
      });
    },
    [queryClient, lotCode],
  );

  const reload = useCallback(
    () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.parking.layout(lotCode) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.parking.summary(lotCode) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.parking.zones(lotCode) }),
        queryClient.invalidateQueries({ queryKey: queryKeys.parking.recommendation(lotCode) }),
      ]),
    [queryClient, lotCode],
  );

  // Eskisi gibi: düzen + özet + bölgeler birlikte gelir; biri hata verirse yükleme biter ve hata gösterilir
  const error = layoutQ.error || summaryQ.error || zonesQ.error || null;
  const loading = !error && (layoutQ.isPending || summaryQ.isPending || zonesQ.isPending);
  const updatedAt = Math.max(layoutQ.dataUpdatedAt, summaryQ.dataUpdatedAt, zonesQ.dataUpdatedAt, recQ.dataUpdatedAt);

  return {
    lotCode,
    lot: layoutQ.data?.lot || null,
    summary: summaryQ.data ?? null,
    zones,
    slots: layoutQ.data?.slots || EMPTY,
    recommendation: recQ.data ?? null,
    loading,
    error,
    lastUpdate: updatedAt ? new Date(updatedAt) : null,
    hubStatus,
    reload,
    setSlots,
  };
}
