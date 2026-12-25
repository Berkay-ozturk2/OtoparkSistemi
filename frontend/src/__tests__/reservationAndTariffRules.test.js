import { describe, expect, it } from 'vitest';
import { isAwaitingPayment } from '../features/reservation/utils';
import { overlappingTariff } from '../utils/tariffOverlap';

describe('isAwaitingPayment', () => {
  const now = Date.parse('2026-12-25T13:00:00Z');
  const r = { status: 'PendingPayment', paymentDueAt: '2026-12-25T13:05:00Z' };

  it('süre dolana kadar ödenebilir', () => {
    expect(isAwaitingPayment(r, now)).toBe(true);
    expect(isAwaitingPayment(r, now + 5 * 60000)).toBe(false);
    expect(isAwaitingPayment({ ...r, status: 'Confirmed' }, now)).toBe(false);
    expect(isAwaitingPayment(undefined, now)).toBe(false);
  });
});

describe('overlappingTariff', () => {
  const list = [
    { id: 1, name: '0-1 saat', minMinutes: 0, maxMinutes: 60, isActive: true },
    { id: 2, name: '1-2 saat', minMinutes: 60, maxMinutes: 120, isActive: true },
    { id: 3, name: 'eski', minMinutes: 120, maxMinutes: 500, isActive: false },
  ];
  const t = (minMinutes, maxMinutes, extra = {}) => ({ minMinutes, maxMinutes, isActive: true, ...extra });

  it('bitişik dilim, pasif dilim ve kendisi çakışma sayılmaz', () => {
    expect(overlappingTariff(t(120, 180), list)).toBeUndefined();
    expect(overlappingTariff(t(60, 120, { id: 2 }), list)).toBeUndefined();
    expect(overlappingTariff(t(30, 90, { isActive: false }), list)).toBeUndefined();
  });

  it('kısmen ya da tümüyle örtüşen dilimi bulur', () => {
    expect(overlappingTariff(t(30, 90), list)?.id).toBe(1);
    expect(overlappingTariff(t(100, 110), list)?.id).toBe(2);
    expect(overlappingTariff(t(61, 150, { id: 9 }), list)?.id).toBe(2);
  });
});
