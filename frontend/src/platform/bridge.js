// Platform soyutlama katmanı (Web ↔ Masaüstü).
//
// Uygulama kodu sunucu adresi, oturum token'ı, bildirim ve uyarı sesi için doğrudan localStorage /
// window / sound.js'e değil buraya başvurur. Varsayılan uygulama web'dir; masaüstü kabuğu
// (src/platform/desktopAdapter.js) registerDesktopAdapter() ile kendi uygulamasını enjekte eder.
// Adaptörün sağlamadığı her işlev web uygulamasına düşer.
//
// ÖNEMLİ: getServerConfig() ve secureStorage.* eşzamanlıdır (fetch başlığı, AuthContext'in ilk
// durumu bunlara eşzamanlı ihtiyaç duyar). Masaüstü tarafı değerleri eşzamansız bir kaynaktan
// (ör. WebView2 mesajı) alıyorsa, adaptörü kaydetmeden önce önbelleğe almalıdır.

import { isSoundOn, playAlert } from '../utils/sound';

/** Derleme hedefi: 'web' (varsayılan) | 'desktop' — VITE_APP_TARGET ile seçilir */
export const APP_TARGET = import.meta.env.VITE_APP_TARGET === 'desktop' ? 'desktop' : 'web';

export const TOKEN_KEY = 'akillipark_token';
export const SERVER_CONFIG_KEY = 'akillipark_server_config';

/** setServerConfig() sonrası window üzerinde yayınlanır: detail = { apiUrl, visionUrl } */
export const SERVER_CONFIG_EVENT = 'akillipark:server-config';

let adapter = null;
let webNotifier = null;

// ---------------------------------------------------------------------------------------------
// Ortam

/** Masaüstü kabuğunda mı çalışıyoruz? (adaptör kayıtlıysa ya da masaüstü derlemesiyse) */
export function isDesktop() {
  return adapter !== null || APP_TARGET === 'desktop';
}

/**
 * Masaüstü adaptörünü kaydeder. Adaptörün tüm alanları isteğe bağlıdır; verilmeyenler web
 * uygulamasına düşer. Kayıttan sonra sunucu adresi değişmiş olabileceği için olay yayınlanır.
 * @returns {() => void} kaydı geri alan fonksiyon (testler için)
 */
