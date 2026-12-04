import { useQueries, useQuery } from '@tanstack/react-query';
import { getAllForecasts, getForecastModel, getLotForecast, getLotOutlook, getMobilityImpact } from '../../api/mobility';
import { queryKeys } from './keys';
import { asArray } from './util';

/** Tahminler bir dakika taze sayılır (backend 15 dk'da bir gözlem kaydeder) */
export const FORECAST_STALE_MS = 60_000;

/** Tek otopark, tek ufuk */
export function useLotForecast(lot, minutes, options = {}) {
  return useQuery({
    queryKey: queryKeys.mobility.forecast(lot, minutes),
    queryFn: () => getLotForecast(lot, minutes),
    staleTime: FORECAST_STALE_MS,
    retry: false,
    ...options,
    enabled: !!lot && minutes != null && options.enabled !== false,
  });
}

/**
 * Her otopark için kendi varış süresinde tahmin. items: [{ code, minutes }]
 * Dönüş: { byCode: { [code]: ForecastDto }, loading }
 */
export function useLotForecasts(items, options = {}) {
  return useQueries({
    queries: items.map(({ code, minutes }) => ({
      queryKey: queryKeys.mobility.forecast(code, minutes),
      queryFn: () => getLotForecast(code, minutes),
      staleTime: FORECAST_STALE_MS,
      retry: false,
      enabled: options.enabled !== false,
    })),
    combine: (results) => {
      const byCode = {};
      results.forEach((r, i) => {
        if (r.data) byCode[items[i].code] = r.data;
      });
      return { byCode, loading: results.some((r) => r.isPending && r.fetchStatus !== 'idle') };
    },
  });
}

export function useAllForecasts(minutes = 30, options = {}) {
  return useQuery({
    queryKey: queryKeys.mobility.forecastsAll(minutes),
    queryFn: async () => asArray(await getAllForecasts(minutes)),
    staleTime: FORECAST_STALE_MS,
    refetchInterval: 5 * 60_000,
    ...options,
  });
}

export function useLotOutlook(lot, options = {}) {
  return useQuery({
    queryKey: queryKeys.mobility.outlook(lot),
    queryFn: () => getLotOutlook(lot),
    staleTime: FORECAST_STALE_MS,
    refetchInterval: 5 * 60_000,
    ...options,
    enabled: !!lot && options.enabled !== false,
  });
}

export function useForecastModel(options = {}) {
  return useQuery({
    queryKey: queryKeys.mobility.model(),
    queryFn: getForecastModel,
    staleTime: 5 * 60_000,
    ...options,
  });
}

export function useMobilityImpact(days = 30, options = {}) {
  return useQuery({
    queryKey: queryKeys.mobility.impact(days),
    queryFn: () => getMobilityImpact(days),
    staleTime: 60_000,
    ...options,
  });
}
