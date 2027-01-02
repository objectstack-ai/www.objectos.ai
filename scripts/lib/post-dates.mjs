// The URL -> `lastmod` map of the blog posts and the films, read straight from
// their frontmatter.
//
// `astro.config.mjs` needs this to fill the sitemap's `lastmod`, and it runs
// before Astro exists, so the content collection API is not available there —
// only the files on disk are. `scripts/seo-smoke.mjs` needs the same map to
// assert what the built sitemap actually says, so the mapping lives here once
// instead of being written twice and drifting.
//
// What `lastmod` means here (and what it deliberately does not):
//   * A blog post maps to `updated ?? date` — the revision date when the post
//     declares one, the first-publication date otherwise. This is the one
//     consumer where a revision belongs: sort order and RSS `pubDate` stay on
//     `date`, because a revision must not reorder the blog or re-notify
//     subscribers, but a crawler asking "did this change?" wants the revision.
//   * A film's page maps to `updated ?? date` of content/videos/ the same way.
//     `scripts/videos.mjs` sets `updated` when a live film or its cover is
//     replaced, so a crawler comes back for the new file and thumbnail.
//   * Every other page class — locale homes, blog indexes, topic hubs,
//     marketing, cluster, glossary, pricing/legal — is absent from this map on
//     purpose, so it gets no `lastmod` at all. There is no meaningful content
//     date for those, and build time is not a substitute: a `lastmod` that
//     moves on every deploy for every URL teaches crawlers the field is noise
//     on this site, which is worse than omitting it.
//
// Entry ids are derived exactly the way the content collection derives them
// (`generateId` in src/content.config.ts, `parseId` in src/lib/posts.ts). Keep
// the two in sync: this file maps a post back to the URL that route builds.

import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { splitFrontmatter } from './frontmatter.mjs';
import { isLive } from '../../src/lib/release.ts';

/** Every `.mdx` under `dir`, recursively. */
function walkMdx(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walkMdx(full));
    else if (entry.isFile() && entry.name.endsWith('.mdx')) files.push(full);
  }
  return files;
}

/**
 * Parse the YAML frontmatter block of an MDX source.
 *
 * The fence split comes from `./frontmatter.mjs`, shared with
 * `scripts/content-lint.mjs` so the gate and this map cannot drift into
 * accepting different files. The wording stays here: this reader throws where
 * the gate collects, and both sets of strings are their own caller's.
 */
function frontmatter(source, file) {
  const split = splitFrontmatter(source);
  if (!split.ok) {
    throw new Error(
      split.reason === 'no-opening-fence'
        ? `${file} does not start with YAML frontmatter`
        : `${file} has no closing frontmatter fence`
    );
  }
  const data = yaml.load(split.raw);
  if (!data || typeof data !== 'object') {
    throw new Error(`${file} has empty or non-object frontmatter`);
  }
  return data;
}

/**
 * Collection id for a blog file path relative to `content/blog`, matching
 * `generateId` in src/content.config.ts: "<slug>/index.mdx" -> "<slug>",
 * "<slug>/index.zh-Hans.mdx" -> "<slug>.zh-Hans"; flat files keep their name.
 */
function entryId(relative) {
  return relative.replace(/\.mdx$/, '').replace(/\/index(\.[\w-]+)?$/, '$1');
}

/** Split an id into slug + locale, matching `parseId` in src/lib/posts.ts. */
function parseEntryId(id) {
  const match = id.match(/^(.*)\.([a-z]{2}(?:-[A-Za-z]+)?)$/);
  return match ? { slug: match[1], locale: match[2] } : { slug: id, locale: 'en' };
}

/**
 * A frontmatter date value as a Date. js-yaml resolves an unquoted
 * `2026-06-05` to a Date already; a quoted one arrives as a string.
 */
function toDate(value, file, field) {
  if (value === undefined || value === null) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`${file}: \`${field}\` is not a valid date (${String(value)})`);
  }
  return date;
}

/**
 * Map every blog post URL path to the instant its `lastmod` should carry.
 *
 * @param {string} root Project root (the directory holding `content/`).
 * @returns {Map<string, Date>} "/<locale>/blog/<slug>/" -> `updated ?? date`.
 */
function readPostLastmods(root) {
  const blogDir = path.join(root, 'content', 'blog');
  /** @type {Map<string, Map<string, Date>>} slug -> locale -> date */
  const bySlug = new Map();

  for (const file of walkMdx(blogDir)) {
    const relative = path.relative(blogDir, file).split(path.sep).join('/');
    const { slug, locale } = parseEntryId(entryId(relative));
    const data = frontmatter(readFileSync(file, 'utf8'), relative);
    const date = toDate(data.date, relative, 'date');
    if (!date) throw new Error(`${relative}: frontmatter has no \`date\``);
    const updated = toDate(data.updated, relative, 'updated');
    if (!bySlug.has(slug)) bySlug.set(slug, new Map());
    bySlug.get(slug).set(locale, updated ?? date);
  }

  const lastmods = new Map();
  for (const [slug, byLocale] of bySlug) {
    // zh-Hant is generated from zh-Hans (scripts/gen-zh-hant.mjs), so the
    // Simplified file is where its dates are authored. The generated copy
    // carries the same frontmatter today, but a hand-maintained zh-Hant
    // override could drift; the Simplified source stays authoritative.
    const hans = byLocale.get('zh-Hans');
    if (hans && byLocale.has('zh-Hant')) byLocale.set('zh-Hant', hans);
    for (const [locale, date] of byLocale) {
      lastmods.set(`/${locale}/blog/${slug}/`, date);
    }
  }
  return lastmods;
}

