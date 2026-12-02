// Platform soyutlama katmanı (Web ↔ Masaüstü).
//
// Uygulama kodu sunucu adresi, oturum token'ı, bildirim ve uyarı sesi için doğrudan localStorage /
// window / sound.js'e değil buraya başvurur. Varsayılan uygulama web'dir; masaüstü kabuğu
// (src/platform/desktopAdapter.js|ts) registerDesktopAdapter() ile kendi uygulamasını enjekte eder.
// Adaptörün sağlamadığı her işlev web uygulamasına düşer.
//
// ÖNEMLİ: getServerConfig() ve secureStorage.* eşzamanlıdır (fetch başlığı, AuthContext'in ilk
// durumu bunlara eşzamanlı ihtiyaç duyar). Masaüstü tarafı değerleri eşzamansız bir kaynaktan
// (ör. WebView2 mesajı) alıyorsa, adaptörü kaydetmeden önce önbelleğe almalıdır.

import { isSoundOn, playAlert } from '../utils/sound';

// ---------------------------------------------------------------------------------------------
// Sözleşme tipleri

export type AppTarget = 'web' | 'desktop';

/** Sunucu adresleri: sonda '/' yok; apiUrl '' ise aynı köken (Vite proxy) */
export interface ServerConfig {
  apiUrl: string;
  visionUrl: string;
}

/** Kısmi sunucu adresi (boş/eksik alanlar alttaki kaynaktan tamamlanır) */
export type ServerConfigInput = Partial<Record<keyof ServerConfig, string | null>>;

export type NotifyLevel = 'info' | 'success' | 'warning' | 'error';

export interface NotifyMessage {
  title?: string;
  body?: string;
  level?: NotifyLevel;
}

export type AlertSoundType = 'Allowed' | 'Denied' | 'PendingReview' | 'Violation';

/** JWT deposu (eşzamanlı) */
export interface TokenStore {
  getToken(): string | null;
  setToken(token: string): void;
  clearToken(): void;
}

/**
 * Masaüstü kabuğunun (src/platform/desktopAdapter) sağladığı uygulama. Tüm alanlar isteğe bağlıdır;
 * verilmeyenler web uygulamasına düşer.
 */
export interface DesktopPlatformAdapter {
  /** Eşzamanlı. null → localStorage / .env değerleri kullanılır */
  getServerConfig?(): ServerConfigInput | null;
  /** null → geçersiz kılmayı sil */
  setServerConfig?(cfg: ServerConfig | null): void | Promise<void>;
  /** Eşzamanlı token deposu (ör. önceden önbelleğe alınmış DPAPI / Credential Manager değeri) */
  secureStorage?: TokenStore;
  notify?(msg: Required<NotifyMessage>): void;
  /** Ses ayarı kapalıysa bridge bunu hiç çağırmaz */
  playAlertSound?(type: AlertSoundType): void;
}

/**
 * desktopAdapter modülünün varsayılan dışa aktarımı: adaptör nesnesi ya da onu (eşzamansız) döndüren
 * fabrika. Modül kendisi registerDesktopAdapter() çağırırsa dışa aktarım gerekmez.
 */
export type DesktopAdapterModule = {
  default?: DesktopPlatformAdapter | (() => DesktopPlatformAdapter | Promise<DesktopPlatformAdapter>);
};

type WebNotifier = (message: string, variant: string) => unknown;

// ---------------------------------------------------------------------------------------------
// Sabitler ve durum

/** Derleme hedefi: 'web' (varsayılan) | 'desktop' — VITE_APP_TARGET ile seçilir */
export const APP_TARGET: AppTarget = import.meta.env.VITE_APP_TARGET === 'desktop' ? 'desktop' : 'web';

export const TOKEN_KEY = 'akillipark_token';
export const SERVER_CONFIG_KEY = 'akillipark_server_config';

/** setServerConfig() sonrası window üzerinde yayınlanır: detail = ServerConfig */
export const SERVER_CONFIG_EVENT = 'akillipark:server-config';

let adapter: DesktopPlatformAdapter | null = null;
let webNotifier: WebNotifier | null = null;

// ---------------------------------------------------------------------------------------------
// Ortam

/** Masaüstü kabuğunda mı çalışıyoruz? (adaptör kayıtlıysa ya da masaüstü derlemesiyse) */
export function isDesktop(): boolean {
  return adapter !== null || APP_TARGET === 'desktop';
}

