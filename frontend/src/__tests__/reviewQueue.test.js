import { describe, expect, it } from 'vitest';
import { groupReviews, isStaleReview, reviewGroupKey, splitStaleReviews } from '../utils/reviewQueue';

const now = Date.parse('2026-12-16T12:00:00Z');
const at = (min) => new Date(now - min * 60000).toISOString();

describe('onay kuyruğu — eski okumalar', () => {
  it('60 dakikadan eski okuma eskidir', () => {
    expect(isStaleReview({ createdAt: at(61) }, now)).toBe(true);
    expect(isStaleReview({ createdAt: at(59) }, now)).toBe(false);
    expect(isStaleReview({ createdAt: 'bozuk' }, now)).toBe(false);
  });

  it('listeyi sırası korunarak ayırır', () => {
    const items = [{ id: 1, createdAt: at(300) }, { id: 2, createdAt: at(5) }, { id: 3, createdAt: at(120) }];
    const { fresh, stale } = splitStaleReviews(items, now);
    expect(fresh.map((i) => i.id)).toEqual([2]);
    expect(stale.map((i) => i.id)).toEqual([1, 3]);
    expect(splitStaleReviews(null, now)).toEqual({ fresh: [], stale: [] });
  });
});

describe('onay kuyruğu — aynı plaka gruplama', () => {
  it('otopark, kapı ve biçimlenmiş plakaya göre gruplar; işlem en yeni okumaya uygulanır', () => {
    const items = [
      { id: 1, lotCode: 'GAZI', gate: 'Entry', plateRead: '35 DMO 303', createdAt: at(30) },
      { id: 2, lotCode: 'GAZI', gate: 'Exit', plateRead: '16DMO404', createdAt: at(25) },
      { id: 3, lotCode: 'gazi', gate: 'Entry', plateRead: '35dmo303', createdAt: at(10) },
      { id: 4, lotCode: 'MERKEZ', gate: 'Entry', plateRead: '35DMO303', createdAt: at(8) },
    ];
    const groups = groupReviews(items);
    expect(groups.map((g) => [g.item.id, g.count])).toEqual([
      [3, 2],
      [2, 1],
      [4, 1],
    ]);
    expect(groups[0].duplicates.map((i) => i.id)).toEqual([1]);
  });

  it('plakası okunamayan okumalar tek başına kalır', () => {
    const items = [
      { id: 1, gate: 'Entry', plateRead: '', createdAt: at(3) },
      { id: 2, gate: 'Entry', plateRead: null, createdAt: at(2) },
    ];
    expect(groupReviews(items)).toHaveLength(2);
    expect(reviewGroupKey(items[0])).toBe('#1');
  });
});
