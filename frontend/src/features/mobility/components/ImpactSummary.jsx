import StatCard from '../../../components/StatCard';
import { formatNumber } from '../../../utils/format';

/**
 * Tahmini etki kartları: CO2, net km, yakıt, yönlendirme sayısı.
 * totals: recomputeImpact() çıktısı · summary: ImpactSummaryDto · isCustom: varsayımlar değiştirildi mi
 */
export default function ImpactSummary({ totals, summary, loading, isCustom }) {
  const t = totals || {};
  const share = t.guidedTrips > 0 ? Math.round((t.redirectedTrips / t.guidedTrips) * 100) : null;
  const sub = isCustom ? 'tahmini · sizin varsayımlarınızla' : 'tahmini · varsayılan varsayımlarla';
  return (
    <div className="row g-3">
      <div className="col-sm-6 col-xl-3">
        <StatCard
          icon="bi-tree"
          variant="success"
          label="Önlenen CO₂ (tahmini)"
          value={loading ? null : `${formatNumber(t.co2Kg ?? 0)} kg`}
          sub={sub}
          loading={loading}
        />
      </div>
      <div className="col-sm-6 col-xl-3">
        <StatCard
          icon="bi-sign-turn-right"
          variant="teal"
          label="Önlenen arama sürüşü"
          value={loading ? null : `${formatNumber(t.netKm ?? 0)} km`}
          sub={`${formatNumber(t.avoidedKm ?? 0)} km önlenen − ${formatNumber(t.detourKm ?? 0)} km ek yol`}
          loading={loading}
        />
      </div>
      <div className="col-sm-6 col-xl-3">
        <StatCard
          icon="bi-fuel-pump"
          variant="warning"
          label="Tasarruf edilen yakıt (tahmini)"
          value={loading ? null : `${formatNumber(t.fuelLiters ?? 0)} L`}
          sub={`${formatNumber(t.searchMinutesAvoided ?? 0)} dk daha az yer arama`}
          loading={loading}
        />
      </div>
      <div className="col-sm-6 col-xl-3">
        <StatCard
          icon="bi-arrow-left-right"
          variant="primary"
          label="Boş otoparka yönlendirme"
          value={loading ? null : t.redirectedTrips ?? 0}
          sub={
            summary
              ? `${summary.guidedTrips} rota içinde${share !== null ? ` · %${share}` : ''}`
              : '—'
          }
          loading={loading}
        />
      </div>
    </div>
  );
}
