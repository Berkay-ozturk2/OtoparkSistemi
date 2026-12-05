// PDF dışa aktarma — hafif giriş noktası.
//
// jsPDF, autotable ve gömülü Türkçe font (utils/pdfDocument.js + pdfFonts.js) ana pakete girmez:
// yalnızca downloadPdf() çağrıldığında dinamik import() ile ayrı bir parça olarak yüklenir.
// Kaydetme platform köprüsüyle yapılır (web: indirme, masaüstü: yerel kaydetme penceresi).

import { saveFile } from '../platform/bridge';

/** "rapor" → "rapor.pdf"; zaten .pdf ile bitiyorsa olduğu gibi */
export function pdfFileName(name) {
  const base = String(name || 'rapor').trim() || 'rapor';
  return /\.pdf$/i.test(base) ? base : `${base}.pdf`;
}

/**
 * Rapor tanımından PDF üretip kaydeder.
 * @param {import('./pdfDocument').PdfSpec} spec
 * @param {string} fileName
 * @returns {Promise<{ status: 'saved'|'cancelled'|'downloaded' }>}  hata olursa reddedilir
 */
export async function downloadPdf(spec, fileName) {
  const { buildPdf } = await import('./pdfDocument.js');
  const bytes = buildPdf(spec);
  return saveFile(pdfFileName(fileName), bytes, { kind: 'pdf' });
}

/**
 * Bir kapsayıcıdaki grafik tuvallerini (chart.js) PDF'e gömülecek PNG görüntülerine çevirir.
 * Koyu temada grafik yazıları açık renktir; okunur kalsın diye görüntü, grafiğin bulunduğu kartın
 * arka plan rengiyle doldurulur (ekranda nasıl görünüyorsa PDF'te de öyle görünür).
 * Başlık, tuvalin bulunduğu kartın başlığından alınır.
 * @param {HTMLElement|null} root
 * @returns {Array<{ title?: string, dataUrl: string, aspect: number }>}
 */
export function collectChartImages(root) {
  if (!root || typeof root.querySelectorAll !== 'function') return [];
  const images = [];
  root.querySelectorAll('canvas').forEach((canvas) => {
    const { width, height } = canvas;
    if (!width || !height) return;
    try {
      const card = canvas.closest('.card');
      const out = document.createElement('canvas');
      out.width = width;
      out.height = height;
      const ctx = out.getContext('2d');
      if (!ctx) return;
      const bg = card ? getComputedStyle(card).backgroundColor : '';
      ctx.fillStyle = bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent' ? bg : '#ffffff';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(canvas, 0, 0);
      const title = card?.querySelector('.card-header')?.textContent?.replace(/\s+/g, ' ').trim() || undefined;
      images.push({ title, dataUrl: out.toDataURL('image/png'), aspect: height / width });
    } catch {
      // Tuval okunamıyorsa (ör. test ortamı) grafik atlanır; tablolar yine yazılır.
    }
  });
  return images;
}
