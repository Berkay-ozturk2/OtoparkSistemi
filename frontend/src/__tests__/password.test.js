import { describe, expect, it } from 'vitest';
import { generatePassword } from '../utils/password';

describe('ilk giriş parolası', () => {
  it('24 karakterlik base64url (WPF ile aynı: 18 rastgele bayt)', () => {
    const p = generatePassword();
    expect(p).toMatch(/^[A-Za-z0-9_-]{24}$/);
    expect(p.length).toBeGreaterThanOrEqual(8); // sunucunun en kısa parola sınırı
  });

  it('her çağrıda farklıdır', () => {
    const set = new Set(Array.from({ length: 50 }, () => generatePassword()));
    expect(set.size).toBe(50);
  });
});
