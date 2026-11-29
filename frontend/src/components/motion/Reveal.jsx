import { motion } from 'motion/react';
import { fadeUpItem, revealSection } from '../../utils/motion';

/**
 * Kaydırınca bir kez beliren bölüm. İçindeki RevealItem'lar sırayla gelir.
 *   <Reveal as="section" className="mb-4">…<RevealItem>…</RevealItem></Reveal>
 */
export function Reveal({ as = 'div', amount, stagger, delay, children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag {...revealSection({ amount, stagger, delay })} {...rest}>
      {children}
    </Tag>
  );
}

/** Reveal içinde sırayla beliren öğe. */
export function RevealItem({ as = 'div', children, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag variants={fadeUpItem} {...rest}>
      {children}
    </Tag>
  );
}

export default Reveal;
