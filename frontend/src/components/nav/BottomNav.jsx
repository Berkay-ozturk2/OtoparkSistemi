import { NavLink } from 'react-router-dom';
import { LayoutGroup, motion } from 'motion/react';
import { SPRING } from '../../utils/motion';
import { DRIVER_BOTTOM_LINKS } from './menuConfig';
import styles from './BottomNav.module.css';

/** Alt menü hangi rolde gösterilir (Layout içerik boşluğunu buna göre ayarlar) */
export function showsBottomNav(role) {
  return role === 'Driver';
}

/** Sürücü için mobil sabit alt menü (lg altı). Etkin sekmenin arka planı layoutId ile kayar. */
export default function BottomNav() {
  return (
    <nav className={`${styles.bar} d-lg-none`} aria-label="Sürücü menüsü">
      <LayoutGroup id="bottomnav">
        <ul className={styles.list}>
          {DRIVER_BOTTOM_LINKS.map((l) => (
            <li key={l.to} className={styles.item}>
              <NavLink to={l.to} end={l.end} className={styles.link}>
                {({ isActive }) => (
                  <>
                    {isActive && <motion.span layoutId="bottomnav-pill" className={styles.pill} transition={SPRING.snappy} aria-hidden="true" />}
                    <i aria-hidden="true" className={`bi ${l.icon} ${styles.icon}`} />
                    <span className={styles.label}>{l.short || l.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </LayoutGroup>
    </nav>
  );
}
