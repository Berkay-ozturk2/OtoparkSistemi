import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

// Sahte görüntü servisi: atama gerçek servisteki gibi ajanın lotCode alanını değiştirir
const service = vi.hoisted(() => ({ agents: [], down: false }));
const vision = vi.hoisted(() => ({
  getVisionAgents: vi.fn(async () => {
    if (service.down) throw new Error('Görüntü servisine ulaşılamıyor');
    return service.agents.map((a) => ({ ...a }));
  }),
  assignAgent: vi.fn(async (id, { lot }) => {
    const agent = service.agents.find((a) => a.id === id);
    agent.lotCode = lot;
    return { ...agent };
  }),
  startAgent: vi.fn(async () => {}),
  stopAgent: vi.fn(async () => {}),
}));
const operator = vi.hoisted(() => ({ getGateEvents: vi.fn(async () => []) }));
const hub = vi.hoisted(() => ({ handlers: {} }));
const LOTS = vi.hoisted(() => [
  { code: 'GAZI', name: 'Gazi Otoparkı' },
  { code: 'AVM', name: 'AVM Otoparkı' },
  { code: 'MERKEZ', name: 'Merkez Otoparkı' },
]);

vi.mock('../api/vision', () => vision);
vi.mock('../api/operator', () => operator);
vi.mock('../realtime/useParkingHub', () => ({
  default: (handlers) => {
    hub.handlers = handlers;
    return { status: 'connected' };
  },
}));
vi.mock('../components/Toast', () => {
  const toast = { success: vi.fn(), info: vi.fn(), error: vi.fn() };
  return { useToast: () => toast };
});
vi.mock('../lot/LotContext', async () => {
  const { useLotStore } = await import('../stores/useLotStore');
  return {
    useLot: () => {
      const { lotCode, setLotCode } = useLotStore();
      const currentLot = LOTS.find((l) => l.code === lotCode) || null;
      return { lots: LOTS, lotCode, setLotCode, currentLot, lotName: (c) => LOTS.find((l) => l.code === c)?.name || c };
    },
  };
});
vi.mock('../features/operator/camera-test/components/SnapshotPreview', () => ({ default: () => null }));
vi.mock('../components/operator/BarrierPanel', () => ({ default: ({ lotCode }) => <div>Bariyer {lotCode}</div> }));

import CanliKamera from '../pages/operator/CanliKamera';
import useCameraLotSync from '../hooks/useCameraLotSync';
import { useLotStore } from '../stores/useLotStore';
import { bindCamerasToLot } from '../utils/cameraLot';

const camera = (id, gate, extra = {}) => ({ id, type: 'Gate', gate, lotCode: 'GAZI', source: 'iriun', status: 'Stopped', ...extra });
const lotOf = (id) => service.agents.find((a) => a.id === id).lotCode;
const setLot = (code) => act(() => useLotStore.getState().setLotCode(code));

beforeEach(() => {
  vi.clearAllMocks();
  service.down = false;
  service.agents = [camera('giris-1', 'Entry'), camera('cikis-1', 'Exit'), { id: 'doluluk-1', type: 'Occupancy', lotCode: 'GAZI' }];
  useLotStore.getState().setLotCode('GAZI');
});

describe('kameraları seçili otoparka bağlama', () => {
  it('yalnızca plaka kameralarını taşır ve güncel listeyi döndürür', async () => {
    const list = await bindCamerasToLot('AVM');
    expect(list.map((a) => [a.id, a.lotCode])).toEqual([['giris-1', 'AVM'], ['cikis-1', 'AVM'], ['doluluk-1', 'GAZI']]);
    vision.assignAgent.mockClear();
    await bindCamerasToLot('AVM');
    expect(vision.assignAgent).not.toHaveBeenCalled();
  });

  it('art arda seçimde kameralar son otoparkta kalır', async () => {
    const results = await Promise.all([bindCamerasToLot('AVM'), bindCamerasToLot('GAZI'), bindCamerasToLot('MERKEZ')]);
    expect(results.slice(0, 2)).toEqual([null, null]);
    expect(lotOf('giris-1')).toBe('MERKEZ');
  });

  it('servis hatası sonraki seçimi engellemez', async () => {
    service.down = true;
    await expect(bindCamerasToLot('AVM')).rejects.toThrow();
    service.down = false;
    await bindCamerasToLot('AVM');
    expect(lotOf('cikis-1')).toBe('AVM');
  });

  it('başka sayfada otopark değişince de çalışır, görevli değilse çalışmaz', async () => {
    const Probe = ({ enabled }) => useCameraLotSync(enabled) ?? null;
    const { rerender } = render(<Probe enabled={false} />);
    setLot('AVM');
    expect(vision.getVisionAgents).not.toHaveBeenCalled();
    rerender(<Probe enabled />);
    await waitFor(() => expect(lotOf('giris-1')).toBe('AVM'));
  });
});

