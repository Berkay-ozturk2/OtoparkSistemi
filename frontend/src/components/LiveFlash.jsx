import { motion } from 'motion/react';
import { highlightFlash } from '../utils/motion';
import styles from './LiveFlash.module.css';

/** Vurgu katmanını taşıyacak öğeye verilecek sınıf (position: relative + isolation). */
export const liveFlashHost = styles.host;

/**
 * Yeni gelen canlı satır için kısa vurgu katmanı. liveFlashHost sınıflı bir öğenin
 * içine konur; içeriğin arkasında bir kez parlar ve söner. Renk tona göre token'dan gelir.
 *  tone: 'info' | 'success' | 'danger' | 'warning'
 */
export default function LiveFlash({ tone = 'info', className = '' }) {
  return <motion.span aria-hidden="true" className={`${styles.flash} ${styles[tone] ?? ''} ${className}`} {...highlightFlash} />;
}
