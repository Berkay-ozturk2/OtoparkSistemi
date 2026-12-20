import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, matchPath, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { Menu } from 'lucide-react';
import { useAuth } from '../auth/AuthContext';
import { homePathForRole } from '../auth/roles';
import { roleLabel } from '../utils/format';
import ThemeToggle from './ThemeToggle';
import LotSelector from './LotSelector';
import useParkingHub from '../realtime/useParkingHub';
import { getViolations } from '../api/operator';
import { getPermits } from '../api/admin';
import { getSubscriptions } from '../api/subscriptions';
import { SPRING, dropdownPop } from '../utils/motion';
import CountBadge from './nav/CountBadge';
import MobileDrawer from './nav/MobileDrawer';
import { buildMenu, groupBadgeTotal, userInitials } from './nav/menuConfig';
import styles from './nav/Navbar.module.css';
import BrandLogo from './BrandLogo';
import { isDesktop } from '../platform/bridge';

/** Abonelik onay/ret sonrası rozetin hemen tazelenmesi için yayınlanan olay. */
const SUBSCRIPTIONS_CHANGED = 'akillipark:subscriptions-changed';

/**
 * Menü rozetleri: açık ihlal sayısı (operatör/yönetici) ve bekleyen engelli izni sayısı (yönetici).
 * SignalR ViolationDetected / ViolationResolved / PermitsChanged olaylarıyla güncellenir.
 */
function useOpsBadges(role) {
  const isOps = role === 'Operator' || role === 'Admin';
  const isAdmin = role === 'Admin';
  const [violations, setViolations] = useState(0);
  const [permits, setPermits] = useState(0);
  const [subs, setSubs] = useState(0);
  const timer = useRef(null);

  // Abonelik başvuruları için anlık bildirim yok: 60 sn'de bir, sekmeye dönünce ve onay/ret sonrası tazelenir
  useEffect(() => {
    if (!isAdmin) {
      setSubs(0);
      return undefined;
    }
    const loadSubs = () =>
      getSubscriptions({ status: 'Pending' })
        .then((list) => setSubs(Array.isArray(list) ? list.length : 0))
        .catch(() => {});
    const onVisible = () => {
      if (document.visibilityState === 'visible') loadSubs();
    };
    loadSubs();
    const id = setInterval(loadSubs, 60000);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener(SUBSCRIPTIONS_CHANGED, loadSubs);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener(SUBSCRIPTIONS_CHANGED, loadSubs);
    };
  }, [isAdmin]);

  const loadViolations = useCallback(() => {
    if (!isOps) return;
    getViolations({ status: 'Open' })
      .then((list) => setViolations(Array.isArray(list) ? list.length : 0))
      .catch(() => {});
  }, [isOps]);

  const loadPermits = useCallback(() => {
    if (!isAdmin) return;
    getPermits('Pending')
      .then((list) => setPermits(Array.isArray(list) ? list.length : 0))
      .catch(() => {});
  }, [isAdmin]);

  useEffect(() => {
    setViolations(0);
    setPermits(0);
    loadViolations();
    loadPermits();
    const t = timer;
    return () => t.current && clearTimeout(t.current);
  }, [loadViolations, loadPermits]);

  const debouncedViolations = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(loadViolations, 600);
  };

  useParkingHub(
    {
      onViolationDetected: debouncedViolations,
      onViolationResolved: debouncedViolations,
      onPermitsChanged: (data) => {
        if (data && typeof data.pendingCount === 'number') setPermits(data.pendingCount);
        else loadPermits();
      },
      onReconnected: () => {
        loadViolations();
        loadPermits();
      },
    },
    { withAuth: true, enabled: isOps },
  );

  return { violations, permits: isAdmin ? permits : 0, subscriptions: isAdmin ? subs : 0 };
}

/** Etkin menü öğesinin arkasındaki kapsül (öğeler arasında layoutId ile süzülür) */
function ActiveIndicator() {
  return <motion.span layoutId="topnav-indicator" className={styles.indicator} transition={SPRING.snappy} aria-hidden="true" />;
}

/** Kullanıcı düğmesi için kısa ad: ilk ad (yoksa e-postanın @ öncesi) */
function shortName(user) {
  const first = (user?.fullName || '').trim().split(/\s+/)[0];
  return first || (user?.email || '').split('@')[0] || 'Hesap';
}

/** Dışarı tıklayınca / Escape ile kapanan açılır menü durumu */
function useDismissable(open, setOpen) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, setOpen]);
  return ref;
}

