import { describe, expect, it } from 'vitest';
import {
  averageNoisyByHour,
  buildOpenDataCsv,
  formatOpenDay,
  openDataFileName,
  peakHourLabel,
  sortOpenDays,
  summarizePrivacyStatus,
  validateOpenRange,
} from '../utils/privacyData';

const status = {
  anonymizationMode: 'Hmac',
  hmacKeyConfigured: true,
  hmacKeyEphemeral: false,
  legacyHashRecords: 0,
  hmacRecords: 1200,
  tokenRecords: 35,
  dpEnabled: true,
  dpEpsilon: 1,
  dpContributionBound: 2,
  dpNoiseScale: 2,
  dpExpectedAbsoluteErrorPerHour: 2,
  dpPublishedDays: 14,
  dpLastPublishedDate: '2026-12-04',
  dpProtectedUnit: 'Bir aracın bir gündeki tüm girişleri',
  dpMechanism: 'Laplace',
};

const day = (date, lotCode, noisy, counts = noisy.map((n) => Math.max(0, n))) => ({
  date,
  lotCode,
  noisyCounts: noisy,
  counts,
  total: counts.reduce((a, b) => a + b, 0),
  noisyTotal: noisy.reduce((a, b) => a + b, 0),
  epsilon: 1,
  contributionBound: 2,
  expectedAbsoluteErrorPerHour: 2,
  publishedAt: '2026-12-05T00:10:00Z',
});

describe('mahremiyet durumu özeti', () => {
  it('sorunsuz HMAC kipinde uyarı yok', () => {
    const s = summarizePrivacyStatus(status);
    expect(s.mode).toBe('HMAC takma ad');
    expect(s.key).toBe('Tanımlı');
    expect(s.dp).toBe('ε = 1');
    expect(s.publishedDetail).toBe('Son yayın 04.12.2026');
    expect(s.warnings).toEqual([]);
  });

  it('eski özet, geçici anahtar ve kapalı DP uyarı üretir', () => {
    const s = summarizePrivacyStatus({ ...status, legacyHashRecords: 3, hmacKeyEphemeral: true, dpEnabled: false });
    expect(s.legacyRecords).toBe(3);
    expect(s.key).toBe('Geçici');
    expect(s.dp).toBe('Kapalı');
    expect(s.warnings).toHaveLength(3);
  });

  it('silme kipinde anahtar uyarısı verilmez', () => {
    expect(summarizePrivacyStatus({ ...status, anonymizationMode: 'Delete', hmacKeyConfigured: false }).warnings).toEqual([]);
  });
});

describe('açık veri', () => {
  const items = [day('2026-12-03', 'GAZI', [1, -1, ...Array(22).fill(0)]), day('2026-12-04', 'GAZI', [3, 5, ...Array(22).fill(0)])];

  it('ortalama yansız (gürültülü) sayılarla hesaplanır', () => {
    const avg = averageNoisyByHour(items);
    expect(avg).toHaveLength(24);
    expect(avg[0]).toBe(2);
    expect(avg[1]).toBe(2); // (-1 + 5) / 2 — kırpılmış sayılar kullanılsaydı 2,5 olurdu
    expect(averageNoisyByHour([])).toEqual(Array(24).fill(0));
  });

  it('pik saat ve sıralama', () => {
    expect(peakHourLabel([0, 4, 9, 1])).toBe('02:00');
    expect(peakHourLabel([0, 0])).toBe('—');
    expect(sortOpenDays(items).map((d) => d.date)).toEqual(['2026-12-04', '2026-12-03']);
    expect(formatOpenDay('2026-12-04')).toMatch(/^04\.12\.2026 /);
  });

  it('CSV her otopark-gün-saat için bir satır içerir ve plaka alanı yoktur', () => {
    const csv = buildOpenDataCsv({ protectedUnit: 'birim', mechanism: 'Laplace', note: 'not', from: '2026-12-03', to: '2026-12-04', items });
    expect(csv.startsWith('﻿')).toBe(true);
    const lines = csv.slice(1).split('\r\n');
    expect(lines[0]).toBe('Korunan birim;birim');
    expect(lines).toContain('Tarih;Otopark;Saat;Gürültülü sayı (yansız);Gösterim sayısı;ε;k;Beklenen hata/saat');
    expect(lines.filter((l) => /^2026-12-0[34];GAZI;/.test(l))).toHaveLength(48);
    expect(lines).toContain('2026-12-03;GAZI;01:00;-1;0;1,000;2;2,00');
    expect(csv.toLowerCase()).not.toContain('plaka');
    expect(buildOpenDataCsv({ items: [] })).toBeNull();
    expect(openDataFileName({ from: '2026-12-03', to: '2026-12-04' })).toBe('sharkpark-acik-veri-20261203-20261204.csv');
  });

  it('tarih aralığı denetimi', () => {
    expect(validateOpenRange('2026-12-01', '2026-12-14')).toBeNull();
    expect(validateOpenRange('2026-12-14', '2026-12-01')).toMatch(/sonra olamaz/);
    expect(validateOpenRange('2025-01-01', '2026-12-01')).toMatch(/en çok 366/);
    expect(validateOpenRange('', '2026-12-01')).toMatch(/seçin/);
  });
});