export function registerDesktopAdapter(next) {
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
export function getDesktopAdapter() {
  return adapter;
}

// ---------------------------------------------------------------------------------------------
// Sunucu adresi

const trimSlash = (s) =>
  String(s ?? '')
    .trim()
    .replace(/\/+$/, '');

function normalizeConfig(cfg) {
  return {
    apiUrl: trimSlash(cfg?.apiUrl),
    visionUrl: trimSlash(cfg?.visionUrl) || '/vision',
  };
}

function envConfig() {
  return normalizeConfig({
    apiUrl: import.meta.env.VITE_API_URL || '',
    visionUrl: import.meta.env.VITE_VISION_URL || '/vision',
  });
}

function storedConfig() {
  try {
    const raw = localStorage.getItem(SERVER_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

/**
 * Etkin sunucu adresleri. Öncelik: masaüstü adaptörü → localStorage geçersiz kılması → .env.
 * Boş alanlar bir alttaki kaynaktan tamamlanır.
 * @returns {{ apiUrl: string, visionUrl: string }}  sonda '/' yok; apiUrl '' ise aynı köken (Vite proxy)
 */
export function getServerConfig() {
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
export function setServerConfig(cfg) {
  if (adapter && typeof adapter.setServerConfig === 'function') {
    try {
      adapter.setServerConfig(cfg ? normalizeConfig(cfg) : null);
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

/** Sunucu adresi değişimini dinler. @returns {() => void} aboneliği kaldırır */
export function subscribeServerConfig(fn) {
  const handler = (e) => fn(e.detail);
  window.addEventListener(SERVER_CONFIG_EVENT, handler);
  return () => window.removeEventListener(SERVER_CONFIG_EVENT, handler);
}

function emitConfigChange() {
  try {
    window.dispatchEvent(new CustomEvent(SERVER_CONFIG_EVENT, { detail: getServerConfig() }));
  } catch {
    // SSR / test ortamı
  }
}

// ---------------------------------------------------------------------------------------------
// Token saklama

const webTokenStore = {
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

function tokenStore() {
  return adapter?.secureStorage || webTokenStore;
}

/** JWT saklama: web'de localStorage (mevcut anahtar), masaüstünde adaptörün güvenli deposu */
export const secureStorage = {
  /** @returns {string|null} */
  getToken() {
    try {
      return tokenStore().getToken() || null;
    } catch {
      return null;
    }
  },
  /** @param {string} token */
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

const LEVEL_TO_TOAST = { success: 'success', info: 'info', warning: 'warning', error: 'danger', danger: 'danger' };

/**
 * ToastProvider kendini buraya kaydeder; web'de notify() bu toast'ı kullanır.
 * @param {(message: string, variant: string) => void} fn
 */
export function setWebNotifier(fn) {
  webNotifier = fn;
  return () => {
    if (webNotifier === fn) webNotifier = null;
  };
}

/**
 * Kullanıcı bildirimi.
 * Masaüstü: adaptör.notify (yerel bildirim). Web: uygulama içi toast; sekme arka plandaysa ve
 * kullanıcı daha önce izin verdiyse tarayıcı Notification'ı da gösterilir (izin istenmez).
 * @param {{ title?: string, body?: string, level?: 'info'|'success'|'warning'|'error' }} msg
 */
export function notify({ title = '', body = '', level = 'info' } = {}) {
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
 * @param {'Allowed'|'Denied'|'PendingReview'|'Violation'} type
 * @param {{ force?: boolean }} [opts]
 */
export function playAlertSound(type, opts = {}) {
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

const EXPORT_MIME = { csv: 'text/csv;charset=utf-8', pdf: 'application/pdf' };

/** Blob | ArrayBuffer | TypedArray | string → Uint8Array */
async function toBytes(data) {
  if (data instanceof Uint8Array) return data;
  if (data instanceof ArrayBuffer) return new Uint8Array(data);
  if (ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  if (typeof data === 'string') return new TextEncoder().encode(data);
  if (data && typeof data.arrayBuffer === 'function') return new Uint8Array(await data.arrayBuffer());
  throw new TypeError('saveFile: desteklenmeyen içerik.');
}

function browserDownload(fileName, data, mime) {
  const blob = typeof Blob !== 'undefined' && data instanceof Blob ? data : new Blob([data], { type: mime });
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
 * Web: tarayıcı indirmesi.
 * @param {string} fileName  önerilen ad, ör. "gelir-raporu.pdf"
 * @param {Blob|ArrayBuffer|Uint8Array|string} data
 * @param {{ kind: 'csv'|'pdf' }} opts
 * @returns {Promise<{ status: 'saved'|'cancelled'|'downloaded' }>}  hata olursa reddedilir
 */
export async function saveFile(fileName, data, { kind } = {}) {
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
export function canPrintReceipt() {
  return typeof adapter?.printReceipt === 'function';
}

/**
 * Fiş yazdırır. Web'de kullanılamaz (düğme gizlenmelidir).
 * @param {{ title: string, lines: string[] }} receipt
 * @returns {Promise<{ status: 'mock' | 'prepared' }>}
 */
export async function printReceipt(receipt) {
  if (!canPrintReceipt()) throw new Error('Fiş yazdırma yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.printReceipt({ title: receipt.title, lines: receipt.lines });
}

/** Bariyer köprüsü var mı? (yalnızca masaüstü) */
export function canControlGate() {
  return typeof adapter?.openGate === 'function' && typeof adapter?.getGateStatus === 'function';
}

/** Bariyer kimliği: Rust tarafı yalnızca harf, rakam, "-" ve "_" kabul eder (en çok 32) */
export function gateId(lotCode, gate) {
  const lot = String(lotCode || 'GENEL').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 20) || 'GENEL';
  return `${lot}-${gate === 'Exit' ? 'cikis' : 'giris'}`;
}

/**
 * Bariyeri açar (masaüstü). @returns {Promise<'mockOpen'|'mockClosed'|'unknown'>}
 * @param {string} id  gateId() ile üretilmiş kimlik
 */
export async function openGate(id, durationMs = 5000) {
  if (!canControlGate()) throw new Error('Bariyer kontrolü yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.openGate(id, durationMs);
}

/** Bariyer durumu (masaüstü). @returns {Promise<'mockOpen'|'mockClosed'|'unknown'>} */
export async function getGateStatus(id) {
  if (!canControlGate()) throw new Error('Bariyer kontrolü yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.getGateStatus(id);
}

/** Sunucu sağlık kontrolü köprüsü var mı? (yalnızca masaüstü) */
export function canCheckServerHealth() {
  return typeof adapter?.checkServerHealth === 'function';
}

/**
 * Verilen adreslere ulaşılabiliyor mu? (masaüstü; istek Rust tarafından atılır, CORS'a takılmaz)
 * @param {{ apiUrl?: string, visionUrl?: string }} candidate
 * @returns {Promise<{ apiOk: boolean, visionOk: boolean }>}
 */
export async function checkServerHealth(candidate) {
  if (!canCheckServerHealth()) throw new Error('Sağlık kontrolü yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.checkServerHealth(candidate);
}

// ---------------------------------------------------------------------------------------------
// Kayıtlı hızlı giriş (yalnızca masaüstü; parola işletim sistemi deposunda, WebView'e dönmez)

/** Kayıtlı hızlı giriş kullanılabilir mi? (web'de her zaman false) */
export function canQuickLogin() {
  const q = adapter?.quickLogin;
  return !!q && ['list', 'signIn', 'remember', 'forget'].every((k) => typeof q[k] === 'function');
}

function quickLoginApi() {
  if (!canQuickLogin()) throw new Error('Kayıtlı hızlı giriş yalnızca masaüstü uygulamasında kullanılabilir.');
  return adapter.quickLogin;
}

/** Etkin sunucu için kayıtlı e-postalar. @returns {Promise<string[]>} */
export async function quickLoginList() {
  const list = await quickLoginApi().list();
  return Array.isArray(list) ? list.filter((e) => typeof e === 'string') : [];
}

/**
 * Kayıtlı parolayla giriş (isteği masaüstü kabuğu atar).
 * @returns {Promise<{ status: 'signedIn', session: { token: string, user: object }, saved: boolean } | { status: 'invalidCredentials' }>}
 */
export async function quickLoginSignIn(email) {
  return quickLoginApi().signIn(email);
}

/** Parolayla giriş yapar; başarılı personel girişinde parolayı kaydeder. Dönüş: quickLoginSignIn ile aynı. */
export async function quickLoginRemember(email, password) {
  return quickLoginApi().remember(email, password);
}

/** Kaydı siler */
export async function quickLoginForget(email) {
  return quickLoginApi().forget(email);
}

// ---------------------------------------------------------------------------------------------
// Açılış

// desktopAdapter.js isteğe bağlıdır: dosya yoksa glob boş döner ve derleme yine geçer.
const desktopModules = import.meta.glob('./desktopAdapter.js');

/**
 * Masaüstü derlemesinde adaptörü yükleyip kaydeder; web'de hemen çözülür.
 * desktopAdapter.js varsayılan dışa aktarımı: adaptör nesnesi ya da onu (eşzamansız) döndüren
 * fabrika. Modül kendisi registerDesktopAdapter() çağırırsa dışa aktarım gerekmez.
 */
export async function initPlatform() {
  if (APP_TARGET !== 'desktop') return;
  const load = desktopModules['./desktopAdapter.js'];
  if (!load) {
    console.warn(
      '[platform] VITE_APP_TARGET=desktop ama src/platform/desktopAdapter.js yok; web uygulaması kullanılıyor.',
    );
    return;
  }
  try {
    const mod = await load();
    let exported = mod.default;
    if (typeof exported === 'function') exported = await exported();
    if (exported && typeof exported === 'object' && adapter !== exported) registerDesktopAdapter(exported);
  } catch (err) {
    console.error('[platform] Masaüstü adaptörü yüklenemedi; web uygulaması kullanılıyor.', err);
  }
}
