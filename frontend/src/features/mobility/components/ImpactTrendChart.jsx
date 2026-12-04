import { useMemo, useState } from 'react';
import { Chart } from 'react-chartjs-2';
import { CHART_COLORS } from '../../../utils/chartSetup';
import { useTheme } from '../../../theme/theme';
import { formatNumber } from '../../../utils/format';
import styles from './Mobility.module.css';

const MODES = [
  { key: 'daily', label: 'Günlük' },
  { key: 'cumulative', label: 'Kümülatif' },
];

/**
 * Tahmini önlenen CO2 (kg): günlük çubuk ya da kümülatif çizgi. Tek eksen (çift eksen karışıklığı yok).
 * series: dailySeries() çıktısı { labels, co2, cumulative, guided, redirected }
 */
export default function ImpactTrendChart({ series }) {
  const { theme } = useTheme();
  // Renkler tema değişince CHART_COLORS'tan yeniden okunur
  const colors = useMemo(() => ({ ...CHART_COLORS, theme }), [theme]);
  const [mode, setMode] = useState('daily');

  const data = useMemo(() => {
    if (!series) return null;
    if (mode === 'cumulative') {
      return {
        labels: series.labels,
        datasets: [
          {
            type: 'line',
            label: 'Kümülatif CO₂ (kg, tahmini)',
            data: series.cumulative,
            borderColor: colors.green,
            backgroundColor: colors.tealSoft,
            fill: 'origin',
            tension: 0.25,
            pointRadius: 0,
            pointHitRadius: 8,
            borderWidth: 2,
          },
        ],
      };
    }
    return {
      labels: series.labels,
      datasets: [
        {
          type: 'bar',
          label: 'Günlük CO₂ (kg, tahmini)',
          data: series.co2,
          backgroundColor: colors.green,
          borderRadius: 4,
          maxBarThickness: 22,
        },
      ],
    };
  }, [series, mode, colors]);

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => `${formatNumber(ctx.parsed.y, 2)} kg CO₂`,
            afterLabel: (ctx) =>
              series ? `${series.redirected[ctx.dataIndex]} yönlendirme · ${series.guided[ctx.dataIndex]} rota` : '',
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { maxTicksLimit: 10, autoSkip: true } },
        y: { beginAtZero: true, title: { display: true, text: 'kg CO₂ (tahmini)' } },
      },
    }),
    [series],
  );

  return (
    <div className="card shadow-sm h-100">
      <div className="card-header d-flex align-items-center gap-2 flex-wrap">
        <span className="fw-semibold">
          <i aria-hidden="true" className="bi bi-bar-chart-line me-2 text-accent" />
          Önlenen CO₂ eğilimi
        </span>
        <span className="badge text-bg-warning">tahmini</span>
        <div className="btn-group btn-group-sm ms-auto" role="group" aria-label="Grafik görünümü">
          {MODES.map((m) => (
            <button
              key={m.key}
              type="button"
              className={`btn ${mode === m.key ? 'btn-primary' : 'btn-outline-secondary'}`}
              aria-pressed={mode === m.key}
              onClick={() => setMode(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>
      <div className="card-body">
        {data ? (
          <div className={styles.chart}>
            <Chart type="bar" data={data} options={options} aria-label="Günlere göre tahmini önlenen CO2" role="img" />
          </div>
        ) : (
          <div className="text-secondary small">Veri yok.</div>
        )}
        <div className="small text-secondary mt-2">
          Her gün: boş otoparka yönlendirme × önlenen arama sürüşü − ek yol, araç emisyon değeriyle kg CO₂&apos;ye çevrilir.
          Ölçülmüş emisyon değildir.
        </div>
      </div>
    </div>
  );
}
