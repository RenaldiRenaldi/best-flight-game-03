import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gamePath = join(root, 'game');
const shotsPath = join(root, 'screenshots');

mkdirSync(destination, { recursive: true });
cpSync(gamePath, join(destination, 'game'), { recursive: true });
if (existsSync(shotsPath)) cpSync(shotsPath, join(destination, 'screenshots'), { recursive: true });

const dossierPath = join(destination, 'dossier.json');
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(dossierPath, dossier);
