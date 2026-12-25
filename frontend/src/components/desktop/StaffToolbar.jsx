import styles from './StaffWorkspace.module.css';

export default function StaffToolbar({ title, children }) {
  return (
    <header className={styles.toolbar}>
      <h1>{title}</h1>
      {children}
    </header>
  );
}
