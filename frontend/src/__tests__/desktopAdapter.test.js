import { afterEach, describe, expect, it, vi } from 'vitest';
import createDesktopAdapter from '../platform/desktopAdapter';

// Tauri köprüsü: komut adları ve argümanlar Rust tarafıyla birebir eşleşmeli (camelCase → snake_case)

function fakeTauri(handlers = {}) {
  const invoke = vi.fn(async (command, args) => {
    const handler = handlers[command];
    if (typeof handler === 'function') return handler(args);
    return handler;
  });
  window.__TAURI_INTERNALS__ = { invoke };
  return invoke;
}

const base = {
  get_server_config: { apiUrl: 'http://localhost:5080', visionUrl: 'http://localhost:8000', lotCode: 'GAZI' },
  secure_get_token: null,
};

afterEach(() => {
  delete window.__TAURI_INTERNALS__;
});

describe('desktopAdapter', () => {
  it('Tauri yoksa null döner (web)', async () => {
    expect(await createDesktopAdapter()).toBeNull();
  });

  it('saveFile: save_export_file komutuna ad, tür ve bayt dizisi gönderir', async () => {
    const invoke = fakeTauri({ ...base, save_export_file: { status: 'saved' } });
    const adapter = await createDesktopAdapter();
    const result = await adapter.saveFile({ fileName: 'r.pdf', kind: 'pdf', bytes: new Uint8Array([37, 80, 68, 70]) });
    expect(result).toEqual({ status: 'saved' });
    expect(invoke).toHaveBeenCalledWith('save_export_file', { fileName: 'r.pdf', kind: 'pdf', bytes: [37, 80, 68, 70] });
  });

  it('saveFile: iptal "cancelled", Rust hata metni Error olarak döner', async () => {
    fakeTauri({ ...base, save_export_file: { status: 'cancelled' } });
    const adapter = await createDesktopAdapter();
    expect(await adapter.saveFile({ fileName: 'a.csv', kind: 'csv', bytes: new Uint8Array([97]) })).toEqual({ status: 'cancelled' });

    fakeTauri({ ...base, save_export_file: () => Promise.reject('Dosya içeriği seçilen türle uyuşmuyor.') });
    const failing = await createDesktopAdapter();
    await expect(failing.saveFile({ fileName: 'a.pdf', kind: 'pdf', bytes: new Uint8Array([1]) })).rejects.toThrow(
      'Dosya içeriği seçilen türle uyuşmuyor.',
    );
  });

  it('printReceipt / openGate / getGateStatus doğru komut ve argümanlarla çağrılır', async () => {
    const invoke = fakeTauri({ ...base, print_receipt: { status: 'mock' }, open_gate: 'mockOpen', get_gate_status: 'mockClosed' });
    const adapter = await createDesktopAdapter();
    await adapter.printReceipt({ title: 'SharkPark', lines: ['a'] });
    expect(invoke).toHaveBeenCalledWith('print_receipt', { payload: { title: 'SharkPark', lines: ['a'] } });
    expect(await adapter.openGate('GAZI-giris', 5000)).toBe('mockOpen');
    expect(invoke).toHaveBeenCalledWith('open_gate', { gateId: 'GAZI-giris', durationMs: 5000 });
    expect(await adapter.getGateStatus('GAZI-giris')).toBe('mockClosed');
    expect(invoke).toHaveBeenCalledWith('get_gate_status', { gateId: 'GAZI-giris' });
  });

  it('bariyer hatası Error olarak iletilir', async () => {
    fakeTauri({ ...base, open_gate: () => Promise.reject('Fiziksel bariyer sürücüsü hazır değil.') });
    const adapter = await createDesktopAdapter();
    await expect(adapter.openGate('GAZI-giris', 5000)).rejects.toThrow('Fiziksel bariyer sürücüsü hazır değil.');
  });
});
