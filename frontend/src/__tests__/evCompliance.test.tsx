import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import EvCompliance from '../components/admin/EvCompliance';

// Konu 1: şarj yeri sayısının Otopark Yönetmeliği'ne (en az %10) uygunluğu — veriyi prop olarak alan görsel parça

describe('EvCompliance', () => {
  it('gereken sayı yoksa hiçbir şey göstermez', () => {
    const { container } = render(<EvCompliance total={0} required={0} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('sayı yeterliyse uygun yazar, tamamla düğmesi göstermez', () => {
    render(<EvCompliance total={10} required={10} onComplete={() => {}} />);
    expect(screen.getByText(/10 \/ en az 10/)).toBeInTheDocument();
    expect(screen.getByText(/uygun/)).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('eksik varsa sayıyı söyler ve tamamla düğmesi çağırır', () => {
    const onComplete = vi.fn();
    render(<EvCompliance total={5} required={10} onComplete={onComplete} />);
    expect(screen.getByText(/5 şarj yeri eksik/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Yönetmeliğe göre tamamla/ }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  it('işlem sürerken düğme kapalıdır', () => {
    render(<EvCompliance total={7} required={15} busy onComplete={() => {}} />);
    expect(screen.getByRole('button', { name: /Tamamlanıyor/ })).toBeDisabled();
  });
});
