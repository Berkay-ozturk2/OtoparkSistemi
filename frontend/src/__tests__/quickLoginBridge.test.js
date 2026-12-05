import { afterEach, describe, expect, it, vi } from 'vitest';
import createDesktopAdapter from '../platform/desktopAdapter';

// Kayıtlı hızlı giriş köprüsü: web'de tamamen kapalı; masaüstünde Rust komutlarına gider ve
// sunucu adresi ya da yol arayüzden gönderilmez.

const sound = vi.hoisted(() => ({ isSoundOn: vi.fn(() => true), playAlert: vi.fn() }));
vi.mock('../utils/sound', () => sound);

async function loadBridge() {
  vi.resetModules();
  return import('../platform/bridge');
}

afterEach(() => {
  delete window.__TAURI_INTERNALS__;
});

describe('bridge — kayıtlı hızlı giriş', () => {
  it('web: kullanılamaz, çağrılar reddedilir', async () => {
    const b = await loadBridge();
    expect(b.canQuickLogin()).toBe(false);
    await expect(b.quickLoginList()).rejects.toThrow(/masaüstü/);
    await expect(b.quickLoginSignIn('a@b.c')).rejects.toThrow(/masaüstü/);
    await expect(b.quickLoginRemember('a@b.c', 'x')).rejects.toThrow(/masaüstü/);
    await expect(b.quickLoginForget('a@b.c')).rejects.toThrow(/masaüstü/);
  });

  it('eksik adaptör yöntemi varsa kapalı sayılır', async () => {
    const b = await loadBridge();
    b.registerDesktopAdapter({ quickLogin: { list: vi.fn(), signIn: vi.fn() } });
    expect(b.canQuickLogin()).toBe(false);
  });

  it('masaüstü: adaptöre iletir; liste yalnızca metin içerir', async () => {
    const b = await loadBridge();
    const quickLogin = {
      list: vi.fn(async () => ['operator@x.com', 42, null]),
      signIn: vi.fn(async () => ({ status: 'invalidCredentials' })),
      remember: vi.fn(async () => ({ status: 'signedIn', session: { token: 't', user: { role: 'Operator' } }, saved: true })),
      forget: vi.fn(async () => undefined),
    };
    b.registerDesktopAdapter({ quickLogin });
    expect(b.canQuickLogin()).toBe(true);
    expect(await b.quickLoginList()).toEqual(['operator@x.com']);
    expect(await b.quickLoginSignIn('operator@x.com')).toEqual({ status: 'invalidCredentials' });
    expect((await b.quickLoginRemember('operator@x.com', 'P')).saved).toBe(true);
    await b.quickLoginForget('operator@x.com');
    expect(quickLogin.remember).toHaveBeenCalledWith('operator@x.com', 'P');
    expect(quickLogin.forget).toHaveBeenCalledWith('operator@x.com');
  });
});

describe('desktopAdapter — kayıtlı hızlı giriş', () => {
  function fakeTauri(handlers) {
    const invoke = vi.fn(async (command, args) => {
      const h = handlers[command];
      return typeof h === 'function' ? h(args) : h;
    });
    window.__TAURI_INTERNALS__ = { invoke };
    return invoke;
  }
  const base = { get_server_config: { apiUrl: 'http://localhost:5080', visionUrl: 'http://localhost:8000' }, secure_get_token: null };

  it('Rust komutlarını yalnızca e-posta (ve kayıtta parola) ile çağırır; sunucu adresi gönderilmez', async () => {
    const session = { token: 'jwt', user: { email: 'operator@x.com', role: 'Operator' } };
    const invoke = fakeTauri({
      ...base,
      quick_login_list: ['operator@x.com'],
      quick_login_sign_in: { status: 'signedIn', session, saved: true },
      quick_login_remember: { status: 'signedIn', session, saved: true },
      quick_login_forget: null,
    });
    const adapter = await createDesktopAdapter();
    expect(await adapter.quickLogin.list()).toEqual(['operator@x.com']);
    expect(invoke).toHaveBeenCalledWith('quick_login_list');
    expect(await adapter.quickLogin.signIn('operator@x.com')).toEqual({ status: 'signedIn', session, saved: true });
    expect(invoke).toHaveBeenCalledWith('quick_login_sign_in', { email: 'operator@x.com' });
    await adapter.quickLogin.remember('operator@x.com', 'Parola-1');
    expect(invoke).toHaveBeenCalledWith('quick_login_remember', { email: 'operator@x.com', password: 'Parola-1' });
    await adapter.quickLogin.forget('operator@x.com');
    expect(invoke).toHaveBeenCalledWith('quick_login_forget', { email: 'operator@x.com' });
    for (const [command, args] of invoke.mock.calls.filter(([c]) => c.startsWith('quick_login'))) {
      expect(JSON.stringify(args ?? {}), command).not.toMatch(/apiUrl|http/);
    }
  });

  it('Rust hata metni Error olarak iletilir', async () => {
    fakeTauri({ ...base, quick_login_sign_in: () => Promise.reject('Sunucuya ulaşılamadı.') });
    const adapter = await createDesktopAdapter();
    await expect(adapter.quickLogin.signIn('a@b.c')).rejects.toThrow('Sunucuya ulaşılamadı.');
  });
});
