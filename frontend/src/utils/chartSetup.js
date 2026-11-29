// Chart.js bileşen kaydı (bir kez içe aktarılması yeterlidir)
import {
  Chart as ChartJS,
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  Filler,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js';
import { THEME_EVENT, cssToken } from '../theme/theme';

ChartJS.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  Filler,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
);

ChartJS.defaults.font.family = "'Inter Variable', 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif";
ChartJS.defaults.plugins.legend.labels.usePointStyle = true;
ChartJS.defaults.maintainAspectRatio = false;

// Renkler theme/tokens.css'ten okunur; tema değişince yerinde güncellenir.
// Palet: ana seri Powder Blue (--ap-chart-1), ikinci seri --ap-chart-2, tepe/alarm Poppy Red,
// tooltip Raven Black. (Eski anahtar adları korunur: navy = ana seri, teal = ikinci seri.)
export const CHART_COLORS = {};

function withAlpha(rgbList, a) {
  return `rgba(${rgbList}, ${a})`;
}

export function refreshChartColors() {
  const primary = cssToken('--ap-chart-1', '#b6dff5');
  const secondary = cssToken('--ap-chart-2', '#4f8fbf');
  const primaryRgb = cssToken('--ap-chart-1-rgb', '182, 223, 245');
  const alarm = cssToken('--ap-poppy', '#e0091f');
  Object.assign(CHART_COLORS, {
    navy: primary,
    teal: secondary,
    tealSoft: withAlpha(primaryRgb, 0.16),
    navySoft: withAlpha(primaryRgb, 0.75),
    navyFaint: withAlpha(primaryRgb, 0.12),
    orange: cssToken('--ap-warning-fill', '#f59e0b'),
    red: alarm,
    green: cssToken('--ap-slot-free', '#10b981'),
    slate: cssToken('--ap-text-subtle', '#6b7885'),
    palette: [primary, secondary, cssToken('--ap-warning-fill', '#f59e0b'), cssToken('--ap-slot-free', '#10b981'), alarm, cssToken('--ap-text-subtle', '#6b7885')],
  });
  ChartJS.defaults.color = cssToken('--ap-text-muted', '#9aa8b6');
  ChartJS.defaults.borderColor = cssToken('--ap-border', 'rgba(182, 223, 245, 0.12)');
  ChartJS.defaults.scale.grid.color = ChartJS.defaults.borderColor;
  ChartJS.defaults.scale.ticks.color = ChartJS.defaults.color;
  // Tooltip: Raven Black kart, ince Powder Blue kenar
  const tip = ChartJS.defaults.plugins.tooltip;
  tip.backgroundColor = cssToken('--ap-chart-tooltip', 'rgba(8, 4, 2, 0.92)');
  tip.titleColor = cssToken('--ap-chart-tooltip-text', '#f7fafc');
  tip.bodyColor = cssToken('--ap-chart-tooltip-text', '#f7fafc');
  tip.borderColor = `rgba(${cssToken('--ap-powder-rgb', '182, 223, 245')}, 0.28)`;
  tip.borderWidth = 1;
}

refreshChartColors();
if (typeof window !== 'undefined') {
  window.addEventListener(THEME_EVENT, () => {
    refreshChartColors();
    Object.values(ChartJS.instances || {}).forEach((chart) => {
      chart.options.color = ChartJS.defaults.color;
      chart.options.borderColor = ChartJS.defaults.borderColor;
      // Eksen renkleri grafik oluşturulurken sabitlenir: elle tazele
      Object.values(chart.options.scales || {}).forEach((scale) => {
        if (scale.grid) scale.grid.color = ChartJS.defaults.borderColor;
        if (scale.ticks) scale.ticks.color = ChartJS.defaults.color;
        if (scale.border) scale.border.color = ChartJS.defaults.borderColor;
      });
      if (chart.options.plugins?.legend?.labels) chart.options.plugins.legend.labels.color = ChartJS.defaults.color;
      if (chart.options.plugins?.tooltip) Object.assign(chart.options.plugins.tooltip, {
        backgroundColor: ChartJS.defaults.plugins.tooltip.backgroundColor,
        titleColor: ChartJS.defaults.plugins.tooltip.titleColor,
        bodyColor: ChartJS.defaults.plugins.tooltip.bodyColor,
        borderColor: ChartJS.defaults.plugins.tooltip.borderColor,
      });
      chart.update('none');
    });
  });
}

export default ChartJS;
