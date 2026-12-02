import { useQuery } from '@tanstack/react-query';
import {
  getLotLayout,
  getLots,
  getPublicTariffs,
  getRecommendation,
  getSlots,
  getSummary,
  getZones,
} from '../../api/parking';
import { queryKeys } from './keys';
import { asArray } from './util';

/** Otopark seçicideki boş yer rozetleri bu aralıkla sessizce tazelenir */
export const LOTS_REFRESH_MS = 30_000;

/** Herkese açık otopark listesi (boş yer sayılarıyla). SummaryUpdated sonrası da tazelenir. */
export function useParkingLots(options = {}) {
  return useQuery({
    queryKey: queryKeys.parking.lots(),
    queryFn: async () => asArray(await getLots()),
    refetchInterval: LOTS_REFRESH_MS,
    ...options,
  });
}

/**
 * Kroki düzeni { lot, zones, slots }. Eski backend'de (bölüm 11 öncesi) düzen uç noktası yoksa
 * yalnızca cepler alınır. SlotsUpdated olayları cepleri doğrudan önbellekte günceller.
 */
export function useLotLayout(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.parking.layout(lot),
    queryFn: async () => {
      try {
        const layout = await getLotLayout(lot);
        return { lot: layout?.lot || null, zones: asArray(layout?.zones), slots: asArray(layout?.slots) };
      } catch (err) {
        if (err?.status === 404) return { lot: null, zones: [], slots: asArray(await getSlots(lot)) };
        throw err;
      }
    },
    ...options,
    enabled: !!lot && options.enabled !== false,
  });
}

export function useLotSummary(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.parking.summary(lot),
    queryFn: () => getSummary(lot),
    ...options,
  });
}

export function useLotZones(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.parking.zones(lot),
    queryFn: async () => asArray(await getZones(lot)),
    ...options,
  });
}

/** Cep listesi (krokisiz) */
export function useLotSlots(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.parking.slots(lot),
    queryFn: async () => asArray(await getSlots(lot)),
    ...options,
  });
}

/** Önerilen bölge/cep; otopark doluysa backend 404 döner → null */
export function useLotRecommendation(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.parking.recommendation(lot),
    queryFn: () => getRecommendation(lot).catch(() => null),
    ...options,
  });
}

export function usePublicTariffs(options = {}) {
  return useQuery({
    queryKey: queryKeys.parking.tariffs(),
    queryFn: async () => asArray(await getPublicTariffs()),
    staleTime: 5 * 60_000,
    ...options,
  });
}
