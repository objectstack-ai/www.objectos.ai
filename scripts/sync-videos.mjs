#!/usr/bin/env node
// Regenerates src/lib/videos-data.json and public/videos/, which
// /[lang]/videos/ renders.
//
//   node scripts/sync-videos.mjs [marketingDir]
//
// marketingDir is a local checkout of objectstack-ai/marketing (or set
// MARKETING_DIR), at the commit to publish. Its content/videos/index.json lists
// every film; only the versions marked `published` are copied, and only the
// fields the page shows. A poster is named by its hash, so a new one is a new
// address. The site build never runs this: the output is committed.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const POSTERS = path.join(ROOT, 'public', 'videos');
const LIBRARY = 'content/videos';

const fail = (message) => {
  console.error(`sync-videos: ${message}`);
  process.exit(1);
};

const source = process.argv[2] ?? process.env.MARKETING_DIR;
if (!source) fail('usage: node scripts/sync-videos.mjs <marketing checkout> (or set MARKETING_DIR)');
const library = path.join(path.resolve(source), LIBRARY);
if (!existsSync(path.join(library, 'index.json'))) fail(`${library}/index.json not found`);

const git = (...args) => execFileSync('git', ['-C', source, ...args], { encoding: 'utf8' }).trim();
// The snapshot names the checkout's HEAD, so what it was built from must be there.
if (git('status', '--porcelain', '--', LIBRARY)) fail(`${LIBRARY} has uncommitted changes in ${source}`);

const index = JSON.parse(readFileSync(path.join(library, 'index.json'), 'utf8'));
rmSync(POSTERS, { recursive: true, force: true });

const films = [];
for (const film of index.films) {
  const versions = {};
  for (const [locale, entry] of Object.entries(film.locales)) {
    if (entry.status !== 'published') continue;
    const image = readFileSync(path.join(library, film.category, film.id, locale, 'poster.jpg'));
    const name = `${film.id}.${locale}.${createHash('sha256').update(image).digest('hex').slice(0, 8)}.jpg`;
    mkdirSync(POSTERS, { recursive: true });
    writeFileSync(path.join(POSTERS, name), image);
    const { title, summary, duration, publishedAt, file } = entry;
    versions[locale] = { title, summary, duration, publishedAt, file, poster: `/videos/${name}` };
  }
  if (Object.keys(versions).length) films.push({ id: film.id, category: film.category, voice: film.voice, versions });
}

const data = {
  source: { repo: 'objectstack-ai/marketing', commit: git('rev-parse', 'HEAD'), commitDate: git('show', '-s', '--format=%cI', 'HEAD') },
  categories: index.categories.map(({ id, title }) => ({ id, title })),
  films,
};
writeFileSync(path.join(ROOT, 'src', 'lib', 'videos-data.json'), `${JSON.stringify(data, null, 2)}\n`);
console.log(`sync-videos: ${films.length} of ${index.films.length} films published`);
