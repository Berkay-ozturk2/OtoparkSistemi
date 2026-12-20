import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ParkingHistoryCard, { HISTORY_PREVIEW } from '../components/driver/ParkingHistoryCard';
import PermitCard from '../components/driver/PermitCard';

const session = (i) => ({
  id: i,
  plate: '34ABC123',
  lotName: 'Gazi Otoparkı',
  zoneCode: 'A',
  status: 'Completed',
  entryTime: new Date(Date.UTC(2026, 11, 1, 8, i)).toISOString(),
  durationMinutes: 30,
  fee: 20,
});

describe('ParkingHistoryCard', () => {
  it('ilk açılışta son kayıtları gösterir, "Tümünü göster" ile hepsini açar', async () => {
    const history = Array.from({ length: HISTORY_PREVIEW + 3 }, (_, i) => session(i + 1));
    render(<ParkingHistoryCard history={history} />);

    expect(screen.getAllByRole('row')).toHaveLength(HISTORY_PREVIEW + 1); // + başlık satırı
    await userEvent.click(screen.getByRole('button', { name: /Tümünü göster \(3 kayıt daha\)/ }));
    expect(screen.getAllByRole('row')).toHaveLength(HISTORY_PREVIEW + 3 + 1);
    expect(screen.getByRole('button', { name: 'Daha az göster' })).toBeInTheDocument();
  });

  it('geçmiş yoksa boş durum mesajı', () => {
    render(<ParkingHistoryCard history={[]} />);
    expect(screen.getByText('Henüz park geçmişiniz yok')).toBeInTheDocument();
  });
});

describe('PermitCard (engelli izni)', () => {
  const vehicles = [{ id: 1, plate: '34ABC123', nickname: 'Ailem' }];
  const base = {
    vehicles,
    permits: [],
    permitStatusOf: () => null,
    form: { plate: '', holderName: '', documentNo: '' },
    onFormChange: vi.fn(),
    error: null,
    applying: false,
  };

  it('form başta kapalıdır; "Başvuru yap" açar, başarılı gönderimde kapanır', async () => {
    const onSubmit = vi.fn(async (e) => {
      e.preventDefault();
      return true;
    });
    render(<PermitCard {...base} onSubmit={onSubmit} />);

    expect(screen.queryByLabelText('Araç')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: /Başvuru yap/ }));
    expect(screen.getByLabelText('Araç')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /Başvur$/ }));
    expect(onSubmit).toHaveBeenCalled();
    expect(screen.queryByLabelText('Araç')).not.toBeInTheDocument();
  });

  it('araç yoksa başvuru düğmesi görünmez, önce araç eklemesi söylenir', () => {
    render(<PermitCard {...base} vehicles={[]} onSubmit={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /Başvuru yap/ })).not.toBeInTheDocument();
    expect(screen.getByText(/önce aracınızı ekleyin/)).toBeInTheDocument();
  });
});
