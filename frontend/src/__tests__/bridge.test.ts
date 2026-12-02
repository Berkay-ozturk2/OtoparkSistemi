import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { DesktopPlatformAdapter } from '../platform/bridge';

// utils/sound gerçek WebAudio çalar: testte yalnız çağrıları gözleriz
const sound = vi.hoisted(() => ({ isSoundOn: vi.fn(() => true), playAlert: vi.fn() }));
vi.mock('../utils/sound', () => sound);

// bridge.ts modül düzeyinde durum tutar (kayıtlı adaptör, web bildiricisi): her test temiz bir kopya alır
async function loadBridge() {
  vi.resetModules();
  return import('../platform/bridge');
}

beforeEach(() => {
  localStorage.clear();
  sound.isSoundOn.mockReturnValue(true);
  sound.playAlert.mockClear();
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('web fallback (adaptör yok)', () => {
  it('web hedefinde masaüstü değildir', async () => {
    const b = await loadBridge();
    expect(b.APP_TARGET).toBe('web');
    expect(b.isDesktop()).toBe(false);
    expect(b.getDesktopAdapter()).toBeNull();
  });

  it('sunucu adresi: .env yoksa aynı köken + /vision', async () => {
    vi.stubEnv('VITE_API_URL', '');
    vi.stubEnv('VITE_VISION_URL', '');
    const b = await loadBridge();
    expect(b.getServerConfig()).toEqual({ apiUrl: '', visionUrl: '/vision' });
  });

  it('setServerConfig localStorage’a normalleştirerek yazar, olay yayınlar ve null ile siler', async () => {
    const b = await loadBridge();
    const seen: unknown[] = [];
    const off = b.subscribeServerConfig((cfg) => seen.push(cfg));

    b.setServerConfig({ apiUrl: ' http://10.0.0.5:5080/// ', visionUrl: 'http://10.0.0.5:8000/' });
    expect(JSON.parse(localStorage.getItem(b.SERVER_CONFIG_KEY)!)).toEqual({
      apiUrl: 'http://10.0.0.5:5080',
      visionUrl: 'http://10.0.0.5:8000',
    });
    expect(b.getServerConfig()).toEqual({ apiUrl: 'http://10.0.0.5:5080', visionUrl: 'http://10.0.0.5:8000' });
    expect(seen.at(-1)).toEqual({ apiUrl: 'http://10.0.0.5:5080', visionUrl: 'http://10.0.0.5:8000' });

    b.setServerConfig(null);
    expect(localStorage.getItem(b.SERVER_CONFIG_KEY)).toBeNull();
    off();
  });

  it('bozuk localStorage değeri yok sayılır', async () => {
    const b = await loadBridge();
    localStorage.setItem(b.SERVER_CONFIG_KEY, '{bozuk json');
    expect(b.getServerConfig().visionUrl).toBe('/vision');
  });

  it('secureStorage token’ı mevcut localStorage anahtarında tutar', async () => {
    const b = await loadBridge();
    b.secureStorage.setToken('jwt-123');
    expect(localStorage.getItem(b.TOKEN_KEY)).toBe('jwt-123');
    expect(b.secureStorage.getToken()).toBe('jwt-123');
    // boş token = temizle
    b.secureStorage.setToken('');
    expect(b.secureStorage.getToken()).toBeNull();
  });

  it('notify uygulama içi toast’a düşer (error → danger)', async () => {
    const b = await loadBridge();
    const toast = vi.fn();
    const off = b.setWebNotifier(toast);
    b.notify({ title: 'Kapı', body: 'Açılamadı', level: 'error' });
    expect(toast).toHaveBeenCalledWith('Kapı — Açılamadı', 'danger');
    off();
    b.notify({ title: 'Sessiz' });
    expect(toast).toHaveBeenCalledTimes(1);
  });

  it('playAlertSound WebAudio uygulamasına düşer', async () => {
    const b = await loadBridge();
    b.playAlertSound('Violation', { force: true });
    expect(sound.playAlert).toHaveBeenCalledWith('Violation', { force: true });
  });
});

describe('masaüstü adaptörü delegasyonu', () => {
  function makeAdapter(overrides: Partial<DesktopPlatformAdapter> = {}) {
    const store = new Map<string, string>();
    const adapter = {
      getServerConfig: vi.fn(() => ({ apiUrl: 'http://srv:5080/', visionUrl: null })),
      setServerConfig: vi.fn(),
      secureStorage: {
        getToken: vi.fn(() => store.get('t') ?? null),
        setToken: vi.fn((t: string) => void store.set('t', t)),
        clearToken: vi.fn(() => void store.delete('t')),
      },
      notify: vi.fn(),
      playAlertSound: vi.fn(),
      ...overrides,
    } satisfies DesktopPlatformAdapter;
    return adapter;
  }

  it('kayıt isDesktop’u açar, geri alma kapatır', async () => {
    const b = await loadBridge();
    const undo = b.registerDesktopAdapter(makeAdapter());
    expect(b.isDesktop()).toBe(true);
    undo();
    expect(b.isDesktop()).toBe(false);
  });

  it('nesne olmayan adaptörü reddeder', async () => {
    const b = await loadBridge();
    expect(() => b.registerDesktopAdapter(null as never)).toThrow(TypeError);
  });

  it('sunucu adresini adaptörden okur, eksik alanı alt kaynaktan tamamlar', async () => {
    const b = await loadBridge();
    const seen: unknown[] = [];
    const off = b.subscribeServerConfig((cfg) => seen.push(cfg));
    b.registerDesktopAdapter(makeAdapter());
    expect(b.getServerConfig()).toEqual({ apiUrl: 'http://srv:5080', visionUrl: '/vision' });
    // kayıt anında yeni adres yayınlanır (client.ts API_URL'yi buradan günceller)
    expect(seen.at(-1)).toEqual({ apiUrl: 'http://srv:5080', visionUrl: '/vision' });
    off();
  });

  it('setServerConfig adaptöre normalleştirilmiş değerle iletilir, localStorage’a yazılmaz', async () => {
    const b = await loadBridge();
    const a = makeAdapter();
    b.registerDesktopAdapter(a);
    b.setServerConfig({ apiUrl: 'http://x:1/', visionUrl: '' });
    expect(a.setServerConfig).toHaveBeenCalledWith({ apiUrl: 'http://x:1', visionUrl: '/vision' });
    expect(localStorage.getItem(b.SERVER_CONFIG_KEY)).toBeNull();
  });

  it('token adaptörün güvenli deposuna gider', async () => {
    const b = await loadBridge();
    const a = makeAdapter();
    b.registerDesktopAdapter(a);
    b.secureStorage.setToken('desk-jwt');
    expect(a.secureStorage.setToken).toHaveBeenCalledWith('desk-jwt');
    expect(localStorage.getItem(b.TOKEN_KEY)).toBeNull();
    expect(b.secureStorage.getToken()).toBe('desk-jwt');
    b.secureStorage.clearToken();
    expect(a.secureStorage.clearToken).toHaveBeenCalled();
  });

  it('notify yerel bildirime gider, toast çağrılmaz; varsayılanlar doldurulur', async () => {
    const b = await loadBridge();
    const a = makeAdapter();
    const toast = vi.fn();
    b.setWebNotifier(toast);
    b.registerDesktopAdapter(a);
    b.notify({ title: 'İhlal' });
    expect(a.notify).toHaveBeenCalledWith({ title: 'İhlal', body: '', level: 'info' });
    expect(toast).not.toHaveBeenCalled();
  });

  it('adaptör notify hata atarsa toast’a düşer', async () => {
    const b = await loadBridge();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const toast = vi.fn();
    b.setWebNotifier(toast);
    b.registerDesktopAdapter(
      makeAdapter({
        notify: () => {
          throw new Error('yerel bildirim yok');
        },
      }),
    );
    b.notify({ title: 'Kapı', level: 'warning' });
    expect(toast).toHaveBeenCalledWith('Kapı', 'warning');
  });

  it('playAlertSound adaptöre delege edilir ve ses ayarına uyar', async () => {
    const b = await loadBridge();
    const a = makeAdapter();
    b.registerDesktopAdapter(a);

    b.playAlertSound('Denied');
    expect(a.playAlertSound).toHaveBeenCalledWith('Denied');
    expect(sound.playAlert).not.toHaveBeenCalled();

    sound.isSoundOn.mockReturnValue(false);
    b.playAlertSound('Allowed');
    expect(a.playAlertSound).toHaveBeenCalledTimes(1);

    b.playAlertSound('Violation', { force: true });
    expect(a.playAlertSound).toHaveBeenLastCalledWith('Violation');
  });

  it('kısmi adaptör: sağlanmayan işlevler web uygulamasına düşer', async () => {
    const b = await loadBridge();
    b.registerDesktopAdapter({ notify: vi.fn() });
    b.secureStorage.setToken('web-jwt');
    expect(localStorage.getItem(b.TOKEN_KEY)).toBe('web-jwt');
    b.playAlertSound('Allowed');
    expect(sound.playAlert).toHaveBeenCalledWith('Allowed', {});
  });
});
