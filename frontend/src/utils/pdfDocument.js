// PDF rapor üretimi (jsPDF + jspdf-autotable + gömülü Türkçe font).
//
// Bu modül ağırdır (jsPDF ve font): yalnızca utils/pdf.js içindeki dinamik import() ile, kullanıcı
// "PDF indir"e bastığında yüklenir; ana pakete girmez. Web ve masaüstünde aynı çıktıyı üretir.

import { jsPDF } from 'jspdf';
import { autoTable } from 'jspdf-autotable';
import { PDF_FONT_BOLD, PDF_FONT_FAMILY, PDF_FONT_REGULAR } from './pdfFonts';

// SharkPark paleti: Raven Black, Powder Blue, Poppy Red (+ beyaz kâğıt için nötrler)
const COLOR = {
  ink: [8, 4, 2],
  accent: [182, 223, 245],
  alert: [224, 9, 31],
  muted: [96, 102, 110],
  line: [214, 219, 224],
  zebra: [243, 247, 250],
  card: [246, 249, 252],
};

const MARGIN = 14; // mm
const FOOTER_SPACE = 16; // mm
const MAX_IMAGE_HEIGHT = 105; // mm

/**
 * @typedef {{ label: string, value: string, sub?: string }} PdfSummaryItem
 * @typedef {{ title?: string, dataUrl: string, aspect: number }} PdfImage  aspect = yükseklik / genişlik
 * @typedef {{ title?: string, head: string[], body: Array<Array<string|number>>, foot?: Array<Array<string|number>>,
 *             align?: Record<number, 'left'|'center'|'right'> }} PdfTable
 * @typedef {{ title: string, subtitle?: string, summary?: PdfSummaryItem[], images?: PdfImage[],
 *             tables?: PdfTable[], notes?: string[] }} PdfSpec
 */

function registerFonts(doc) {
  doc.addFileToVFS(`${PDF_FONT_FAMILY}.ttf`, PDF_FONT_REGULAR);
  doc.addFont(`${PDF_FONT_FAMILY}.ttf`, PDF_FONT_FAMILY, 'normal');
  doc.addFileToVFS(`${PDF_FONT_FAMILY}-Bold.ttf`, PDF_FONT_BOLD);
  doc.addFont(`${PDF_FONT_FAMILY}-Bold.ttf`, PDF_FONT_FAMILY, 'bold');
  doc.setFont(PDF_FONT_FAMILY, 'normal');
}

function formatStamp(date) {
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Istanbul',
  }).format(date);
}

const cell = (v) => (v === null || v === undefined ? '' : String(v));

/**
 * Rapor tanımından PDF üretir.
 * @param {PdfSpec} spec
 * @param {{ now?: Date }} [opts]
 * @returns {Uint8Array} PDF baytları
 */
