import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Ağır üçüncü taraf paketleri ayrı, uzun süre önbelleklenebilir parçalara ayırır:
//   three-webgl  → three (WebGL motoru)
//   charts       → chart.js + react-chartjs-2 (+ @kurkle/color)
//   vendor-react → react, react-dom, scheduler, react-router
// Uygulama içi 3D sahneler (ParkingMap3D, home/heroScene, intro3d/introScene, carFleet) ve
// utils/chartSetup.js burada bilerek ATANMAZ: Rollup bir manuel parçaya atanan modülün paylaşılan
// bağımlılıklarını (theme.js, motion.js …) da o parçaya çeker ve ana paket ağır parçayı ilk
// yüklemede indirmek zorunda kalır. Bu modüller zaten yalnızca dinamik import / React.lazy ile
// yüklendiğinden kendi tembel parçalarına (ParkingMap3D-*.js, heroScene-*.js, Tanitim3D-*.js) ayrılır
// ve three-webgl / charts parçalarını yalnızca ihtiyaç anında çeker.
const CHUNK_BY_PACKAGE = {
  three: 'three-webgl',
  'chart.js': 'charts',
  'react-chartjs-2': 'charts',
  '@kurkle/color': 'charts',
  react: 'vendor-react',
  'react-dom': 'vendor-react',
  scheduler: 'vendor-react',
  'react-router': 'vendor-react',
  'react-router-dom': 'vendor-react',
};

function manualChunks(rawId) {
  const id = rawId.replace(/\\/g, '/');
  const m = id.match(/\/node_modules\/((?:@[^/]+\/)?[^/]+)\//);
  return m ? CHUNK_BY_PACKAGE[m[1]] : undefined;
}

// Geliştirmede tüm istekler Vite proxy'si üzerinden gider; böylece CORS sorunu yaşanmaz.
//   /api   → ASP.NET Core backend (http://localhost:5080)
//   /hubs  → SignalR hub (WebSocket dahil)
//   /vision→ FastAPI görüntü işleme servisi (http://localhost:8000), önek silinerek
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiTarget = env.PROXY_API_TARGET || 'http://localhost:5080';
  const visionTarget = env.PROXY_VISION_TARGET || 'http://localhost:8000';

  const proxy = {
    '/api': { target: apiTarget, changeOrigin: true },
    '/hubs': { target: apiTarget, changeOrigin: true, ws: true },
    '/vision': {
      target: visionTarget,
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/vision/, ''),
    },
  };

  return {
    plugins: [react(), tailwindcss()],
    server: {
      port: 5173,
      strictPort: true,
      proxy,
    },
    preview: {
      port: 4173,
      proxy,
    },
    // Vitest (npx vitest run): birim/bileşen testleri src/**; Playwright e2e/ ayrı çalışır
    test: {
      environment: 'jsdom',
      setupFiles: ['./src/test/setup.ts'],
      include: ['src/**/*.{test,spec}.{ts,tsx,js,jsx}'],
      exclude: ['node_modules/**', 'dist/**', 'e2e/**'],
      css: false,
      restoreMocks: true,
      unstubEnvs: true,
      unstubGlobals: true,
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        output: { manualChunks },
      },
    },
  };
});
