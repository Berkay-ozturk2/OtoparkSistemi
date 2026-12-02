import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { LIVE_STATUS } from '../LiveBadge';
import { fadeUpItem, staggerContainer } from '../../utils/motion';
import { formatTime } from '../../utils/format';
import LiveLotCard from './LiveLotCard';
import HeroStage from './HeroStage';
import styles from './HomeHero.module.css';

/**
 * Ana sayfa üst bölümü: sinematik vitrin.
 * Arka planda karanlık otoparkta duran 3D araba (HeroStage); her iki modda koyu kalır
 * (data-bs-theme="dark" ile içindeki token'lar koyu değerlerini alır).
 * Sol (dikeyde ortalı): canlı durum satırı, başlık, kısa açıklama, aksiyonlar. Altta: seçili otoparkın
 * canlı verisi ince yatay cam HUD şeridi olarak (LiveLotCard); araba sağ-ortada şeridin üstünde serbest kalır.
 * Açılışta iki sütun sırayla translateY + opacity ile gelir (fadeUpItem; hareket azaltmada kapanır).
 * Veri ve rotalar sayfadan gelir; bu bileşen yalnızca gösterir.
 */
export default function HomeHero({ hubStatus, lastUpdate, lotName, summary, rate, reservationPath }) {
  const live = LIVE_STATUS[hubStatus] || LIVE_STATUS.disconnected;

  return (
    // Çerçeve vitrinin dışında: sayfa temasının token'larını okur (içerisi data-bs-theme="dark")
    <div className={styles.frame}>
      <motion.section className={styles.hero} data-bs-theme="dark" {...staggerContainer({ stagger: 0.08, delay: 0.15 })}>
        <HeroStage />

        <div className={styles.grid}>
          <motion.div className={styles.copy} variants={fadeUpItem}>
            <div className={`${styles.status} ${live.cls}`}>
              <span className="live-dot" aria-hidden="true" />
              <span>{live.text}</span>
              {lastUpdate && (
                <span className={styles.time} title="Son güncelleme">
                  · {formatTime(lastUpdate, true)}
                </span>
              )}
            </div>

            <h1 className={styles.title}>
              Plaka Tanımalı <span className={styles.titleAccent}>Akıllı Otopark</span>
            </h1>
            <p className={styles.lead}>
              Plakanız otomatik okunur, bariyer açılır; boş yerleri anlık takip edin.
            </p>

            <div className={styles.actions}>
              <Link to="/aracim-nerede" className={`btn btn-accent ${styles.action}`}>
                <i aria-hidden="true" className="bi bi-geo-alt" />
                Aracım Nerede?
              </Link>
              <Link to="/ucret-ode" className={`btn ${styles.ghost} ${styles.action}`}>
                <i aria-hidden="true" className="bi bi-credit-card" />
                Ücret Öde
              </Link>
              <Link to={reservationPath} className={`btn ${styles.ghost} ${styles.action}`}>
                <i aria-hidden="true" className="bi bi-calendar-check" />
                Rezervasyon
              </Link>
            </div>
          </motion.div>

          <motion.div className={styles.side} variants={fadeUpItem}>
            <LiveLotCard lotName={lotName} summary={summary} rate={rate} />
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
