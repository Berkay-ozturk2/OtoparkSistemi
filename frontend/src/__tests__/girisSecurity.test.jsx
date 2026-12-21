import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import girisSource from '../pages/public/Giris.jsx?raw';
import Giris from '../pages/public/Giris';
import { AuthProvider } from '../auth/AuthContext';
import { registerDesktopAdapter } from '../platform/bridge';

// Giriş ekranı güvenliği: üretim koduna parola / test hesabı yazılmaz; hızlı test girişi yalnızca
// geliştirme modülünde; kayıtlı hızlı giriş yalnızca masaüstünde ve isteğe bağlı.

let unregister = null;
afterEach(() => {
  unregister?.();
  unregister = null;
});

const renderGiris = () =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={['/giris']}>
        <Giris />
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
  it('web: "hızlı giriş için kaydet" seçeneği yok', async () => {
    renderGiris();
    expect(await screen.findByRole('heading', { name: 'Giriş Yap' })).toBeInTheDocument();
    expect(screen.queryByLabelText(/hızlı giriş için kaydet/)).toBeNull();
  });

  it('geliştirme kartı formu doldurur ama göndermez', async () => {
    renderGiris();
    await userEvent.click(await screen.findByRole('button', { name: /Görevli/ }));
    expect(screen.getByLabelText('E-posta')).toHaveValue('operator@otopark.local');
    // .env.development.local tanımlı değilse yerel tohum parolası (DbSeeder.cs) doldurulur
    expect(screen.getByLabelText('Parola')).toHaveValue(import.meta.env.VITE_DEV_QUICK_LOGIN_OPERATOR_PASSWORD || 'Operator123!');
    expect(screen.getByRole('heading', { name: 'Giriş Yap' })).toBeInTheDocument();
  });

  it('geliştirme kartları üç rolün e-posta ve parolasını doldurur', async () => {
    renderGiris();
    const cases = [
      [/Yönetici/, 'admin@otopark.local', import.meta.env.VITE_DEV_QUICK_LOGIN_ADMIN_PASSWORD || 'Admin123!'],
      [/Sürücü/, 'surucu@otopark.local', import.meta.env.VITE_DEV_QUICK_LOGIN_DRIVER_PASSWORD || 'Surucu123!'],
    ];
    for (const [name, email, password] of cases) {
      await userEvent.click(await screen.findByRole('button', { name }));
      expect(screen.getByLabelText('E-posta')).toHaveValue(email);
      expect(screen.getByLabelText('Parola')).toHaveValue(password);
    }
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
