import { useCallback, useEffect, useRef, useState } from 'react';
import { getVisionAgents, getWebcams, setAgentIriun, setAgentWebcam, startAgent, stopAgent } from '../api/vision';
import { useToast } from '../components/Toast';
import {
  WEBCAM_SCAN_COUNT,
  isCameraActive,
  isCameraRunning,
  isIriunSource,
  sortPlateCameras,
  webcamIndexOf,
} from '../utils/plateCamera';

/** Kamera durumunun yoklanma aralığı (ms) */
const POLL_MS = 3000;

/**
 * Görevli Canlı Kamera ekranı için plaka kameraları (görüntü işleme servisindeki giriş/çıkış ajanları):
 * liste (3 sn'de bir yoklanır), seçili kamera, başlat/durdur, webcam (Iriun) seçimi ve tarama.
 */
export default function usePlateCameras() {
  const toast = useToast();
  const [cameras, setCameras] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [webcams, setWebcams] = useState(null);
  const [scanning, setScanning] = useState(false);
  const alive = useRef(true);

  const apply = useCallback((list) => {
    const sorted = sortPlateCameras(list);
    setCameras(sorted);
    setSelectedId((cur) => (cur && sorted.some((c) => c.id === cur) ? cur : sorted.find(isCameraRunning)?.id || sorted[0]?.id || ''));
  }, []);

  const reload = useCallback(async () => {
    try {
      const list = await getVisionAgents();
      if (!alive.current) return;
      apply(list);
      setError(null);
    } catch (err) {
      if (alive.current) setError(err);
    } finally {
      if (alive.current) setLoading(false);
    }
  }, [apply]);

  useEffect(() => {
    alive.current = true;
    reload();
    const t = setInterval(reload, POLL_MS);
    return () => {
      alive.current = false;
      clearInterval(t);
    };
  }, [reload]);

  const selected = cameras.find((c) => c.id === selectedId) || null;

  const toggle = async () => {
    if (!selected) return;
    setBusy(true);
    try {
      if (isCameraActive(selected)) {
        await stopAgent(selected.id);
        toast.info(`${selected.id} durduruldu.`);
      } else {
        // Aynı webcam'i kullanan diğer giriş/çıkış kamerasını servis durdurur (tek kamerayla sırayla okuma)
        const idx = webcamIndexOf(selected);
        const others = cameras.filter((c) => c.id !== selected.id && isCameraActive(c) && idx != null && webcamIndexOf(c) === idx);
        await startAgent(selected.id);
        toast.success(
          others.length
            ? `${selected.id} başlatıldı. Aynı kamerayı kullanan ${others.map((c) => c.id).join(', ')} durduruldu.`
            : `${selected.id} başlatıldı. Kamera açılırken birkaç saniye bekleyin.`,
        );
      }
      await reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(false);
    }
  };

  /** value: webcam numarası ya da 'iriun' (telefon kamerası adıyla) */
  const chooseWebcam = async (value) => {
    if (!selected || value == null) return;
    const iriun = value === 'iriun';
    if (iriun ? isIriunSource(selected) : webcamIndexOf(selected) === value) return;
    setBusy(true);
    try {
      if (iriun) await setAgentIriun(selected.id);
      else await setAgentWebcam(selected.id, value);
      const label = iriun ? 'Iriun Webcam (telefon)' : `Kamera ${value}`;
      toast.success(
        `${selected.id} artık ${label} görüntüsünü kullanıyor${isCameraActive(selected) ? ' (yeniden başlatıldı)' : ''}.`,
      );
      await reload();
    } catch (err) {
      toast.error(err);
    } finally {
      setBusy(false);
    }
  };

  const scan = async () => {
    setScanning(true);
    try {
      const list = await getWebcams(WEBCAM_SCAN_COUNT);
      if (alive.current) setWebcams(Array.isArray(list) ? list : []);
    } catch (err) {
      toast.error(err);
    } finally {
      if (alive.current) setScanning(false);
    }
  };

  return {
    loading,
    error,
    reload,
    cameras,
    selected,
    select: setSelectedId,
    running: isCameraRunning(selected),
    active: isCameraActive(selected),
    busy,
    toggle,
    chooseWebcam,
    webcams,
    scanning,
    scan,
    closeScan: () => setWebcams(null),
  };
}
