import { describe, expect, it } from 'vitest';
import { formatCurrency, formatDate, formatDuration } from '../../frontend/src/utils/format.js';

describe('Web ve masaüstü ortak gösterim kuralları', () => {
  it('Türk lirası ve boş tutarı biçimlendirir', () => {
    expect(formatCurrency(45.5)).toContain('45,50');
    expect(formatCurrency(null)).toBe('—');
  });

  it('yerel tarih ve park süresini biçimlendirir', () => {
    expect(formatDate('2026-11-20')).toBe('20.11.2026');
    expect(formatDuration(135)).toBe('2 sa 15 dk');
  });
});
