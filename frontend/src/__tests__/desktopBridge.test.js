import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Masaüstüne özgü köprü işlevleri: dosya kaydetme, fiş yazıcı, bariyer, sağlık kontrolü.
// Web'de (adaptör yok) güvenli biçimde devre dışı kalmalı; masaüstünde adaptöre iletilmeli.

const sound = vi.hoisted(() => ({ isSoundOn: vi.fn(() => true), playAlert: vi.fn() }));
vi.mock('../utils/sound', () => sound);

async function loadBridge() {
  vi.resetModules();
  return import('../platform/bridge');
}

beforeEach(() => {
  URL.createObjectURL = vi.fn(() => 'blob:sharkpark/1');
  URL.revokeObjectURL = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('saveFile — web', () => {
  it('tarayıcı indirmesi başlatır ve "downloaded" döner', async () => {
    const b = await loadBridge();
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    const result = await b.saveFile('doluluk.csv', '﻿a;b', { kind: 'csv' });
    expect(result).toEqual({ status: 'downloaded' });
    expect(click).toHaveBeenCalledTimes(1);
    const anchor = click.mock.contexts[0];
    expect(anchor.download).toBe('doluluk.csv');
    expect(anchor.href).toContain('blob:sharkpark/1');
    expect(document.querySelector('a[download]')).toBeNull(); // geçici bağlantı kaldırılır
  });

  it('yalnızca csv ve pdf türlerini kabul eder', async () => {
    const b = await loadBridge();
    await expect(b.saveFile('x.exe', 'a', { kind: 'exe' })).rejects.toThrow(TypeError);
    await expect(b.saveFile('x', 'a')).rejects.toThrow(TypeError);
  });
});

describe('saveFile — masaüstü', () => {
  it('içeriği bayta çevirip adaptöre iletir; yol göndermez', async () => {
    const b = await loadBridge();
    const saveFile = vi.fn(async () => ({ status: 'saved' }));
    b.registerDesktopAdapter({ saveFile });
    const result = await b.saveFile('rapor.csv', 'ş;ğ', { kind: 'csv' });
    expect(result).toEqual({ status: 'saved' });
    const arg = saveFile.mock.calls[0][0];
    expect(Object.keys(arg).sort()).toEqual(['bytes', 'fileName', 'kind']);
    expect(arg.fileName).toBe('rapor.csv');
    expect(arg.kind).toBe('csv');
    expect(Array.from(arg.bytes)).toEqual(Array.from(new TextEncoder().encode('ş;ğ')));
  });

  it('Uint8Array olduğu gibi gider; bilinmeyen yanıt "cancelled" sayılır', async () => {
    const b = await loadBridge();
    const saveFile = vi.fn(async () => undefined);
    b.registerDesktopAdapter({ saveFile });
    const bytes = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]);
    expect(await b.saveFile('r.pdf', bytes, { kind: 'pdf' })).toEqual({ status: 'cancelled' });
    expect(saveFile.mock.calls[0][0].bytes).toBe(bytes);
  });

  it('adaptör hatası çağırana iletilir', async () => {
    const b = await loadBridge();
    b.registerDesktopAdapter({ saveFile: vi.fn(async () => Promise.reject(new Error('Dosya kaydedilemedi.'))) });
    await expect(b.saveFile('r.pdf', new Uint8Array([1]), { kind: 'pdf' })).rejects.toThrow('Dosya kaydedilemedi.');
  });
});

describe('donanım ve sağlık kontrolü', () => {
  it('web: yetenekler kapalı, çağrılar anlaşılır hatayla reddedilir', async () => {
    const b = await loadBridge();
    expect(b.canPrintReceipt()).toBe(false);
    expect(b.canControlGate()).toBe(false);
    expect(b.canCheckServerHealth()).toBe(false);
    await expect(b.printReceipt({ title: 'SharkPark', lines: [] })).rejects.toThrow(/masaüstü/);
    await expect(b.openGate('GAZI-giris')).rejects.toThrow(/masaüstü/);
    await expect(b.getGateStatus('GAZI-giris')).rejects.toThrow(/masaüstü/);
    await expect(b.checkServerHealth({ apiUrl: 'http://x' })).rejects.toThrow(/masaüstü/);
  });

  it('masaüstü: fiş yalnızca başlık ve satırlarla iletilir', async () => {
    const b = await loadBridge();
    const printReceipt = vi.fn(async () => ({ status: 'mock' }));
    b.registerDesktopAdapter({ printReceipt });
    expect(b.canPrintReceipt()).toBe(true);
    await expect(b.printReceipt({ title: 'SharkPark', lines: ['Plaka: 06 ABC 123'], extra: 'x' })).resolves.toEqual({ status: 'mock' });
    expect(printReceipt).toHaveBeenCalledWith({ title: 'SharkPark', lines: ['Plaka: 06 ABC 123'] });
  });

  it('masaüstü: bariyer aç / durum oku', async () => {
    const b = await loadBridge();
    const openGate = vi.fn(async () => 'mockOpen');
    const getGateStatus = vi.fn(async () => 'mockClosed');
    b.registerDesktopAdapter({ openGate, getGateStatus });
    expect(b.canControlGate()).toBe(true);
    expect(await b.openGate('GAZI-giris', 3000)).toBe('mockOpen');
    expect(openGate).toHaveBeenCalledWith('GAZI-giris', 3000);
    expect(await b.getGateStatus('GAZI-cikis')).toBe('mockClosed');
  });

  it('bariyer kimliği Rust kurallarına uyar', async () => {
    const b = await loadBridge();
    for (const [lot, gate] of [
      ['GAZI', 'Entry'],
      ['GAZİ Otopark/2', 'Exit'],
      [null, 'Entry'],
      ['Ğ'.repeat(10), 'Exit'],
      ['A'.repeat(50), 'Entry'],
    ]) {
      const id = b.gateId(lot, gate);
      expect(id).toMatch(/^[A-Za-z0-9_-]{1,32}$/);
    }
    expect(b.gateId('GAZI', 'Entry')).toBe('GAZI-giris');
    expect(b.gateId('GAZI', 'Exit')).toBe('GAZI-cikis');
    expect(b.gateId(undefined, 'Exit')).toBe('GENEL-cikis');
  });
});
