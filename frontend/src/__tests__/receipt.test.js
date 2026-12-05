import { describe, expect, it } from 'vitest';
import { buildExitReceipt, buildPaymentReceipt, cleanReceiptLine, receiptMoney } from '../utils/receipt';

// Rust ReceiptPayload sınırları: başlık dolu, en çok 80 satır, satır başına en çok 240 bayt, denetim karakteri yok
const bytes = (s) => new TextEncoder().encode(s).length;
function expectValid(r) {
  expect(r.title.trim()).not.toBe('');
  expect(r.lines.length).toBeLessThanOrEqual(80);
  for (const line of r.lines) {
    expect(bytes(line)).toBeLessThanOrEqual(240);
    // eslint-disable-next-line no-control-regex
    expect(line).not.toMatch(/[\u0000-\u001f\u007f-\u009f]/);
  }
}

describe('fiş içeriği', () => {
  it('nakit ödeme fişi plaka, süre, tutar ve işlem numarasını içerir', () => {
    const r = buildPaymentReceipt({
      plate: '06 ABC 123',
      lotName: 'Gazi Üniversitesi',
      entryTime: '2026-12-05T08:00:00Z',
      paidAt: '2026-12-05T09:20:00Z',
      amount: 1234.5,
      paymentId: 42,
    });
    expectValid(r);
    expect(r.title).toBe('SharkPark');
    expect(r.lines).toContain('ÖDEME FİŞİ');
    expect(r.lines).toContain('Plaka: 06 ABC 123');
    expect(r.lines).toContain('Otopark: Gazi Üniversitesi');
    expect(r.lines).toContain('Süre: 1 sa 20 dk');
    expect(r.lines).toContain('Tutar: 1.234,50 TL');
    expect(r.lines).toContain('İşlem no: 42');
    expect(r.lines.join('\n')).not.toContain('₺'); // ESC/POS yazıcılar için "TL"
  });

  it('çıkış fişi ücretsiz çıkışı ayrıca belirtir', () => {
    const r = buildExitReceipt({ plate: '34 XY 99', lotCode: 'MERKEZ', fee: 0, sessionId: 7 });
    expectValid(r);
    expect(r.lines).toContain('ÇIKIŞ FİŞİ');
    expect(r.lines).toContain('Otopark: MERKEZ');
    expect(r.lines).toContain('Ücret: ödenmiş / ücretsiz');
    expect(r.lines).toContain('Oturum no: 7');
  });

  it('satırlar temizlenir ve bayt sınırına kısaltılır', () => {
    expect(cleanReceiptLine('a\nb\tc\u0007')).toBe('a b c');
    const long = cleanReceiptLine('ş'.repeat(500));
    expect(bytes(long)).toBeLessThanOrEqual(240);
    expectValid(buildPaymentReceipt({ plate: 'İ'.repeat(400), amount: 10 }));
  });

  it('tutar biçimi', () => {
    expect(receiptMoney(50)).toBe('50,00 TL');
    expect(receiptMoney('abc')).toBe('—');
  });
});
