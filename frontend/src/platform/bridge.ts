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

export type ExportKind = 'csv' | 'pdf';
export type SaveFileData = Blob | ArrayBuffer | ArrayBufferView | string;
export type SaveFileStatus = 'saved' | 'cancelled' | 'downloaded';

/** Fiş içeriği (Rust ReceiptPayload: başlık + en çok 80 satır, satır başına en çok 240 bayt) */
export interface ReceiptPayload {
  title: string;
  lines: string[];
}

export type PrintResult = { status: 'mock' } | { status: 'prepared'; bytes: number[] };

/** Rust GateStatus */
export type GateStatus = 'mockOpen' | 'mockClosed' | 'unknown';

export interface ServerHealth {
  apiOk: boolean;
  visionOk: boolean;
}

/** Kayıtlı hızlı giriş sonucu (Rust QuickLoginOutcome) */
export type QuickLoginOutcome =
  | { status: 'signedIn'; session: { token: string; user: Record<string, unknown> }; saved: boolean }
  | { status: 'invalidCredentials' };

export interface QuickLoginBridge {
  list(): Promise<string[]>;
  signIn(email: string): Promise<QuickLoginOutcome>;
  remember(email: string, password: string): Promise<QuickLoginOutcome>;
  forget(email: string): Promise<void>;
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
  /** Rapor dışa aktarma: yerel kaydetme penceresi + yazma (Rust save_export_file) */
  saveFile?(file: { fileName: string; kind: ExportKind; bytes: Uint8Array }): Promise<{ status?: string } | null | undefined>;
  /** Fiş yazıcı (Rust print_receipt) */
  printReceipt?(receipt: ReceiptPayload): Promise<PrintResult>;
  /** Bariyer (Rust open_gate / get_gate_status) */
  openGate?(gateId: string, durationMs: number): Promise<GateStatus>;
  getGateStatus?(gateId: string): Promise<GateStatus>;
  /** Sunucu adreslerinin sağlık kontrolü (Rust check_server_health) */
  checkServerHealth?(candidate?: ServerConfigInput): Promise<ServerHealth>;
  /** Kayıtlı hızlı giriş (Rust quick_login_*); parola WebView'e dönmez */
  quickLogin?: QuickLoginBridge;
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
// Dosya kaydetme (rapor dışa aktarma)

const EXPORT_MIME: Record<ExportKind, string> = { csv: 'text/csv;charset=utf-8', pdf: 'application/pdf' };

/** Blob | ArrayBuffer | TypedArray | string → Uint8Array */
async function toBytes(data: SaveFileData): Promise<Uint8Array> {
  if (data instanceof Uint8Array) return data;
  if (data instanceof ArrayBuffer) return new Uint8Array(data);
  if (ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  if (typeof data === 'string') return new TextEncoder().encode(data);
  if (data && typeof (data as Blob).arrayBuffer === 'function') return new Uint8Array(await (data as Blob).arrayBuffer());
  throw new TypeError('saveFile: desteklenmeyen içerik.');
}

function browserDownload(fileName: string, data: SaveFileData, mime: string): void {
  const blob = typeof Blob !== 'undefined' && data instanceof Blob ? data : new Blob([data as BlobPart], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Dışa aktarılan dosyayı kaydeder.
 * Masaüstü: yerel kaydetme penceresi (Rust `save_export_file`); hedef yolu kullanıcı seçer.
 * Web: tarayıcı indirmesi. Hata olursa reddedilir.
 */
export async function saveFile(
  fileName: string,
  data: SaveFileData,
  { kind }: { kind?: ExportKind } = {},
): Promise<{ status: SaveFileStatus }> {
  if (kind !== 'csv' && kind !== 'pdf') throw new TypeError('saveFile: kind "csv" ya da "pdf" olmalı.');
  if (adapter && typeof adapter.saveFile === 'function') {
    const bytes = await toBytes(data);
    const result = await adapter.saveFile({ fileName, kind, bytes });
    return { status: result?.status === 'saved' ? 'saved' : 'cancelled' };
  }
  browserDownload(fileName, data, EXPORT_MIME[kind]);
  return { status: 'downloaded' };
}

// ---------------------------------------------------------------------------------------------
// Masaüstü donanımı (bariyer, fiş yazıcı) ve sunucu sağlık kontrolü — web'de yoktur

/** Fiş yazıcı köprüsü var mı? (yalnızca masaüstü) */
export function canPrintReceipt(): boolean {
  return typeof adapter?.printReceipt === 'function';
}

/** Fiş yazdırır. Web'de kullanılamaz (düğme gizlenmelidir). */
export async function printReceipt(receipt: ReceiptPayload): Promise<PrintResult> {
  if (!adapter?.printReceipt) throw new Error('Fiş yazdırma yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.printReceipt({ title: receipt.title, lines: receipt.lines });
}

/** Bariyer köprüsü var mı? (yalnızca masaüstü) */
export function canControlGate(): boolean {
  return typeof adapter?.openGate === 'function' && typeof adapter?.getGateStatus === 'function';
}

/** Bariyer kimliği: Rust tarafı yalnızca harf, rakam, "-" ve "_" kabul eder (en çok 32) */
export function gateId(lotCode: string | null | undefined, gate: 'Entry' | 'Exit'): string {
  const lot = String(lotCode || 'GENEL').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20) || 'GENEL';
  return `${lot}-${gate === 'Exit' ? 'cikis' : 'giris'}`;
}

/** Bariyeri açar (masaüstü). */
export async function openGate(id: string, durationMs = 5000): Promise<GateStatus> {
  if (!adapter?.openGate) throw new Error('Bariyer kontrolü yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.openGate(id, durationMs);
}

/** Bariyer durumu (masaüstü). */
export async function getGateStatus(id: string): Promise<GateStatus> {
  if (!adapter?.getGateStatus) throw new Error('Bariyer kontrolü yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.getGateStatus(id);
}

/** Sunucu sağlık kontrolü köprüsü var mı? (yalnızca masaüstü) */
export function canCheckServerHealth(): boolean {
  return typeof adapter?.checkServerHealth === 'function';
}

/** Verilen adreslere ulaşılabiliyor mu? (masaüstü; istek Rust tarafından atılır, CORS'a takılmaz) */
export async function checkServerHealth(candidate: ServerConfigInput): Promise<ServerHealth> {
  if (!adapter?.checkServerHealth) throw new Error('Sağlık kontrolü yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.checkServerHealth(candidate);
}

// ---------------------------------------------------------------------------------------------
// Kayıtlı hızlı giriş (yalnızca masaüstü; parola işletim sistemi deposunda, WebView'e dönmez)

/** Kayıtlı hızlı giriş kullanılabilir mi? (web'de her zaman false) */
export function canQuickLogin(): boolean {
  const q = adapter?.quickLogin;
  return !!q && (['list', 'signIn', 'remember', 'forget'] as const).every((k) => typeof q[k] === 'function');
}

function quickLoginApi(): QuickLoginBridge {
  if (!adapter?.quickLogin || !canQuickLogin()) {
    throw new Error('Kayıtlı hızlı giriş yalnızca masaüstü uygulamasında kullanılabilir.');
  }
  return adapter.quickLogin;
}

/** Etkin sunucu için kayıtlı e-postalar. */
export async function quickLoginList(): Promise<string[]> {
  const list = await quickLoginApi().list();
  return Array.isArray(list) ? list.filter((e): e is string => typeof e === 'string') : [];
}

/** Kayıtlı parolayla giriş (isteği masaüstü kabuğu atar). */
export async function quickLoginSignIn(email: string): Promise<QuickLoginOutcome> {
  return quickLoginApi().signIn(email);
}

/** Parolayla giriş yapar; başarılı personel girişinde parolayı kaydeder. */
export async function quickLoginRemember(email: string, password: string): Promise<QuickLoginOutcome> {
  return quickLoginApi().remember(email, password);
}

/** Kaydı siler */
export async function quickLoginForget(email: string): Promise<void> {
  return quickLoginApi().forget(email);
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
