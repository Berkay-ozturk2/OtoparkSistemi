import { useEffect } from 'react';
import { useLot } from '../lot/LotContext';
import { bindCamerasToLot } from '../utils/cameraLot';

/**
 * Görevli hangi sayfada olursa olsun plaka kameraları seçili otoparkı izler: otopark değişince kameralar ona bağlanır.
 * enabled: yalnızca görevli ve yönetici oturumunda true
 */
export default function useCameraLotSync(enabled) {
  const { currentLot } = useLot();
  const lot = enabled ? currentLot?.code : null;

  useEffect(() => {
    if (!lot) return;
    // Görüntü servisi kapalı olabilir (ör. buluttaki web arayüzü); Canlı Kamera ekranı hatayı gösterir ve yeniden dener
    bindCamerasToLot(lot).catch(() => {});
  }, [lot]);
}