function NavDropdown({ item, pathname, badges = {} }) {
  const [open, setOpen] = useState(false);
  const ref = useDismissable(open, setOpen);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Grup, içindeki sayfalardan biri açıkken etkin sayılır
  const active = item.items.some((l) => l.to && matchPath({ path: l.to, end: !!l.end }, pathname));
  const total = groupBadgeTotal(item.items, badges);

  return (
    <li className="nav-item dropdown" ref={ref}>
      <button
        type="button"
        className={`nav-link btn btn-link ${styles.link} ${active ? styles.groupActive : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        {active && <ActiveIndicator />}
        <i aria-hidden="true" className={`bi ${item.icon} ${styles.icon}`} />
        {item.label}
        <CountBadge count={total} />
        <i aria-hidden="true" className={`bi bi-chevron-down ${styles.chevron} ${open ? styles.chevronOpen : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul className={`dropdown-menu d-block ${styles.menu} ${styles.menuStart}`} {...dropdownPop}>
            {item.items.map((l, i) =>
              l.divider ? (
                <li key={`d-${i}`}>
                  <hr className="dropdown-divider" />
                </li>
              ) : (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.end} className="dropdown-item d-flex align-items-center gap-2">
                    <i aria-hidden="true" className={`bi ${l.icon}`} />
                    {l.label}
                    {l.badgeKey && <CountBadge count={badges[l.badgeKey]} variant={l.badgeVariant || 'danger'} className="ms-auto" />}
                  </NavLink>
                </li>
              ),
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useDismissable(userOpen, setUserOpen);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setDrawerOpen(false);
    setUserOpen(false);
  }, [location.pathname]);

  const menu = buildMenu(user?.role);
  // Görevli ekranlarında otopark seçimi üst barda tek yerdedir (tüm /operator sayfaları bu seçimi kullanır)
  const showLotSelector = isAuthenticated && location.pathname.startsWith('/operator');
  const badges = useOpsBadges(isAuthenticated ? user?.role : null);
  const homePath = isAuthenticated ? homePathForRole(user?.role) : '/';

  const doLogout = () => {
    setDrawerOpen(false);
    logout();
    navigate('/');
  };

  return (
    <nav className={`navbar navbar-expand-xl navbar-dark app-navbar sticky-top ${styles.glass}`}>
      <div className="container-fluid px-3 px-lg-4">
        <Link className="navbar-brand d-flex align-items-center" to={homePath}>
          <BrandLogo />
        </Link>

        {showLotSelector && (
          <div className={styles.lotSlot}>
            <LotSelector variant="navbar" align="start" />
          </div>
        )}

        {/* Dar ekran: menü sağdan kayan çekmecede açılır */}
        <button
          className={`navbar-toggler ${styles.toggler}`}
          type="button"
          aria-controls="mobile-nav"
          aria-expanded={drawerOpen}
          aria-label="Menüyü aç"
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={22} strokeWidth={2} aria-hidden="true" />
          <CountBadge count={badges.violations + badges.permits + badges.subscriptions} className={styles.togglerBadge} />
        </button>

        {/* Geniş ekran: satır içi menü (dar ekranda Bootstrap collapse kapalı kalır) */}
        <div className="collapse navbar-collapse" id="mainNav">
          <LayoutGroup id="topnav">
            <ul className={`navbar-nav me-auto mb-2 mb-xl-0 ${styles.nav}`}>
              {menu.map((item) =>
                item.dropdown ? (
                  <NavDropdown key={item.label} item={item} pathname={location.pathname} badges={badges} />
                ) : (
                  <li className="nav-item" key={item.to}>
                    <NavLink to={item.to} end={item.end} className={`nav-link ${styles.link}`}>
                      {({ isActive }) => (
                        <>
                          {isActive && <ActiveIndicator />}
                          <i aria-hidden="true" className={`bi ${item.icon} ${styles.icon}`} />
                          {item.label}
                          {item.badgeKey && <CountBadge count={badges[item.badgeKey]} variant={item.badgeVariant || 'danger'} />}
                        </>
                      )}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </LayoutGroup>

          <div className={styles.right}>
            <ThemeToggle />

            {isAuthenticated ? (
              <div className="dropdown user-menu" ref={userRef}>
                <button
                  type="button"
                  className={`btn btn-link nav-link ${styles.userBtn}`}
                  onClick={() => setUserOpen((o) => !o)}
                  aria-expanded={userOpen}
                  aria-haspopup="true"
                  aria-label={`Hesap menüsü: ${user?.fullName || user?.email}`}
                >
                  <span className="avatar-circle" aria-hidden="true">
                    {userInitials(user)}
                  </span>
                  <span className={styles.userName}>{shortName(user)}</span>
                  <i aria-hidden="true" className={`bi bi-chevron-down ${styles.chevron} ${userOpen ? styles.chevronOpen : ''}`} />
                </button>
                <AnimatePresence>
                  {userOpen && (
                    <motion.ul className={`dropdown-menu dropdown-menu-end d-block ${styles.menu}`} {...dropdownPop}>
                      <li className={styles.userHead}>
                        <span className={styles.roleBadge}>{roleLabel(user?.role)}</span>
                        <span className={styles.userHeadName}>{user?.fullName || user?.email}</span>
                        {user?.fullName && user?.email && <span className={styles.userHeadMail}>{user.email}</span>}
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <Link className="dropdown-item" to={homePathForRole(user?.role)}>
                          <i aria-hidden="true" className="bi bi-speedometer2 me-2" />
                          Panelim
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-item" to="/kvkk">
                          <i aria-hidden="true" className="bi bi-shield-check me-2" />
                          KVKK Aydınlatma Metni
                        </Link>
                      </li>
                      {isDesktop() && (
                        <li>
                          <Link className="dropdown-item" to="/sunucu-ayarlari">
                            <i aria-hidden="true" className="bi bi-hdd-network me-2" />
                            Sunucu ayarları
                          </Link>
                        </li>
                      )}
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <button type="button" className="dropdown-item text-danger" onClick={doLogout}>
                          <i aria-hidden="true" className="bi bi-box-arrow-right me-2" />
                          Çıkış Yap
                        </button>
                      </li>
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="d-flex gap-2">
                <NavLink to="/giris" className="btn btn-outline-light btn-sm d-inline-flex align-items-center gap-1 text-nowrap">
                  <i aria-hidden="true" className="bi bi-box-arrow-in-right" />
                  Giriş Yap
                </NavLink>
                <NavLink to="/kayit" className="btn btn-accent btn-sm d-inline-flex align-items-center gap-1 text-nowrap">
                  <i aria-hidden="true" className="bi bi-person-plus" />
                  Kayıt Ol
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        menu={menu}
        badges={badges}
        user={user}
        isAuthenticated={isAuthenticated}
        homePath={homePath}
        onLogout={doLogout}
      />
    </nav>
  );
}
