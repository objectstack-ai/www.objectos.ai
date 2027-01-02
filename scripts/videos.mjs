#!/usr/bin/env node
/**
 * The films in content/videos/. Its README explains the files and the statuses.
 *
 *   node scripts/videos.mjs list                              what is live, scheduled or a draft
 *   node scripts/videos.mjs cover <film> <locale>             draw the cover from hook and screen picture
 *   node scripts/videos.mjs upload <film> <locale> <file>     upload its 1080p copy; the status stays
 *   node scripts/videos.mjs release <film> <locale> [<file>]  mark it published, uploading <file> first
 *        [--date YYYY-MM-DD]        the day it goes live; today when left out
 *        [--dry-run]                upload nothing, change nothing
 *
 * An upload needs ffmpeg, curl 7.75 or later, and R2_ACCOUNT_ID, R2_BUCKET,
 * R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import yaml from 'js-yaml';
import { VIDEO_CATEGORIES } from '../src/lib/video-categories.ts';
import { drawFilmCover } from './lib/film-cover.mjs';
import { splitFrontmatter } from './lib/frontmatter.mjs';

const ROOT = fileURLToPath(new URL('../content/videos/', import.meta.url));
const MAX_HEIGHT = 1080;
const MEDIA_BASE = 'https://media.objectos.ai';
const USAGE = 'usage: videos.mjs list | cover <film> <locale> | upload <film> <locale> <file.mp4> | release <film> <locale> [<file.mp4>]';
// The languages that are recorded. Files of other languages hold words only.
const LOCALES = { en: 'index.md', 'zh-Hans': 'index.zh-Hans.md' };
// Dates stay the strings that were written, so a rewrite does not reformat them.
const YAML = { schema: yaml.JSON_SCHEMA };

/** The UTC day, as src/lib/release.ts counts it. */
const today = () => new Date().toISOString().slice(0, 10);

function die(message) {
  console.error(`videos: ${message}`);
  process.exit(1);
}

function read(file) {
  const split = splitFrontmatter(readFileSync(file, 'utf8'));
  if (!split.ok) die(`${file}: ${split.reason}`);
  return { data: yaml.load(split.raw, YAML), body: split.body };
}

const run = (command, args) => execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] });

/**
 * PUTs one file. Credentials go to curl on stdin, never in its arguments, where
 * any process on the machine could read them.
 */
export function putObject({ file, key, type, env = process.env, endpoint = `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com` }) {
  const config = [
    `user = "${env.R2_ACCESS_KEY_ID}:${env.R2_SECRET_ACCESS_KEY}"`,
    'aws-sigv4 = "aws:amz:auto:s3"',
    `upload-file = "${file}"`,
    `url = "${endpoint}/${env.R2_BUCKET}/${key}"`,
    'header = "x-amz-content-sha256: UNSIGNED-PAYLOAD"',
    `header = "Content-Type: ${type}"`,
    // The key carries the file's hash, so a new cut is a new address and an
    // address never changes its bytes.
    'header = "Cache-Control: public, max-age=31536000, immutable"',
  ].join('\n');
  execFileSync('curl', ['--silent', '--show-error', '--fail-with-body', '--retry', '3', '--config', '-'], {
    input: config,
    stdio: ['pipe', 'inherit', 'inherit'],
  });
}

const write = (page, data, body) => writeFileSync(page, `---\n${yaml.dump(data, { ...YAML, lineWidth: -1 })}---${body}`);

/** What a change to a film that is already live adds: search engines look again at a page with a new `updated`. */
const revision = ({ status, date }) => (status === 'published' && date < today() ? { updated: today() } : {});

/** The file of a film in a language that is recorded. */
function pageOf(film, locale) {
  if (!film || !locale) die(USAGE);
  if (!Object.hasOwn(LOCALES, locale)) die(`unknown locale ${locale}, expected ${Object.keys(LOCALES).join(' or ')}`);
  return path.join(ROOT, film, LOCALES[locale]);
}

