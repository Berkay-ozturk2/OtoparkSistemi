import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getVisionAgents, getWebcams, setAgentIriun, setAgentWebcam, startAgent, stopAgent } from '../api/vision';
import { useToast } from '../components/Toast';
import { useLot } from '../lot/LotContext';
import { bindCamerasToLot } from '../utils/cameraLot';
import {
  WEBCAM_SCAN_COUNT,
  camerasForLot,
  isCameraActive,
  isCameraRunning,
  isIriunSource,
  webcamIndexOf,
} from '../utils/plateCamera';

/** Kamera durumunun yoklanma aralığı (ms) */
const POLL_MS = 3000;

/**
 * Görevli Canlı Kamera ekranı için seçili otoparkın plaka kameraları (görüntü işleme servisindeki giriş/çıkış
 * ajanları): liste (3 sn'de bir yoklanır), seçili kamera, başlat/durdur, webcam (Iriun) seçimi ve tarama.
 * Otopark değişince ortak kameralar yeni otoparka bağlanır (bkz. utils/cameraLot.js).
 */
export default function usePlateCameras() {
  const toast = useToast();
  const { lotCode, currentLot } = useLot();
  const lotKnown = Boolean(currentLot); // otopark listesi gelmeden kamera taşınmaz
  // agents, lot otoparkı için alınan listedir; otopark yeni değiştiyse lot bir süre eskiyi gösterir
  const [{ agents, lot: loadedLot }, setLoaded] = useState({ agents: [], lot: null });
  const [selectedId, setSelectedId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [webcams, setWebcams] = useState(null);
  const [scanning, setScanning] = useState(false);
  const alive = useRef(true);
  const activeLot = useRef(lotCode);
  // Kameraların bağlandığı son otopark. Her yoklamada yeniden bağlanmaz: iki pencerede farklı otopark seçiliyse
  // kamera aralarında gidip gelirdi. Servise ulaşılamazsa sıfırlanır (yeniden açılınca cameras.yaml'a döner).
  const boundLot = useRef(null);

  const reload = useCallback(async () => {
    const stale = () => !alive.current || activeLot.current !== lotCode;
    try {
      const bind = lotKnown && boundLot.current !== lotCode;
      const list = bind ? await bindCamerasToLot(lotCode) : await getVisionAgents();
      if (stale() || !list) return;
      if (bind) boundLot.current = lotCode;
      const own = camerasForLot(list, lotCode);
      setLoaded({ agents: list, lot: lotKnown ? lotCode : null });
      setSelectedId((cur) => (own.some((c) => c.id === cur) ? cur : own.find(isCameraRunning)?.id || own[0]?.id || ''));
      setError(null);
    } catch (err) {
      if (stale()) return;
      boundLot.current = null;
      setError(err);
    } finally {
      if (!stale()) setLoading(false);
    }
  }, [lotCode, lotKnown]);

  useEffect(() => {
    alive.current = true;
    activeLot.current = lotCode;
    reload();
    const t = setInterval(reload, POLL_MS);
    return () => {
      alive.current = false;
      clearInterval(t);
    };
  }, [reload, lotCode]);

  const cameras = useMemo(() => camerasForLot(agents, lotCode), [agents, lotCode]);
  const selected = cameras.find((c) => c.id === selectedId) || cameras[0] || null;

  /** Kamera başka otoparka geçmişse (servis yeniden açıldı ya da başka pencereden değiştirildi) geri bağlar */
  const rebind = () => {
    boundLot.current = null;
    return reload();
  };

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
        if (lotKnown) await bindCamerasToLot(lotCode); // okumalar baştan doğru otoparka yazılsın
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
    otherLot: loadedLot === lotCode && selected && selected.lotCode !== lotCode ? selected.lotCode : null,
    rebind,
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
