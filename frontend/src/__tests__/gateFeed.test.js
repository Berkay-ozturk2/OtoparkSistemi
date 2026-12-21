import { describe, expect, it } from 'vitest';
import { collapseGateEvents, matchesGateFilter } from '../utils/gateFeed';
import { agentStatusInfo } from '../utils/agentStatus';

const full = (id, t) => ({ id, gate: 'Entry', decision: 'Denied', message: 'Otopark dolu.', lotCode: 'GAZI', createdAt: t });

describe('son geçiş olayları', () => {
  it('art arda gelen aynı reddi tek satırda toplar', () => {
    const events = [
      full(9, '2026-12-07T16:28:00Z'),
      full(8, '2026-12-07T16:27:30Z'),
      full(7, '2026-12-07T16:27:00Z'),
      { id: 6, gate: 'Entry', decision: 'Allowed', message: 'Hoş geldiniz.', createdAt: '2026-12-07T16:20:00Z' },
      { id: 5, gate: 'Entry', decision: 'Allowed', message: 'Hoş geldiniz.', createdAt: '2026-12-07T16:10:00Z' },
      full(4, '2026-12-07T16:00:00Z'),
    ];
    const rows = collapseGateEvents(events);
    expect(rows.map((r) => [r.ev.id, r.repeat])).toEqual([
      [9, 3],
      [6, 1],
      [5, 1],
      [4, 1],
    ]);
    expect(rows[0].oldest).toBe('2026-12-07T16:27:00Z');
  });

  it('farklı mesaj ya da kapı ayrı satırdır', () => {
    const rows = collapseGateEvents([full(1, 'a'), { ...full(2, 'b'), message: 'Ödeme gerekli' }, { ...full(3, 'c'), gate: 'Exit' }]);
    expect(rows).toHaveLength(3);
  });

  it('filtre kapıya ya da karara göre süzer', () => {
    const ev = { gate: 'Exit', decision: 'Denied' };
    expect(matchesGateFilter(ev, 'all')).toBe(true);
    expect(matchesGateFilter(ev, 'Exit')).toBe(true);
    expect(matchesGateFilter(ev, 'Entry')).toBe(false);
    expect(matchesGateFilter(ev, 'Denied')).toBe(true);
    expect(matchesGateFilter(ev, 'PendingReview')).toBe(false);
  });
});

describe('ajan durumu', () => {
  it('Türkçe etiket ve renk', () => {
    expect(agentStatusInfo('Stopped')).toEqual({ label: 'Durdu', variant: 'secondary' });
    expect(agentStatusInfo('running')).toEqual({ label: 'Çalışıyor', variant: 'success' });
    expect(agentStatusInfo('Error').variant).toBe('danger');
    expect(agentStatusInfo('Paused')).toEqual({ label: 'Paused', variant: 'warning' });
    expect(agentStatusInfo(null).label).toBe('Bilinmiyor');
  });
});
