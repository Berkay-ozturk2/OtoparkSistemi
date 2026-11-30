/*
  From Uiverse.io by vikas7754 - https://uiverse.io/vikas7754/wet-goose-61
  MIT License, Copyright (c) https://codepen.io/jh3y/pen/mddgjzM, vikas7754 (Vikas)
*/
// Stiller: ./CarLoader.css — index.html'den yüklenir (açılış ekranı React'ten önce çalışmalı),
// bu yüzden burada ayrıca içe aktarılmaz; aynı sp- sınıfları kullanılır.

const SPOKES = [0, 1, 2, 3, 4, 5, 6];

function Wheel({ position }) {
  return (
    <div className={`sp-truck__wheel sp-truck__wheel--${position}`}>
      <div className="sp-truck__wheel-arch" />
      <div className="sp-truck__wheel-arch-trim sp-truck__wheel-arch-trim--top" />
      <div className="sp-truck__wheel-arch-trim sp-truck__wheel-arch-trim--left" />
      <div className="sp-truck__wheel-arch-trim sp-truck__wheel-arch-trim--right" />
      <div className="sp-wheel">
        <div className="sp-wheel__rim">
          {SPOKES.map((i) => (
            <div key={i} style={{ '--index': i }} className="sp-wheel__spoke" />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Yolda giden araç animasyonu (yükleme göstergesi). Yalnızca görseldir (aria-hidden);
 * durum metnini ve role="status"u çağıran bileşen verir.
 *  width   : araç genişliği (px). Varsayılan 160.
 *  delayed : true ise 250 ms sonra belirir (kısa yüklemelerde yanıp sönmez).
 */
export default function CarLoader({ width = 160, delayed = true, className = '' }) {
  return (
    <div className={`sp-loader ${delayed ? 'sp-loader--delayed' : ''} ${className}`} style={{ '--width': width }} aria-hidden="true">
      <div className="sp-scene">
        <div className="sp-truck">
          <div className="sp-truck__body">
            <div className="sp-truck__body sp-truck__body--top">
              <div className="sp-truck__window">
                <div className="sp-truck__window-glass" />
              </div>
            </div>
            <div className="sp-truck__body sp-truck__body--mid">
              <div className="sp-truck__mid-body" />
            </div>
            <div className="sp-truck__body sp-truck__body--bottom">
              <div className="sp-truck__underpanel" />
              <div className="sp-truck__rear-bumper" />
              <div className="sp-truck__side-skirt" />
            </div>
          </div>
          <Wheel position="front" />
          <Wheel position="rear" />
          <div className="sp-truck__headlight" />
          <div className="sp-truck__taillight" />
          <div className="sp-truck__indicator" />
          <div className="sp-truck__foglight" />
        </div>
        <div className="sp-road" />
      </div>
    </div>
  );
}
