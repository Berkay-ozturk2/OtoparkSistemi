import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import VehiclesCard from '../components/driver/VehiclesCard';
import VehicleVerifyBox from '../components/operator/VehicleVerifyBox';
import { getVehicleOwners, setVehicleVerified } from '../api/operator';

vi.mock('../api/operator', () => ({ getVehicleOwners: vi.fn(), setVehicleVerified: vi.fn() }));

const owner = { id: 7, plate: '34ABC123', ownerName: 'Ayşe Yılmaz', ownerEmail: 'ayse@test.co', verifiedAt: null, verifiedBy: null };

describe('VehicleVerifyBox (gişe)', () => {
  beforeEach(() => vi.resetAllMocks());

  it('plakayı ekleyenleri listeler, doğrular ve doğrulamayı kaldırır', async () => {
    getVehicleOwners.mockResolvedValue([owner]);
    setVehicleVerified.mockImplementation(async (id, verified) => ({ ...owner, id, verifiedAt: verified ? '2026-12-25T10:00:00Z' : null }));
    render(<VehicleVerifyBox />);

    await userEvent.type(screen.getByLabelText('Sahiplik doğrulaması için plaka'), '34 abc 123');
    await userEvent.click(screen.getByRole('button', { name: 'Bul' }));
    expect(getVehicleOwners).toHaveBeenCalledWith('34ABC123');

    await userEvent.click(await screen.findByRole('button', { name: 'Ruhsatı gördüm, doğrula' }));
    expect(setVehicleVerified).toHaveBeenLastCalledWith(7, true);

    await userEvent.click(await screen.findByRole('button', { name: 'Doğrulamayı kaldır' }));
    expect(setVehicleVerified).toHaveBeenLastCalledWith(7, false);
    expect(await screen.findByRole('button', { name: 'Ruhsatı gördüm, doğrula' })).toBeInTheDocument();
  });

  it('geçersiz plakada istek atmaz, hatayı gösterir', async () => {
    render(<VehicleVerifyBox />);
    await userEvent.type(screen.getByLabelText('Sahiplik doğrulaması için plaka'), 'X');
    await userEvent.click(screen.getByRole('button', { name: 'Bul' }));
    expect(getVehicleOwners).not.toHaveBeenCalled();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
});

describe('VehiclesCard (sürücü)', () => {
  const card = (vehicles) =>
    render(
      <MemoryRouter>
        <VehiclesCard vehicles={vehicles} active={[]} permitStatusOf={() => null} plate="" nickname="" onPlateChange={vi.fn()} onNicknameChange={vi.fn()} onSubmit={vi.fn()} onDelete={vi.fn()} />
      </MemoryRouter>,
    );

  it('doğrulanmamış araçta rozet ve açıklama gösterir', () => {
    card([{ id: 1, plate: '34ABC123', isVerified: false }]);
    expect(screen.getByText('Doğrulanmadı')).toBeInTheDocument();
    expect(screen.getByText(/ruhsatınızı otopark görevlisine gösterin/)).toBeInTheDocument();
  });

  it('araçların hepsi doğrulanmışsa uyarı göstermez', () => {
    card([{ id: 1, plate: '34ABC123', isVerified: true }]);
    expect(screen.queryByText('Doğrulanmadı')).not.toBeInTheDocument();
    expect(screen.queryByText(/ruhsatınızı/)).not.toBeInTheDocument();
  });
});