describe('Canlı Kamera — otopark değişimi', () => {
  it('kamera adları, okumalar ve bariyerler yeni otoparka geçer', async () => {
    operator.getGateEvents.mockImplementation(async (_n, lot) => [
      { id: lot, plate: lot === 'GAZI' ? '34ABC034' : '06AVM006', gate: 'Entry', cameraId: 'giris-1', lotCode: lot, decision: 'Allowed', message: `kayıt ${lot}` },
    ]);
    render(<CanliKamera />);
    expect(await screen.findByRole('option', { name: 'Giriş · giris-1 · GAZI' })).toBeInTheDocument();
    expect(await screen.findByText('kayıt GAZI')).toBeInTheDocument();

    setLot('AVM');
    expect(await screen.findByRole('option', { name: 'Giriş · giris-1 · AVM' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Çıkış · cikis-1 · AVM' })).toBeInTheDocument();
    expect(await screen.findByText('kayıt AVM')).toBeInTheDocument();
    expect(screen.queryByText('kayıt GAZI')).not.toBeInTheDocument();
    expect(screen.getByText('Bariyer AVM')).toBeInTheDocument();

    // Önceki otoparktan geç gelen olay listeye girmez
    act(() => hub.handlers.onGateEvent({ id: 9, plate: '34GEC034', gate: 'Entry', cameraId: 'giris-1', lotCode: 'GAZI', message: 'geç olay' }));
    expect(screen.queryByText('geç olay')).not.toBeInTheDocument();
  });

  it('kamera başka otoparka dönmüşse uyarır; düğme ve Başlat yeniden bağlar', async () => {
    useLotStore.getState().setLotCode('AVM');
    render(<CanliKamera />);
    await screen.findByRole('option', { name: 'Giriş · giris-1 · AVM' });
    expect(screen.queryByText(/başka bir otoparka bağlı/)).not.toBeInTheDocument();

    service.agents.forEach((a) => { a.lotCode = 'GAZI'; }); // servis yeniden açıldı
    fireEvent.click(screen.getByRole('button', { name: /Yenile/ }));
    expect(await screen.findByText(/başka bir otoparka bağlı: Gazi Otoparkı/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Bu otoparka bağla' }));
    await waitFor(() => expect(screen.queryByText(/başka bir otoparka bağlı/)).not.toBeInTheDocument());
    expect(lotOf('giris-1')).toBe('AVM');

    service.agents.forEach((a) => { a.lotCode = 'GAZI'; });
    let lotAtStart;
    vision.startAgent.mockImplementation(async (id) => { lotAtStart = lotOf(id); });
    fireEvent.click(screen.getByRole('button', { name: /Başlat/ }));
    await waitFor(() => expect(lotAtStart).toBe('AVM'));
  });

  it('masaüstünde üst bar olmadığından otopark bu ekrandan seçilir', async () => {
    render(<CanliKamera classic />);
    await screen.findByRole('option', { name: 'Giriş · giris-1 · GAZI' });
    fireEvent.change(screen.getByLabelText('Otopark'), { target: { value: 'MERKEZ' } });
    expect(await screen.findByRole('option', { name: 'Giriş · giris-1 · MERKEZ' })).toBeInTheDocument();
  });
});
