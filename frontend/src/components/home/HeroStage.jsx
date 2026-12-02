import { useEffect, useRef, useState } from 'react';
import { cssToken, currentTheme, THEME_EVENT } from '../../theme/theme';
import { prefersReducedMotion } from '../../utils/motion';
import styles from './HeroStage.module.css';

const BASE = `${import.meta.env.BASE_URL || '/'}models/hero/`;

/** WebGL yoksa (eski cihaz, kapalı donanım hızlandırma) 3D hiç denenmez. */
function canUseWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Sahne renkleri: her iki modda koyu kalan "komuta" token'ları (rim/dolgu: Powder Blue, arka yansıma: Poppy Red). */
const sceneColors = () => ({
  bg: cssToken('--ap-chrome-1', '#080402'),
  accent: cssToken('--ap-accent-on-dark', '#b6dff5'),
  red: cssToken('--ap-cta', '#e0091f'),
});

/** Veri tasarrufu açıksa ~10 MB'lık modeller indirilmez. */
const saveData = () => !!navigator.connection?.saveData;

/**
 * Ana sayfa vitrininin arka planı: karanlık otoparkta duran 3D araba.
 * Sahne kodu ayrı parçada (heroScene.js) tembel yüklenir; three.js ilk boyamayı geciktirmez.
 * Modeller yüklenemezse (dosya yok, WebGL yok, veri tasarrufu) yalnızca CSS ışık katmanı kalır,
 * sayfanın geri kalanı etkilenmez.
 * Renkler her iki modda koyu kalan "komuta" token'larından okunur (--ap-chrome-1, --ap-accent-on-dark,
 * --ap-cta); THEME_EVENT'te ışık renkleri yeniden okunur (token ileride moda göre ayrışırsa da doğru kalır).
 */
export default function HeroStage() {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('loading'); // loading | ready | fallback

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || saveData() || !canUseWebGL()) {
      setStatus('fallback');
      return undefined;
    }

    let cancelled = false;
    let scene = null;
    const cleanups = [];

    import('./heroScene')
      .then(({ createHeroScene }) => {
        if (cancelled) return;
        scene = createHeroScene(canvas, {
          baseUrl: BASE,
          reducedMotion: prefersReducedMotion(),
          colors: sceneColors(),
          lit: currentTheme() === 'light', // açık modda otopark lambaları yanık
        });

        // Tema değişince ışık renkleri token'lardan yeniden okunur; açık modda otopark lambaları yanar
        const onTheme = () => {
          scene?.setColors(sceneColors());
          scene?.setLit(currentTheme() === 'light');
        };
        window.addEventListener(THEME_EVENT, onTheme);
        cleanups.push(() => window.removeEventListener(THEME_EVENT, onTheme));

        // Boyut: kapsayıcıyı izle
        const ro = new ResizeObserver(([entry]) => {
          const { width, height } = entry.contentRect;
          scene?.resize(Math.round(width), Math.round(height));
        });
        ro.observe(host);
        cleanups.push(() => ro.disconnect());

        // Ekran dışında veya sekme gizliyken çizim durur
        let inView = true;
        const sync = () => scene?.setActive(inView && !document.hidden);
        const io = new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          sync();
        });
        io.observe(host);
        document.addEventListener('visibilitychange', sync);
        cleanups.push(() => {
          io.disconnect();
          document.removeEventListener('visibilitychange', sync);
        });

        // Hafif imleç paralaksı (yalnızca fare/kalem; dokunmatikte yok)
        const section = host.parentElement;
        const onMove = (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = section.getBoundingClientRect();
          scene?.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
        };
        const onLeave = () => scene?.setPointer(0, 0);
        section.addEventListener('pointermove', onMove);
        section.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          section.removeEventListener('pointermove', onMove);
          section.removeEventListener('pointerleave', onLeave);
        });

        return scene.ready.then(() => {
          if (!cancelled) setStatus('ready');
        });
      })
      .catch((err) => {
        if (cancelled) return;
        if (import.meta.env.DEV) console.warn('[HeroStage] 3D vitrin yüklenemedi, düz arka plan kullanılıyor:', err);
        scene?.dispose();
        scene = null;
        setStatus('fallback');
      });

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={hostRef} className={styles.stage} data-status={status}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div className={styles.shade} aria-hidden="true" />
      {status === 'ready' && (
        <a
          className={styles.credit}
          href="https://sketchfab.com/3d-models/lamborghini-aventador-lp-770-4-svj-71460dcc354045ddb1e7a8670678ffca"
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
        >
          3D araç: amogusstrikesback2 · CC BY 4.0
        </a>
      )}
    </div>
  );
}
