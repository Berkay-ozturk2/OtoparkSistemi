import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';

import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './theme/tokens.css';
import './styles.css';
import './theme/admin.css';
// Tailwind v4: preflight yok, `tw:` önekli, @layer içinde → yukarıdaki katmansız stilleri ezmez
import './theme/tailwind.css';

import App from './App';
import { AuthProvider } from './auth/AuthContext';
import { ToastProvider } from './components/Toast';
import { LotProvider } from './lot/LotContext';

import { APP_TARGET, initPlatform } from './platform/bridge';
import { queryClient } from './queryClient';

// React Query geliştirici araçları yalnızca geliştirmede ve istenirse yüklenir
// (frontend/.env.development.local → VITE_QUERY_DEVTOOLS=true); üretim paketine girmez
const QueryDevtools = import.meta.env.DEV && import.meta.env.VITE_QUERY_DEVTOOLS === 'true'
  ? lazy(() => import('@tanstack/react-query-devtools').then((m) => ({ default: m.ReactQueryDevtools })))
  : null;

function renderApp() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AuthProvider>
            <ToastProvider>
              <LotProvider>
                <App />
              </LotProvider>
            </ToastProvider>
          </AuthProvider>
        </BrowserRouter>
        {QueryDevtools && (
          <Suspense fallback={null}>
            <QueryDevtools initialIsOpen={false} buttonPosition="bottom-left" />
          </Suspense>
        )}
      </QueryClientProvider>
    </StrictMode>,
  );
}

// Masaüstü: adaptör (token deposu, sunucu adresi) AuthProvider ilk durumu okumadan kaydedilmeli.
// Web: hiçbir şey beklenmez, eskisi gibi hemen çizilir.
if (APP_TARGET === 'desktop') initPlatform().finally(renderApp);
else renderApp();

// Açılış ekranı (index.html #sp-splash): uygulama ilk kez çizildikten sonra yumuşakça kaldırılır.
// Çok hızlı yüklemede bir anlık yanıp sönmesin diye sayfa açılışından itibaren en az SPLASH_MIN_MS görünür.
const SPLASH_MIN_MS = 600;
const splash = document.getElementById('sp-splash');
if (splash) {
  const remove = () => splash.remove();
  setTimeout(() => {
    requestAnimationFrame(() => {
      splash.classList.add('is-done');
      splash.addEventListener('transitionend', remove, { once: true });
      setTimeout(remove, 800); // geçiş olayı gelmezse (ör. hareket azaltma açık)
    });
  }, Math.max(0, SPLASH_MIN_MS - performance.now()));
}
