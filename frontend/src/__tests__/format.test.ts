import { describe, expect, it } from 'vitest';
import {
  formatCurrency,
  formatDuration,
  formatPercent,
  fromDateTimeInput,
  isPermitValid,
  minutesSince,
  reservationStatus,
  timeAgo,
  toDateTimeInput,
} from '../utils/format';

// Intl çıktısındaki boşluk türleri (NBSP / dar NBSP) ortama göre değişebilir: karşılaştırmada sadeleştir
const plain = (s: string) => s.replace(/[  ]/g, ' ');

describe('formatCurrency — ücret', () => {
  it.each([
    [45.5, '₺45,50'],
    [400, '₺400,00'],
    [0, '₺0,00'],
    [4950, '₺4.950,00'],
    [1234567.891, '₺1.234.567,89'],
    ['12.5', '₺12,50'],
  ])('%s → %s', (value, expected) => {
    expect(plain(formatCurrency(value))).toBe(expected);
  });

  it('negatif tutarı (iade) işaretiyle gösterir', () => {
    expect(plain(formatCurrency(-20))).toBe('-₺20,00');
  });

  it.each([null, undefined, 'abc', NaN])('geçersiz %s → "—"', (value) => {
    expect(formatCurrency(value as never)).toBe('—');
  });
});

describe('formatDuration — süre (dakika)', () => {
  it.each([
    [0, '0 dk'],
    [0.4, '0 dk'],
    [1, '1 dk'],
    [45, '45 dk'],
    [60, '1 sa'],
    [135, '2 sa 15 dk'],
    [1440, '1 gün'],
    [1500, '1 gün 1 sa'],
    // gün varken dakika gösterilmez (3 gün 20 sa — Aktif Araçlar listesi)
    [3 * 1440 + 20 * 60 + 17, '3 gün 20 sa'],
  ])('%s dk → %s', (minutes, expected) => {
    expect(formatDuration(minutes)).toBe(expected);
  });

  it('negatif ve geçersiz değerleri 0 sayar', () => {
    expect(formatDuration(-30)).toBe('0 dk');
    expect(formatDuration(null)).toBe('0 dk');
    expect(formatDuration('abc' as never)).toBe('0 dk');
  });

  it('kesirli dakikaları yuvarlar', () => {
    expect(formatDuration(89.6)).toBe('1 sa 30 dk');
  });
});

describe('formatPercent', () => {
  it('oranı Türkçe yüzdeye çevirir', () => {
    expect(plain(formatPercent(0.5))).toBe('%50');
    expect(plain(formatPercent(0.625, 1))).toBe('%62,5');
    expect(formatPercent(null)).toBe('—');
  });
});

describe('geçen süre', () => {
  const now = Date.UTC(2026, 11, 2, 12, 0, 0);

  it('minutesSince tam dakikaları sayar, geleceği 0 kabul eder', () => {
    expect(minutesSince(new Date(now - 135 * 60000 - 30000), now)).toBe(135);
    expect(minutesSince(new Date(now + 60000), now)).toBe(0);
    expect(minutesSince(null, now)).toBe(0);
  });

  it.each([
    [5, 'az önce'],
    [45, '45 sn önce'],
    [3 * 60, '3 dk önce'],
    [2 * 3600, '2 sa önce'],
    [3 * 86400, '3 gün önce'],
  ])('timeAgo %s sn → %s', (sec, expected) => {
    expect(timeAgo(new Date(now - sec * 1000), now)).toBe(expected);
  });
});

describe('tarih girdileri', () => {
  it('toDateTimeInput → fromDateTimeInput gidiş-dönüşü aynı anı verir', () => {
    const d = new Date(2026, 10, 25, 8, 30);
    const input = toDateTimeInput(d);
    expect(input).toBe('2026-11-25T08:30');
    expect(fromDateTimeInput(input)).toBe(d.toISOString());
  });

  it('geçersiz girdide null döner', () => {
    expect(fromDateTimeInput('')).toBeNull();
    expect(fromDateTimeInput('olmayan-tarih')).toBeNull();
  });
});

describe('etiketler ve izin', () => {
  it('rezervasyon durumunu etiketler, bilinmeyeni olduğu gibi gösterir', () => {
    expect(reservationStatus('PendingPayment').label).toBeTruthy();
    expect(reservationStatus('Bilinmeyen').label).toBe('Bilinmeyen');
  });

  it('isPermitValid: yalnız onaylı ve süresi dolmamış izin geçerlidir', () => {
    const now = Date.UTC(2026, 11, 2);
    expect(isPermitValid({ status: 'Approved', validUntil: null }, now)).toBe(true);
    expect(isPermitValid({ status: 'Approved', validUntil: '2027-01-01T00:00:00Z' }, now)).toBe(true);
    expect(isPermitValid({ status: 'Approved', validUntil: '2026-01-01T00:00:00Z' }, now)).toBe(false);
    expect(isPermitValid({ status: 'Pending', validUntil: null }, now)).toBe(false);
    expect(isPermitValid(null, now)).toBe(false);
  });
});
