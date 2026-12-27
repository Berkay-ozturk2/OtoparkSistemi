import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import girisSource from '../pages/public/Giris.jsx?raw';
import Giris from '../pages/public/Giris';
import { AuthProvider } from '../auth/AuthContext';
import { registerDesktopAdapter } from '../platform/bridge';
import * as authApi from '../api/auth';
import { USER_KEY } from '../api/client';

// Giriş ekranı güvenliği: üretim koduna parola / test hesabı yazılmaz; hızlı test girişi yalnızca
// geliştirme modülünde; kayıtlı hızlı giriş yalnızca masaüstünde ve isteğe bağlı.

let unregister = null;
afterEach(() => {
  unregister?.();
  unregister = null;
  localStorage.clear();
  vi.restoreAllMocks();
});

const renderGiris = () =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/giris']}>
        <Routes>
          <Route path="/giris" element={<Giris />} />
          <Route path="/operator/canli-operasyon" element={<h1>Canlı Operasyon</h1>} />
          <Route path="/surucu" element={<h1>Sürücü Paneli</h1>} />
        </Routes>
      </MemoryRouter>
    </AuthProvider>,
  );

describe('Giris.jsx kaynağı', () => {
  it('gömülü parola ya da test hesabı içermez', () => {
    expect(girisSource).not.toMatch(/123!/);
    expect(girisSource).not.toMatch(/@otopark\.local/);
    expect(girisSource).not.toMatch(/DEMO_ACCOUNTS/);
  });

  it('geliştirme modülünü yalnızca import.meta.env.DEV koşuluyla tembel yükler', () => {
    expect(girisSource).toMatch(/import\.meta\.env\.DEV \? lazy\(\(\) => import\('\.\.\/\.\.\/dev\/DevQuickLogin'\)\) : null/);
  });
});

describe('Giriş ekranı', () => {
  const driverSession = { token: 'test-token', user: { id: 3, email: 'driver@example.test', role: 'Driver' } };
  const staffOnlyMessage = /yalnızca Görevli ve Yönetici hesaplarıyla/;

  async function submitDriver() {
    await userEvent.type(screen.getByLabelText('E-posta'), driverSession.user.email);
    await userEvent.type(screen.getByLabelText('Parola'), 'test-password');
    await userEvent.click(screen.getByRole('button', { name: /^Giriş Yap$/ }));
  }

  it('masaüstünde sürücü oturumunu kaydetmeden reddeder', async () => {
    const setToken = vi.fn();
    unregister = registerDesktopAdapter({ secureStorage: { getToken: () => null, setToken, clearToken: vi.fn() } });
    vi.spyOn(authApi, 'login').mockResolvedValue(driverSession);
    renderGiris();
    await submitDriver();
    expect(await screen.findByText(staffOnlyMessage)).toBeInTheDocument();
    expect(setToken).not.toHaveBeenCalled();
    expect(localStorage.getItem(USER_KEY)).toBeNull();
  });

  it('masaüstünde önceden kayıtlı sürücü oturumunu temizler', async () => {
    const clearToken = vi.fn();
    localStorage.setItem(USER_KEY, JSON.stringify(driverSession.user));
    unregister = registerDesktopAdapter({ secureStorage: { getToken: () => driverSession.token, clearToken } });
    renderGiris();
    expect(await screen.findByRole('heading', { name: 'Giriş Yap' })).toBeInTheDocument();
    expect(clearToken).toHaveBeenCalled();
    expect(localStorage.getItem(USER_KEY)).toBeNull();
  });

  it('webde sürücü oturumu açılır', async () => {
    vi.spyOn(authApi, 'login').mockResolvedValue(driverSession);
    vi.spyOn(authApi, 'getMe').mockResolvedValue(driverSession.user);
    renderGiris();
    await submitDriver();
    expect(await screen.findByRole('heading', { name: 'Sürücü Paneli' })).toBeInTheDocument();
  });
  it('web: "hızlı giriş için kaydet" seçeneği yok', async () => {
    renderGiris();
    expect(await screen.findByRole('heading', { name: 'Giriş Yap' })).toBeInTheDocument();
    expect(screen.queryByLabelText(/hızlı giriş için kaydet/)).toBeNull();
  });

  it('geliştirme kartı formu doldurur ama göndermez', async () => {
    renderGiris();
    await userEvent.click(await screen.findByRole('button', { name: /Görevli/ }));
    expect(screen.getByLabelText('E-posta')).toHaveValue('operator@otopark.local');
    expect(screen.getByLabelText('Parola')).toHaveValue(import.meta.env.VITE_DEV_QUICK_LOGIN_OPERATOR_PASSWORD || '');
  });

  it('masaüstü + onay kutusu: giriş Rust üzerinden yapılır', async () => {
    const session = { token: 'header.eyJleHAiOjk5OTk5OTk5OTl9.sig', user: { id: 2, email: 'operator@x.com', role: 'Operator' } };
    const remember = vi.fn(async () => ({ status: 'signedIn', session, saved: true }));
    unregister = registerDesktopAdapter({
      quickLogin: { list: vi.fn(async () => []), signIn: vi.fn(), remember, forget: vi.fn() },
      secureStorage: { getToken: () => null, setToken: vi.fn(), clearToken: vi.fn() },
    });
    renderGiris();
    await userEvent.type(screen.getByLabelText('E-posta'), 'operator@x.com');
    await userEvent.type(screen.getByLabelText('Parola'), 'Parola-1');
    await userEvent.click(screen.getByLabelText(/hızlı giriş için kaydet/));
    await userEvent.click(screen.getByRole('button', { name: /^Giriş Yap$/ }));
    await waitFor(() => expect(remember).toHaveBeenCalledWith('operator@x.com', 'Parola-1'));
    expect(await screen.findByRole('heading', { name: 'Canlı Operasyon' })).toBeInTheDocument();
  });

  it('masaüstü + onay kutusu: yanlış parolada hata gösterilir', async () => {
    unregister = registerDesktopAdapter({
      quickLogin: { list: vi.fn(async () => []), signIn: vi.fn(), remember: vi.fn(async () => ({ status: 'invalidCredentials' })), forget: vi.fn() },
    });
    renderGiris();
    await userEvent.type(screen.getByLabelText('E-posta'), 'operator@x.com');
    await userEvent.type(screen.getByLabelText('Parola'), 'yanlis');
    await userEvent.click(screen.getByLabelText(/hızlı giriş için kaydet/));
    await userEvent.click(screen.getByRole('button', { name: /^Giriş Yap$/ }));
    expect(await screen.findByText(/E-posta veya parola hatalı/)).toBeInTheDocument();
  });
});
