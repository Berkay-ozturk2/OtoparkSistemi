import { describe, expect, it } from 'vitest';
import {
  camerasForLot,
  camerasToBind,
  isCameraActive,
  isCameraRunning,
  isIriunSource,
  plateCameraLabel,
  sortPlateCameras,
  sourceLabel,
  webcamIndexOf,
  webcamProbeText,
} from '../utils/plateCamera';

const entry = { id: 'giris-1', type: 'Gate', gate: 'Entry', lotCode: 'GAZI', source: '0', status: 'Stopped' };
const exit = { id: 'cikis-1', type: 'Gate', gate: 'Exit', lotCode: 'GAZI', source: '1', status: 'Running' };
const occ = { id: 'doluluk-1', type: 'Occupancy', source: '0', status: 'Running' };

describe('plaka kamerası yardımcıları', () => {
  it('yalnızca giriş/çıkış kameralarını, önce girişi listeler', () => {
    expect(sortPlateCameras([exit, occ, entry]).map((c) => c.id)).toEqual(['giris-1', 'cikis-1']);
    expect(sortPlateCameras(null)).toEqual([]);
  });

  it('durum: Running canlı akış, Error da açık sayılır (durdurulabilir)', () => {
    expect(isCameraRunning(exit)).toBe(true);
    expect(isCameraRunning({ status: 'Error' })).toBe(false);
    expect(isCameraActive({ status: 'Error' })).toBe(true);
    expect(isCameraActive(entry)).toBe(false);
  });

  it('webcam numarası ve kaynak etiketi', () => {
    expect(webcamIndexOf(exit)).toBe(1);
    expect(webcamIndexOf({ source: 'samples/demo/giris.mp4' })).toBeNull();
    expect(sourceLabel(exit)).toBe('Kamera 1');
    expect(sourceLabel({ source: 'rtsp://***@10.0.0.2/stream' })).toBe('IP kamera');
    expect(sourceLabel({ source: 'samples/demo/giris.mp4' })).toBe('Video / resim dosyası');
    expect(plateCameraLabel(exit)).toBe('Çıkış · cikis-1 · GAZI');
    expect(isIriunSource({ source: 'iriun' })).toBe(true);
    expect(isIriunSource({ source: 'iriun:2' })).toBe(true);
    expect(sourceLabel({ source: 'iriun' })).toBe('Iriun Webcam (adıyla)');
    expect(webcamIndexOf({ source: 'iriun' })).toBeNull();
  });

  it('tek giriş ve tek çıkış kamerası seçili otoparkı izler', () => {
    const list = [exit, occ, entry];
    expect(camerasForLot(list, 'AVM').map((c) => c.id)).toEqual(['giris-1', 'cikis-1']);
    expect(camerasToBind(list, 'AVM').map((c) => c.id)).toEqual(['giris-1', 'cikis-1']);
    expect(camerasToBind(list, 'GAZI')).toEqual([]);
  });

  it('aynı yönde birden çok kamera varsa her biri kendi otoparkında kalır', () => {
    const list = [entry, { ...entry, id: 'giris-avm', lotCode: 'AVM' }, exit];
    expect(camerasForLot(list, 'AVM').map((c) => c.id)).toEqual(['giris-avm', 'cikis-1']);
    expect(camerasForLot(list, 'MERKEZ').map((c) => c.id)).toEqual(['cikis-1']);
    expect(camerasToBind(list, 'AVM').map((c) => c.id)).toEqual(['cikis-1']);
  });

  it('tarama sonucu metni', () => {
    expect(webcamProbeText({ available: false })).toBe('Görüntü yok');
    expect(webcamProbeText({ available: true, name: 'Iriun Webcam', width: 1280, height: 720, usedBy: [] })).toBe(
      'Iriun Webcam · 1280×720',
    );
    expect(webcamProbeText({ available: true, width: 1280, height: 720, usedBy: ['giris-1'] })).toBe('1280×720 · giris-1 kullanıyor');
    expect(webcamProbeText({ available: true, width: 640, height: 480, dark: true, usedBy: [] })).toBe('640×480 · görüntü siyah');
  });
});