/**
 * Masaüstü adaptörünü kaydeder. Adaptörün tüm alanları isteğe bağlıdır; verilmeyenler web
 * uygulamasına düşer. Kayıttan sonra sunucu adresi değişmiş olabileceği için olay yayınlanır.
 * @returns kaydı geri alan fonksiyon (testler için)
 */
export function registerDesktopAdapter(next: DesktopPlatformAdapter): () => void {
  if (!next || typeof next !== 'object') throw new TypeError('registerDesktopAdapter: adaptör nesnesi bekleniyor.');
  adapter = next;
  emitConfigChange();
  return () => {
    if (adapter === next) {
      adapter = null;
      emitConfigChange();
    }
  };
}

/** Kayıtlı adaptör (yoksa null). Yalnızca tanılama için. */
export function getDesktopAdapter(): DesktopPlatformAdapter | null {
  return adapter;
}

// ---------------------------------------------------------------------------------------------
// Sunucu adresi

const trimSlash = (s: unknown): string =>
  String(s ?? '')
    .trim()
    .replace(/\/+$/, '');

function normalizeConfig(cfg: ServerConfigInput | null | undefined): ServerConfig {
  return {
    apiUrl: trimSlash(cfg?.apiUrl),
    visionUrl: trimSlash(cfg?.visionUrl) || '/vision',
  };
}

function envConfig(): ServerConfig {
  return normalizeConfig({
    apiUrl: import.meta.env.VITE_API_URL || '',
    visionUrl: import.meta.env.VITE_VISION_URL || '/vision',
  });
}

function storedConfig(): ServerConfigInput | null {
  try {
    const raw = localStorage.getItem(SERVER_CONFIG_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ServerConfigInput) : null;
  } catch {
    return null;
  }
}

/**
 * Etkin sunucu adresleri. Öncelik: masaüstü adaptörü → localStorage geçersiz kılması → .env.
 * Boş alanlar bir alttaki kaynaktan tamamlanır.
 */
export function getServerConfig(): ServerConfig {
  const base = envConfig();
  let override = storedConfig();
  if (adapter && typeof adapter.getServerConfig === 'function') {
    try {
      override = adapter.getServerConfig() || override;
    } catch (err) {
      console.error('[platform] getServerConfig adaptörde hata', err);
    }
  }
  if (!override) return base;
  return normalizeConfig({
    apiUrl: override.apiUrl ?? base.apiUrl,
    visionUrl: override.visionUrl || base.visionUrl,
  });
}

/**
 * Sunucu adreslerini değiştirir. Web'de localStorage'a yazar; masaüstünde adaptöre iletir.
 * null/undefined geçilirse geçersiz kılma silinir (.env değerlerine dönülür).
 */
export function setServerConfig(cfg?: ServerConfigInput | null): void {
  if (adapter && typeof adapter.setServerConfig === 'function') {
    try {
      void adapter.setServerConfig(cfg ? normalizeConfig(cfg) : null);
    } catch (err) {
      console.error('[platform] setServerConfig adaptörde hata', err);
    }
  } else {
    try {
      if (cfg) localStorage.setItem(SERVER_CONFIG_KEY, JSON.stringify(normalizeConfig(cfg)));
      else localStorage.removeItem(SERVER_CONFIG_KEY);
    } catch {
      // depolama kapalı olabilir
    }
  }
  emitConfigChange();
}

/** Sunucu adresi değişimini dinler. @returns aboneliği kaldıran fonksiyon */
export function subscribeServerConfig(fn: (cfg: ServerConfig) => void): () => void {
  const handler = (e: Event) => fn((e as CustomEvent<ServerConfig>).detail);
  window.addEventListener(SERVER_CONFIG_EVENT, handler);
  return () => window.removeEventListener(SERVER_CONFIG_EVENT, handler);
}

function emitConfigChange(): void {
  try {
    window.dispatchEvent(new CustomEvent<ServerConfig>(SERVER_CONFIG_EVENT, { detail: getServerConfig() }));
  } catch {
    // SSR / test ortamı
  }
}

// ---------------------------------------------------------------------------------------------
// Token saklama

const webTokenStore: TokenStore = {
  getToken() {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  setToken(token) {
    try {
      localStorage.setItem(TOKEN_KEY, token);
    } catch {
      // depolama kapalı olabilir
    }
  },
  clearToken() {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      // yok say
    }
  },
};

