import { Link, NavLink, useLocation } from 'react-router-dom';
import { ADMIN_LINKS, ADMIN_MANAGE_LINKS, ADMIN_REPORT_LINKS, OPERATOR_LINKS } from '../nav/menuConfig';
import ThemeToggle from '../ThemeToggle';
import styles from './DesktopNavigation.module.css';

const [monitor, queue, active, violations, manual, cameraTest, agents, camera, operations, reservations] = OPERATOR_LINKS;
const primaryOperatorLinks = [operations, active, reservations, violations, camera];
const operatorTools = [monitor, queue, manual];
const adminGroups = [
  { title: 'Operasyon', links: [...primaryOperatorLinks, ...operatorTools] },
  // Ayırıcılar ({ divider: true }) üst menü içindir; yan menüde yalnız bağlantılar listelenir
  { title: 'Yönetim', links: ADMIN_MANAGE_LINKS.filter((link) => link.to) },
  { title: 'Raporlar ve kayıtlar', links: ADMIN_REPORT_LINKS.filter((link) => link.to) },
  { title: 'Teknik araçlar', links: [cameraTest, agents] },
];

function MenuLink({ link }) {
  return (
    <NavLink to={link.to} end={link.end} className={({ isActive }) => isActive ? styles.active : undefined}>
      <i aria-hidden="true" className={`bi ${link.icon}`} />
      {link.label}
    </NavLink>
  );
}

export default function DesktopNavigation({ user, onLogout, classic = false }) {
  const admin = user.role === 'Admin';
  const { pathname } = useLocation();
  const primary = admin ? [ADMIN_LINKS[0]] : classic ? [operations, active, reservations, manual, camera, violations] : primaryOperatorLinks;
  const groups = admin ? adminGroups : [{ title: 'Diğer işlemler', links: classic ? [monitor, queue] : operatorTools }];

  return (
    <aside className={`${styles.sidebar} ${classic ? styles.classic : ''}`}>
      <Link to="/" className={styles.brand}>Otopark Sistemi</Link>
      {!classic && <div className={styles.identity}>
        <strong>{user.fullName || user.email}</strong>
        <span>{admin ? 'Yönetici' : 'Görevli'}</span>
      </div>}
      <nav aria-label="Masaüstü menüsü" className={styles.links}>
        {primary.map((link) => <MenuLink key={link.to} link={link} />)}
        {groups.map(({ title, links }) => (
          <details key={title} open={links.some((link) => pathname === link.to)}>
            <summary>{title}</summary>
            <div className={styles.group}>
              {links.map((link) => <MenuLink key={link.to} link={link} />)}
            </div>
          </details>
        ))}
      </nav>
      <div className={`${styles.links} ${classic ? styles.utilities : ''}`}>
        <NavLink to="/sunucu-ayarlari"><i aria-hidden="true" className="bi bi-hdd-network" />Sunucu ayarları</NavLink>
        <button type="button" onClick={onLogout}>Çıkış yap</button>
      </div>
      <div className="mt-3"><ThemeToggle /></div>
    </aside>
  );
}
