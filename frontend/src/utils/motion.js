// Ortak hareket ayarları (aşama 4). Kısa, amaçlı; zıplama yok.
// prefers-reduced-motion açıkken animasyon süresi 0'dır (değer hemen son hâline geçer).
//
// İki katman:
//   1) GSAP (mevcut): DUR, EASE, dur(), gsap — sayaçlar, çizgiler, 3D/tanıtım akışları.
//   2) Motion (motion/react): aşağıdaki hazır presetler — sayfa, liste, modal, çekmece.
// Presetler yalnızca transform (x, y, scale) ve opacity canlandırır.
// Azaltılmış hareket: App.jsx'teki <MotionConfig reducedMotion="user"> transform
// animasyonlarını kapatır, opacity geçişleri kısa kalır. Süreler tokens.css ile eşleşir
// (--ap-dur-1..5 ↔ DUR.micro, ui, color, page, slow).
import gsap from 'gsap';

export const DUR = { micro: 0.18, ui: 0.24, count: 0.6, color: 0.45, page: 0.35, slow: 0.6, scroll: 0.8 }; // scroll: akıcı tekerlek kaydırması (utils/smoothScroll.js)
export const EASE = { out: 'power2.out', inOut: 'power2.inOut' };

gsap.defaults({ duration: DUR.ui, ease: EASE.out });

const query = () => (typeof window !== 'undefined' ? window.matchMedia?.('(prefers-reduced-motion: reduce)') : null);

export function prefersReducedMotion() {
  return !!query()?.matches;
}

/** Süreyi kullanıcı tercihine göre verir (azaltılmış harekette 0). */
export const dur = (seconds) => (prefersReducedMotion() ? 0 : seconds);

export { gsap };

/**
 * 3D sahnede ışıkların yanıp sönmesi (ana sayfa vitrini: açık modda otopark lambaları yanar).
 * Bir sayıyı (0 = kapalı, 1 = açık) floresan gibi kısa titreşimle açar, kapatırken yumuşakça kısar.
 * Azaltılmış harekette titreşim yok, değer hemen hedefe geçer.
 *  target   : { [key]: number } canlandırılacak nesne
 *  on       : true → yan, false → sön
 *  onUpdate : her karede çağrılır (sahneyi boyamak için)
 * Dönen zaman çizelgesi kill() ile durdurulabilir.
 */
export function lightSwitch(target, key, on, onUpdate) {
  const tl = gsap.timeline({ onUpdate });
  if (prefersReducedMotion()) {
    tl.set(target, { [key]: on ? 1 : 0 });
    return tl;
  }
  if (on) {
    tl.to(target, { [key]: 0.55, duration: DUR.micro / 3, ease: 'none' })
      .to(target, { [key]: 0.08, duration: DUR.micro / 2, ease: 'none' })
      .to(target, { [key]: 0.8, duration: DUR.micro / 3, ease: 'none' })
      .to(target, { [key]: 0.3, duration: DUR.micro / 2, ease: 'none' })
      .to(target, { [key]: 1, duration: DUR.color, ease: EASE.out });
  } else {
    tl.to(target, { [key]: 0, duration: DUR.slow, ease: EASE.inOut });
  }
  return tl;
}

// ---------------------------------------------------------------------------
// Motion presetleri
// ---------------------------------------------------------------------------

/** Motion için kübik eğriler (tokens.css'teki --ap-ease-* ile aynı). */
export const MOTION_EASE = {
  out: [0.22, 1, 0.36, 1],
  standard: [0.22, 1, 0.36, 1],
  emphasized: [0.2, 0, 0, 1],
  exit: [0.3, 0, 0.8, 0.15],
};

/** Yaylar: sönümü yüksek tutulur, belirgin sekme olmaz. */
export const SPRING = {
  gentle: { type: 'spring', stiffness: 260, damping: 30, mass: 0.9 },
  snappy: { type: 'spring', stiffness: 420, damping: 36 },
  layout: { type: 'spring', stiffness: 500, damping: 42, mass: 0.8 },
};

