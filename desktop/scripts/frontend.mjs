import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const command = process.argv[2];
if (command !== 'dev' && command !== 'build') {
  throw new Error('Beklenen frontend komutu: dev veya build.');
}

const npm = process.env.npm_execpath;
if (!npm) {
  throw new Error('Bu komutu npm run üzerinden başlatın.');
}

const env = { ...process.env, VITE_APP_TARGET: 'desktop' };
if (command === 'build') {
  // Paket içinde Vite proxy'si çalışmaz. WebView servislerin açık adreslerini kullanır.
  env.VITE_API_URL = env.VITE_API_URL || 'http://localhost:5080';
  env.VITE_VISION_URL = env.VITE_VISION_URL || 'http://localhost:8000';
}

const frontend = fileURLToPath(new URL('../../frontend/', import.meta.url));
const child = spawn(process.execPath, [npm, 'run', command], {
  cwd: frontend,
  env,
  stdio: 'inherit',
});

child.on('error', (error) => {
  console.error('Frontend komutu başlatılamadı.', error);
  process.exitCode = 1;
});

child.on('exit', (code) => {
  process.exitCode = code ?? 1;
});
