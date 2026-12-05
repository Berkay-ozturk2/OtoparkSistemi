// Menü yapısı: üst bar, mobil çekmece ve sürücü alt menüsü aynı listeleri kullanır.

export const PUBLIC_LINKS = [
  { to: '/', label: 'Ana Sayfa', icon: 'bi-house-door', end: true },
  { to: '/aracim-nerede', label: 'Aracım Nerede?', short: 'Aracım', icon: 'bi-geo-alt' },
  { to: '/yol-tarifi', label: 'Yol Tarifi', icon: 'bi-signpost-split' },
  { to: '/ucret-ode', label: 'Ücret Öde', icon: 'bi-credit-card' },
  { to: '/nasil-calisir', label: 'Nasıl Çalışır?', icon: 'bi-play-circle' },
  { to: '/akilli-ulasim', label: 'Akıllı Ulaşım', short: 'Ulaşım', icon: 'bi-stoplights' },
];

export const DRIVER_LINKS = [
  { to: '/surucu', label: 'Panelim', icon: 'bi-speedometer2', end: true },
  { to: '/surucu/rezervasyon', label: 'Rezervasyon', icon: 'bi-calendar-check' },
  { to: '/surucu/abonelik', label: 'Abonelik', icon: 'bi-person-vcard' },
];

export const OPERATOR_LINKS = [
  { to: '/operator', label: 'Canlı İzleme', icon: 'bi-broadcast', end: true },
  { to: '/operator/onay-kuyrugu', label: 'Onay Kuyruğu', icon: 'bi-ui-checks' },
  { to: '/operator/aktif-araclar', label: 'Aktif Araçlar', icon: 'bi-car-front' },
  { to: '/operator/ihlaller', label: 'İhlaller', icon: 'bi-exclamation-diamond', badgeKey: 'violations' },
  { to: '/operator/manuel-gecis', label: 'Manuel Geçiş', icon: 'bi-sign-turn-right' },
  { to: '/operator/kamera-testi', label: 'Kamera Testi', icon: 'bi-camera-video' },
  { to: '/operator/ajan-ofisi', label: 'Ajan Ofisi', icon: 'bi-people' },
  { to: '/operator/kamera', label: 'Canlı Kamera', icon: 'bi-camera-reels' },
  { to: '/operator/canli-operasyon', label: 'Canlı Operasyon', icon: 'bi-activity' },
];

/** Yönetim işleri (yönetici "Yönetim" grubu) */
export const ADMIN_MANAGE_LINKS = [
  { to: '/yonetim/otoparklar', label: 'Otoparklar ve Kroki', icon: 'bi-buildings' },
  { to: '/yonetim/engelli-izinleri', label: 'Engelli İzinleri', icon: 'bi-person-wheelchair', badgeKey: 'permits', badgeVariant: 'warning' },
  { to: '/yonetim/abonelikler', label: 'Abonelikler', icon: 'bi-person-vcard', badgeKey: 'subscriptions', badgeVariant: 'warning' },
  { to: '/yonetim/tarifeler', label: 'Tarifeler ve Ayarlar', icon: 'bi-tags' },
  { to: '/yonetim/kullanicilar', label: 'Kullanıcılar', icon: 'bi-people' },
  { to: '/yonetim/terk-edilmis', label: 'Terk Edilmiş Araçlar', icon: 'bi-exclamation-octagon' },
];

/** Raporlar ve kayıtlar (yönetici "Raporlar" grubu) */
export const ADMIN_REPORT_LINKS = [
  { to: '/yonetim/raporlar/doluluk', label: 'Doluluk Raporu', icon: 'bi-bar-chart-line' },
  { to: '/yonetim/raporlar/gelir', label: 'Gelir Raporu', icon: 'bi-cash-coin' },
  { divider: true },
  { to: '/yonetim/denetim-kayitlari', label: 'Denetim Kayıtları', icon: 'bi-journal-text' },
  { to: '/yonetim/kvkk-talepleri', label: 'KVKK Talepleri', icon: 'bi-shield-lock' },
  { to: '/yonetim/veri-mahremiyeti', label: 'Veri Mahremiyeti', icon: 'bi-incognito' },
];

