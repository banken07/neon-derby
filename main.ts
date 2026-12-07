// NEON DERBY entrypoint: copies the static game + screenshots into the
// grader output directory and builds the dossier with the vendor helper.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

for (const required of [
  'game/index.html',
  'screenshots/1.jpg',
  'screenshots/2.jpg',
  'screenshots/3.jpg',
  'screenshots/4.jpg',
]) {
  if (!existsSync(join(here, required))) {
    throw new Error(`neon-derby: missing required file ${required}`);
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const dossier = buildDossier(here, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 1048576 },
});
writeFileSync(join(out, 'dossier.json'), dossier);

console.log(`neon-derby: dossier written (${dossier.length} bytes) to ${out}`);
