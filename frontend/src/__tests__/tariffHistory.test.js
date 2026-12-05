import { describe, expect, it } from 'vitest';
import { filterTariffHistory } from '../utils/tariffHistory';

describe('tarife değişiklik geçmişi', () => {
  it('yalnızca tarife ve ücret ayarı kayıtlarını yeniden eskiye sıralar', () => {
    const logs = [
      { id: 1, action: 'Tarife eklendi', createdAt: '2026-12-01T10:00:00Z' },
      { id: 2, action: 'Kullanıcı oluşturuldu', createdAt: '2026-12-02T10:00:00Z' },
      { id: 3, action: 'Sistem ayarları güncellendi', createdAt: '2026-12-03T10:00:00Z' },
      { id: 4, action: 'Tarife silindi', createdAt: '2026-12-04T10:00:00Z' },
      { id: 5, action: 'Tarifeler dışa aktarıldı', createdAt: '2026-12-05T10:00:00Z' },
      { id: 6, action: null },
    ];
    expect(filterTariffHistory(logs).map((l) => l.id)).toEqual([4, 3, 1]);
  });

  it('geçersiz girdide boş liste', () => {
    expect(filterTariffHistory(null)).toEqual([]);
    expect(filterTariffHistory({})).toEqual([]);
  });
});
