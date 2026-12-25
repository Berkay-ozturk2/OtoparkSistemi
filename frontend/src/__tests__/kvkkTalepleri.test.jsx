import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getPrivacyRequests, updatePrivacyRequest } from '../api/admin';
import { createPrivacyRequest } from '../api/privacy';
import { ToastProvider } from '../components/Toast';
import KvkkTalepleri from '../pages/admin/KvkkTalepleri';
import KvkkAydinlatma from '../pages/public/KvkkAydinlatma';

vi.mock('../api/admin', () => ({ getPrivacyRequests: vi.fn(), updatePrivacyRequest: vi.fn() }));
vi.mock('../api/privacy', () => ({ createPrivacyRequest: vi.fn() }));

const REQUEST = {
  id: 7,
  fullName: 'Ayşe Yılmaz',
  email: 'ayse@test.co',
  plate: null,
  type: 'Delete',
  message: 'Verilerimi silin',
  status: 'Open',
  note: null,
  createdAt: new Date().toISOString(),
  resolvedAt: null,
  erasedRecords: null,
};

const openRequest = async (request) => {
  getPrivacyRequests.mockResolvedValue([request]);
  render(
    <ToastProvider>
      <KvkkTalepleri />
    </ToastProvider>,
  );
  fireEvent.click(await screen.findByRole('button', { name: /İşle/ }));
  fireEvent.change(screen.getByLabelText('Durum'), { target: { value: 'Resolved' } });
  fireEvent.change(screen.getByLabelText('Not / yanıt'), { target: { value: 'Silindi' } });
};

beforeEach(() => vi.clearAllMocks());

describe('KVKK silme talebi', () => {
  it('plakasız talepte hesabın silineceğini söyler ve onaysız göndermez', async () => {
    updatePrivacyRequest.mockResolvedValue({ ...REQUEST, status: 'Resolved', erasedRecords: 5 });
    await openRequest(REQUEST);

    fireEvent.change(screen.getByLabelText(/Başvuranın plakası/), { target: { value: 'x' } });
    fireEvent.click(screen.getByRole('button', { name: 'Kaydet' }));
    expect(await screen.findByText(/Geçerli bir Türk plakası/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Başvuranın plakası/), { target: { value: '34 abc 123, 06 def 456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Kaydet' }));
    expect(await screen.findByText(/ayse@test.co adresiyle açılmış sürücü hesabı.*34 ABC 123, 06 DEF 456/)).toBeInTheDocument();
    expect(updatePrivacyRequest).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Sil ve sonuçlandır' }));
    await waitFor(() =>
      expect(updatePrivacyRequest).toHaveBeenCalledWith(7, { status: 'Resolved', note: 'Silindi', plate: '34ABC123, 06DEF456' }),
    );
    expect(await screen.findByText(/5 kayıt silindi/)).toBeInTheDocument();
  });

  it('plakalı talepte plaka istemez, yalnızca o plakayı siler', async () => {
    await openRequest({ ...REQUEST, plate: '34ABC123' });
    expect(screen.queryByLabelText(/Başvuranın plakası/)).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Kaydet' }));
    expect(await screen.findByText(/34 ABC 123 plakasına ait kayıtlardaki/)).toBeInTheDocument();
  });

  it('eski, maskeli talepte plaka yeniden yazılmadan silme başlamaz', async () => {
    await openRequest({ ...REQUEST, plate: '34 *** 23' });
    fireEvent.click(screen.getByRole('button', { name: 'Kaydet' }));
    expect(await screen.findByText('Silinecek plakayı yazın.')).toBeInTheDocument();
  });
});

describe('KVKK başvuru formu', () => {
  it('geçersiz plakayı göndermez, plakasız silmenin kapsamını söyler', async () => {
    createPrivacyRequest.mockResolvedValue({});
    render(
      <MemoryRouter>
        <KvkkAydinlatma />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText('Ad Soyad'), { target: { value: 'Ayşe Yılmaz' } });
    fireEvent.change(screen.getByLabelText('E-posta'), { target: { value: 'ayse@test.co' } });
    fireEvent.change(screen.getByLabelText('Talep türü'), { target: { value: 'Delete' } });
    fireEvent.change(screen.getByLabelText('Açıklama'), { target: { value: 'Verilerimi silin lütfen' } });
    expect(screen.getByText(/Boş bırakırsanız bu e-postayla açılmış hesabınız/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Plaka/), { target: { value: 'X' } });
    fireEvent.click(screen.getByRole('button', { name: /Başvuruyu Gönder/ }));
    expect(createPrivacyRequest).not.toHaveBeenCalled();
    expect(screen.getByText(/Geçerli bir Türk plakası/)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Plaka/), { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: /Başvuruyu Gönder/ }));
    await waitFor(() => expect(createPrivacyRequest).toHaveBeenCalledTimes(1));
  });
});
