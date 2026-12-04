import { useMemo } from 'react';
import { Chart } from 'react-chartjs-2';
import { CHART_COLORS } from '../../../utils/chartSetup';
import { useTheme } from '../../../theme/theme';
import { formatPercent } from '../../../utils/format';
import { peakHour, typicalSeries } from '../utils';
import styles from './Mobility.module.css';

/**
 * Son 28 günün saatlik ortalama doluluğu: hafta içi / hafta sonu. Modelin öğrendiği günlük örüntüyü gösterir.
 * profile: [{ hour, weekday, weekend }] (oran) · lotName · isSample
 */
export default function TypicalDayChart({ profile, lotName, isSample }) {
  const { theme } = useTheme();
  // Renkler tema değişince CHART_COLORS'tan yeniden okunur
  const colors = useMemo(() => ({ ...CHART_COLORS, theme }), [theme]);
  const series = useMemo(() => typicalSeries(profile), [profile]);
  const peak = useMemo(() => peakHour(profile), [profile]);
  const hasData = series.weekday.some((v) => v !== null) || series.weekend.some((v) => v !== null);

  const data = useMemo(
    () => ({
      labels: series.labels,
      datasets: [
        {
          label: 'Hafta içi',
          data: series.weekday,
          borderColor: colors.teal,
          backgroundColor: colors.teal,
          borderWidth: 2,
          pointRadius: 2,
          tension: 0.3,
          spanGaps: true,
        },
        {
          label: 'Hafta sonu',
          data: series.weekend,
          borderColor: colors.orange,
          backgroundColor: colors.orange,
          borderWidth: 2,
          borderDash: [4, 3],
          pointRadius: 2,
          pointStyle: 'rectRot',
          tension: 0.3,
          spanGaps: true,
        },
      ],
    }),
    [series, colors],
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        tooltip: { callbacks: { label: (ctx) => `${ctx.dataset.label}: %${Math.round(ctx.parsed.y)}` } },
      },
      scales: {
        x: { grid: { display: false }, ticks: { maxTicksLimit: 12, maxRotation: 0 } },
        y: { min: 0, max: 100, ticks: { callback: (v) => `%${v}` } },
      },
    }),
    [],
  );

  return (
    <div className="card shadow-sm h-100">
      <div className="card-header d-flex align-items-center gap-2">
        <span className="fw-semibold">
          <i aria-hidden="true" className="bi bi-calendar-week me-2 text-accent" />
          Tipik gün
        </span>
        {lotName && <span className="small text-secondary text-truncate">{lotName}</span>}
        {isSample && <span className="badge text-bg-warning ms-auto">örnek veri</span>}
      </div>
      <div className="card-body">
        {hasData ? (
          <>
            <div className={styles.chartSm}>
              <Chart type="line" data={data} options={options} role="img" aria-label="Saatlere göre ortalama doluluk" />
            </div>
            {peak && (
              <div className="small text-secondary mt-2">
                Hafta içi en yoğun saat <strong>{String(peak.hour).padStart(2, '0')}:00</strong> (ort. {formatPercent(peak.rate)}).
                Bu saatlerde yola çıkmadan önce tahmine bakmak işe yarar.
              </div>
            )}
          </>
        ) : (
          <div className="small text-secondary">Henüz yeterli gözlem yok (doluluk 15 dakikada bir kaydedilir).</div>
        )}
      </div>
    </div>
  );
}
