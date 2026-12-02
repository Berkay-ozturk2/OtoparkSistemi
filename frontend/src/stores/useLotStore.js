import { create } from 'zustand';

// Çoklu otopark (sözleşme bölüm 11): seçili otopark kodu tarayıcıda saklanır.
// Anahtar ve biçim (düz metin kod) eski LotContext ile aynıdır; mevcut kullanıcıların seçimi korunur.
export const LOT_STORAGE_KEY = 'akillipark_lot';
export const DEFAULT_LOT = 'GAZI';

function readStoredLot() {
  try {
    return localStorage.getItem(LOT_STORAGE_KEY) || DEFAULT_LOT;
  } catch {
    return DEFAULT_LOT;
  }
}

function writeStoredLot(code) {
  try {
    localStorage.setItem(LOT_STORAGE_KEY, code);
  } catch {
    // depolama kapalı olabilir
  }
}

/**
 * İstemci tarafı otopark ve global UI filtre durumu.
 *  lotCode         : uygulama genelinde seçili otopark (kalıcı)
 *  dashboardLot    : yönetim paneli "Panel filtresi" ('' = tüm otoparklar). Oturum boyunca
 *                    sayfalar arasında korunur, tarayıcıya yazılmaz.
 * Otopark listesi sunucu durumudur; React Query'de tutulur (hooks/queries → useParkingLots).
 */
export const useLotStore = create((set) => ({
  lotCode: readStoredLot(),
  dashboardLot: '',

  /** Seçimi değiştirir ve saklar (boş değer → varsayılan otopark) */
  setLotCode: (code) => {
    const next = code || DEFAULT_LOT;
    writeStoredLot(next);
    set({ lotCode: next });
  },

  /** Saklanmış kod artık listede yoksa geri dönüş için; tarayıcıya yazmaz (eski davranış) */
  fallbackLotCode: (code) => set({ lotCode: code || DEFAULT_LOT }),

  setDashboardLot: (code) => set({ dashboardLot: code || '' }),
}));
