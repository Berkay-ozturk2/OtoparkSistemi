import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import ReviewRow from '../components/operator/ReviewRow';
import { ToastProvider } from '../components/Toast';

const api = vi.hoisted(() => ({ resolveReview: vi.fn() }));
vi.mock('../api/operator', () => api);

const base = { gate: 'Entry', confidence: 0.6, cameraId: 'giris-1', lotCode: 'GAZI', plateRead: '35DMO303' };
const item = { ...base, id: 3, createdAt: new Date().toISOString() };
const dup = { ...base, id: 1, createdAt: new Date(Date.now() - 60000).toISOString() };
const wrap = (ui) => (
  <MemoryRouter>
    <ToastProvider>
      <ul>{ui}</ul>
    </ToastProvider>
  </MemoryRouter>
);

describe('ReviewRow (onay kuyruğu kompakt satırı)', () => {
  beforeEach(() => api.resolveReview.mockReset());

  it('onay en yeni okumaya uygulanır, aynı plakanın eski okuması reddedilerek kapatılır', async () => {
    api.resolveReview.mockResolvedValueOnce({ decision: 'Allowed', message: 'Hoş geldiniz.' }).mockResolvedValueOnce({ decision: 'Denied' });
    const onResolved = vi.fn();
    render(wrap(<ReviewRow group={{ item, duplicates: [dup], count: 2 }} onResolved={onResolved} />));
    expect(screen.getByText('×2')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /Onayla/ }));

    await waitFor(() => expect(onResolved).toHaveBeenCalledWith(3));
    expect(api.resolveReview).toHaveBeenNthCalledWith(1, 3, { correctedPlate: '35DMO303', approve: true });
    expect(api.resolveReview).toHaveBeenNthCalledWith(2, 1, { correctedPlate: '35DMO303', approve: false });
    expect(onResolved).toHaveBeenCalledWith(1);
  });

  it('ödenmemiş ücret nedeniyle çıkış açılmazsa satır kalır, ödeme alınınca yeniden onaylanır', async () => {
    api.resolveReview
      .mockResolvedValueOnce({ decision: 'Denied', message: 'Ödeme gerekli: 45,00 TL', fee: 45, sessionId: 9 })
      .mockResolvedValueOnce({ decision: 'Allowed', message: 'Çıkış onaylandı.' });
    const onResolved = vi.fn();
    render(wrap(<ReviewRow group={{ item: { ...item, gate: 'Exit' }, duplicates: [], count: 1 }} onResolved={onResolved} />));

    await userEvent.click(screen.getByRole('button', { name: /Onayla/ }));
    expect(await screen.findByText('Ödeme gerekli: 45,00 TL')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ödemeyi alın' })).toHaveAttribute('href', '/operator/aktif-araclar?plaka=35DMO303');
    expect(onResolved).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: /Onayla/ }));
    await waitFor(() => expect(onResolved).toHaveBeenCalledWith(3));
  });

  it('Manuel düğmesi plakayı aktarır, onay/ret yapmaz', async () => {
    const onManual = vi.fn();
    render(wrap(<ReviewRow group={{ item, duplicates: [], count: 1 }} onResolved={vi.fn()} onManual={onManual} />));
    expect(screen.queryByText('×1')).toBeNull();
    await userEvent.click(screen.getByRole('button', { name: /Manuel/ }));
    expect(onManual).toHaveBeenCalledWith('35DMO303', item);
    expect(api.resolveReview).not.toHaveBeenCalled();
  });
});
