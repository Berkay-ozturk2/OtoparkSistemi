import { Component } from 'react';
import { Box, Map as MapIcon, RotateCcw, TriangleAlert } from 'lucide-react';
import styles from './ErrorBoundary.module.css';

const VARIANTS = {
  '3d': { Icon: Box, title: '3D görünüm açılamadı', text: 'Grafik sürücüsü veya tarayıcı bu sahneyi başlatamadı.' },
  map: { Icon: MapIcon, title: 'Kroki gösterilemedi', text: 'Harita bileşeninde beklenmeyen bir sorun oluştu.' },
  default: { Icon: TriangleAlert, title: 'Bu bölüm yüklenemedi', text: 'Beklenmeyen bir sorun oluştu.' },
};

/** Varsayılan hata kartı */
export function ErrorFallback({ variant = 'default', title, description, onRetry, children, compact = false }) {
  const v = VARIANTS[variant] || VARIANTS.default;
  const { Icon } = v;
  return (
    <div className={`${styles.card} ${compact ? styles.compact : ''}`} role="alert">
      <span className={styles.icon} aria-hidden="true">
        <Icon size={compact ? 22 : 28} strokeWidth={1.8} />
      </span>
      <div className={styles.body}>
        <h3 className={styles.title}>{title || v.title}</h3>
        <p className={styles.text}>{description || v.text} Sayfanın geri kalanı çalışmaya devam ediyor.</p>
        <div className={styles.actions}>
          {onRetry && (
            <button type="button" className="btn btn-sm btn-accent d-inline-flex align-items-center gap-2" onClick={onRetry}>
              <RotateCcw size={15} aria-hidden="true" />
              Tekrar dene
            </button>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Hata sınırı: alt ağaçtaki bir çökmenin tüm sayfayı düşürmesini engeller.
 *  fallback  : null → hiçbir şey gösterme (üst bileşen yedeğe geçer); öğe; ya da ({ error, reset }) => öğe.
 *              Verilmezse varsayılan hata kartı (variant, title, description) gösterilir.
 *  onError   : (error, info) => void — örn. 3D'den 2D'ye düş
 *  resetKeys : bu değerlerden biri değişince sınır kendini sıfırlar (örn. seçili otopark)
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
    this.reset = this.reset.bind(this);
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) console.error('[ErrorBoundary]', error, info?.componentStack);
    this.props.onError?.(error, info);
  }

  componentDidUpdate(prev) {
    if (!this.state.error) return;
    const a = prev.resetKeys || [];
    const b = this.props.resetKeys || [];
    if (a.length !== b.length || a.some((v, i) => !Object.is(v, b[i]))) this.reset();
  }

  reset() {
    this.setState({ error: null });
    this.props.onReset?.();
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const { fallback, variant, title, description, compact } = this.props;
    if (fallback === null) return null;
    if (typeof fallback === 'function') return fallback({ error, reset: this.reset });
    if (fallback !== undefined) return fallback;
    return <ErrorFallback variant={variant} title={title} description={description} compact={compact} onRetry={this.reset} />;
  }
}
