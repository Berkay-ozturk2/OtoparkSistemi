import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SavedQuickLogin from '../components/auth/SavedQuickLogin';
import { registerDesktopAdapter } from '../platform/bridge';

let unregister = null;
afterEach(() => {
  unregister?.();
  unregister = null;
});

function desktop(overrides = {}) {
  const quickLogin = {
    list: vi.fn(async () => ['operator@otopark.test']),
    signIn: vi.fn(async () => ({ status: 'signedIn', session: { token: 'jwt', user: { role: 'Operator' } }, saved: true })),
    remember: vi.fn(),
    forget: vi.fn(async () => undefined),
    ...overrides,
  };
  unregister = registerDesktopAdapter({ quickLogin });
  return quickLogin;
}

describe('SavedQuickLogin', () => {
  it('web modunda hiçbir şey çizmez', () => {
    const { container } = render(<SavedQuickLogin onSession={vi.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('kayıtlı hesapla giriş: oturum yanıtı açılır, parola arayüze gelmez', async () => {
    const q = desktop();
    const onSession = vi.fn();
    render(<SavedQuickLogin onSession={onSession} />);
    await userEvent.click(await screen.findByRole('button', { name: /^operator@otopark\.test$/ }));
    expect(q.signIn).toHaveBeenCalledWith('operator@otopark.test');
    expect(onSession).toHaveBeenCalledWith({ token: 'jwt', user: { role: 'Operator' } });
  });

  it('401 dönerse sorar; onaylanınca kayıt silinir', async () => {
    const q = desktop({ signIn: vi.fn(async () => ({ status: 'invalidCredentials' })) });
    const onSession = vi.fn();
    render(<SavedQuickLogin onSession={onSession} />);
    await userEvent.click(await screen.findByRole('button', { name: /^operator@otopark\.test$/ }));
    expect(await screen.findByText(/sunucu tarafından kabul edilmedi/)).toBeInTheDocument();
    expect(onSession).not.toHaveBeenCalled();
    expect(q.forget).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Kaydı sil' }));
    await waitFor(() => expect(q.forget).toHaveBeenCalledWith('operator@otopark.test'));
  });

  it('kaydı sil düğmesi', async () => {
    const q = desktop();
    render(<SavedQuickLogin onSession={vi.fn()} />);
    await userEvent.click(await screen.findByRole('button', { name: /hızlı giriş kaydını sil/ }));
    expect(q.forget).toHaveBeenCalledWith('operator@otopark.test');
  });
});
