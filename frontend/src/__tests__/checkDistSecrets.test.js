import { afterEach, describe, expect, it } from 'vitest';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { DEFAULT_PATTERNS, devSecretsFromEnvFile, scanForSecrets } from '../../scripts/check-dist-secrets.mjs';

const dirs = [];
function scratch(files) {
  const dir = mkdtempSync(join(tmpdir(), 'dist-secrets-'));
  dirs.push(dir);
  for (const [name, content] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, name)), { recursive: true });
    writeFileSync(join(dir, name), content);
  }
  return dir;
}
afterEach(() => dirs.splice(0).forEach((d) => rmSync(d, { recursive: true, force: true })));

describe('check-dist-secrets', () => {
  it('temiz derlemede bulgu yok', () => {
    const dir = scratch({ 'index.html': '<div id="root"></div>', 'assets/index.js': 'console.log("SharkPark")' });
    expect(scanForSecrets(dir)).toEqual([]);
  });

  it('test hesabı, parola ve geliştirme modülü yakalanır', () => {
    const dir = scratch({
      'assets/index.js': 'const a={email:"admin@otopark.local",password:"Admin123!"}',
      'assets/dev.js': 'DevQuickLogin',
      'assets/logo.png': 'Admin123!',
    });
    const found = scanForSecrets(dir).map((f) => `${f.file.replace(/\\/g, '/')}:${f.pattern}`).sort();
    expect(found).toEqual(['assets/dev.js:DevQuickLogin', 'assets/index.js:@otopark.local', 'assets/index.js:Admin123!']);
    expect(DEFAULT_PATTERNS).toContain('VITE_DEV_QUICK_LOGIN');
  });

  it('.env.development.local içindeki değerler de aranır', () => {
    const dir = scratch({
      '.env.development.local': 'VITE_DEV_QUICK_LOGIN_ADMIN_PASSWORD="Yerel-Gizli-1"\nVITE_DEV_QUICK_LOGIN_DRIVER_PASSWORD=\nBASKA=deger\n',
    });
    expect(devSecretsFromEnvFile(join(dir, '.env.development.local'))).toEqual(['Yerel-Gizli-1']);
    expect(devSecretsFromEnvFile(join(dir, 'yok'))).toEqual([]);
  });
});
