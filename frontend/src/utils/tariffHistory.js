// Tarife değişiklik geçmişi: sunucu tarife işlemlerini denetim kaydına "Tarife eklendi / güncellendi /
// silindi", ücret ayarlarını "Sistem ayarları güncellendi" olarak yazar (AdminController).
// Ayrı bir geçmiş uç noktası yoktur; geçmiş denetim kayıtlarından süzülür.

export const SETTINGS_ACTION = 'Sistem ayarları güncellendi';

/** Denetim kayıtlarından tarife ve ücret ayarı değişikliklerini (yeniden eskiye) seçer */
export function filterTariffHistory(logs) {
  return (Array.isArray(logs) ? logs : [])
    .filter((l) => {
      const action = String(l?.action || '');
      return action.toLocaleLowerCase('tr-TR').startsWith('tarife ') || action === SETTINGS_ACTION;
    })
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}