/**
 * Sayfa geçişi. Kullanım:
 *   <motion.main {...pageTransition}>…</motion.main>
 * (AnimatePresence içinde, anahtar olarak location.pathname ile.)
 */
export const pageTransition = {
  initial: 'initial',
  animate: 'enter',
  exit: 'exit',
  variants: {
    initial: { opacity: 0, y: 10 },
    enter: { opacity: 1, y: 0, transition: { duration: DUR.page, ease: MOTION_EASE.emphasized } },
    exit: { opacity: 0, y: -6, transition: { duration: DUR.micro, ease: MOTION_EASE.exit } },
  },
};

/**
 * Çocukları sırayla gösteren kapsayıcı. Çocuklar fadeUpItem (veya aynı
 * "hidden"/"show" adlı varyantlar) kullanır.
 *   <motion.ul {...staggerContainer()}>
 *     <motion.li variants={fadeUpItem}>…</motion.li>
 *   </motion.ul>
 */
export function staggerContainer({ stagger = 0.05, delay = 0 } = {}) {
  return {
    initial: 'hidden',
    animate: 'show',
    exit: 'hidden',
    variants: {
      hidden: { transition: { staggerChildren: Math.min(stagger, 0.03), staggerDirection: -1 } },
      show: { transition: { staggerChildren: stagger, delayChildren: delay } },
    },
  };
}

/** Aşağıdan yumuşakça beliren öğe (staggerContainer'ın çocuğu). */
export const fadeUpItem = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.ui + 0.1, ease: MOTION_EASE.out } },
};

/**
 * Modal: arka perde + panel.
 *   <motion.div className="…backdrop" {...modalSpring.backdrop} />
 *   <motion.div role="dialog" {...modalSpring.panel}>…</motion.div>
 */
export const modalSpring = {
  backdrop: {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: DUR.ui, ease: MOTION_EASE.standard } },
    exit: { opacity: 0, transition: { duration: DUR.micro, ease: MOTION_EASE.exit } },
  },
  panel: {
    initial: { opacity: 0, y: 16, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1, transition: SPRING.gentle },
    exit: { opacity: 0, y: 8, scale: 0.98, transition: { duration: DUR.micro, ease: MOTION_EASE.exit } },
  },
};

const DRAWER_OFFSET = {
  right: { x: '100%' },
  left: { x: '-100%' },
  bottom: { y: '100%' },
  top: { y: '-100%' },
};

/**
 * Kenardan kayan çekmece.
 *   <motion.aside {...drawerSlide('right')}>…</motion.aside>
 * Arka perde için modalSpring.backdrop kullanılır.
 */
export function drawerSlide(side = 'right') {
  const off = DRAWER_OFFSET[side] ?? DRAWER_OFFSET.right;
  const on = 'x' in off ? { x: 0 } : { y: 0 };
  return {
    initial: { ...off, opacity: 1 },
    animate: { ...on, opacity: 1, transition: SPRING.snappy },
    exit: { ...off, opacity: 1, transition: { duration: DUR.ui, ease: MOTION_EASE.exit } },
  };
}

/**
 * Açılır menü / liste kutusu (otopark seçici, kullanıcı menüsü).
 *   <AnimatePresence>{open && <motion.ul {...dropdownPop}>…</motion.ul>}</AnimatePresence>
 */
export const dropdownPop = {
  initial: { opacity: 0, y: -6, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: SPRING.snappy },
  exit: { opacity: 0, y: -4, scale: 0.98, transition: { duration: DUR.micro, ease: MOTION_EASE.exit } },
};

/**
 * Yığınlanan bildirim (sağdan girer, sağa çıkar; kalanlar layout ile kayar).
 *   <AnimatePresence initial={false}>{toasts.map((t) => <motion.div key={t.id} {...toastSlide}>…)}</AnimatePresence>
 */
export const toastSlide = {
  layout: 'position',
  initial: { opacity: 0, x: 32, scale: 0.96 },
  animate: { opacity: 1, x: 0, scale: 1, transition: SPRING.gentle },
  exit: { opacity: 0, x: 40, scale: 0.96, transition: { duration: DUR.ui, ease: MOTION_EASE.exit } },
  transition: { layout: SPRING.layout },
};

