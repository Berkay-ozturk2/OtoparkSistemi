// Ortak fetch sarmalayıcısı.
// - JWT'yi Authorization başlığına ekler
// - Hata yanıtlarındaki { message } alanını ApiError olarak fırlatır
// - 401 yanıtında (token gönderilmişse) oturumu kapatır
// - Ağ hatasında "Sunucuya ulaşılamıyor" durumunu tüm uygulamaya duyurur

import { getServerConfig, secureStorage, subscribeServerConfig, TOKEN_KEY } from '../platform/bridge';

// Sunucu adresleri platform katmanından gelir (masaüstü adaptörü → localStorage → .env).
// `let` dışa aktarımı canlı bağlamadır: adres değişince içe aktaran modüller yeni değeri görür.
export let API_URL: string = getServerConfig().apiUrl;
export let VISION_URL: string = getServerConfig().visionUrl;

try {
  subscribeServerConfig((cfg) => {
    const next = cfg || getServerConfig();
    API_URL = next.apiUrl;
    VISION_URL = next.visionUrl;
  });
} catch {
  // SSR / test ortamı
}

export { TOKEN_KEY };
export const USER_KEY = 'akillipark_user';

/** Hangi sunucuya yapılan istek: banner ve tazeleme olayları kaynağa göre süzülür */
export type RequestSource = 'api' | 'vision';

export const SERVER_STATUS_EVENT = 'akillipark:server-status';
/** Sunucuya ulaşılamazken tekrar ulaşıldığında (kaynak başına) bir kez yayınlanır: detail = { source } */
export const CONNECTION_RESTORED_EVENT = 'akillipark:connection-restored';

export interface ServerStatusDetail {
  source: RequestSource | string;
  online: boolean;
}

export interface ConnectionRestoredDetail {
  source: RequestSource | string;
}

export class ApiError<TData = unknown> extends Error {
  /** HTTP durum kodu; 0 = ağ hatası (sunucuya ulaşılamadı) */
  status: number;
  /** Hata yanıtının gövdesi (JSON ise ayrıştırılmış) */
  data: TData | null;

  constructor(message: string, status = 0, data: TData | null = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }

  get isNetworkError(): boolean {
    return this.status === 0;
  }

  get isNotFound(): boolean {
    return this.status === 404;
  }
}

export function getToken(): string | null {
  return secureStorage.getToken();
}

let unauthorizedHandler: (() => void) | null = null;

/** AuthContext, 401 alındığında çağrılacak çıkış fonksiyonunu buraya kaydeder. */
export function setUnauthorizedHandler(fn: (() => void) | null): void {
  unauthorizedHandler = fn;
}

// Kaynak başına son bilinen durum: çevrimdışı → çevrimiçi geçişinde görünümler tazelensin diye
const lastOnline: Record<string, boolean> = {};

function emitServerStatus(source: string, online: boolean): void {
  try {
    const wasOffline = lastOnline[source] === false;
    lastOnline[source] = online;
    window.dispatchEvent(new CustomEvent<ServerStatusDetail>(SERVER_STATUS_EVENT, { detail: { source, online } }));
    if (online && wasOffline) {
      window.dispatchEvent(
        new CustomEvent<ConnectionRestoredDetail>(CONNECTION_RESTORED_EVENT, { detail: { source } }),
      );
    }
  } catch {
    // SSR / test ortamı: yok say
  }
}

/** ASP.NET hata gövdeleri: { message } (uygulama) ya da ProblemDetails ({ title, detail, errors }) */
interface ErrorBody {
  message?: unknown;
  errors?: unknown;
  detail?: unknown;
  title?: unknown;
}

