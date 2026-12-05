import { useState } from 'react';
import { useToast } from './Toast';
import { collectChartImages, downloadPdf } from '../utils/pdf';

/**
 * Rapor sayfaları için ortak "CSV indir" + "PDF indir" düğmeleri.
 * Web'de dosya indirilir; masaüstünde yerel kaydetme penceresi açılır (platform/bridge.saveFile).
 *
 *  onCsv       : CSV'yi üreten fonksiyon (utils/csv.downloadCsv çağırır)
 *  buildPdf    : (images) => PdfSpec — images, chartsRef içindeki grafiklerin görüntüleri
 *  pdfFileName : önerilen PDF adı
 *  chartsRef   : grafikleri içeren kapsayıcının ref'i (isteğe bağlı)
 *  disabled    : veri yoksa true
 */
export default function ReportExportButtons({ onCsv, buildPdf, pdfFileName, chartsRef, disabled = false }) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  const exportPdf = async () => {
    setBusy(true);
    try {
      const spec = buildPdf(collectChartImages(chartsRef?.current || null));
      const result = await downloadPdf(spec, pdfFileName);
      if (result.status === 'saved') toast.success('PDF kaydedildi.');
      else if (result.status === 'downloaded') toast.success('PDF indirildi.');
    } catch (err) {
      toast.error(err?.message ? `PDF oluşturulamadı: ${err.message}` : 'PDF oluşturulamadı.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button type="button" className="btn btn-outline-secondary" onClick={onCsv} disabled={disabled}>
        <i aria-hidden="true" className="bi bi-filetype-csv me-1" />
        CSV indir
      </button>
      <button type="button" className="btn btn-outline-secondary" onClick={exportPdf} disabled={disabled || busy} aria-busy={busy}>
        {busy ? (
          <span className="spinner-border spinner-border-sm me-1" aria-hidden="true" />
        ) : (
          <i aria-hidden="true" className="bi bi-filetype-pdf me-1" />
        )}
        PDF indir
      </button>
    </>
  );
}
