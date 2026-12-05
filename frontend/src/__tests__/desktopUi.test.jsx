import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '../components/Toast';
import ReceiptButton from '../components/ReceiptButton';
import SunucuAyarlari from '../pages/desktop/SunucuAyarlari';
import { registerDesktopAdapter } from '../platform/bridge';

// Masaüstüne özgü arayüz: web'de gizli / erişilemez, masaüstünde köprüyü kullanır

let unregister = null;
afterEach(() => {
  unregister?.();
  unregister = null;
});

const receipt = { title: 'SharkPark', lines: ['Plaka: 06 ABC 123'] };
const withToast = (ui) => <ToastProvider>{ui}</ToastProvider>;

describe('ReceiptButton', () => {
  it('web modunda hiçbir şey çizmez', () => {
    const { container } = render(withToast(<ReceiptButton receipt={receipt} />));
    expect(container.querySelector('button')).toBeNull();
  });

  it('masaüstünde fişi yazdırır', async () => {
    const printReceipt = vi.fn(async () => ({ status: 'mock' }));
    unregister = registerDesktopAdapter({ printReceipt });
    render(withToast(<ReceiptButton receipt={receipt} />));
    await userEvent.click(screen.getByRole('button', { name: /Fiş Yazdır/ }));
    expect(printReceipt).toHaveBeenCalledWith(receipt);
    expect(await screen.findByText(/Fiş yazdırıldı/)).toBeInTheDocument();
  });
});

describe('SunucuAyarlari', () => {
  const renderAt = () =>
    render(
      withToast(
        <MemoryRouter initialEntries={['/sunucu-ayarlari']}>
          <Routes>
            <Route path="/" element={<div>ANA SAYFA</div>} />
            <Route path="/sunucu-ayarlari" element={<SunucuAyarlari />} />
          </Routes>
        </MemoryRouter>,
      ),
    );

  it('web modunda ana sayfaya yönlendirir', () => {
    renderAt();
    expect(screen.getByText('ANA SAYFA')).toBeInTheDocument();
  });

  it('masaüstünde hazır bağlantıyı seçer, sınar ve kaydeder', async () => {
    const setServerConfig = vi.fn();
    const checkServerHealth = vi.fn(async () => ({ apiOk: true, visionOk: false }));
    unregister = registerDesktopAdapter({
      getServerConfig: () => ({ apiUrl: 'http://localhost:5080', visionUrl: 'http://localhost:8000' }),
      setServerConfig,
      checkServerHealth,
    });
    renderAt();
    await userEvent.click(screen.getByRole('button', { name: /Bulut test API/ }));
    expect(screen.getByLabelText('API adresi')).toHaveValue('https://sharkpark-api-test.onrender.com');

    await userEvent.click(screen.getByRole('button', { name: /Bağlantıyı test et/ }));
    expect(checkServerHealth).toHaveBeenCalledWith({ apiUrl: 'https://sharkpark-api-test.onrender.com', visionUrl: 'http://localhost:8000' });
    expect(await screen.findByText(/API: ulaşılıyor/)).toBeInTheDocument();
    expect(screen.getByText(/Görüntü servisi: ulaşılamıyor/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /Kaydet/ }));
    expect(setServerConfig).toHaveBeenCalledWith({ apiUrl: 'https://sharkpark-api-test.onrender.com', visionUrl: 'http://localhost:8000' });
  });
});
