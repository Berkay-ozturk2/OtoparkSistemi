import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReviewCard from '../components/operator/ReviewCard';
import { ToastProvider } from '../components/Toast';

vi.mock('../api/operator', () => ({ resolveReview: vi.fn() }));

const item = { id: 7, gate: 'Exit', plateRead: '06 abc 123', confidence: 0.42, cameraId: 'cikis-1', createdAt: new Date().toISOString(), lotCode: 'GAZI' };
const withToast = (ui) => <ToastProvider>{ui}</ToastProvider>;

describe('ReviewCard', () => {
  it('onManual verilmezse Manuel Geçiş düğmesi yok', () => {
    render(withToast(<ReviewCard item={item} onResolved={vi.fn()} />));
    expect(screen.queryByRole('button', { name: /Manuel Geçiş/ })).toBeNull();
  });

  it('Manuel Geçiş biçimlenmiş plakayı ve okumayı aktarır (onay/ret yapmaz)', async () => {
    const onManual = vi.fn();
    const onResolved = vi.fn();
    render(withToast(<ReviewCard item={item} onResolved={onResolved} onManual={onManual} />));
    await userEvent.click(screen.getByRole('button', { name: /Manuel Geçiş/ }));
    expect(onManual).toHaveBeenCalledWith('06ABC123', item);
    expect(onResolved).not.toHaveBeenCalled();
  });
});
