import { expect, type Page } from '@playwright/test';

/**
 * Tohum (DbSeeder.cs / README "Demo hesaplar") test hesapları. Yalnızca yerel geliştirme verisidir;
 * başka bir ortamda E2E_<ROL>_EMAIL / E2E_<ROL>_PASSWORD ortam değişkenleriyle değiştirin.
 */
export const ACCOUNTS = {
  driver: {
    email: process.env.E2E_DRIVER_EMAIL || 'surucu@otopark.local',
    password: process.env.E2E_DRIVER_PASSWORD || 'Surucu123!',
    home: /\/surucu/,
  },
  operator: {
    email: process.env.E2E_OPERATOR_EMAIL || 'operator@otopark.local',
    password: process.env.E2E_OPERATOR_PASSWORD || 'Operator123!',
    home: /\/operator/,
  },
} as const;

export type Role = keyof typeof ACCOUNTS;

/** /giris formuyla oturum açar ve rolün ana sayfasına yönlendirmeyi bekler */
export async function login(page: Page, role: Role): Promise<void> {
  const acc = ACCOUNTS[role];
  await page.goto('/giris');
  await page.locator('#login-email').fill(acc.email);
  await page.locator('#login-pw').fill(acc.password);
  await page.locator('form button[type="submit"]').click();
  await expect(page).toHaveURL(acc.home);
}

/** Sayfa hatalarını (yakalanmamış istisna, console.error) toplar */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('console', (msg) => {
    if (msg.type() !== 'error') return;
    const text = msg.text();
    // Görüntü işleme servisi (8000) kapalıyken proxy 5xx döner — bu smoke testin konusu değil
    if (/\/vision\/|Failed to load resource/.test(text)) return;
    errors.push(`console: ${text}`);
  });
  return errors;
}
