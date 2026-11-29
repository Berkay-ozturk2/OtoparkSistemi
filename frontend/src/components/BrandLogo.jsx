import wordmark from '../assets/brand/sharkpark-wordmark.png';
import styles from './BrandLogo.module.css';

/**
 * SharkPark yazı logosu (beyaz harfler + turuncu "P" kutusu, şeffaf zemin).
 * Beyaz olduğu için yalnızca koyu "komuta" yüzeylerinde kullanılır
 * (navbar, mobil çekmece, giriş paneli — iki modda da koyu).
 *  size : 'sm' | 'md' (varsayılan) | 'lg'
 */
export default function BrandLogo({ size = 'md', className = '' }) {
  return (
    <img
      src={wordmark}
      alt="SharkPark"
      width={652}
      height={120}
      decoding="async"
      draggable={false}
      className={`${styles.logo} ${styles[size] || ''} ${className}`.trim()}
    />
  );
}
