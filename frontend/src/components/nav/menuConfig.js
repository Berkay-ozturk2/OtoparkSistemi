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
  { to: '/operator/rezervasyonlar', label: 'Rezervasyonlar', icon: 'bi-calendar-check' },
];

/** Yönetim işleri (yönetici "Yönetim" grubu): önce tanımlar, sonra onay bekleyen işler */
export const ADMIN_MANAGE_LINKS = [
  { to: '/yonetim/otoparklar', label: 'Otoparklar ve Kroki', icon: 'bi-buildings' },
  { to: '/yonetim/tarifeler', label: 'Tarifeler ve Ayarlar', icon: 'bi-tags' },
  { to: '/yonetim/kullanicilar', label: 'Kullanıcılar', icon: 'bi-people' },
  { divider: true },
  { to: '/yonetim/engelli-izinleri', label: 'Engelli İzinleri', icon: 'bi-person-wheelchair', badgeKey: 'permits', badgeVariant: 'warning' },
  { to: '/yonetim/abonelikler', label: 'Abonelikler', icon: 'bi-person-vcard', badgeKey: 'subscriptions', badgeVariant: 'warning' },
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
const [, , OP_ACTIVE, OP_VIOLATIONS, , OP_CAMERA_TEST, OP_AGENT_OFFICE, OP_LIVE_CAMERA, OP_LIVE_OPS, OP_RESERVATIONS] = OPERATOR_LINKS;

/** Görevlinin araç listeleri: üst menü beş öğeyi aşmasın diye tek grupta */
const VEHICLES_GROUP = { dropdown: true, label: 'Araçlar', icon: 'bi-car-front', items: [OP_ACTIVE, OP_RESERVATIONS] };

/** Sürücünün hizmetleri: konum, ödeme, yol tarifi; en altta tanıtım */
const DRIVER_SERVICES_GROUP = {
  dropdown: true,
  label: 'Hizmetler',
  icon: 'bi-grid',
  items: [...PUBLIC_LINKS.slice(1, 4), MOBILITY_LINK, { divider: true }, HOME_LINK, HOW_LINK],
};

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
        // Görevli ekranları; Kamera Testi ve Ajan Ofisi teknik araçlar olarak en altta
        {
          dropdown: true,
          label: 'Görevli',
          icon: 'bi-broadcast',
          items: [OP_LIVE_OPS, OP_ACTIVE, OP_RESERVATIONS, OP_VIOLATIONS, OP_LIVE_CAMERA, { divider: true }, OP_CAMERA_TEST, OP_AGENT_OFFICE],
        },
        PUBLIC_GROUP,
      ];
    case 'Operator':
      // Görevlinin açılış ve çalışma ekranı Canlı Operasyon'dur (kroki, kamera, onay kuyruğu ve manuel geçiş
      // tek ekranda). Canlı İzleme, Onay Kuyruğu ve Manuel Geçiş oradan açılır; Kamera Testi ve Ajan Ofisi
      // teknik araçlardır, yalnızca yönetici menüsündedir.
      return [OP_LIVE_OPS, VEHICLES_GROUP, OP_VIOLATIONS, OP_LIVE_CAMERA, PUBLIC_GROUP];
    case 'Driver':
      // Sürücünün kendi sayfaları doğrudan üst menüde (tek tıkla); genel hizmetler tek açılır grupta
      return [...DRIVER_LINKS, DRIVER_SERVICES_GROUP];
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
