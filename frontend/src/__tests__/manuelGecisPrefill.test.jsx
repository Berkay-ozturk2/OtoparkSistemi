import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const api = vi.hoisted(() => ({ getGateEvents: vi.fn(async () => []), manualEntry: vi.fn(), manualExit: vi.fn() }));
const setLotCode = vi.hoisted(() => vi.fn());
vi.mock('../api/operator', () => api);
// Otopark seçimi üst bardadır; aktarılan otopark seçimi değiştirir
vi.mock('../lot/LotContext', () => ({ useLot: () => ({ lotCode: 'GAZI', setLotCode, lotName: (c) => `Otopark ${c}` }) }));
vi.mock('../components/PermitCheckBox', () => ({ default: () => null }));
vi.mock('../components/BarrierIndicator', () => ({ default: () => null }));

import ManuelGecis from '../pages/operator/ManuelGecis';

const renderAt = (url) =>
  render(
    <MemoryRouter initialEntries={[url]}>
      <ManuelGecis />
    </MemoryRouter>,
  );

describe('Manuel Geçiş — aktarılan plaka', () => {
  beforeEach(() => setLotCode.mockClear());

  it('çıkış formunu ve otoparkı doldurur, otomatik göndermez', async () => {
    renderAt('/operator/manuel-gecis?lot=MERKEZ&plate=06abc123&gate=Exit');
    const inputs = screen.getAllByPlaceholderText('34 ABC 123');
    expect(inputs[0]).toHaveValue('');
    expect(inputs[1]).toHaveValue('06ABC123');
    expect(setLotCode).toHaveBeenCalledWith('MERKEZ');
    expect(await screen.findByText(/Plaka aktarıldı/)).toBeInTheDocument();
    expect(api.manualExit).not.toHaveBeenCalled();
    expect(api.manualEntry).not.toHaveBeenCalled();
  });

  it('parametre yoksa formlar boş', () => {
    renderAt('/operator/manuel-gecis');
    for (const input of screen.getAllByPlaceholderText('34 ABC 123')) expect(input).toHaveValue('');
    expect(setLotCode).not.toHaveBeenCalled();
  });
});
