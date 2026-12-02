// Üstel geri çekilme: 1 sn, 2 sn, 4 sn … en çok 30 sn; ±%20 rastgele sapma (tüm istemciler aynı anda
// sunucuya yüklenmesin). attempt <= 0 için 0 döner (ilk deneme beklemesiz).
export const BACKOFF_BASE_MS = 1000;
export const BACKOFF_MAX_MS = 30000;

export function backoffDelay(attempt, { base = BACKOFF_BASE_MS, max = BACKOFF_MAX_MS } = {}) {
  if (attempt <= 0) return 0;
  const raw = Math.min(max, base * 2 ** (attempt - 1));
  const jitter = raw * 0.2 * (Math.random() * 2 - 1);
  return Math.max(0, Math.round(raw + jitter));
}
