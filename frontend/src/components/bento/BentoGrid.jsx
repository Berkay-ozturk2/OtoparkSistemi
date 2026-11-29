import { motion } from 'motion/react';
import { fadeUpItem, staggerContainer } from '../../utils/motion';
import styles from './BentoGrid.module.css';

/**
 * 12 sütunlu Bento ızgarası. Hücreler sırayla (stagger) belirir.
 *   <BentoGrid>
 *     <BentoCell span={6} md={6} xl={3}>…</BentoCell>
 *   </BentoGrid>
 * dense=true boşlukları sonraki küçük hücrelerle doldurur.
 */
export function BentoGrid({ as = 'div', stagger = 0.05, dense = false, className = '', children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag className={`${styles.grid} ${dense ? styles.dense : ''} ${className}`} {...staggerContainer({ stagger })} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Izgara hücresi.
 *  span / md / xl : sütun genişliği (1..12) — taban, ≥768px, ≥1200px
 *  rows / rowsXl  : satır yüksekliği (varsayılan 1)
 */
export function BentoCell({ as = 'div', span = 12, md, xl, rows = 1, rowsXl, className = '', style, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  const vars = {
    '--bento-span': span,
    '--bento-span-md': md ?? span,
    '--bento-span-xl': xl ?? md ?? span,
    '--bento-rows': rows,
    '--bento-rows-xl': rowsXl ?? rows,
    ...style,
  };
  return (
    <Tag className={`${styles.cell} ${className}`} style={vars} variants={fadeUpItem} {...rest}>
      {children}
    </Tag>
  );
}

export default BentoGrid;
