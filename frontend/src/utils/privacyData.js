// Veri mahremiyeti ekranının saf yardımcıları (test edilebilir; React'e bağlı değil).
// Sunucu sözleşmesi: GET /api/admin/privacy/status, GET /api/open/entries/hourly (docs/MAHREMIYET.md, §15)

import { buildCsv, csvNumber } from './csv';

const tr = (n, digits = 0) =>
  Number(n || 0).toLocaleString('tr-TR', { minimumFractionDigits: 0, maximumFractionDigits: digits });

/** "2026-12-04" → "04.12.2026 Cum" (geçersizse olduğu gibi) */
export function formatOpenDay(value) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
  if (!m) return String(value ?? '');
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
  const day = d.toLocaleDateString('tr-TR', { weekday: 'short', timeZone: 'UTC' });
  return `${m[3]}.${m[2]}.${m[1]} ${day}`;
}

/**
 * Durum kartlarının metinleri ve uyarılar (masaüstü uygulamasıyla aynı kurallar).
 * @param {object} status  PrivacyStatusDto
 */
export function summarizePrivacyStatus(status) {
  if (!status) return null;
  const mode = String(status.anonymizationMode || '');
  const isDelete = mode.toLowerCase() === 'delete';
  const isHmac = mode.toLowerCase() === 'hmac';
  const keyMissing = !!status.hmacKeyEphemeral || !status.hmacKeyConfigured;
  const legacy = Number(status.legacyHashRecords) || 0;

  const warnings = [];
  if (legacy > 0)
    warnings.push(
      `${tr(legacy)} kayıtta anahtarsız eski özet (HASH:) var. Bu özetler aday plakalar denenerek geri bulunabilir; "Eski özetleri temizle" ile rastgele belirtece çevirin.`,
    );
  if (!isDelete && keyMissing)
    warnings.push(
      'HMAC anahtarı tanımlı değil, sunucu geçici anahtar kullanıyor. Sunucuda Privacy:PlateHmacKey (ortam değişkeni Privacy__PlateHmacKey) tanımlayın; anahtarı appsettings dosyasına yazmayın.',
    );
  if (!status.dpEnabled) warnings.push('Diferansiyel mahremiyet yayını kapalı; yeni günler yayımlanmıyor (DifferentialPrivacy:Enabled).');

  const last = /^\d{4}-\d{2}-\d{2}$/.test(String(status.dpLastPublishedDate || ''))
    ? formatOpenDay(status.dpLastPublishedDate).slice(0, 10)
    : null;

  return {
    mode: isDelete ? 'Silme' : isHmac ? 'HMAC takma ad' : mode || '—',
    modeDetail: isDelete
      ? 'Süresi dolan plaka rastgele belirteçle silinir'
      : isHmac
        ? 'Anahtarlı 96 bit takma ad; aynı plaka eşleşir'
        : 'Sunucu kipi',
    key: keyMissing ? 'Geçici' : 'Tanımlı',
    keyDetail: keyMissing ? 'Yeniden başlatmada takma adlar eşleşmez' : 'Anahtar depoda ve veritabanında yok',
    legacyRecords: legacy,
    legacy: tr(legacy),
    legacyDetail: legacy === 0 ? 'Anahtarsız eski özet kalmadı' : 'Geri çözülebilir, temizlenmeli',
    pseudonyms: tr(status.hmacRecords),
    tokens: tr(status.tokenRecords),
    dp: status.dpEnabled ? `ε = ${tr(status.dpEpsilon, 3)}` : 'Kapalı',
    dpDetail: `Gün başına bütçe · k = ${tr(status.dpContributionBound)} · ölçek b = ${tr(status.dpNoiseScale, 2)}`,
    error: `±${tr(status.dpExpectedAbsoluteErrorPerHour, 2)} araç`,
    published: `${tr(status.dpPublishedDays)} gün`,
    publishedDetail: last ? `Son yayın ${last}` : 'Henüz yayın yok',
    protectedUnit: status.dpProtectedUnit || '',
    mechanism: status.dpMechanism || '',
    warnings,
  };
}

