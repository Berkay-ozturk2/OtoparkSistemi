import { useCallback, useEffect, useMemo } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { DEFAULT_LOT, LOT_STORAGE_KEY, useLotStore } from '../stores/useLotStore';
import { useParkingLots } from '../hooks/queries/parking';
import { queryKeys } from '../hooks/queries/keys';

// Uyumluluk katmanı: seçili otopark artık Zustand'da (stores/useLotStore.js), otopark listesi React
// Query'de (useParkingLots, 30 sn'de bir tazelenir). useLot() eski arayüzü birebir döndürür; yeni kod
// doğrudan useLotStore / useParkingLots kullanabilir.
export { DEFAULT_LOT, LOT_STORAGE_KEY };

/**
 * Artık bağlam taşımaz; yalnızca saklanan otopark listede yoksa (silinmiş/pasif) varsayılana döner.
 * main.jsx'teki yeri değişmesin diye bileşen olarak kalır.
 */
export function LotProvider({ children }) {
  const { data: lots } = useParkingLots();
  const lotCode = useLotStore((s) => s.lotCode);
  const fallbackLotCode = useLotStore((s) => s.fallbackLotCode);

  useEffect(() => {
    if (lots?.length && !lots.some((l) => l.code === lotCode)) {
      fallbackLotCode(lots.find((l) => l.code === DEFAULT_LOT)?.code || lots[0].code);
    }
  }, [lots, lotCode, fallbackLotCode]);

  return children;
}

const EMPTY = [];

/** { lots, lotCode, setLotCode, currentLot, lotName, loading, error, reloadLots } — eski LotContext arayüzü */
export function useLot() {
  const lotCode = useLotStore((s) => s.lotCode);
  const setLotCode = useLotStore((s) => s.setLotCode);
  const queryClient = useQueryClient();
  const { data, isPending, error } = useParkingLots();
  const lots = data || EMPTY;

  const reloadLots = useCallback(
    () => queryClient.invalidateQueries({ queryKey: queryKeys.parking.lots() }),
    [queryClient],
  );

  return useMemo(() => {
    const byCode = {};
    lots.forEach((l) => {
      byCode[l.code] = l;
    });
    return {
      lots,
      lotCode,
      setLotCode,
      currentLot: byCode[lotCode] || null,
      lotName: (code) => (code ? byCode[code]?.name || code : '—'),
      loading: isPending,
      error: error || null,
      reloadLots,
    };
  }, [lots, lotCode, setLotCode, isPending, error, reloadLots]);
}
