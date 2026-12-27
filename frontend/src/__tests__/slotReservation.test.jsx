import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

const operator = vi.hoisted(() => ({
  assignSlot: vi.fn(), checkPermit: vi.fn(), getActiveSessions: vi.fn(async () => []), getSlotDetail: vi.fn(), unassignSlot: vi.fn(),
}));
vi.mock('../api/operator', () => operator);
vi.mock('../components/Toast', () => ({ useToast: () => ({ success: vi.fn(), error: vi.fn() }) }));

import { formatDateTime } from '../utils/format';
import SlotDetailCard from '../components/SlotDetailCard';

// Rezervasyon saati gelen cep dolu görünür; araç henüz gelmemiştir
const slot = { id: 4, code: 'A-04', type: 'Standard', isActive: true, isOccupied: true, isReserved: false, zoneCode: 'A', updatedAt: '2026-12-27T18:57:00Z' };
const detail = { ...slot, plate: null, entryTime: null, reservedPlate: '34ABC123', reservedFrom: '2026-12-27T18:57:00Z', reservedUntil: '2026-12-27T20:57:00Z' };

describe('Rezervasyonla dolu görünen cep', () => {
  it('görevliye beklenen aracı ve saatini gösterir', async () => {
    operator.getSlotDetail.mockResolvedValue(detail);
    render(<SlotDetailCard slot={slot} lotCode="AVM" canManage onClose={() => {}} />);
    expect(await screen.findByLabelText('Plaka 34 ABC 123')).toBeInTheDocument();
    expect(screen.getByText('Rezervasyonlu, henüz giriş yapmadı')).toBeInTheDocument();
    expect(screen.getByText(`${formatDateTime(detail.reservedFrom)} – ${formatDateTime(detail.reservedUntil)}`)).toBeInTheDocument();
    expect(screen.queryByText(/kamera algıladı/)).not.toBeInTheDocument();
  });

  it('yetkisiz kullanıcı plakayı görmez', () => {
    operator.getSlotDetail.mockClear();
    render(<SlotDetailCard slot={slot} lotCode="AVM" canManage={false} onClose={() => {}} />);
    expect(operator.getSlotDetail).not.toHaveBeenCalled();
    expect(screen.queryByText(/34 ABC 123/)).not.toBeInTheDocument();
  });
});
