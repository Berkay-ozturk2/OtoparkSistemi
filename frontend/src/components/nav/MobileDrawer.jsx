import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { LogIn, LogOut, UserPlus, X } from 'lucide-react';
import LotSelector from '../LotSelector';
import ThemeToggle from '../ThemeToggle';
import CountBadge from './CountBadge';
import { userInitials } from './menuConfig';
import { roleLabel } from '../../utils/format';
import { SPRING, drawerSlide, fadeUpItem, modalSpring, staggerContainer } from '../../utils/motion';
import useDialogFocus from '../../utils/useDialogFocus';
import styles from './MobileDrawer.module.css';

const panel = drawerSlide('right');

function DrawerLink({ link, badges }) {
  return (
    <motion.li variants={fadeUpItem}>
      <NavLink to={link.to} end={link.end} className={styles.link}>
        {({ isActive }) => (
          <>
            {isActive && <motion.span layoutId="drawer-indicator" className={styles.indicator} transition={SPRING.snappy} aria-hidden="true" />}
            <i aria-hidden="true" className={`bi ${link.icon} ${styles.icon}`} />
            <span className="flex-grow-1">{link.label}</span>
            {link.badgeKey && <CountBadge count={badges[link.badgeKey]} variant={link.badgeVariant || 'danger'} />}
          </>
        )}
      </NavLink>
    </motion.li>
  );
}

/**
 * Dar ekran menüsü: sağdan yaylı kayan cam çekmece.
 * Odak çekmecede tutulur, Escape / perdeye dokunma / rota değişimi kapatır.
 */
export default function MobileDrawer({ open, onClose, menu, badges, user, isAuthenticated, homePath, onLogout }) {
  const ref = useRef(null);
  useDialogFocus(ref, open, onClose);

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className={styles.root} key="mobile-drawer">
          <motion.div className={styles.scrim} onClick={onClose} aria-hidden="true" {...modalSpring.backdrop} />
          <motion.aside
            ref={ref}
            id="mobile-nav"
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Ana menü"
            tabIndex={-1}
            {...panel}
          >
            <div className={styles.header}>
              <Link className="navbar-brand d-flex align-items-center gap-2 text-white" to={homePath} onClick={onClose}>
                <span className="brand-logo">
                  <i aria-hidden="true" className="bi bi-p-square-fill" />
                </span>
                <span className="brand-text">
                  Akıllı<span className="brand-accent">Park</span>
                </span>
              </Link>
              <button type="button" className={styles.close} onClick={onClose} aria-label="Menüyü kapat">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.body}>
              <LotSelector variant="navbar" align="start" className="mb-3 w-100" />

              <LayoutGroup id="drawer">
                <motion.ul className={styles.list} {...staggerContainer({ stagger: 0.035, delay: 0.08 })}>
                  {menu.map((item) =>
                    item.dropdown ? (
                      <motion.li key={item.label} variants={fadeUpItem} className={styles.group}>
                        <div className={styles.groupTitle}>
                          <i aria-hidden="true" className={`bi ${item.icon}`} />
                          {item.label}
                        </div>
                        <ul className={styles.list}>
                          {item.items
                            .filter((l) => !l.divider)
                            .map((l) => (
                              <DrawerLink key={l.to} link={l} badges={badges} />
                            ))}
                        </ul>
                      </motion.li>
                    ) : (
                      <DrawerLink key={item.to} link={item} badges={badges} />
                    ),
                  )}
                </motion.ul>
              </LayoutGroup>
            </div>

            <div className={styles.footer}>
              {isAuthenticated ? (
                <div className="d-flex align-items-center gap-2">
                  <span className="avatar-circle flex-shrink-0">
                    {userInitials(user)}
                  </span>
                  <span className="d-flex flex-column lh-sm min-w-0 flex-grow-1">
                    <span className="fw-semibold small text-white text-truncate">{user?.fullName || user?.email}</span>
                    <span className="user-role">{roleLabel(user?.role)}</span>
                  </span>
                  <ThemeToggle />
                  <button type="button" className={styles.close} onClick={onLogout} aria-label="Çıkış yap" title="Çıkış yap">
                    <LogOut size={18} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="d-flex align-items-center gap-2">
                  <Link to="/giris" className="btn btn-outline-light btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1" onClick={onClose}>
                    <LogIn size={16} aria-hidden="true" /> Giriş Yap
                  </Link>
                  <Link to="/kayit" className="btn btn-accent btn-sm flex-grow-1 d-inline-flex align-items-center justify-content-center gap-1" onClick={onClose}>
                    <UserPlus size={16} aria-hidden="true" /> Kayıt Ol
                  </Link>
                  <ThemeToggle />
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
