import { QueryClient } from '@tanstack/react-query';
import { CONNECTION_RESTORED_EVENT } from './api/client';

/**
 * Uygulama genelindeki tek QueryClient.
 * Varsayılanlar eski elle yazılmış yükleme davranışına yakın tutulur:
 *  - retry: false  → hata (ör. sunucu kapalı) hemen ErrorAlert'te görünür; yeniden deneme
 *                    sunucu geri gelince toplu tazelemeyle yapılır (aşağıda)
 *  - refetchOnWindowFocus: false → sekmeye dönünce sessiz istek fırtınası olmaz; canlı veri SignalR'dan gelir
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 15_000,
      gcTime: 5 * 60_000,
      retry: false,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: false,
    },
  },
});

/** Sunucu kesintisi bitince (REST yeniden ulaşıldı / hub yeniden bağlandı) ekrandaki tüm sorguları tazeler */
let refreshTimer = null;
export function refreshAfterOutage() {
  if (refreshTimer) clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => {
    refreshTimer = null;
    queryClient.invalidateQueries({ refetchType: 'active' });
  }, 400);
}

try {
  window.addEventListener(CONNECTION_RESTORED_EVENT, (e) => {
    if ((e.detail?.source || 'api') === 'api') refreshAfterOutage();
  });
} catch {
  // SSR / test ortamı
}