function tokenStore(): TokenStore {
  return adapter?.secureStorage || webTokenStore;
}

/** JWT saklama: web'de localStorage (mevcut anahtar), masaüstünde adaptörün güvenli deposu */
export const secureStorage: TokenStore = {
  getToken() {
    try {
      return tokenStore().getToken() || null;
    } catch {
      return null;
    }
  },
  setToken(token) {
    if (!token) return secureStorage.clearToken();
    try {
      tokenStore().setToken(token);
    } catch (err) {
      console.error('[platform] setToken hata', err);
    }
  },
  clearToken() {
    try {
      tokenStore().clearToken();
    } catch (err) {
      console.error('[platform] clearToken hata', err);
    }
  },
};

// ---------------------------------------------------------------------------------------------
// Bildirim

const LEVEL_TO_TOAST: Record<string, string> = {
  success: 'success',
  info: 'info',
  warning: 'warning',
  error: 'danger',
  danger: 'danger',
};

/** ToastProvider kendini buraya kaydeder; web'de notify() bu toast'ı kullanır. */
export function setWebNotifier(fn: WebNotifier): () => void {
  webNotifier = fn;
  return () => {
    if (webNotifier === fn) webNotifier = null;
  };
}

/**
 * Kullanıcı bildirimi.
 * Masaüstü: adaptör.notify (yerel bildirim). Web: uygulama içi toast; sekme arka plandaysa ve
 * kullanıcı daha önce izin verdiyse tarayıcı Notification'ı da gösterilir (izin istenmez).
 */
export function notify({ title = '', body = '', level = 'info' }: NotifyMessage = {}): void {
  if (adapter && typeof adapter.notify === 'function') {
    try {
      adapter.notify({ title, body, level });
      return;
    } catch (err) {
      console.error('[platform] notify adaptörde hata', err);
    }
  }
  const message = [title, body].filter(Boolean).join(' — ');
  if (webNotifier && message) webNotifier(message, LEVEL_TO_TOAST[level] || 'info');
  try {
    if (
      typeof document !== 'undefined' &&
      document.hidden &&
      typeof Notification !== 'undefined' &&
      Notification.permission === 'granted'
    ) {
      new Notification(title || 'SharkPark', { body });
    }
  } catch {
    // Notification desteklenmiyor
  }
}

// ---------------------------------------------------------------------------------------------
// Uyarı sesi

/**
 * Uyarı sesi. Kullanıcının ses ayarına (utils/sound.js) uyar; force=true ayarı yok sayar.
 * Masaüstü adaptörü playAlertSound sağlıyorsa ona delege edilir, yoksa WebAudio tonu çalınır.
 */
export function playAlertSound(type: AlertSoundType, opts: { force?: boolean } = {}): void {
  if (adapter && typeof adapter.playAlertSound === 'function') {
    if (!opts.force && !isSoundOn()) return;
    try {
      adapter.playAlertSound(type);
      return;
    } catch (err) {
      console.error('[platform] playAlertSound adaptörde hata', err);
    }
  }
  playAlert(type, opts);
}

// ---------------------------------------------------------------------------------------------
// Açılış

// desktopAdapter isteğe bağlıdır (.js ya da .ts): dosya yoksa glob boş döner ve derleme yine geçer.
const desktopModules = import.meta.glob<DesktopAdapterModule>(['./desktopAdapter.js', './desktopAdapter.ts']);

/** Masaüstü derlemesinde adaptörü yükleyip kaydeder; web'de hemen çözülür. */
export async function initPlatform(): Promise<void> {
  if (APP_TARGET !== 'desktop') return;
  const load = desktopModules['./desktopAdapter.ts'] || desktopModules['./desktopAdapter.js'];
  if (!load) {
    console.warn(
      '[platform] VITE_APP_TARGET=desktop ama src/platform/desktopAdapter.(js|ts) yok; web uygulaması kullanılıyor.',
    );
    return;
  }
  try {
    const mod = await load();
    const exported = typeof mod.default === 'function' ? await mod.default() : mod.default;
    if (exported && typeof exported === 'object' && adapter !== exported) registerDesktopAdapter(exported);
  } catch (err) {
    console.error('[platform] Masaüstü adaptörü yüklenemedi; web uygulaması kullanılıyor.', err);
  }
}