function extractMessage(data: unknown, status: number): string {
  if (data && typeof data === 'object') {
    const body = data as ErrorBody;
    if (typeof body.message === 'string' && body.message) return body.message;
    // ASP.NET doğrulama hatası (ProblemDetails)
    if (body.errors && typeof body.errors === 'object') {
      const list = Object.values(body.errors as Record<string, unknown>)
        .flat()
        .filter(Boolean);
      if (list.length) return list.join(' ');
    }
    if (typeof body.detail === 'string' && body.detail) return body.detail;
    if (typeof body.title === 'string' && body.title) return body.title;
  }
  if (typeof data === 'string' && data && data.length < 300 && !data.trim().startsWith('<')) {
    return data;
  }
  switch (status) {
    case 400:
      return 'Bilgiler eksik ya da hatalı. İşaretli alanları kontrol edip tekrar deneyin.';
    case 401:
      return 'Oturumunuz kapandı. Devam etmek için yeniden giriş yapın.';
    case 403:
      return 'Bu işlem için yetkiniz yok. Gerekirse yöneticinizden yetki isteyin.';
    case 404:
      return 'Aradığınız kayıt bulunamadı. Silinmiş ya da taşınmış olabilir.';
    case 409:
      return 'Bu işlem mevcut bir kayıtla çakışıyor. Sayfayı yenileyip tekrar deneyin.';
    case 502:
    case 503:
    case 504:
      return 'Sunucu şu anda yanıt vermiyor. Biraz bekleyip tekrar deneyin.';
    default:
      return `İşlem tamamlanamadı (hata kodu ${status}). Tekrar deneyin; sorun sürerse yöneticiye bildirin.`;
  }
}

async function parseBody(res: Response): Promise<unknown> {
  if (res.status === 204 || res.status === 205) return null;
  const type = res.headers.get('content-type') || '';
  const text = await res.text();
  if (!text) return null;
  if (type.includes('json')) {
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  }
  return text;
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export interface RequestOptions {
  method?: HttpMethod;
  /** Nesne → JSON; FormData ve string olduğu gibi gönderilir */
  body?: unknown;
  /** false → Authorization başlığı eklenmez (herkese açık uçlar) */
  auth?: boolean;
  /** Varsayılan API_URL; görüntü servisi için VISION_URL */
  base?: string;
  headers?: Record<string, string>;
  signal?: AbortSignal;
  source?: RequestSource;
}

/** api.get / post / put / del için: yöntem ve gövde ayrı verilir */
export type MethodOptions = Omit<RequestOptions, 'method' | 'body'>;

/**
 * Temel istek fonksiyonu.
 * @param path  /api/... gibi yol (base önüne eklenir)
 * @typeParam T  başarılı yanıt gövdesinin türü (ör. LoginResponse); 204 → null
 */
export async function request<T = unknown>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, auth = true, base = API_URL, headers = {}, signal, source = 'api' } = opts;

  const finalHeaders: Record<string, string> = { Accept: 'application/json', ...headers };
  let finalBody: BodyInit | undefined = body as BodyInit | undefined;

  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body !== undefined && body !== null && !isForm && typeof body !== 'string') {
    finalHeaders['Content-Type'] = 'application/json';
    finalBody = JSON.stringify(body);
  }

  const token = auth ? getToken() : null;
  if (token) finalHeaders.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(`${base}${path}`, { method, headers: finalHeaders, body: finalBody, signal });
  } catch (err) {
    if ((err as { name?: unknown } | null)?.name === 'AbortError') throw err;
    emitServerStatus(source, false);
    throw new ApiError(
      source === 'vision'
        ? 'Görüntü işleme servisine bağlanılamadı. Kameralar şu an plaka okuyamaz; servisin açık olduğunu kontrol edin.'
        : 'Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.',
      0,
    );
  }

  const data = await parseBody(res);

  // Vite proxy'si hedefe ulaşamadığında 502/503/504 döner
  if (res.status >= 502 && res.status <= 504) {
    emitServerStatus(source, false);
  } else {
    emitServerStatus(source, true);
  }

  if (!res.ok) {
    if (res.status === 401 && token && unauthorizedHandler) {
      unauthorizedHandler();
    }
    throw new ApiError(extractMessage(data, res.status), res.status, data);
  }
  return data as T;
}

export const api = {
  get: <T = unknown>(path: string, opts?: MethodOptions) => request<T>(path, { ...opts, method: 'GET' }),
  post: <T = unknown>(path: string, body?: unknown, opts?: MethodOptions) =>
    request<T>(path, { ...opts, method: 'POST', body }),
  put: <T = unknown>(path: string, body?: unknown, opts?: MethodOptions) =>
    request<T>(path, { ...opts, method: 'PUT', body }),
  del: <T = unknown>(path: string, opts?: MethodOptions) => request<T>(path, { ...opts, method: 'DELETE' }),
};

/** Sorgu dizesi oluşturur; boş değerleri atlar. */
export function qs(params?: Record<string, unknown> | null): string {
  const sp = new URLSearchParams();
  Object.entries(params || {}).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') sp.append(k, String(v));
  });
  const s = sp.toString();
  return s ? `?${s}` : '';
}
