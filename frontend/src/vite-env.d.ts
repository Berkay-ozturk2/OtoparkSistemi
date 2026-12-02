/// <reference types="vite/client" />

// Uygulamanın okuduğu VITE_* değişkenleri (bkz. .env.example, .env.desktop)
interface ImportMetaEnv {
  /** Backend adresi; boşsa Vite proxy'si (aynı köken) */
  readonly VITE_API_URL?: string;
  /** Görüntü işleme servisi; varsayılan /vision */
  readonly VITE_VISION_URL?: string;
  /** Derleme hedefi: 'web' (varsayılan) | 'desktop' */
  readonly VITE_APP_TARGET?: 'web' | 'desktop';
  /** OSRM rota sunucusu (yol tarifi) */
  readonly VITE_OSRM_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
