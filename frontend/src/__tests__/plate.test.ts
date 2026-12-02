import { describe, expect, it } from 'vitest';
import { formatPlate, isValidPlate, normalizePlate, plateError, splitPlate } from '../utils/plate';

describe('normalizePlate', () => {
  it('boşlukları ve ayraçları siler, büyük harfe çevirir', () => {
    expect(normalizePlate('34 abc 123')).toBe('34ABC123');
    expect(normalizePlate(' 06-eng-061 ')).toBe('06ENG061');
  });

  it('Türkçe karakterleri ASCII karşılığına çevirir', () => {
    expect(normalizePlate('34 çşğ 12')).toBe('34CSG12');
    expect(normalizePlate('06 İÖÜ 99')).toBe('06IOU99');
    // küçük i / ı ikisi de I olur (toUpperCase'in tr-TR'de İ üretmesine düşmez)
    expect(normalizePlate('35 ıi 1234')).toBe('35II1234');
  });

  it('boş girdiler boş dizgeye döner, sayılar dizgeye çevrilir', () => {
    expect(normalizePlate(null)).toBe('');
    expect(normalizePlate(undefined)).toBe('');
    expect(normalizePlate('')).toBe('');
    expect(normalizePlate(34)).toBe('34');
  });
});

describe('formatPlate', () => {
  it.each([
    ['34ABC123', '34 ABC 123'],
    ['06eng061', '06 ENG 061'],
    ['07h5521', '07 H 5521'],
    ['34 klm 482', '34 KLM 482'],
  ])('%s → %s', (input, expected) => {
    expect(formatPlate(input)).toBe(expected);
  });

  it('tanınmayan biçimi normalleştirip olduğu gibi döndürür', () => {
    expect(formatPlate('abc-123')).toBe('ABC123');
    expect(formatPlate('XX')).toBe('XX');
  });

  it('boş girdi için boş dizge döner', () => {
    expect(formatPlate(null)).toBe('');
  });
});

describe('splitPlate', () => {
  it('il kodu / harf / rakam olarak ayırır', () => {
    expect(splitPlate('34 abc 123')).toEqual({ city: '34', letters: 'ABC', digits: '123' });
  });

  it('biçim dışı plakada null döner', () => {
    expect(splitPlate('ABC')).toBeNull();
    expect(splitPlate('')).toBeNull();
  });
});

describe('isValidPlate — Türk plaka kuralları', () => {
  it.each([
    '01 A 1234', // 1 harf + 4 rakam
    '81 B 12345', // 1 harf + 5 rakam
    '34 AB 123', // 2 harf + 3 rakam
    '06 AB 1903', // 2 harf + 4 rakam
    '34 ABC 12', // 3 harf + 2 rakam
    '35 KLM 482', // 3 harf + 3 rakam
  ])('geçerli: %s', (plate) => {
    expect(isValidPlate(plate)).toBe(true);
  });

  it.each([
    ['00 ABC 123', 'il kodu 00'],
    ['82 ABC 123', 'il kodu 81’den büyük'],
    ['34 A 123', '1 harf + 3 rakam'],
    ['34 AB 12', '2 harf + 2 rakam'],
    ['34 ABC 1234', '3 harf + 4 rakam'],
    ['34 ABCD 12', '4 harf'],
    ['3 ABC 123', 'tek haneli il kodu'],
    ['ABC 123', 'il kodu yok'],
    ['', 'boş'],
  ])('geçersiz: %s (%s)', (plate) => {
    expect(isValidPlate(plate)).toBe(false);
  });

  it('küçük harf ve Türkçe karakterli girdiyi normalleştirip doğrular', () => {
    expect(isValidPlate('34 çşğ 12')).toBe(true);
  });
});

describe('plateError', () => {
  it('boş girdide "Plaka girin." döner', () => {
    expect(plateError('')).toBe('Plaka girin.');
    expect(plateError(null)).toBe('Plaka girin.');
  });

  it('geçersiz biçimde açıklayıcı mesaj döner', () => {
    expect(plateError('99 X 1')).toMatch(/Geçerli bir Türk plakası/);
  });

  it('geçerli plakada null döner', () => {
    expect(plateError('34 abc 123')).toBeNull();
  });
});
