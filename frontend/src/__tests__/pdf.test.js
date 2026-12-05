import { beforeEach, describe, expect, it, vi } from 'vitest';

const bridge = vi.hoisted(() => ({ saveFile: vi.fn() }));
vi.mock('../platform/bridge', () => bridge);
const doc = vi.hoisted(() => ({ buildPdf: vi.fn(() => new Uint8Array([37, 80, 68, 70, 45])) }));
vi.mock('../utils/pdfDocument.js', () => doc);

import { collectChartImages, downloadPdf, pdfFileName } from '../utils/pdf';

beforeEach(() => {
  bridge.saveFile.mockReset();
  doc.buildPdf.mockClear();
});

describe('PDF dışa aktarma girişi', () => {
  it('PDF modülünü tembel yükleyip köprüyle "pdf" türünde kaydeder', async () => {
    bridge.saveFile.mockResolvedValue({ status: 'downloaded' });
    const spec = { title: 'Gelir Raporu', tables: [] };
    await expect(downloadPdf(spec, 'gelir-raporu')).resolves.toEqual({ status: 'downloaded' });
    expect(doc.buildPdf).toHaveBeenCalledWith(spec);
    expect(bridge.saveFile).toHaveBeenCalledWith('gelir-raporu.pdf', new Uint8Array([37, 80, 68, 70, 45]), { kind: 'pdf' });
  });

  it('dosya adı .pdf ile biter', () => {
    expect(pdfFileName('a')).toBe('a.pdf');
    expect(pdfFileName('a.PDF')).toBe('a.PDF');
    expect(pdfFileName('  ')).toBe('rapor.pdf');
  });

  it('grafik kapsayıcısı yoksa görüntü yok', () => {
    expect(collectChartImages(null)).toEqual([]);
    expect(collectChartImages(document.createElement('div'))).toEqual([]);
  });
});
