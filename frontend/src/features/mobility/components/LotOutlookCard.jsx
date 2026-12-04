import { useMemo } from 'react';
import { Chart } from 'react-chartjs-2';
import { CHART_COLORS } from '../../../utils/chartSetup';
import { useTheme } from '../../../theme/theme';
import { formatPercent } from '../../../utils/format';
import { methodLabel } from '../../../utils/lotScoring';
import ErrorAlert from '../../../components/ErrorAlert';
import { HIGHLIGHT_HORIZONS, METHOD_BADGE } from '../constants';
import { outlookSeries } from '../utils';
import styles from './Mobility.module.css';

/**
 * Bir otoparkın son 24 saatlik doluluğu + 60 dakikalık tahmin (aralık bandıyla) ve 15/30/60 dk boş yer kutuları.
 * outlook: LotOutlookDto · lots: [{code,name}] · lot: seçili kod · onSelect(code)
 */
export default function LotOutlookCard({ outlook, lots, lot, onSelect, loading, error }) {
  const { theme } = useTheme();
  // Renkler tema değişince CHART_COLORS'tan yeniden okunur
  const colors = useMemo(() => ({ ...CHART_COLORS, theme }), [theme]);
  const series = useMemo(() => (outlook ? outlookSeries(outlook) : null), [outlook]);

  const data = useMemo(() => {
    if (!series) return null;
    return {
      labels: series.labels,
      datasets: [
        {
          label: 'Gözlenen doluluk',
          data: series.observed,
          borderColor: colors.teal,
          backgroundColor: colors.teal,
          borderWidth: 2,
          pointRadius: 0,
          pointHitRadius: 6,
          tension: 0.25,
          spanGaps: true,
        },
        {
          label: 'Tahmin aralığı (alt)',
          data: series.lower,
          borderColor: 'transparent',
          pointRadius: 0,
          fill: false,
          spanGaps: true,
        },
        {
          label: 'Tahmin aralığı (%80)',
          data: series.upper,
          borderColor: 'transparent',
          backgroundColor: colors.tealSoft,
          pointRadius: 0,
          fill: '-1',
          spanGaps: true,
        },
        {
          label: 'Tahmin',
          data: series.forecast,
          borderColor: colors.orange,
          backgroundColor: colors.orange,
          borderDash: [6, 4],
          borderWidth: 2,
          pointRadius: (ctx) => (ctx.dataIndex > series.nowIndex ? 3 : 0),
          tension: 0.2,
          spanGaps: true,
        },
      ],
    };
  }, [series, colors]);

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: {
          labels: { filter: (item) => item.text !== 'Tahmin aralığı (alt)' },
        },
        tooltip: {
          filter: (item) => item.dataset.label !== 'Tahmin aralığı (alt)' && item.parsed.y !== null,
          callbacks: { label: (ctx) => `${ctx.dataset.label}: %${Math.round(ctx.parsed.y)}` },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { maxTicksLimit: 9, autoSkip: true, maxRotation: 0 } },
        y: { min: 0, max: 100, ticks: { callback: (v) => `%${v}` }, title: { display: true, text: 'Doluluk' } },
      },
    }),
    [],
  );

  const byMinute = useMemo(() => Object.fromEntries((outlook?.forecast || []).map((f) => [f.minutes, f])), [outlook]);

  return (
    <div className="card shadow-sm h-100">
      <div className="card-header d-flex align-items-center gap-2 flex-wrap">
        <span className="fw-semibold">
          <i aria-hidden="true" className="bi bi-graph-up-arrow me-2 text-accent" />
          Doluluk tahmini
        </span>
        {outlook && (
          <span className={`badge ${METHOD_BADGE[outlook.method] || 'text-bg-secondary'}`} title="Tahmin yöntemi">
            {methodLabel(outlook.method)}
          </span>
        )}
        {outlook?.isSampleData && <span className="badge text-bg-warning">örnek veri</span>}
        {outlook?.isSyntheticModel && (
          <span className="badge bg-body-tertiary text-body border" title={outlook.dataSource || ''}>
            sentetik veriyle eğitilmiş model
          </span>
        )}
        <select
          className="form-select form-select-sm w-auto ms-auto"
          aria-label="Otopark seç"
          value={lot || ''}
          onChange={(e) => onSelect(e.target.value)}
        >
          {lots.map((l) => (
            <option key={l.code} value={l.code}>
              {l.name || l.code}
            </option>
          ))}
        </select>
      </div>
      <div className="card-body">
        {error && <ErrorAlert error={error} />}
        {loading && <div className="placeholder-glow"><span className={`placeholder col-12 ${styles.chart}`} /></div>}
        {data && !loading && (
          <div className={styles.chartTall}>
            <Chart type="line" data={data} options={options} role="img" aria-label="Son 24 saat doluluk ve 60 dakikalık tahmin" />
          </div>
        )}
        {outlook && (
          <div className={`${styles.horizons} mt-3`}>
            {HIGHLIGHT_HORIZONS.map((m) => {
              const f = byMinute[m];
              return (
                <div key={m} className={styles.horizon}>
                  <div className={styles.horizonLabel}>{m} dk sonra</div>
                  <div className={styles.horizonValue}>{f ? f.predictedFree : '—'}</div>
                  <div className={styles.horizonLabel}>
                    boş yer{f ? ` · doluluk ${formatPercent(f.occupancyRate)}` : ''}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {outlook && !outlook.serviceAvailable && (
          <div className="alert alert-light border small py-2 mt-3 mb-0">
            <i aria-hidden="true" className="bi bi-plug me-1" />
            Tahmin servisi şu an yanıt vermiyor; yalnızca gözlenen doluluk gösterilir. Yol tarifi anlık boş yer sayısıyla çalışmaya devam eder.
          </div>
        )}
      </div>
    </div>
  );
}
