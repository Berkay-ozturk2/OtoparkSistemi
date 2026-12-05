import { describe, expect, it } from 'vitest';
import { createLatest } from '../utils/latest';
import { findActiveSession, manualPrefillUrl, parseManualPrefill } from '../utils/manualPrefill';

describe('Manuel Geçiş aktarımı', () => {
  it('parametreler doğrulanır ve plaka biçimlenir', () => {
    expect(parseManualPrefill(new URLSearchParams('lot=gazi&plate=06 abc 123&gate=Exit'))).toEqual({ lot: 'GAZI', plate: '06ABC123', gate: 'Exit' });
    expect(parseManualPrefill(new URLSearchParams('gate=Entry&plate=34xy99'))).toEqual({ lot: null, plate: '34XY99', gate: 'Entry' });
    expect(parseManualPrefill(new URLSearchParams('lot=../x&gate=Sil'))).toEqual({ lot: null, plate: '', gate: 'Exit' });
    expect(parseManualPrefill(new URLSearchParams(`plate=${'9'.repeat(40)}`)).plate).toHaveLength(12);
  });

  it('adres üretimi ve geri okuma', () => {
    const url = manualPrefillUrl({ lot: 'MERKEZ', plate: '06 ABC 123', gate: 'Entry' });
    expect(url).toBe('/operator/manuel-gecis?lot=MERKEZ&plate=06ABC123&gate=Entry');
    expect(parseManualPrefill(new URLSearchParams(url.split('?')[1]))).toEqual({ lot: 'MERKEZ', plate: '06ABC123', gate: 'Entry' });
    expect(manualPrefillUrl({})).toBe('/operator/manuel-gecis?gate=Exit');
  });

  it('aktif oturum araması biçimden bağımsızdır', () => {
    const sessions = [{ id: 1, plate: '34 XY 99' }, { id: 2, plate: '06ABC123' }];
    expect(findActiveSession(sessions, '06 abc 123')?.id).toBe(2);
    expect(findActiveSession(sessions, '35 A 1')).toBeNull();
    expect(findActiveSession(null, '06ABC123')).toBeNull();
    expect(findActiveSession(sessions, '')).toBeNull();
  });
});

describe('yalnızca en son istek', () => {
  it('yeni istek eskisini geçersiz kılar', () => {
    const latest = createLatest();
    const a = latest.next();
    const b = latest.next();
    expect(a.isCurrent()).toBe(false);
    expect(b.isCurrent()).toBe(true);
    latest.invalidate();
    expect(b.isCurrent()).toBe(false);
  });
});
