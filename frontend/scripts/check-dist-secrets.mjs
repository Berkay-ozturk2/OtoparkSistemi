#!/usr/bin/env node
// Üretim derlemesinde (frontend/dist — web ve masaüstü paketi aynı çıktıyı kullanır) test hesabı,
// parola ya da geliştirme amaçlı hızlı giriş modülü kalmadığını doğrular.
//
//   npm run build && npm run check:dist-secrets
//   npm run build:desktop && npm run check:dist-secrets
//
// Bulgu varsa 1 ile çıkar (CI'da derlemeyi durdurur). frontend/.env.development.local içindeki
// VITE_DEV_QUICK_LOGIN_* değerleri de aranır (yerelde tanımlı parolalar pakete sızmasın).

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Her durumda aranan dizeler */
export const DEFAULT_PATTERNS = [
  '@otopark.local', // test hesapları
  'Admin123!',
  'Operator123!',
  'Surucu123!',
  'Test123!',
  'VITE_DEV_QUICK_LOGIN', // geliştirme ortam değişkenleri
  'Hızlı test girişi', // DevQuickLogin modülünün metni
  'DevQuickLogin',
];

const TEXT_EXTENSIONS = new Set(['.js', '.mjs', '.cjs', '.css', '.html', '.json', '.map', '.txt', '.svg', '.webmanifest']);

/** .env dosyasındaki VITE_DEV_QUICK_LOGIN_* değerleri (yoksa boş) */
export function devSecretsFromEnvFile(file) {
  if (!existsSync(file)) return [];
  return readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .map((line) => /^\s*VITE_DEV_QUICK_LOGIN_[A-Z_]+\s*=\s*(.*)\s*$/.exec(line)?.[1] ?? '')
    .map((value) => value.replace(/^(['"])(.*)\1$/, '$2').trim())
    .filter((value) => value.length >= 4);
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else yield path;
  }
}

/**
 * Klasördeki metin dosyalarında dizeleri arar.
 * @returns {{ file: string, pattern: string }[]}
 */
export function scanForSecrets(dir, patterns = DEFAULT_PATTERNS) {
  const findings = [];
  for (const file of walk(dir)) {
    if (!TEXT_EXTENSIONS.has(extname(file).toLowerCase())) continue;
    const content = readFileSync(file, 'utf8');
    for (const pattern of patterns) {
      if (pattern && content.includes(pattern)) findings.push({ file: relative(dir, file), pattern });
    }
  }
  return findings;
}

function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const dist = resolve(root, process.argv[2] || 'dist');
  if (!existsSync(dist)) {
    console.error(`[check-dist-secrets] Derleme çıktısı bulunamadı: ${dist} — önce "npm run build" çalıştırın.`);
    process.exit(1);
  }
  const local = devSecretsFromEnvFile(resolve(root, '.env.development.local'));
  const findings = scanForSecrets(dist, [...DEFAULT_PATTERNS, ...local]);
  if (findings.length) {
    console.error('[check-dist-secrets] Üretim paketinde olmaması gereken içerik bulundu:');
    for (const f of findings) {
      // Yerel parolanın kendisi yazdırılmaz
      const label = local.includes(f.pattern) ? '(.env.development.local değeri)' : f.pattern;
      console.error(`  ${f.file}: ${label}`);
    }
    process.exit(1);
  }
  console.log(`[check-dist-secrets] Temiz: ${relative(root, dist) || dist} içinde test hesabı / parola yok.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
