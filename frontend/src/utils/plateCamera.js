// Plaka (giriş/çıkış) kameraları için saf yardımcılar — React'siz, test edilebilir.

/** Telefonun webcam olarak tanınma ihtimali yüksek numaralar arasında taranacak adet */
export const WEBCAM_SCAN_COUNT = 4;

/** Görüntü servisindeki ajan plaka okuyan bir giriş/çıkış kamerası mı? */
export function isPlateCamera(agent) {
  return String(agent?.type || '').toLowerCase() === 'gate';
}

/** Ajan çalışıyor mu (servisin kendi durumu; backend heartbeat'inden daha güncel) */
export function isCameraRunning(agent) {
  return String(agent?.status || '').toLowerCase() === 'running';
}

/**
 * Ajan açık mı: çalışıyor ya da hata verip yeniden bağlanmayı deniyor (ör. webcam açılamadı).
 * Açık ajan durdurulabilir; yalnızca "Running" iken canlı akış izlenir.
 */
export function isCameraActive(agent) {
  const s = String(agent?.status || '').toLowerCase();
  return s === 'running' || s === 'error';
}

const isExit = (agent) => String(agent?.gate || '').toLowerCase() === 'exit';

/** Giriş kameraları önce, sonra çıkış; her grupta kimliğe göre */
export function sortPlateCameras(list) {
  return (Array.isArray(list) ? list : [])
    .filter(isPlateCamera)
    .sort((a, b) => isExit(a) - isExit(b) || String(a.id).localeCompare(String(b.id)));
}

const sameLot = (agent, lot) => String(agent?.lotCode || '').toUpperCase() === String(lot || '').toUpperCase();

/**
 * Kamera ortak mı: kendi yönündeki (giriş ya da çıkış) tek kamera, seçili otoparkı izler. Aynı yönde birden çok
 * kamera tanımlıysa her biri kendi otoparkının kapısındadır ve taşınmaz.
 */
function isSharedCamera(camera, cameras) {
  return cameras.filter((c) => isExit(c) === isExit(camera)).length === 1;
}

/** Seçili otoparkta kullanılacak plaka kameraları: otoparkın kendi kameraları ve ortak kameralar */
export function camerasForLot(list, lot) {
  const cameras = sortPlateCameras(list);
  return cameras.filter((c) => sameLot(c, lot) || isSharedCamera(c, cameras));
}

/** Seçili otoparka bağlanması gereken (şu an başka otoparka bağlı) ortak kameralar */
export function camerasToBind(list, lot) {
  return camerasForLot(list, lot).filter((c) => !sameLot(c, lot));
}

/** Seçici için görünen ad: "Giriş · giris-1 · GAZI" */
export function plateCameraLabel(agent) {
  const kind = isExit(agent) ? 'Çıkış' : 'Giriş';
  return [kind, agent?.id || '—', agent?.lotCode].filter(Boolean).join(' · ');
}

/** Kaynak, adıyla bulunan Iriun telefon kamerası mı ("iriun" / "iriun:2") */
export function isIriunSource(agent) {
  return /^iriun(:\d+)?$/i.test(String(agent?.source ?? '').trim());
}

/** Kaynak bir webcam numarasıysa o numara ("1" → 1); dosya / URL ise null */
export function webcamIndexOf(agent) {
  const src = String(agent?.source ?? '').trim();
  return /^\d+$/.test(src) ? Number(src) : null;
}

/** Kaynağın kısa açıklaması: "Kamera 1" · "Video dosyası" · "IP kamera" */
export function sourceLabel(agent) {
  const idx = webcamIndexOf(agent);
  if (idx != null) return `Kamera ${idx}`;
  if (isIriunSource(agent)) return 'Iriun Webcam (adıyla)';
  const src = String(agent?.source ?? '');
  if (!src) return '—';
  return src.includes('://') ? 'IP kamera' : 'Video / resim dosyası';
}

/** Tarama sonucundaki bir webcam için kısa durum metni */
export function webcamProbeText(probe) {
  if (!probe) return '';
  if (!probe.available) return [probe.name, probe.inUse ? 'Açılıyor…' : 'Görüntü yok'].filter(Boolean).join(' · ');
  const size = probe.width && probe.height ? `${probe.width}×${probe.height}` : '';
  const users = Array.isArray(probe.usedBy) && probe.usedBy.length ? `${probe.usedBy.join(', ')} kullanıyor` : '';
  const dark = probe.dark ? 'görüntü siyah' : '';
  return [probe.name, size, users, dark].filter(Boolean).join(' · ');
}
