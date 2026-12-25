import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import ActiveParkingCard from '../components/driver/ActiveParkingCard';
import SubscriptionPayModal from '../components/driver/SubscriptionPayModal';
import CancelReservationModal from '../features/reservation/components/CancelReservationModal';
import { cameraKind } from '../utils/agentStatus';
import { totalPaid } from '../utils/driverTotals';
import { floorLabel, subscriptionStatus } from '../utils/format';
import { generatePassword, passwordError } from '../utils/password';

describe('totalPaid', () => {
  it('park, iade edilmemiş rezervasyon ve ödenmiş abonelik toplanır', () => {
    expect(
      totalPaid({
        sessions: [{ paidAmount: 60 }, { paidAmount: 0 }],
        reservations: [
          { amount: 135, paidAt: '2026-12-01T10:00:00Z' },
          { amount: 40, paidAt: '2026-12-01T10:00:00Z', refundedAt: '2026-12-01T11:00:00Z' },
          { amount: 20, paidAt: null },
        ],
        subscriptions: [
          { price: 1500, paidAt: '2026-12-01T10:00:00Z' },
          { price: 1500, paidAt: null },
          { price: 15000, paidAt: '2026-12-01T10:00:00Z', refundedAt: '2026-12-02T10:00:00Z' },
        ],
      }),
    ).toBe(1695);
    expect(totalPaid({ sessions: undefined, reservations: [], subscriptions: [] })).toBe(0);
  });
});

describe('durum etiketleri', () => {
  it('onaylı ama ödenmemiş abonelik "Ödeme bekliyor" görünür', () => {
    expect(subscriptionStatus({ status: 'Active', awaitingPayment: true, isCurrent: false }).label).toBe('Ödeme bekliyor');
    expect(subscriptionStatus({ status: 'Active', isCurrent: true }).label).toBe('Aktif');
    expect(subscriptionStatus({ status: 'Cancelled', refundedAt: '2026-12-02T10:00:00Z' }).label).toBe('İptal, iade edildi');
  });

  it('kamera görevi gate alanından, yoksa addan okunur', () => {
    expect(cameraKind({ id: 'k1', type: 'Gate', gate: 'Entry' })).toBe('Giriş');
    expect(cameraKind({ id: 'k2', type: 'Gate', gate: 'Exit' })).toBe('Çıkış');
    expect(cameraKind({ id: 'cikis-1', type: 'Gate' })).toBe('Çıkış');
    expect(cameraKind({ id: 'd1', type: 'Occupancy' })).toBe('Doluluk');
  });

  it('kat adı: zemin ve otoparkın kendi adları', () => {
    expect(floorLabel(0)).toBe('Zemin');
    expect(floorLabel(1)).toBe('Kat 1');
    expect(floorLabel(-1, [{ floor: -1, name: 'B1 (Kat -1)' }])).toBe('B1 (Kat -1)');
    expect(floorLabel(null)).toBe('');
  });
});

describe('parola kuralı', () => {
  it('8 karakter, büyük harf ve rakam ister', () => {
    expect(passwordError('Kisa1')).toMatch(/8 karakter/);
    expect(passwordError('aaaaaaaa')).toMatch(/büyük harf/);
    expect(passwordError('Uzun1234')).toBeNull();
    for (let i = 0; i < 200; i += 1) expect(passwordError(generatePassword())).toBeNull();
  });
});

describe('ActiveParkingCard', () => {
  const session = { id: 1, plate: '06ABC123', zoneCode: 'B', entryTime: new Date().toISOString(), durationMinutes: 5, fee: 0, isPaid: false };
  const show = (s) =>
    render(
      <MemoryRouter>
        <ActiveParkingCard active={[{ ...session, ...s }]} upcoming={[]} />
      </MemoryRouter>,
    );

  it('ücretsiz sürede ve abonede "Öde" düğmesi çıkmaz', () => {
    show({});
    expect(screen.getByText('Ödeme gerekmiyor')).toBeInTheDocument();
    show({ isSubscriber: true, slotCode: 'B05' });
    expect(screen.getByText('Abone')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Öde' })).toBeNull();
  });

  it('ücret oluşunca "Öde" görünür', () => {
    show({ fee: 30 });
    expect(screen.getByRole('link', { name: 'Öde' })).toBeInTheDocument();
  });
});

describe('pencereler', () => {
  it('iptal penceresi başlamamış rezervasyonda iadeyi söyler', () => {
    const base = { id: 3, zoneCode: 'B', amount: 55, status: 'Confirmed' };
    const { rerender } = render(
      <CancelReservationModal reservation={{ ...base, startTime: new Date(Date.now() + 3600e3).toISOString() }} onConfirm={vi.fn()} onDismiss={vi.fn()} />,
    );
    expect(screen.getByText(/kartınıza iade edilecek/)).toBeInTheDocument();
    rerender(<CancelReservationModal reservation={{ ...base, startTime: new Date(Date.now() - 60e3).toISOString() }} onConfirm={vi.fn()} onDismiss={vi.fn()} />);
    expect(screen.getByText(/iade edilmez/)).toBeInTheDocument();
  });

  it('abonelik ödeme penceresi tutarı ve hatayı gösterir', () => {
    render(
      <SubscriptionPayModal
        subscription={{ id: 1, plate: '06ABC123', plan: 'Monthly', lotName: 'Gazi', price: 1500 }}
        error="Yetersiz bakiye"
        onPay={vi.fn()}
        onClose={vi.fn()}
      />,
    );
    expect(screen.getByText('Abonelik ücretini öde')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Yetersiz bakiye');
  });
});