export function buildPdf(spec, { now = new Date() } = {}) {
  if (!spec || !spec.title) throw new TypeError('buildPdf: başlık gerekli.');
  const doc = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true });
  registerFonts(doc);
  doc.setProperties({ title: spec.title, subject: spec.subtitle || spec.title, creator: 'SharkPark', author: 'SharkPark' });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const contentW = pageW - MARGIN * 2;
  let y = MARGIN;

  const ensureSpace = (height) => {
    if (y + height > pageH - FOOTER_SPACE) {
      doc.addPage();
      y = MARGIN + 2;
    }
  };

  const sectionTitle = (text) => {
    if (!text) return;
    ensureSpace(12);
    doc.setFont(PDF_FONT_FAMILY, 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...COLOR.ink);
    doc.text(text, MARGIN, y + 4);
    y += 7;
  };

  // --- Başlık ---
  doc.setFillColor(...COLOR.ink);
  doc.rect(0, 0, pageW, 4, 'F');
  doc.setFillColor(...COLOR.alert);
  doc.rect(0, 4, 26, 1.2, 'F');
  y = MARGIN + 2;
  doc.setFont(PDF_FONT_FAMILY, 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...COLOR.muted);
  doc.text('SharkPark · Akıllı Otopark Sistemi', MARGIN, y);
  doc.setFont(PDF_FONT_FAMILY, 'normal');
  doc.text(`Oluşturulma: ${formatStamp(now)}`, pageW - MARGIN, y, { align: 'right' });
  y += 8;
  doc.setFont(PDF_FONT_FAMILY, 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...COLOR.ink);
  doc.text(spec.title, MARGIN, y);
  y += 6;
  if (spec.subtitle) {
    doc.setFont(PDF_FONT_FAMILY, 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...COLOR.muted);
    const lines = doc.splitTextToSize(spec.subtitle, contentW);
    doc.text(lines, MARGIN, y);
    y += lines.length * 4.6;
  }
  y += 3;

  // --- Özet kartları (satır başına en çok 4) ---
  const summary = (spec.summary || []).filter((s) => s && s.label);
  if (summary.length) {
    const perRow = Math.min(4, summary.length);
    const gap = 3;
    const cardW = (contentW - gap * (perRow - 1)) / perRow;
    const cardH = 17;
    summary.forEach((item, i) => {
      const col = i % perRow;
      if (col === 0) {
        if (i > 0) y += cardH + gap;
        ensureSpace(cardH);
      }
      const x = MARGIN + col * (cardW + gap);
      doc.setFillColor(...COLOR.card);
      doc.setDrawColor(...COLOR.line);
      doc.roundedRect(x, y, cardW, cardH, 2, 2, 'FD');
      doc.setFont(PDF_FONT_FAMILY, 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...COLOR.muted);
      doc.text(doc.splitTextToSize(cell(item.label), cardW - 6)[0] || '', x + 3, y + 5);
      doc.setFont(PDF_FONT_FAMILY, 'bold');
      doc.setFontSize(12);
      doc.setTextColor(...COLOR.ink);
      doc.text(doc.splitTextToSize(cell(item.value), cardW - 6)[0] || '', x + 3, y + 11);
      if (item.sub) {
        doc.setFont(PDF_FONT_FAMILY, 'normal');
        doc.setFontSize(7);
        doc.setTextColor(...COLOR.muted);
        doc.text(doc.splitTextToSize(cell(item.sub), cardW - 6)[0] || '', x + 3, y + 15);
      }
    });
    y += cardH + 6;
  }

  // --- Grafikler (ekrandaki grafiklerin görüntüsü) ---
  for (const image of spec.images || []) {
    if (!image?.dataUrl || !(image.aspect > 0)) continue;
    let w = contentW;
    let h = w * image.aspect;
    if (h > MAX_IMAGE_HEIGHT) {
      h = MAX_IMAGE_HEIGHT;
      w = h / image.aspect;
    }
    sectionTitle(image.title);
    ensureSpace(h + 4);
    doc.addImage(image.dataUrl, 'PNG', MARGIN + (contentW - w) / 2, y, w, h, undefined, 'FAST');
    y += h + 6;
  }

  // --- Tablolar ---
  for (const table of spec.tables || []) {
    if (!table?.head?.length) continue;
    sectionTitle(table.title);
    ensureSpace(14);
    const columnStyles = {};
    Object.entries(table.align || {}).forEach(([index, halign]) => {
      columnStyles[index] = { halign };
    });
    autoTable(doc, {
      startY: y,
      margin: { left: MARGIN, right: MARGIN, bottom: FOOTER_SPACE },
      head: [table.head.map(cell)],
      body: (table.body || []).map((row) => row.map(cell)),
      foot: table.foot ? table.foot.map((row) => row.map(cell)) : undefined,
      showFoot: 'lastPage',
      theme: 'grid',
      styles: { font: PDF_FONT_FAMILY, fontSize: 8.5, cellPadding: 1.8, textColor: COLOR.ink, lineColor: COLOR.line, lineWidth: 0.2 },
      headStyles: { font: PDF_FONT_FAMILY, fontStyle: 'bold', fillColor: COLOR.ink, textColor: [255, 255, 255] },
      footStyles: { font: PDF_FONT_FAMILY, fontStyle: 'bold', fillColor: COLOR.accent, textColor: COLOR.ink },
      alternateRowStyles: { fillColor: COLOR.zebra },
      columnStyles,
    });
    y = (doc.lastAutoTable?.finalY ?? y) + 7;
  }

  // --- Notlar ---
  const notes = (spec.notes || []).filter(Boolean);
  if (notes.length) {
    doc.setFont(PDF_FONT_FAMILY, 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLOR.muted);
    for (const note of notes) {
      const lines = doc.splitTextToSize(note, contentW);
      ensureSpace(lines.length * 3.8 + 1);
      doc.text(lines, MARGIN, y);
      y += lines.length * 3.8 + 1.5;
    }
  }

  // --- Sayfa altı ---
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...COLOR.line);
    doc.line(MARGIN, pageH - 11, pageW - MARGIN, pageH - 11);
    doc.setFont(PDF_FONT_FAMILY, 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLOR.muted);
    doc.text(`SharkPark · ${spec.title}`, MARGIN, pageH - 7);
    doc.text(`Sayfa ${i} / ${pages}`, pageW - MARGIN, pageH - 7, { align: 'right' });
  }

  return new Uint8Array(doc.output('arraybuffer'));
}
