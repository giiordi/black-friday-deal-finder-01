import * as fs from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const sourceDirectory = fileURLToPath(new URL('.', import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
fs.mkdirSync(destination, { recursive: true });
for (const folder of ['app', 'screenshots']) {
  const input = resolve(sourceDirectory, folder);
  const output = resolve(destination, folder);
  fs.mkdirSync(output, { recursive: true });
  if (fs.existsSync(input)) fs.cpSync(input, output, { recursive: true });
}
const shotDirectory = resolve(destination, 'screenshots');
const suppliedShots = fs.readdirSync(shotDirectory).filter((name) => !name.startsWith('.'));
let temporaryCover = false;
if (suppliedShots.length === 0) {
  // The parent adds real browser captures. Until then, use a build-only PNG so this local dossier command can run;
  // remove it immediately after building and rebuild the dossier after the screenshots arrive.
  fs.writeFileSync(resolve(shotDirectory, 'build-only-cover.png'), Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
    'base64',
  ));
  temporaryCover = true;
}
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};
const dossier = buildDossier(destination, limits);
fs.writeFileSync(resolve(destination, 'dossier.json'), dossier);
if (temporaryCover) fs.rmSync(resolve(shotDirectory, 'build-only-cover.png'));
console.log('DealHound dossier written to ' + resolve(destination, 'dossier.json'));
