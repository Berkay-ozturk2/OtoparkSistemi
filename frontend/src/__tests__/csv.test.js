import { beforeEach, describe, expect, it, vi } from 'vitest';

const bridge = vi.hoisted(() => ({ saveFile: vi.fn(), notify: vi.fn() }));
vi.mock('../platform/bridge', () => bridge);

import { buildCsv, csvNumber, downloadCsv } from '../utils/csv';

beforeEach(() => {
  bridge.saveFile.mockReset();
  bridge.notify.mockReset();
});

describe('CSV', () => {
  it('Excel-TR uyumlu: BOM, ";" ayırıcı, CRLF ve kaçışlı hücreler', () => {
    const csv = buildCsv(['Tarih', 'Not'], [['05.12.2026', 'a;b'], ['06.12.2026', 'çift "tırnak"'], [null, undefined]]);
    expect(csv).toBe('﻿Tarih;Not\r\n05.12.2026;"a;b"\r\n06.12.2026;"çift ""tırnak"""\r\n;');
    expect(csvNumber(12.345, 1)).toBe('12,3');
    expect(csvNumber(null)).toBe('');
  });

  it('downloadCsv köprü üzerinden "csv" türüyle kaydeder', async () => {
    bridge.saveFile.mockResolvedValue({ status: 'saved' });
    await expect(downloadCsv('rapor.csv', ['A'], [['1']])).resolves.toEqual({ status: 'saved' });
    expect(bridge.saveFile).toHaveBeenCalledWith('rapor.csv', '﻿A\r\n1', { kind: 'csv' });
  });

  it('kaydetme hatası kullanıcıya bildirilir, istisna fırlatılmaz', async () => {
    bridge.saveFile.mockRejectedValue(new Error('Konuma yazılamadı.'));
    await expect(downloadCsv('rapor.csv', ['A'], [])).resolves.toEqual({ status: 'failed' });
    expect(bridge.notify).toHaveBeenCalledWith(expect.objectContaining({ level: 'error', body: 'Konuma yazılamadı.' }));
  });
});
