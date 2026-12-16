// Onay kuyruğu yardımcıları (React'siz, saf fonksiyonlar).
//  - Eski okumalar: araç kapıda beklerken anlamlıdır; belirli bir süreden eski okumalar listeden kendiliğinden düşer
//    (sunucuda kayıt silinmez, "Eski okumaları göster" ile yine görülebilir).
//  - Aynı plaka: aynı otoparkta aynı kapıdan okunan aynı plaka tek satırda gruplanır; satırdaki işlem en yeni
//    okumaya uygulanır, öbür tekrarlar reddedilerek kapatılır.

import { normalizePlate } from './plate';

/** Bu süreden (dakika) eski okumalar listede varsayılan olarak gösterilmez */
export const REVIEW_STALE_MINUTES = 60;

const time = (item) => {
  const t = new Date(item?.createdAt).getTime();
  return Number.isFinite(t) ? t : 0;
};

/** Okuma eski mi? (tarihi okunamayan okuma eski sayılmaz) */
export function isStaleReview(item, now = Date.now(), maxAgeMinutes = REVIEW_STALE_MINUTES) {
  const t = new Date(item?.createdAt).getTime();
  return Number.isFinite(t) && now - t > maxAgeMinutes * 60000;
}

/** { fresh, stale } — sıra korunur */
export function splitStaleReviews(items, now = Date.now(), maxAgeMinutes = REVIEW_STALE_MINUTES) {
  const fresh = [];
  const stale = [];
  (Array.isArray(items) ? items : []).forEach((i) => (isStaleReview(i, now, maxAgeMinutes) ? stale : fresh).push(i));
  return { fresh, stale };
}

/** Gruplama anahtarı: otopark + kapı + okunan plaka. Plakası okunamayan okuma tek başına kalır. */
export function reviewGroupKey(item) {
  const plate = normalizePlate(item?.plateRead || '');
  if (!plate) return `#${item?.id}`;
  return `${String(item?.lotCode || '').toUpperCase()}|${item?.gate || ''}|${plate}`;
}

/**
 * Okumaları gruplar. Dönen her grup: { key, item, duplicates, count }
 *  item       : gruptaki en yeni okuma (işlem buna uygulanır)
 *  duplicates : aynı plakanın daha eski okumaları
 * Gruplar, ilk okumalarının zamanına göre eskiden yeniye sıralanır (kuyruk sırası).
 */
export function groupReviews(items) {
  const map = new Map();
  (Array.isArray(items) ? items : []).forEach((i) => {
    const key = reviewGroupKey(i);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(i);
  });
  return [...map.entries()]
    .map(([key, list]) => {
      const sorted = [...list].sort((a, b) => time(b) - time(a));
      return { key, item: sorted[0], duplicates: sorted.slice(1), count: sorted.length, first: time(sorted[sorted.length - 1]) };
    })
    .sort((a, b) => a.first - b.first)
    .map(({ first, ...g }) => g);
}
