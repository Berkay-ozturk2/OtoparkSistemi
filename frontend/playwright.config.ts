import { defineConfig, devices } from '@playwright/test';

/**
 * Uçtan uca (e2e) smoke testleri — `npm run test:e2e`
 *
 * Ön koşul: backend (http://localhost:5080, tohum verili) çalışıyor olmalı. Vite geliştirme sunucusu
 * açık değilse Playwright kendisi başlatır (`npm run dev`), açıksa onu kullanır.
 * Farklı bir ortamı test etmek için: E2E_BASE_URL=http://... npm run test:e2e
 */
const baseURL = process.env.E2E_BASE_URL || 'http://localhost:5173';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  timeout: 30_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL,
    locale: 'tr-TR',
    timezoneId: 'Europe/Istanbul',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  // Playwright'ın kendi Chromium'u: `npm run test:e2e:install`. İndirme istemiyorsanız sistemdeki
  // tarayıcıyı kullanın: E2E_CHANNEL=chrome (ya da msedge) npm run test:e2e
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], ...(process.env.E2E_CHANNEL ? { channel: process.env.E2E_CHANNEL } : {}) },
    },
  ],
  webServer: process.env.E2E_BASE_URL
    ? undefined
    : {
        command: 'npm run dev',
        url: baseURL,
        reuseExistingServer: true,
        timeout: 60_000,
      },
});