/** Yöneticinin tüm sayfaları (panel + yönetim + raporlar) */
export const ADMIN_LINKS = [
  { to: '/yonetim', label: 'Yönetim Paneli', icon: 'bi-grid-1x2', end: true },
  ...ADMIN_MANAGE_LINKS,
  { divider: true },
  ...ADMIN_REPORT_LINKS,
];

/** Sürücü alt menüsü (mobil): en sık kullanılan dört hedef */
export const DRIVER_BOTTOM_LINKS = [
  DRIVER_LINKS[0],
  { ...DRIVER_LINKS[1], short: 'Rezerve' },
  DRIVER_LINKS[2],
  PUBLIC_LINKS[1],
];

// Herkese açık sayfaların parçaları
const HOME_LINK = PUBLIC_LINKS[0];
const HOW_LINK = PUBLIC_LINKS[4];
const MOBILITY_LINK = PUBLIC_LINKS[5];
const SERVICES_GROUP = { dropdown: true, label: 'Hizmetler', icon: 'bi-grid', items: [...PUBLIC_LINKS.slice(1, 4), MOBILITY_LINK] };
const PUBLIC_GROUP = { dropdown: true, label: 'Genel', icon: 'bi-globe2', items: PUBLIC_LINKS };
const [OP_LIVE, OP_QUEUE, OP_ACTIVE, OP_VIOLATIONS, OP_MANUAL, OP_CAMERA, OP_AGENTS, OP_LIVE_CAMERA, OP_LIVE_OPS] = OPERATOR_LINKS;

/**
 * Role göre üst menü: tek satıra sığsın diye en çok beş öğe.
 * Açılır grup: { dropdown: true, label, icon, items } — grup, içindeki bir sayfa açıkken etkin sayılır.
 */
export function buildMenu(role) {
  switch (role) {
    case 'Admin':
      return [
        { to: '/yonetim', label: 'Panel', icon: 'bi-grid-1x2', end: true },
        { dropdown: true, label: 'Yönetim', icon: 'bi-gear', items: ADMIN_MANAGE_LINKS },
        { dropdown: true, label: 'Raporlar', icon: 'bi-bar-chart-line', items: ADMIN_REPORT_LINKS },
        { dropdown: true, label: 'Operatör', icon: 'bi-broadcast', items: OPERATOR_LINKS },
        PUBLIC_GROUP,
      ];
    case 'Operator':
      return [
        OP_LIVE,
        { dropdown: true, label: 'Araç Akışı', icon: 'bi-car-front', items: [OP_LIVE_OPS, OP_QUEUE, OP_ACTIVE, OP_MANUAL] },
        OP_VIOLATIONS,
        { dropdown: true, label: 'Kamera', icon: 'bi-camera-video', items: [OP_LIVE_CAMERA, OP_CAMERA, OP_AGENTS] },
        PUBLIC_GROUP,
      ];
    case 'Driver':
      return [
        HOME_LINK,
        SERVICES_GROUP,
        { dropdown: true, label: 'Panelim', icon: 'bi-speedometer2', items: DRIVER_LINKS },
        HOW_LINK,
      ];
    default:
      return [HOME_LINK, SERVICES_GROUP, HOW_LINK];
  }
}

/** Menüdeki rozet toplamı (açılır grup başlığı için) */
export function groupBadgeTotal(items, badges = {}) {
  return items.reduce((sum, l) => sum + (l.badgeKey ? badges[l.badgeKey] || 0 : 0), 0);
}

/** Avatar için baş harfler (en çok iki) */
export function userInitials(user) {
  return (user?.fullName || user?.email || '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toLocaleUpperCase('tr-TR');
}
