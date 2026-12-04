import { useCallback, useEffect, useMemo, useState } from 'react';
import { API_URL } from '../../../api/client';
import { useLot } from '../../../lot/LotContext';
import { useAllForecasts, useForecastModel, useLotOutlook, useMobilityImpact } from '../../../hooks/queries/mobility';
import { DEFAULT_IMPACT_DAYS, FALLBACK_ASSUMPTIONS } from '../constants';
import { assumptionsDiffer, dailySeries, lotFlowSeries, recomputeImpact } from '../utils';

const pickAssumptions = (a) => ({
  avoidedSearchMinutes: a.avoidedSearchMinutes,
  cruisingSpeedKmh: a.cruisingSpeedKmh,
  emissionGramsPerKm: a.emissionGramsPerKm,
  co2KgPerLiter: a.co2KgPerLiter,
});

/**
 * Akıllı Ulaşım sayfasının tüm verisi ve durumu. Dönüş alan bazında gruplanır:
 *   impact     — tahmini etki özeti, gün aralığı, yeniden hesaplanmış toplamlar ve günlük seri
 *   calculator — kullanıcı varsayımları (yalnızca tarayıcıda; sunucuya yazılmaz)
 *   outlook    — seçili otoparkın geçmiş + tahmin + tipik gün profili
 *   forecasts  — tüm otoparklar için 30 dk sonrası
 *   model      — tahmin modeli üst verisi (servis kapalıysa available:false)
 *   openData   — açık veri bağlantıları için API kökü
 */
export default function useMobility() {
  const { lots, lotCode } = useLot();
  const [days, setDays] = useState(DEFAULT_IMPACT_DAYS);
  const [selected, setSelected] = useState(null);
  const [custom, setCustom] = useState(null);

  // Seçili otopark: kullanıcı seçmediyse genel otopark seçimi, o da yoksa ilk otopark
  const activeLots = useMemo(() => (lots || []).filter((l) => l.isActive !== false), [lots]);
  const lot = selected || lotCode || activeLots[0]?.code || null;

  const impactQuery = useMobilityImpact(days);
  const outlookQuery = useLotOutlook(lot);
  const forecastsQuery = useAllForecasts(30);
  const modelQuery = useForecastModel();

  const summary = impactQuery.data || null;
  const serverAssumptions = useMemo(
    () => (summary?.assumptions ? pickAssumptions(summary.assumptions) : FALLBACK_ASSUMPTIONS),
    [summary],
  );
  const assumptions = custom || serverAssumptions;

  // Sunucu varsayımları değişirse (ör. yapılandırma) özel değerler korunur; yalnızca ilk değerleri izler
  useEffect(() => {
    if (custom && !assumptionsDiffer(custom, serverAssumptions)) setCustom(null);
  }, [custom, serverAssumptions]);

  const setAssumption = useCallback(
    (key, value) => setCustom((prev) => ({ ...(prev || serverAssumptions), [key]: Number(value) })),
    [serverAssumptions],
  );
  const resetAssumptions = useCallback(() => setCustom(null), []);

  const totals = useMemo(() => (summary ? recomputeImpact(summary, assumptions) : null), [summary, assumptions]);
  const daily = useMemo(
    () => (summary ? dailySeries(summary.daily, serverAssumptions, assumptions) : null),
    [summary, serverAssumptions, assumptions],
  );
  const flows = useMemo(() => (summary ? lotFlowSeries(summary.byLot) : null), [summary]);

  return {
    impact: {
      summary,
      totals,
      daily,
      flows,
      days,
      setDays,
      loading: impactQuery.isLoading,
      error: impactQuery.error,
      refetch: impactQuery.refetch,
    },
    calculator: {
      assumptions,
      serverAssumptions,
      isCustom: !!custom && assumptionsDiffer(custom, serverAssumptions),
      setAssumption,
      reset: resetAssumptions,
      sources: summary?.assumptions?.sources || [],
    },
    outlook: {
      lots: activeLots,
      lot,
      select: setSelected,
      data: outlookQuery.data || null,
      loading: outlookQuery.isLoading,
      error: outlookQuery.error,
    },
    forecasts: {
      list: forecastsQuery.data || [],
      loading: forecastsQuery.isLoading,
      error: forecastsQuery.error,
    },
    model: {
      info: modelQuery.data || null,
      loading: modelQuery.isLoading,
      error: modelQuery.error,
    },
    openData: { apiUrl: API_URL },
  };
}