/** Draws cover.<locale>.jpg from the film's hook and its screen.<locale>.webp. */
async function cover([film, locale]) {
  const page = pageOf(film, locale);
  const picture = path.join(ROOT, film, `screen.${locale}.webp`);
  for (const file of [page, picture]) if (!existsSync(file)) die(`no such file: ${file}`);
  const { data, body } = read(page);
  const category = VIDEO_CATEGORIES.find(({ id }) => id === data.category);
  if (!data.hook || !category) die(`${page}: a cover needs hook and a known category`);
  const scratch = mkdtempSync(path.join(tmpdir(), 'cover-'));
  const out = path.join(ROOT, film, `cover.${locale}.jpg`);
  try {
    await drawFilmCover({ hook: data.hook, label: category.label[locale], color: category.color, locale, picture, out, scratch });
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
  if (revision(data).updated) write(page, { ...data, ...revision(data) }, body);
  console.log(path.relative(process.cwd(), out));
}

/** Puts the file on media.objectos.ai and returns the fields that describe it, or nothing on a dry run. */
function upload(film, locale, source, dryRun) {
  const missing = ['R2_ACCOUNT_ID', 'R2_BUCKET', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY'].filter((name) => !process.env[name]);
  if (missing.length && !dryRun) die(`not set: ${missing.join(', ')}`);

  // Films are recorded in 4K. The player is 960 pixels wide, so 1080p shows the
  // same on nearly every screen in a third of the bytes.
  const recorded = Number(run('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=height', '-of', 'csv=p=0', source]));
  if (recorded > MAX_HEIGHT) {
    die(`${source} is ${recorded} pixels high; the site serves ${MAX_HEIGHT}. Make a copy first, in objectstack-ai/objectstack:\n  node docs/screenshots/product-demo/web-copy.mjs <film.mp4> <copy.mp4>`);
  }

  const work = mkdtempSync(path.join(tmpdir(), 'videos-'));
  try {
    const movie = path.join(work, 'film.mp4');
    // The picture and sound are copied, never re-encoded. Only the container's
    // index moves to the front, so that playback starts before the download ends.
    run('ffmpeg', ['-y', '-loglevel', 'error', '-i', source, '-c', 'copy', '-movflags', '+faststart', movie]);

    const probe = (entries, ...select) => run('ffprobe', ['-v', 'error', ...select, '-show_entries', entries, '-of', 'csv=p=0', movie]).trim();
    const [width, height] = probe('stream=width,height', '-select_streams', 'v:0').split(',').map(Number);
    const duration = Math.round(Number(probe('format=duration')));
    const hash = createHash('sha256').update(readFileSync(movie)).digest('hex').slice(0, 10);
    const key = `${film}/${locale}/${hash}-${height}p.mp4`;
    const video = { url: `${MEDIA_BASE}/${key}`, width, height, bytes: statSync(movie).size };
    console.log(`${video.url} (${(video.bytes / 1e6).toFixed(1)} MB, ${duration} s)`);
    if (dryRun) return undefined;

    putObject({ file: movie, key, type: 'video/mp4' });
    const served = run('curl', ['--silent', '--show-error', '--fail', '--head', video.url]);
    const length = Number(/^content-length:\s*(\d+)/im.exec(served)?.[1]);
    if (length !== video.bytes) throw new Error(`${video.url} serves ${length} bytes, expected ${video.bytes}`);
    return { duration, video };
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/** `upload` and `release`: the first leaves the status alone, the second publishes. */
function publish(command, [film, locale, source], options) {
  const page = pageOf(film, locale);
  if (command === 'upload' && !source) die(USAGE);
  for (const file of [page, source]) if (file && !existsSync(file)) die(`no such file: ${file}`);
  if (options.date && !/^\d{4}-\d{2}-\d{2}$/.test(options.date)) die('--date must be YYYY-MM-DD');
  const { data, body } = read(page);
  if (command === 'release') {
    if (!data.cover || !existsSync(path.join(ROOT, film, data.cover))) die(`${page}: no cover; run videos.mjs cover ${film} ${locale}`);
    if (!data.recordedWith) die(`${page}: recordedWith is empty; name the product and version on screen`);
    if (!source && !data.video) die(`${page}: nothing uploaded yet; give the film's file`);
  }
  const uploaded = source ? upload(film, locale, source, options['dry-run']) : {};
  // A re-cut keeps the day the film was first published, unless told otherwise.
  const live = command === 'release' ? { status: 'published', date: options.date ?? data.date ?? today() } : {};
  const next = { ...data, ...live, ...uploaded, ...(source ? revision(data) : {}) };
  if (next.updated < next.date) delete next.updated;
  if (options['dry-run']) return console.log('dry run: nothing uploaded, no file changed');
  write(page, next, body);
  console.log(`${path.relative(process.cwd(), page)}: ${next.status}${next.date ? `, live from ${next.date}` : ''}`);
}

function list() {
  const state = ({ status, date }) => (status !== 'published' ? status : date > today() ? `scheduled ${date}` : `live since ${date}`);
  for (const film of readdirSync(ROOT, { withFileTypes: true }).filter((e) => e.isDirectory())) {
    for (const name of readdirSync(path.join(ROOT, film.name)).filter((entry) => /^index(\.[\w-]+)?\.md$/.test(entry))) {
      const file = path.join(ROOT, film.name, name);
      const locale = name.split('.').at(-2).replace('index', 'en');
      const { data } = read(file);
      console.log([film.name.padEnd(22), locale.padEnd(8), data.category.padEnd(11), state(data).padEnd(22), data.title].join(' '));
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { date: { type: 'string' }, 'dry-run': { type: 'boolean' } },
  });
  const [command, ...args] = positionals;
  if (command === 'list') list();
  else if (command === 'cover') await cover(args);
  else if (command === 'upload' || command === 'release') publish(command, args, values);
  else die(USAGE);
}
