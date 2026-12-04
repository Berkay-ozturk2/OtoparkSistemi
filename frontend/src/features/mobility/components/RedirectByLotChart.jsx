import { useMemo } from 'react';
import { Chart } from 'react-chartjs-2';
import { CHART_COLORS } from '../../../utils/chartSetup';
import { useTheme } from '../../../theme/theme';
import styles from './Mobility.module.css';

/**
 * Otoparklara göre yönlendirme: boş olduğu için seçilen (hedef) ve dolu tahmin edildiği için kaçınılan (en yakın).
 * flows: lotFlowSeries() çıktısı { labels, to, from }
 */
export default function RedirectByLotChart({ flows }) {
  const { theme } = useTheme();
  // Renkler tema değişince CHART_COLORS'tan yeniden okunur
  const colors = useMemo(() => ({ ...CHART_COLORS, theme }), [theme]);
  const has = !!flows && flows.labels.length > 0;

  const data = useMemo(
    () =>
      has && {
        labels: flows.labels,
        datasets: [
          { label: 'Yönlendirilen (boş otopark)', data: flows.to, backgroundColor: colors.green, borderRadius: 4, maxBarThickness: 18 },
          { label: 'Kaçınılan (varışta dolu)', data: flows.from, backgroundColor: colors.orange, borderRadius: 4, maxBarThickness: 18 },
        ],
      },
    [flows, has, colors],
  );

  const options = useMemo(
    () => ({
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.x} rota` } } },
      scales: {
        x: { beginAtZero: true, ticks: { precision: 0 }, title: { display: true, text: 'Rota sayısı' } },
        y: { grid: { display: false } },
      },
    }),
    [],
  );

  return (
    <div className="card shadow-sm h-100">
      <div className="card-header fw-semibold">
        <i aria-hidden="true" className="bi bi-arrow-left-right me-2 text-accent" />
        Otoparklara göre yönlendirme
      </div>
      <div className="card-body">
        {has ? (
          <div className={styles.chartSm}>
            <Chart type="bar" data={data} options={options} role="img" aria-label="Otoparklara göre yönlendirme sayıları" />
          </div>
        ) : (
          <div className="small text-secondary">
            Bu aralıkta yönlendirme yok. Yol Tarifi&apos;nde en yakın otopark varışta dolu tahmin edildiğinde başka bir otoparka
            yönlendirme burada görünür.
          </div>
        )}
      </div>
    </div>
  );
}
