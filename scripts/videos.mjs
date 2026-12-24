#!/usr/bin/env node
/**
 * The films in content/videos/. Its README explains the files and the statuses.
 *
 *   node scripts/videos.mjs list                              what is live, scheduled or a draft
 *   node scripts/videos.mjs release <film> <locale> <file>    upload the film and mark it published
 *        [--date YYYY-MM-DD]        the day it goes live; today when left out
 *        [--poster <image>] [--poster-at <seconds>] [--dry-run]
 *
 * `release` needs ffmpeg, curl 7.75 or later, and R2_ACCOUNT_ID, R2_BUCKET,
 * R2_ACCESS_KEY_ID and R2_SECRET_ACCESS_KEY.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import yaml from 'js-yaml';
import { splitFrontmatter } from './lib/frontmatter.mjs';

const ROOT = fileURLToPath(new URL('../content/videos/', import.meta.url));
const MEDIA_BASE = 'https://media.objectos.ai';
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

function release([film, locale, source], options) {
  if (!film || !locale || !source) die('usage: videos.mjs release <film> <locale> <file.mp4>');
  if (!Object.hasOwn(LOCALES, locale)) die(`unknown locale ${locale}, expected ${Object.keys(LOCALES).join(' or ')}`);
  const page = path.join(ROOT, film, LOCALES[locale]);
  for (const file of [page, source]) if (!existsSync(file)) die(`no such file: ${file}`);
  if (options.date && !/^\d{4}-\d{2}-\d{2}$/.test(options.date)) die('--date must be YYYY-MM-DD');
  const { data, body } = read(page);
  const missing = ['R2_ACCOUNT_ID', 'R2_BUCKET', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY'].filter((name) => !process.env[name]);
  if (missing.length && !options['dry-run']) die(`not set: ${missing.join(', ')}`);

  const work = mkdtempSync(path.join(tmpdir(), 'videos-'));
  try {
    const movie = path.join(work, 'film.mp4');
    const poster = path.join(work, 'poster.jpg');
    // The picture and sound are copied, never re-encoded: the site serves the
    // original. Only the container's index moves to the front, so that playback
    // starts before the download ends.
    run('ffmpeg', ['-y', '-loglevel', 'error', '-i', source, '-c', 'copy', '-movflags', '+faststart', movie]);
    const still = options.poster ? ['-i', options.poster] : ['-ss', options['poster-at'] ?? '1', '-i', source];
    run('ffmpeg', ['-y', '-loglevel', 'error', ...still, '-frames:v', '1', '-vf', 'scale=1600:-2', '-q:v', '3', poster]);

    const probe = (entries, ...select) => run('ffprobe', ['-v', 'error', ...select, '-show_entries', entries, '-of', 'csv=p=0', movie]).trim();
    const duration = Math.round(Number(probe('format=duration')));
    const [width, height] = probe('stream=width,height', '-select_streams', 'v:0').split(',').map(Number);
    const hash = createHash('sha256').update(readFileSync(movie)).digest('hex').slice(0, 10);
    const key = `${film}/${locale}/${hash}-${height}p.mp4`;
    const video = { url: `${MEDIA_BASE}/${key}`, width, height, bytes: statSync(movie).size };
    // A re-cut keeps the day the film was first published, unless told otherwise.
    const date = options.date ?? data.date ?? today();
    console.log(`${key} (${(video.bytes / 1e6).toFixed(1)} MB, ${duration} s), live from ${date}`);
    if (options['dry-run']) return console.log('dry run: nothing uploaded, no file changed');

    putObject({ file: movie, key, type: 'video/mp4' });
    const served = run('curl', ['--silent', '--show-error', '--fail', '--head', video.url]);
    const length = Number(/^content-length:\s*(\d+)/im.exec(served)?.[1]);
    if (length !== video.bytes) throw new Error(`${video.url} serves ${length} bytes, expected ${video.bytes}`);

    const image = `poster.${locale}.jpg`;
    copyFileSync(poster, path.join(ROOT, film, image));
    const next = { ...data, status: 'published', date, duration, poster: `./${image}`, video };
    writeFileSync(page, `---\n${yaml.dump(next, { ...YAML, lineWidth: -1 })}---${body}`);
    console.log(`${path.relative(process.cwd(), page)}: published, live from ${date}`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

function list() {
  const state = ({ status, date }) => (status !== 'published' ? status : date > today() ? `scheduled ${date}` : `live since ${date}`);
  for (const film of readdirSync(ROOT, { withFileTypes: true }).filter((e) => e.isDirectory())) {
    for (const [locale, name] of Object.entries(LOCALES)) {
      const file = path.join(ROOT, film.name, name);
      if (!existsSync(file)) continue;
      const { data } = read(file);
      console.log([film.name.padEnd(22), locale.padEnd(8), data.category.padEnd(11), state(data).padEnd(22), data.title].join(' '));
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { date: { type: 'string' }, poster: { type: 'string' }, 'poster-at': { type: 'string' }, 'dry-run': { type: 'boolean' } },
  });
  const [command, ...args] = positionals;
  if (command === 'list') list();
  else if (command === 'release') release(args, values);
  else die('usage: videos.mjs list | release <film> <locale> <file.mp4>');
}
