import { useEffect } from 'react';
import { Link, useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './Navbar';
import BottomNav, { showsBottomNav } from './nav/BottomNav';
import ServerStatusBanner from './ServerStatusBanner';
import DesktopNavigation from './desktop/DesktopNavigation';
import { isDesktop } from '../platform/bridge';
import { useAuth } from '../auth/AuthContext';
import { ROLES } from '../auth/roles';
import { pageTransition } from '../utils/motion';
import useCameraLotSync from '../hooks/useCameraLotSync';
import styles from './Layout.module.css';

/** Genel sayfa düzeni: üst menü + sunucu uyarısı + içerik + alt bilgi (+ sürücüde mobil alt menü) */
export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  // Çıkan sayfa, çıkış animasyonu bitene kadar kendi rota içeriğini göstermeye devam etsin
  const outlet = useOutlet();
  const { user, logout, sessionExpired, clearSessionExpired } = useAuth();
  const desktop = isDesktop();
  const wide = location.pathname.startsWith('/operator') || location.pathname.startsWith('/yonetim');
  const staff = desktop && user?.role === ROLES.Operator && location.pathname.startsWith('/operator');
  const bottomNav = !desktop && showsBottomNav(user?.role);
  useCameraLotSync(user?.role === ROLES.Operator || user?.role === ROLES.Admin);

  function signOut() {
    logout();
    navigate('/giris', { replace: true });
  }

  // Sabit katmanlar (bildirimler) alt menünün üstünde konumlansın
  useEffect(() => {
    document.documentElement.classList.toggle('has-bottom-nav', bottomNav);
    return () => document.documentElement.classList.remove('has-bottom-nav');
  }, [bottomNav]);

  return (
    <div className={`app-shell min-vh-100 ${desktop && user ? styles.desktop : ''} ${staff ? styles.staffShell : ''}`}>
      <a href="#main-content" className="skip-link">
        İçeriğe geç
      </a>
      {desktop && user && <DesktopNavigation user={user} onLogout={signOut} classic={staff} />}
      <div className="d-flex flex-column min-vh-100">
        {!desktop && <Navbar />}
        <ServerStatusBanner />
        {sessionExpired && (
          <div className="alert alert-info rounded-0 mb-0 border-0 d-flex align-items-center justify-content-center gap-2 py-2">
            <i className="bi bi-clock-history" aria-hidden="true" />
            Oturumunuz kapandı. Devam etmek için
            <Link to="/giris" onClick={clearSessionExpired} className="alert-link">
              yeniden giriş yapın
            </Link>
            .
            <button type="button" className="btn-close ms-2" aria-label="Kapat" onClick={clearSessionExpired} />
          </div>
        )}
        <main id="main-content" tabIndex={-1} className={`flex-grow-1 ${staff ? styles.staffContent : `py-4 ${wide ? 'container-fluid px-3 px-lg-4' : 'container-xl'}`}`}>
          {/* Sayfa değişince eski sayfa kısa sürede çıkar, yenisi yumuşakça belirir; arada sayfa başa kaydırılır */}
          {staff ? outlet : <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
            <motion.div key={location.pathname} className={styles.page} {...pageTransition}>
              {outlet}
            </motion.div>
          </AnimatePresence>}
        </main>
        {staff && <footer className={styles.staffStatus}>
          <span>Görevli</span>
          <span>{user.fullName || user.email}</span>
        </footer>}
        {!desktop && <footer className="app-footer py-3 mt-auto">
          <div className="container-xl d-flex flex-wrap justify-content-between align-items-center gap-2 small">
            <span>
              <i aria-hidden="true" className="bi bi-p-square-fill me-1 text-accent" />
              SharkPark — Görüntü İşleme Destekli Akıllı Otopark Sistemi · Gazi Üniversitesi BMT-315
            </span>
            <span className="d-flex gap-3">
              <Link to="/kvkk">KVKK Aydınlatma Metni</Link>
              <Link to="/aracim-nerede">Aracım Nerede?</Link>
              <Link to="/ucret-ode">Ücret Öde</Link>
            </span>
          </div>
        </footer>}
        {bottomNav && <BottomNav />}
      </div>
    </div>
  );
}