/**
 * Canlı listelerde ekleme/çıkarma/yeniden sıralama (olay akışı, onay kuyruğu).
 * layout animasyonu transform ile yapılır; AnimatePresence + kararlı key gerekir.
 *   <AnimatePresence initial={false}>
 *     {items.map((it) => <motion.li key={it.id} {...listItemLayout}>…</motion.li>)}
 *   </AnimatePresence>
 */
export const listItemLayout = {
  layout: 'position',
  initial: { opacity: 0, y: -8, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: DUR.ui, ease: MOTION_EASE.out } },
  exit: { opacity: 0, scale: 0.96, transition: { duration: DUR.micro, ease: MOTION_EASE.exit } },
  transition: { layout: SPRING.layout },
};

// ---------------------------------------------------------------------------
// Aşama 3 presetleri: bento, canlı vurgu, kaydırmayla belirme, adım, onay
// ---------------------------------------------------------------------------

/**
 * Kaydırınca beliren bölüm (bir kez). Çocuklarda fadeUpItem kullanılabilir.
 *   <motion.section {...revealSection()}>…</motion.section>
 */
export function revealSection({ amount = 0.2, stagger = 0.06, delay = 0 } = {}) {
  return {
    initial: 'hidden',
    whileInView: 'show',
    viewport: { once: true, amount },
    variants: {
      hidden: { opacity: 0, y: 16 },
      show: {
        opacity: 1,
        y: 0,
        transition: { duration: DUR.page, ease: MOTION_EASE.out, staggerChildren: stagger, delayChildren: delay },
      },
    },
  };
}

/**
 * Kısa süreli durum vurgusu: satırın üstündeki renkli katman opaklıkla parlar ve söner.
 * Arka plan rengi canlandırılmaz; renk katmanın sabit arka planından gelir.
 *   <motion.span className="…overlay" {...highlightFlash} />
 */
export const highlightFlash = {
  initial: { opacity: 0 },
  animate: { opacity: [0, 1, 1, 0], transition: { duration: 1.6, times: [0, 0.12, 0.5, 1], ease: 'easeOut' } },
};

/** İki görünüm arasında yumuşak geçiş (2D/3D, sekmeler). AnimatePresence mode="wait" ile. */
export const crossFade = {
  initial: { opacity: 0, scale: 0.99 },
  animate: { opacity: 1, scale: 1, transition: { duration: DUR.ui, ease: MOTION_EASE.standard } },
  exit: { opacity: 0, scale: 0.99, transition: { duration: DUR.micro, ease: MOTION_EASE.exit } },
};

/** Tıklanabilir kart/düğme mikro etkileşimi. */
export const pressable = {
  whileHover: { y: -2, transition: SPRING.snappy },
  whileTap: { scale: 0.98, transition: SPRING.snappy },
};

/** Adım içeriği: ileri giderken sağdan, geri giderken soldan gelir. custom = yön (1 | -1). */
export const stepSlide = {
  initial: (dir = 1) => ({ opacity: 0, x: 24 * dir }),
  animate: { opacity: 1, x: 0, transition: { duration: DUR.ui, ease: MOTION_EASE.out } },
  exit: (dir = 1) => ({ opacity: 0, x: -16 * dir, transition: { duration: DUR.micro, ease: MOTION_EASE.exit } }),
};

/**
 * Başarı onayı: daire büyüyerek gelir, onay işareti köşesinden büyüyüp belirir
 * (yalnızca transform/opacity; stroke çizimi canlandırılmaz).
 */
export const successCheck = {
  circle: {
    initial: { opacity: 0, scale: 0.6 },
    animate: { opacity: 1, scale: 1, transition: SPRING.gentle },
  },
  mark: {
    initial: { opacity: 0, scale: 0.4 },
    animate: { opacity: 1, scale: 1, transition: { ...SPRING.gentle, delay: 0.18 } },
  },
  halo: {
    initial: { opacity: 0.5, scale: 0.8 },
    animate: { opacity: 0, scale: 1.35, transition: { duration: DUR.slow + 0.2, ease: MOTION_EASE.out, delay: 0.1 } },
  },
};
