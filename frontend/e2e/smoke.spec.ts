import { expect, test } from '@playwright/test';
import { collectErrors, login } from './fixtures';

// Başlangıç smoke testi: oturum açma + modülerleştirilen iki ekran (features/reservation,
// features/operator/camera-test) gerçek backend ile açılıyor mu? Veri DEĞİŞTİRMEZ
// (rezervasyon oluşturmaz, ödeme yapmaz, ajan başlatmaz).

test.describe('giriş', () => {
  test('hatalı parola formda hata gösterir, oturum açılmaz', async ({ page }) => {
    await page.goto('/giris');
    await page.locator('#login-email').fill('surucu@otopark.local');
    await page.locator('#login-pw').fill('yanlis-parola');
    await page.locator('form button[type="submit"]').click();
    await expect(page.getByRole('alert')).toBeVisible();
    await expect(page).toHaveURL(/\/giris/);
  });
});

test.describe('sürücü → rezervasyon', () => {
  test('rezervasyon ekranı adımları, formu ve fiyat teklifini gösterir', async ({ page }) => {
    const errors = collectErrors(page);
    await login(page, 'driver');

    await page.goto('/surucu/rezervasyon');
    await expect(page.getByRole('heading', { name: 'Yer Rezervasyonu' })).toBeVisible();

    // Adım 1 (Seçim) bileşenleri
    await expect(page.getByLabel('Rezervasyon adımları').first()).toBeVisible();
    await expect(page.locator('#rz-plate')).toBeVisible();
    await expect(page.locator('#rz-disabled')).toBeAttached();
    await expect(page.locator('input[name="zone"]').first()).toBeVisible();
    await expect(page.locator('#rz-start')).toHaveValue(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/);
    await expect(page.locator('input[name="slotMode"]')).toHaveCount(2);

    // Varsayılan form (ilk bölge, +1 → +3 saat, otomatik yer) için fiyat teklifi gelir
    await expect(page.getByText(/Bu aralıkta yer (müsait|yok)/)).toBeVisible();

    // "Kendim seçeyim" → cep ızgarası (ya da "yer yok" mesajı) belirir
    await page.getByLabel(/Kendim seçeyim/).check();
    await expect(
      page.getByRole('radiogroup', { name: 'Park yeri seçin' }).or(page.getByText(/seçilebilecek .* yok/)),
    ).toBeVisible();

    // Liste kartı
    await expect(page.getByText('Rezervasyonlarım')).toBeVisible();

    expect(errors).toEqual([]);
  });
});

test.describe('operatör → kamera testi', () => {
  test('kamera ve görüntü işleme ekranı kartlarıyla açılır', async ({ page }) => {
    const errors = collectErrors(page);
    await login(page, 'operator');

    await page.goto('/operator/kamera-testi');
    await expect(page.getByRole('heading', { name: 'Kamera ve Görüntü İşleme Testi' })).toBeVisible();

    // Görüntü servisi kapalı olabilir: kartlar yine de çizilmeli
    for (const title of ['Servis Durumu', 'Kamera Ajanları', 'Plaka Tanıma Testi', 'Doluluk Analizi Testi']) {
      await expect(page.getByText(title, { exact: true })).toBeVisible();
    }
    await expect(page.getByText(/^Canlı Kare/)).toBeVisible();
    await expect(page.locator('#rec-lot')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Tanı' })).toBeDisabled(); // görsel seçilmeden

    expect(errors).toEqual([]);
  });
});
