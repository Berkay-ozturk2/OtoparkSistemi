// Gişe fişi içeriği (masaüstü fiş yazıcısı; bkz. platform/bridge.printReceipt).
// Rust tarafı sınırları: başlık boş olamaz, en çok 80 satır, satır başına en çok 240 bayt, denetim
// karakteri yok. ESC/POS yazıcıların çoğu "₺" basamadığı için tutar "TL" ile yazılır.

const MAX_LINE_BYTES = 240;
const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;

/** Denetim karakterlerini atar ve satırı bayt sınırına göre kısaltır */
export function cleanReceiptLine(value) {
  let line = String(value ?? '')
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ')
    .trim();
  if (!encoder) return line.slice(0, MAX_LINE_BYTES);
  while (encoder.encode(line).length > MAX_LINE_BYTES) line = line.slice(0, -1);
  return line;
}

/** 1234.5 → "1.234,50 TL" */
export function receiptMoney(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return '—';
  return `${n.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} TL`;
}

function stamp(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Istanbul',
  }).format(d);
}

function duration(from, to) {
  const start = new Date(from).getTime();
  const end = new Date(to).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start) return null;
  const minutes = Math.round((end - start) / 60000);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h} sa ${m} dk` : `${m} dk`;
}

function receipt(lines) {
  const body = lines.filter((l) => l !== null && l !== undefined).map(cleanReceiptLine).slice(0, 80);
  return { title: 'SharkPark', lines: body };
}

/**
 * Nakit ödeme fişi.
 * @param {{ plate: string, lotName?: string, lotCode?: string, entryTime?: string, paidAt?: string|Date,
 *           amount: number, method?: string, paymentId?: number|string }} p
 */
export function buildPaymentReceipt(p) {
  const paidAt = p.paidAt || new Date();
  const stay = p.entryTime ? duration(p.entryTime, paidAt) : null;
  return receipt([
    'ÖDEME FİŞİ',
    `Otopark: ${p.lotName || p.lotCode || '—'}`,
    `Plaka: ${p.plate || '—'}`,
    p.entryTime ? `Giriş: ${stamp(p.entryTime)}` : null,
    `Ödeme: ${stamp(paidAt)}`,
    stay ? `Süre: ${stay}` : null,
    `Tutar: ${receiptMoney(p.amount)}`,
    `Yöntem: ${p.method || 'Nakit'}`,
    p.paymentId ? `İşlem no: ${p.paymentId}` : null,
    '',
    'Bizi tercih ettiğiniz için teşekkürler.',
  ]);
}

/**
 * Çıkış fişi (manuel çıkış onaylandığında).
 * @param {{ plate: string, lotName?: string, lotCode?: string, exitAt?: string|Date, fee?: number,
 *           sessionId?: number|string }} p
 */
export function buildExitReceipt(p) {
  return receipt([
    'ÇIKIŞ FİŞİ',
    `Otopark: ${p.lotName || p.lotCode || '—'}`,
    `Plaka: ${p.plate || '—'}`,
    `Çıkış: ${stamp(p.exitAt || new Date())}`,
    Number(p.fee) > 0 ? `Ücret: ${receiptMoney(p.fee)}` : 'Ücret: ödenmiş / ücretsiz',
    p.sessionId ? `Oturum no: ${p.sessionId}` : null,
    '',
    'İyi yolculuklar.',
  ]);
}
