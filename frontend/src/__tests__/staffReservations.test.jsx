import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const operator = vi.hoisted(() => ({ getReservations: vi.fn() }));
vi.mock('../api/operator', () => operator);
vi.mock('../realtime/useParkingHub', () => ({ default: () => ({ status: 'connected' }) }));
vi.mock('../lot/LotContext', () => {
  const lots = [{ code: 'GAZI', name: 'Gazi Otoparkı' }, { code: 'AVM', name: 'AVM Otoparkı' }];
  const setLotCode = vi.fn();
  return { useLot: () => ({ lots, lotCode: 'GAZI', setLotCode, lotName: (c) => lots.find((l) => l.code === c)?.name || c }) };
});

import Rezervasyonlar from '../pages/operator/Rezervasyonlar';
import { formatDateTime } from '../utils/format';
import { OPERATOR_LINKS, buildMenu } from '../components/nav/menuConfig';

const reservation = (over) => ({
  id: 1, plate: '34ABC123', lotCode: 'GAZI', lotName: 'Gazi Otoparkı', zoneCode: 'B', zoneName: 'B Bölgesi', slotType: 'Standard',
  slotCode: 'B07', startTime: '2026-12-28T07:00:00Z', endTime: '2026-12-28T09:00:00Z', amount: 40, status: 'Confirmed',
  createdAt: '2026-12-27T07:00:00Z', paidAt: '2026-12-27T07:05:00Z', refundedAt: null, ...over,
});
const renderPage = (props) => {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}><Rezervasyonlar {...props} /></QueryClientProvider>);
};
const lastCall = () => operator.getReservations.mock.lastCall[0];

beforeEach(() => {
  operator.getReservations.mockReset();
  operator.getReservations.mockResolvedValue([]);
});

describe('Rezervasyonlar (görevli ve yönetici)', () => {
  it('plaka, yer, saat, ücret, ödeme ve durumu gösterir; işlem düğmesi yoktur', async () => {
    operator.getReservations.mockResolvedValue([
      reservation(),
      reservation({ id: 2, plate: '06XYZ45', status: 'PendingPayment', paidAt: null }),
      reservation({ id: 3, plate: '35KLM67', status: 'Cancelled', refundedAt: '2026-12-27T08:00:00Z' }),
      reservation({ id: 4, plate: '01DEF89', amount: 0, paidAt: null, slotType: 'Disabled' }),
    ]);
    renderPage();
    const rows = (await screen.findAllByRole('row')).slice(1);
    expect(lastCall()).toEqual({ lot: 'GAZI', when: 'Today', plate: undefined });

    for (const text of ['34 ABC 123', 'B07', 'B Bölgesi', formatDateTime(reservation().startTime), formatDateTime(reservation().endTime), /40,00/, 'Ödendi', 'Onaylandı']) {
      expect(within(rows[0]).getByText(text)).toBeInTheDocument();
    }
    expect(within(rows[1]).getByText('Ödenmedi')).toBeInTheDocument();
    expect(within(rows[1]).getByText('Ödeme Bekliyor')).toBeInTheDocument();
    expect(within(rows[2]).getByText('İade edildi')).toBeInTheDocument();
    expect(within(rows[3]).getByText('Ücretsiz')).toBeInTheDocument();
    expect(within(rows[3]).getByText('Engelli park yeri')).toBeInTheDocument();
    expect(within(screen.getByRole('table')).queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /kabul|onayla|iptal/i })).not.toBeInTheDocument();
  });

  it('dönem ve otopark süzgeci sunucuya gider; tüm otoparklarda otopark sütunu görünür', async () => {
    operator.getReservations.mockResolvedValue([reservation()]);
    renderPage();
    await screen.findByRole('table');
    expect(screen.queryByRole('columnheader', { name: 'Otopark' })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Yaklaşan' }));
    await waitFor(() => expect(lastCall().when).toBe('Upcoming'));
    expect(screen.getByRole('button', { name: 'Yaklaşan' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('switch', { name: 'Tüm otoparklar' }));
    await waitFor(() => expect(lastCall()).toEqual({ lot: undefined, when: 'Upcoming', plate: undefined }));
    expect(screen.getByRole('columnheader', { name: 'Otopark' })).toBeInTheDocument();
  });

  it('plaka bu süzgeçte yoksa tüm tarih ve otoparklarda aramayı önerir', async () => {
    operator.getReservations.mockImplementation(async ({ lot, when }) => (lot || when ? [] : [reservation({ lotName: 'AVM Otoparkı' })]));
    renderPage();
    expect(await screen.findByText('Bugün için rezervasyon yok')).toBeInTheDocument();
    await userEvent.type(screen.getByRole('textbox', { name: 'Plaka ara' }), '34 abc 123');
    expect(await screen.findByText('34 ABC 123 için rezervasyon bulunamadı')).toBeInTheDocument();
    expect(lastCall().plate).toBe('34ABC123');

    await userEvent.click(screen.getByRole('button', { name: 'Tüm tarih ve otoparklarda ara' }));
    expect(await screen.findByText('AVM Otoparkı')).toBeInTheDocument();
    expect(lastCall()).toEqual({ lot: undefined, when: undefined, plate: '34ABC123' });
  });

  it('hata olursa boş liste yerine hatayı gösterir', async () => {
    operator.getReservations.mockRejectedValue(new Error('Sunucu hatası'));
    renderPage();
    expect(await screen.findByText(/Sunucu hatası/)).toBeInTheDocument();
    expect(screen.queryByText('Bugün için rezervasyon yok')).not.toBeInTheDocument();
  });

  it('masaüstü görevli görünümünde otopark sayfadan seçilir', async () => {
    renderPage({ classic: true });
    await userEvent.selectOptions(await screen.findByLabelText('Otopark'), '');
    await waitFor(() => expect(lastCall().lot).toBeUndefined());
  });

  it('görevli ve yönetici menüsünde yer alır, sürücüde almaz', () => {
    const link = OPERATOR_LINKS.find((l) => l.label === 'Rezervasyonlar');
    const paths = (role) => buildMenu(role).flatMap((i) => i.items || [i]).map((i) => i.to);
    expect(paths('Operator')).toContain(link.to);
    expect(paths('Admin')).toContain(link.to);
    expect(paths('Driver')).not.toContain(link.to);
    expect(buildMenu('Operator').length).toBeLessThanOrEqual(5); // üst bar tek satıra sığar
  });
});