/** Bir dizinin saat değeri (eksikse 0) */
const at = (list, hour) => (Array.isArray(list) && hour < list.length ? Number(list[hour]) || 0 : 0);

/**
 * Saat başına ortalama giriş. Yansız `noisyCounts` kullanılır (0'ın altı kırpılmış `counts` ortalaması
 * yukarı kayar). @returns {number[]} 24 değer, 2 ondalık
 */
export function averageNoisyByHour(items) {
  const list = Array.isArray(items) ? items : [];
  return Array.from({ length: 24 }, (_, h) =>
    list.length ? Math.round((list.reduce((sum, it) => sum + at(it.noisyCounts, h), 0) / list.length) * 100) / 100 : 0,
  );
}

/** Yayımlanan sayılara göre pik saat ("08:00") ya da "—" */
export function peakHourLabel(counts) {
  const list = Array.isArray(counts) ? counts.map((c) => Number(c) || 0) : [];
  if (!list.length) return '—';
  const max = Math.max(...list);
  return max <= 0 ? '—' : `${String(list.indexOf(max)).padStart(2, '0')}:00`;
}

/** Tablo için günler: yeniden eskiye, aynı günde otopark koduna göre */
export function sortOpenDays(items) {
  return [...(Array.isArray(items) ? items : [])].sort(
    (a, b) => String(b.date).localeCompare(String(a.date)) || String(a.lotCode).localeCompare(String(b.lotCode)),
  );
}

/**
 * Açık veri CSV'si: her satır bir otopark-gün-saat. Plaka ya da kişi alanı yoktur.
 * @returns {string|null}  BOM'lu CSV metni; veri yoksa null
 */
export function buildOpenDataCsv(data) {
  const items = Array.isArray(data?.items) ? data.items : [];
  if (!items.length) return null;
  const rows = [
    ['Mekanizma', data.mechanism || ''],
    ['Not', data.note || ''],
    [],
    ['Tarih', 'Otopark', 'Saat', 'Gürültülü sayı (yansız)', 'Gösterim sayısı', 'ε', 'k', 'Beklenen hata/saat'],
  ];
  [...items]
    .sort((a, b) => String(a.date).localeCompare(String(b.date)) || String(a.lotCode).localeCompare(String(b.lotCode)))
    .forEach((day) => {
      for (let h = 0; h < 24; h += 1) {
        rows.push([
          day.date,
          day.lotCode,
          `${String(h).padStart(2, '0')}:00`,
          at(day.noisyCounts, h),
          at(day.counts, h),
          csvNumber(day.epsilon, 3),
          day.contributionBound ?? '',
          csvNumber(day.expectedAbsoluteErrorPerHour, 2),
        ]);
      }
    });
  return buildCsv(['Korunan birim', data.protectedUnit || ''], rows);
}

/** "sharkpark-acik-veri-20261121-20261204.csv" */
export function openDataFileName(data) {
  const from = String(data?.from || '').replace(/-/g, '');
  const to = String(data?.to || '').replace(/-/g, '');
  return from && to ? `sharkpark-acik-veri-${from}-${to}.csv` : 'sharkpark-acik-veri.csv';
}

/** Tarih aralığı denetimi (gün anahtarları yyyy-MM-dd). Hata varsa mesaj, yoksa null. */
export function validateOpenRange(from, to, maxDays = 366) {
  if (!from || !to) return 'Açık veri için başlangıç ve bitiş tarihi seçin.';
  if (from > to) return 'Başlangıç tarihi bitiş tarihinden sonra olamaz.';
  const days = (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000;
  if (days >= maxDays) return `Tarih aralığı en çok ${maxDays} gün olabilir.`;
  return null;
}
