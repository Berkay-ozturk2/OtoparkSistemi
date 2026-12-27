import { Suspense, lazy, useEffect } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Layout from './components/Layout';
import Loading from './components/Loading';
import { initSmoothScroll } from './utils/smoothScroll';
import ProtectedRoute from './auth/ProtectedRoute';
import { useAuth } from './auth/AuthContext';
import { ROLES, homePathForRole } from './auth/roles';
import { APP_TARGET, isDesktop } from './platform/bridge';
import useDesktopShortcuts from './platform/useDesktopShortcuts';

// Herkese açık
import AracimNerede from './pages/public/AracimNerede';
import UcretOde from './pages/public/UcretOde';
import Giris from './pages/public/Giris';
import KayitOl from './pages/public/KayitOl';
import KvkkAydinlatma from './pages/public/KvkkAydinlatma';
import YolTarifi from './pages/public/YolTarifi';

// Sürücü
import SurucuPanel from './pages/driver/Panel';
import Rezervasyon from './pages/driver/Rezervasyon';
import Abonelik from './pages/driver/Abonelik';

// Derleme hedefi (VITE_APP_TARGET): 'desktop' derlemesinde tanıtım sayfaları pakete hiç girmez
// (koşul derleme anında sabitlenir ve kullanılmayan dallar atılır).
const IS_DESKTOP = APP_TARGET === 'desktop';

// Tanıtım sayfaları (ağır: 3D sahne, GSAP) — yalnızca web hedefinde, tembel yüklenir.
// Tanitim / Tanitim3D NasilCalisir içinden yüklenir (Tanitim3D orada zaten tembel).
const AnaSayfa = IS_DESKTOP ? null : lazy(() => import('./pages/public/AnaSayfa'));
const NasilCalisir = IS_DESKTOP ? null : lazy(() => import('./pages/public/NasilCalisir'));

// Masaüstü sunucu ayarları (yalnızca masaüstünde açılır; web'de ana sayfaya yönlendirir)
const SunucuAyarlari = lazy(() => import('./pages/desktop/SunucuAyarlari'));

// Akıllı Ulaşım (Konu 1; grafikler — tembel)
const AkilliUlasim = lazy(() => import('./pages/public/AkilliUlasim'));

// Operatör (tembel)
const CanliIzleme = lazy(() => import('./pages/operator/CanliIzleme'));
const CanliOperasyon = lazy(() => import('./pages/operator/CanliOperasyon'));
const OnayKuyrugu = lazy(() => import('./pages/operator/OnayKuyrugu'));
const AktifAraclar = lazy(() => import('./pages/operator/AktifAraclar'));
const Rezervasyonlar = lazy(() => import('./pages/operator/Rezervasyonlar'));
const ManuelGecis = lazy(() => import('./pages/operator/ManuelGecis'));
const KameraTesti = lazy(() => import('./pages/operator/KameraTesti'));
const CanliKamera = lazy(() => import('./pages/operator/CanliKamera'));
const AjanOfisi = lazy(() => import('./pages/operator/AjanOfisi'));
const Ihlaller = lazy(() => import('./pages/operator/Ihlaller'));

// Yönetici (tembel)
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const Tarifeler = lazy(() => import('./pages/admin/Tarifeler'));
const Kullanicilar = lazy(() => import('./pages/admin/Kullanicilar'));
const TerkEdilmis = lazy(() => import('./pages/admin/TerkEdilmis'));
const DolulukRaporu = lazy(() => import('./pages/admin/DolulukRaporu'));
const GelirRaporu = lazy(() => import('./pages/admin/GelirRaporu'));
const DenetimKayitlari = lazy(() => import('./pages/admin/DenetimKayitlari'));
const KvkkTalepleri = lazy(() => import('./pages/admin/KvkkTalepleri'));
const VeriMahremiyeti = lazy(() => import('./pages/admin/VeriMahremiyeti'));
const Otoparklar = lazy(() => import('./pages/admin/Otoparklar'));
const EngelliIzinleri = lazy(() => import('./pages/admin/EngelliIzinleri'));
const Abonelikler = lazy(() => import('./pages/admin/Abonelikler'));

/** Tembel sayfa: tam sayfa geçişinde mevcut araç yükleyicisi (Loading → CarLoader) gösterilir */
function page(Component, props) {
  return (
    <Suspense fallback={<Loading text="Sayfa yükleniyor…" />}>
      <Component {...props} />
    </Suspense>
  );
}

function StaffPage({ component }) {
  const { role } = useAuth();
  return page(component, { classic: isDesktop() && role === ROLES.Operator });
}

