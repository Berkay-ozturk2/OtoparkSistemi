// Manuel Geçiş ekranına başka ekrandan (Canlı Operasyon, onay kuyruğu) plaka ve otopark aktarımı.
// Yalnızca formu doldurur; işlem kullanıcı "Giriş/Çıkış Yap"a basmadan yapılmaz.
//   /operator/manuel-gecis?lot=GAZI&plate=06ABC123&gate=Exit

import { normalizePlate } from './plate';

const LOT_RE = /^[A-Za-z0-9_-]{1,20}$/;

/**
 * Sorgu parametrelerini doğrulayıp okur. Geçersiz değerler yok sayılır.
 * @param {URLSearchParams} params
 * @returns {{ lot: string|null, plate: string, gate: 'Entry'|'Exit' }}
 */
export function parseManualPrefill(params) {
  const rawLot = params?.get?.('lot') || '';
  const lot = LOT_RE.test(rawLot) ? rawLot.toUpperCase() : null;
  const plate = normalizePlate(params?.get?.('plate') || '').slice(0, 12);
  const gate = params?.get?.('gate') === 'Entry' ? 'Entry' : 'Exit';
  return { lot, plate, gate };
}

/** Manuel Geçiş adresi (boş alanlar eklenmez) */
export function manualPrefillUrl({ lot, plate, gate = 'Exit' } = {}) {
  const sp = new URLSearchParams();
  if (lot) sp.set('lot', lot);
  const p = normalizePlate(plate || '');
  if (p) sp.set('plate', p);
  sp.set('gate', gate === 'Entry' ? 'Entry' : 'Exit');
  return `/operator/manuel-gecis?${sp.toString()}`;
}

/** Aktif oturumlar içinde plakayı arar (boşluk / büyük-küçük harf farkı yok sayılır) */
export function findActiveSession(sessions, plate) {
  const target = normalizePlate(plate || '');
  if (!target) return null;
  return (Array.isArray(sessions) ? sessions : []).find((s) => normalizePlate(s?.plate || '') === target) || null;
}
