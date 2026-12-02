#!/usr/bin/env node
// Backend Swagger (OpenAPI) belgesinden src/types/api.generated.ts üretir.
//
//   npm run gen:api-types                         → http://localhost:5080/swagger/v1/swagger.json
//   npm run gen:api-types -- <url | dosya.json>   → belirtilen kaynak
//   API_SPEC_URL=<url> npm run gen:api-types      → ortam değişkeni
//
// Backend çalışıyor olmalı (dotnet run --project backend/src/OtoparkSistemi.Api).
// Üretilen dosya elle düzenlenmez; DTO değişince bu komut yeniden çalıştırılır ve
// `npm run typecheck` src/types/contract.ts üzerinden domain tipleriyle uyuşmazlığı yakalar.

import { writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import openapiTS, { astToString } from 'openapi-typescript';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = resolve(root, 'src/types/api.generated.ts');
const DEFAULT_SPEC = 'http://localhost:5080/swagger/v1/swagger.json';

const arg = process.argv[2];
const source = arg || process.env.API_SPEC_URL || DEFAULT_SPEC;
const specUrl = /^https?:\/\//.test(source) ? new URL(source) : pathToFileURL(resolve(process.cwd(), source));

if (specUrl.protocol === 'file:' && !existsSync(specUrl)) {
  console.error(`[gen:api-types] Dosya bulunamadı: ${source}`);
  process.exit(1);
}

try {
  const ast = await openapiTS(specUrl, {
    // Enum'lar backend'de JsonStringEnumConverter ile string serileştirilir → string birleşimleri
    enum: false,
    // Swashbuckle `nullable: true` alanları → `T | null`
    defaultNonNullable: false,
  });
  const header = [
    '/* eslint-disable */',
    '// BU DOSYA OTOMATİK ÜRETİLİR — elle düzenlemeyin.',
    `// Kaynak: ${source}`,
    '// Yeniden üretmek için: npm run gen:api-types',
    '',
  ].join('\n');
  await writeFile(OUT, `${header}\n${astToString(ast)}`, 'utf8');
  console.log(`[gen:api-types] ${OUT} yazıldı.`);
} catch (err) {
  console.error(`[gen:api-types] OpenAPI belgesi okunamadı (${source}).`);
  console.error('Backend açık mı? → dotnet run --project backend/src/OtoparkSistemi.Api --launch-profile http');
  console.error(err?.message || err);
  process.exit(1);
}
