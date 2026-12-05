// CSV dışa aktarma (Excel'in Türkçe sürümüyle uyumlu: UTF-8 BOM + ";" ayırıcı)
//
// Kaydetme platform köprüsü üzerinden yapılır: web'de tarayıcı indirmesi, masaüstünde yerel kaydetme
// penceresi (bkz. platform/bridge.saveFile).

import { notify, saveFile } from '../platform/bridge';

function escapeCell(value) {
  if (value === null || value === undefined) return '';
  const s = String(value);
  if (/[";\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

/** Sayıları Excel-TR için virgüllü ondalıkla yazar */
export function csvNumber(value, digits = 2) {
  const n = Number(value);
  if (value === null || value === undefined || Number.isNaN(n)) return '';
  return n.toFixed(digits).replace('.', ',');
}

/**
 * CSV metni (BOM dâhil, satır sonu CRLF).
 * @param {string[]} headers
 * @param {Array<Array<any>>} rows
 */
export function buildCsv(headers, rows) {
  const lines = [headers, ...rows].map((row) => row.map(escapeCell).join(';'));
  return '﻿' + lines.join('\r\n');
}

/**
 * CSV'yi kaydeder. Hata kullanıcıya bildirilir; çağıranın beklemesi gerekmez.
 * @param {string} filename  ör. "doluluk-raporu.csv"
 * @param {string[]} headers
 * @param {Array<Array<any>>} rows
 * @returns {Promise<{ status: 'saved'|'cancelled'|'downloaded'|'failed' }>}
 */
export async function downloadCsv(filename, headers, rows) {
  try {
    return await saveFile(filename, buildCsv(headers, rows), { kind: 'csv' });
  } catch (err) {
    notify({ title: 'CSV kaydedilemedi', body: err?.message || String(err), level: 'error' });
    return { status: 'failed' };
  }
}
