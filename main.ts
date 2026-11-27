// Hands in this black-friday-deal-finder-01 entry (Node 22, standard library
// only). The site lives in this directory's app/ folder: plain static files
// a browser opens at app/index.html — ES modules, CSS, no build step — with
// its deals held in its own files. Nothing it runs, styles or shows loads
// over the network; each deal links out to its store.
//
// This program copies app/ and screenshots/ from beside itself to /output
// and writes /output/dossier.json, the summary the judge reads (the
// screenshots, the first load's files and bytes, and the source), through
// the vendored make.fun library. Leave vendor/makefun-frontend.ts alone:
// the scorer requires dossier.json to be byte for byte what its own copy
// writes.
//
// Try it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

function fail(message: string): never {
  throw new Error(message);
}

function imageFiles(dir: string): string[] {
  return readdirSync(dir).filter((f) => /\.(png|jpe?g)$/i.test(f));
}

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

if (!existsSync(join(here, 'app', 'index.html'))) fail('app/index.html is missing — the site has no entry page');
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
if (!existsSync(join(out, 'app', 'index.html'))) fail('copy failed: /output/app/index.html is missing after copying app/');
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// Fail loudly instead of handing in an entry with no cover: the judge reads
// the screenshots, and the first one by name is the cover.
const shots = imageFiles(join(out, 'screenshots'));
if (shots.length === 0) fail('no screenshots in screenshots/ — capture them before running main.ts');

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes
// the bytes; the others refuse an entry the scorer would refuse (more than
// 4 screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files: app/ counts beside /output's own 1000-entry
// cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