/**
 * Map every film page's URL path to the instant its `lastmod` should carry.
 *
 * Only the pages in a film's own languages: the rest are noindexed fallbacks,
 * which the sitemap does not list (src/lib/videos.ts has the language rule). A
 * file without `video` is a translation whose page plays the English film, so a
 * new English cut changes that page too.
 *
 * @param {string} root Project root (the directory holding `content/`).
 * @returns {Map<string, Date>} "/<locale>/videos/<film>/" -> `updated ?? date`.
 */
function readFilmLastmods(root) {
  const filmsDir = path.join(root, 'content', 'videos');
  const lastmods = new Map();
  for (const entry of readdirSync(filmsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    /** @type {Map<string, { changed: Date, recorded: boolean }>} */
    const byLocale = new Map();
    for (const name of readdirSync(path.join(filmsDir, entry.name))) {
      const match = name.match(/^index(?:\.([\w-]+))?\.md$/);
      if (!match) continue;
      const relative = `${entry.name}/${name}`;
      const data = frontmatter(readFileSync(path.join(filmsDir, relative), 'utf8'), relative);
      if (data.status !== 'published') continue;
      const changed = toDate(data.updated, relative, 'updated') ?? toDate(data.date, relative, 'date');
      if (!changed) throw new Error(`${relative}: frontmatter has no \`date\``);
      byLocale.set(match[1] ?? 'en', { changed, recorded: Boolean(data.video) });
    }
    const english = byLocale.get('en');
    for (const [locale, { changed, recorded }] of byLocale) {
      const date = !recorded && english && english.changed > changed ? english.changed : changed;
      lastmods.set(`/${locale}/videos/${entry.name}/`, date);
      // Traditional Chinese is converted from Simplified and has no file.
      if (locale === 'zh-Hans') lastmods.set(`/zh-Hant/videos/${entry.name}/`, date);
    }
  }
  return lastmods;
}

/** Every URL path the sitemap gives a `lastmod`: the blog posts and the films. */
export const readLastmods = (root) => new Map([...readPostLastmods(root), ...readFilmLastmods(root)]);

/**
 * The newest published post in `locale`: the first entry of
 * `getPostsInLocale(locale)` (src/lib/posts.ts) — the first item of that
 * locale's RSS feed and the first "Latest Articles" card on `/<locale>/blog/`
 * (the hand-picked "Recommended" cards above it are not ordered by date).
 *
 * `scripts/post-deploy-probe.mjs` needs one post URL that a deploy of this
 * commit must have put live, and it runs after the deploy job, where neither
 * `dist/` nor the content collection API exists. So it is read here, from the
 * same files and with the same id derivation as the `lastmod` map above.
 *
 * The ordering is the blog index's own (`getPostGroups` in src/lib/posts.ts):
 * only live posts (`status: published`, the schema default when the key is
 * absent, with a `date` that has come: src/lib/release.ts), sorted
 * by `date` descending, ties broken by slug descending with `localeCompare`.
 * `date`, not `updated`: a revision does not reorder the blog, so it does not
 * change which post is newest. The result depends on the checked-out tree and
 * the day, never on the directory listing order.
 *
 * @param {string} root Project root (the directory holding `content/`).
 * @param {string} [locale] Locale whose index to read; English by default.
 * @returns {{ slug: string, date: Date, path: string } | undefined}
 *   `path` is "/<locale>/blog/<slug>/"; `undefined` when the locale has no
 *   published post.
 */
export function readNewestPost(root, locale = 'en') {
  const blogDir = path.join(root, 'content', 'blog');
  let newest;
  for (const file of walkMdx(blogDir)) {
    const relative = path.relative(blogDir, file).split(path.sep).join('/');
    const parsed = parseEntryId(entryId(relative));
    if (parsed.locale !== locale) continue;
    const data = frontmatter(readFileSync(file, 'utf8'), relative);
    if ((data.status ?? 'published') !== 'published') continue;
    const date = toDate(data.date, relative, 'date');
    if (!date) throw new Error(`${relative}: frontmatter has no \`date\``);
    if (!isLive({ status: 'published', date })) continue;
    const newer =
      !newest ||
      date.getTime() > newest.date.getTime() ||
      (date.getTime() === newest.date.getTime() && parsed.slug.localeCompare(newest.slug) > 0);
    if (newer) newest = { slug: parsed.slug, date };
  }
  return newest && { ...newest, path: `/${locale}/blog/${newest.slug}/` };
}