/** Masaüstü açılışı: oturum yoksa giriş, varsa rolün ana ekranı (operatör / yönetim) */
function DesktopHome() {
  const { isAuthenticated, role } = useAuth();
  return <Navigate to={isAuthenticated ? homePathForRole(role, true) : '/giris'} replace />;
}

function NotFound() {
  return (
    <div className="text-center py-5">
      <div className="display-1 fw-bold text-primary">404</div>
      <h1 className="h4">Sayfa bulunamadı</h1>
      <p className="text-secondary">Aradığınız sayfa taşınmış veya hiç var olmamış olabilir.</p>
      <Link to="/" className="btn btn-primary">
        <i aria-hidden="true" className="bi bi-house-door me-2" />
        Ana sayfaya dön
      </Link>
    </div>
  );
}

export default function App() {
  // Akıcı tekerlek kaydırması (ScrollSmoother hissi; gerçek sayfa kaydırması korunur)
  useEffect(() => initSmoothScroll(), []);
  // Masaüstü global kısayolları (web'de etkisiz)
  useDesktopShortcuts();

  return (
    // Azaltılmış hareket tercihinde transform animasyonları kapanır (bkz. utils/motion.js)
    <MotionConfig reducedMotion="user">
    <Routes>
      <Route element={<Layout />}>
        {/* Herkese açık sayfalar */}
        {IS_DESKTOP ? (
          <>
            <Route index element={<DesktopHome />} />
            <Route path="nasil-calisir" element={<Navigate to="/" replace />} />
          </>
        ) : (
          <>
            <Route index element={page(AnaSayfa)} />
            <Route path="nasil-calisir" element={page(NasilCalisir)} />
          </>
        )}
        <Route path="aracim-nerede" element={<AracimNerede />} />
        <Route path="ucret-ode" element={<UcretOde />} />
        <Route path="yol-tarifi" element={<YolTarifi />} />
        <Route path="akilli-ulasim" element={page(AkilliUlasim)} />
        <Route path="giris" element={<Giris />} />
        <Route path="kayit" element={<KayitOl />} />
        <Route path="kvkk" element={<KvkkAydinlatma />} />
        <Route path="sunucu-ayarlari" element={page(SunucuAyarlari)} />

        {/* Sürücü */}
        <Route path="surucu" element={<ProtectedRoute roles={[ROLES.Driver]} />}>
          <Route index element={<SurucuPanel />} />
          <Route path="rezervasyon" element={<Rezervasyon />} />
          <Route path="abonelik" element={<Abonelik />} />
        </Route>

        {/* Operatör (Yönetici de erişebilir) */}
        <Route path="operator" element={<ProtectedRoute roles={[ROLES.Operator, ROLES.Admin]} />}>
          <Route index element={<StaffPage component={CanliIzleme} />} />
          <Route path="canli-operasyon" element={page(CanliOperasyon)} />
          <Route path="onay-kuyrugu" element={<StaffPage component={OnayKuyrugu} />} />
          <Route path="aktif-araclar" element={<StaffPage component={AktifAraclar} />} />
          <Route path="rezervasyonlar" element={<StaffPage component={Rezervasyonlar} />} />
          <Route path="ihlaller" element={<StaffPage component={Ihlaller} />} />
          <Route path="manuel-gecis" element={<StaffPage component={ManuelGecis} />} />
          <Route path="kamera" element={<StaffPage component={CanliKamera} />} />
          <Route path="kamera-testi" element={page(KameraTesti)} />
          <Route path="ajan-ofisi" element={page(AjanOfisi)} />
        </Route>

        {/* Yönetici */}
        <Route path="yonetim" element={<ProtectedRoute roles={[ROLES.Admin]} />}>
          <Route index element={page(Dashboard)} />
          <Route path="otoparklar" element={page(Otoparklar)} />
          <Route path="engelli-izinleri" element={page(EngelliIzinleri)} />
          <Route path="abonelikler" element={page(Abonelikler)} />
          <Route path="tarifeler" element={page(Tarifeler)} />
          <Route path="kullanicilar" element={page(Kullanicilar)} />
          <Route path="terk-edilmis" element={page(TerkEdilmis)} />
          <Route path="raporlar/doluluk" element={page(DolulukRaporu)} />
          <Route path="raporlar/gelir" element={page(GelirRaporu)} />
          <Route path="denetim-kayitlari" element={page(DenetimKayitlari)} />
          <Route path="kvkk-talepleri" element={page(KvkkTalepleri)} />
          <Route path="veri-mahremiyeti" element={page(VeriMahremiyeti)} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </MotionConfig>
  );
}
