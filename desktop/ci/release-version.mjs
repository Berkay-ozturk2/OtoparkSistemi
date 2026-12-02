import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const tag = process.env.GITHUB_REF_NAME ?? '';
if (!/^v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(tag)) {
  throw new Error('Kurulum paketi etiketi vX.Y.Z biçiminde olmalı.');
}
writeFileSync(
  join(process.env.RUNNER_TEMP, 'desktop-release.json'),
  JSON.stringify({ version: tag.slice(1) }),
);
