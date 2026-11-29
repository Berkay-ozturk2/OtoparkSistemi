// Akıcı sayfa kaydırması (GSAP ScrollSmoother hissi, sayfanın gerçek kaydırması korunarak).
//
// Fare tekerleği adımları doğrudan sayfayı zıplatmaz; hedef konum güncellenir ve sayfa
// her karede bu hedefe üstel olarak yaklaşır (ScrollSmoother'daki smooth: ~0.8 sn hissi).
// İçerik transform ile taşınmadığı için position: sticky/fixed, ScrollTrigger, kaydırmalı
// 3D tanıtım, Leaflet haritaları ve açılır listeler olduğu gibi çalışır.
//
// Yumuşatılmayan (tarayıcıya bırakılan) durumlar:
//  - hareket azaltma tercihi, dokunmatik kaydırma (wheel olayı yok), Ctrl+tekerlek (yakınlaştırma)
//  - yatay kaydırma, olayı kendisi işleyen öğeler (preventDefault: harita, 3D sahne, dönen menü)
//  - kendi kaydırması olan iç öğeler (açılır liste, tablo, çekmece) ve [data-native-scroll] altı
//  - açık pencere (body.modal-open) — sayfa zaten kilitli
// Klavye, kaydırma çubuğu, bağlantı (#hedef) ve scrollIntoView/scrollTo yerel çalışır;
// bunlar olunca yumuşatıcı kendini anında yeni konuma eşitler.

import { DUR, gsap, prefersReducedMotion } from './motion';

const LINE_PX = 16; // deltaMode = 1 (satır)

/** Tekerlek olayını piksele çevirir. */
function wheelPixels(e) {
  if (e.deltaMode === 1) return e.deltaY * LINE_PX;
  if (e.deltaMode === 2) return e.deltaY * window.innerHeight;
  return e.deltaY;
}

/** Olayın hedefinden yukarı doğru, bu yönde kendisi kayabilen bir iç öğe var mı? */
function hasScrollableAncestor(target, dy) {
  let el = target instanceof Element ? target : null;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el.hasAttribute('data-native-scroll')) return true;
    const oy = getComputedStyle(el).overflowY;
    if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && el.scrollHeight > el.clientHeight + 1) {
      if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
    }
    el = el.parentElement;
  }
  return false;
}

const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

/**
 * Akıcı kaydırmayı başlatır; temizleme işlevi döndürür.
 *  smooth : hedefe yetişme süresi hissi (sn); varsayılan DUR.scroll (ScrollSmoother'daki gibi 0.8).
 */
export function initSmoothScroll({ smooth = DUR.scroll } = {}) {
  if (typeof window === 'undefined') return () => {};

  // ~smooth saniyede yolun %99'u: üstel sönüm katsayısı
  const k = Math.log(100) / smooth;
  let current = window.scrollY;
  let target = current;
  let running = false;
  let lastWritten = current;

  const stop = () => {
    running = false;
    gsap.ticker.remove(tick);
  };

  // Dışarıdan kaydırma (klavye, çubuk, scrollTo, bağlantı) → anında eşitle
  const sync = () => {
    current = target = lastWritten = window.scrollY;
  };

  function tick(_time, deltaMs) {
    // Başka biri sayfayı kaydırdıysa (ör. sayfa geçişinde scrollTo(0,0)) ona uy
    if (Math.abs(window.scrollY - lastWritten) > 2) {
      sync();
      stop();
      return;
    }
    const dt = Math.min(0.05, deltaMs / 1000);
    current += (target - current) * (1 - Math.exp(-k * dt));
    if (Math.abs(target - current) < 0.5) current = target;
    lastWritten = Math.round(current);
    // html { scroll-behavior: smooth } her kareyi ayrıca canlandırmasın
    window.scrollTo({ top: current, behavior: 'instant' });
    if (current === target) stop();
  }

  const onWheel = (e) => {
    if (e.defaultPrevented || e.ctrlKey || prefersReducedMotion()) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (document.body.classList.contains('modal-open')) return;
    const dy = wheelPixels(e);
    if (!dy || hasScrollableAncestor(e.target, dy)) return;

    e.preventDefault();
    if (!running) sync();
    target = Math.min(maxScroll(), Math.max(0, target + dy));
    if (!running) {
      running = true;
      gsap.ticker.add(tick);
    }
  };

  const onScroll = () => {
    if (!running) sync();
  };
  // Pencere boyu değişince hedef sayfa sınırları içinde kalsın
  const onResize = () => {
    target = Math.min(maxScroll(), target);
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);

  return () => {
    stop();
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
  };
}
