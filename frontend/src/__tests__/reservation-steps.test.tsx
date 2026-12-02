import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuoteSummary from '../features/reservation/components/QuoteSummary';
import SlotGrid from '../features/reservation/components/SlotGrid';

// features/reservation'a taşınan saf görsel adım bileşenleri: veriyi yalnızca prop olarak alırlar

describe('QuoteSummary', () => {
  it('form hatasını teklifin önüne koyar', () => {
    render(<QuoteSummary formError="Bölge seçin." quoting={false} quoteError={null} quote={null} />);
    expect(screen.getByText('Bölge seçin.')).toBeInTheDocument();
  });

  it('müsait teklifte tutarı ve yer seçim kırılımını gösterir', () => {
    render(
      <QuoteSummary
        formError={null}
        quoting={false}
        quoteError={null}
        quote={{ available: true, amount: 75, baseAmount: 50, slotFee: 25, message: null }}
      />,
    );
    expect(screen.getByText('Bu aralıkta yer müsait')).toBeInTheDocument();
    expect(screen.getByText(/yer seçimi/)).toHaveTextContent('₺25,00');
    expect(screen.getByText('₺75,00')).toBeInTheDocument();
  });
});

describe('SlotGrid', () => {
  const options = [
    { code: 'A01', available: true, type: 'Standard' },
    { code: 'A02', available: false, type: 'Standard', reason: 'Ayrılmış' },
    { code: 'A03', available: true, type: 'Disabled' },
  ];

  it('bölge/zaman eksikse cepleri göstermez', () => {
    render(<SlotGrid options={options} loading={false} error={null} slotCode="" slotType="Standard" blockedReason="Bölge seçin." onSelect={vi.fn()} />);
    expect(screen.queryByRole('radio')).not.toBeInTheDocument();
  });

  it('dolu cep seçilemez, boş cep seçilince bildirir', async () => {
    const onSelect = vi.fn();
    render(<SlotGrid options={options} loading={false} error={null} slotCode="" slotType="Standard" blockedReason={null} onSelect={onSelect} />);
    expect(screen.getByRole('radio', { name: 'A02' })).toBeDisabled();
    await userEvent.click(screen.getByRole('radio', { name: 'A01' }));
    expect(onSelect).toHaveBeenCalledWith('A01');
  });

  it('seçili cep aria-checked ile işaretlenir', () => {
    render(<SlotGrid options={options} loading={false} error={null} slotCode="A03" slotType="Standard" blockedReason={null} onSelect={vi.fn()} />);
    expect(screen.getByRole('radio', { name: /A03/ })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('A03', { selector: 'strong' })).toBeInTheDocument();
  });
});
