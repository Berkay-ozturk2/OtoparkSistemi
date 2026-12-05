import { describe, expect, it } from 'vitest';
import { buildPdf } from '../utils/pdfDocument';

// Gerçek jsPDF + autotable ile uçtan uca üretim (sahte modül yok)
const text = (bytes) => new TextDecoder('latin1').decode(bytes);
const pageCount = (bytes) => (text(bytes).match(/\/Type \/Page[^s]/g) || []).length;
const PNG_1X1 =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

const spec = {
  title: 'Gelir Raporu',
  subtitle: '01.11.2026 – 30.11.2026 · Tüm otoparklar · Günlük gruplama',
  summary: [
    { label: 'Toplam gelir', value: '₺1.234,50' },
    { label: 'İşlem sayısı', value: '42' },
    { label: 'Oturum başına ort.', value: '₺29,39' },
    { label: 'En yüksek dönem', value: '₺310,00', sub: '14.11.2026' },
  ],
  tables: [
    {
      title: 'Günlük dönem tablosu',
      head: ['Dönem', 'İşlem', 'Gelir'],
      body: [['Şubat', 3, '₺10,00']],
      foot: [['Toplam', 3, '₺10,00']],
      align: { 1: 'right', 2: 'right' },
    },
  ],
  notes: ['Günlük pik saat, en çok girişin kaydedildiği saattir.'],
};

describe('buildPdf', () => {
  it('geçerli PDF üretir ve Türkçe fontu gömer', () => {
    const bytes = buildPdf(spec, { now: new Date('2026-12-05T10:00:00Z') });
    expect(bytes).toBeInstanceOf(Uint8Array);
    expect(text(bytes.slice(0, 5))).toBe('%PDF-');
    const raw = text(bytes);
    expect(raw).toContain('DejaVuSans');
    expect(raw).toContain('/FontFile2'); // TrueType font dosyası gömülü
    expect(pageCount(bytes)).toBe(1);
  });

  it('uzun tablo birden çok sayfaya taşar', () => {
    const body = Array.from({ length: 220 }, (_, i) => [`Gün ${i + 1}`, i, `₺${i},00`]);
    const bytes = buildPdf({ ...spec, tables: [{ ...spec.tables[0], body }] });
    expect(pageCount(bytes)).toBeGreaterThan(1);
  });

  it('grafik görüntüsünü gömer', () => {
    const bytes = buildPdf({ ...spec, images: [{ title: 'Grafik', dataUrl: PNG_1X1, aspect: 0.5 }] });
    expect(text(bytes)).toContain('/Subtype /Image');
  });

  it('başlık zorunludur', () => {
    expect(() => buildPdf({})).toThrow(TypeError);
  });
});
