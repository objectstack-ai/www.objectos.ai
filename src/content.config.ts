import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { slugsByGroup } from './lib/terms';
import { VIDEO_CATEGORIES } from './lib/video-categories';

const TOPIC = slugsByGroup('topic') as [string, ...string[]];
const ROLE = slugsByGroup('role') as [string, ...string[]];
const SOLUTION = slugsByGroup('solution') as [string, ...string[]];
const INDUSTRY = slugsByGroup('industry') as [string, ...string[]];

// One external publication of an article (own blog, Medium, WeChat, ...).
const channel = z.object({
  platform: z.string(),
  url: z.string().url(),
  published_at: z.coerce.date().optional(),
});

// The `blog` collection reads your existing files in content/blog/ directly.
// Filenames are the slug; `<slug>.<locale>.mdx` is a translation.
const blog = defineCollection({
  loader: glob({
    pattern: '**/*.mdx',
    base: './content/blog',
    // Keep the raw filename as the id (default slugifies, which would mangle
    // the ".zh-Hans" locale marker into "zh-hans" and break grouping).
    // Folder-per-post: "<slug>/index.mdx" -> "<slug>", and
    // "<slug>/index.zh-Hans.mdx" -> "<slug>.zh-Hans". Flat files still work too.
    generateId: ({ entry }) =>
      entry.replace(/\.mdx$/, '').replace(/\/index(\.[\w-]+)?$/, '$1'),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      author: z.string().default('ObjectStack Team'),

      // `date` and `updated` are two different facts and must never be
      // conflated. `date` is when the article was FIRST published and is
      // immutable — external references, RSS `pubDate` and the crawl history
      // all point at it. `updated` records a later substantive revision.
      // Refreshing a post sets `updated`; it never rewrites `date`.
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),

      // Publishing lifecycle — `astro check` fails on an invalid value. A
      // `draft` is never built; `published` is built from its `date` on
      // (src/lib/release.ts), so a finished post can be merged ahead.
      status: z
        .enum(['draft', 'published', 'archived'])
        .default('published'),

      // Opt-out from the "every published post has an English original" gate in
      // `scripts/content-lint.mjs`. English is the source language, so a live
      // translation with no `index.mdx` is normally drift — a post missing from
      // the primary market while the site builds clean. The one legitimate case
      // is a post whose argument is already covered by a different English page,
      // where writing the original would ship a competitor to a live page for a
      // single intent. Set it on the published locale file.
      //
      // `.min(1)` is the point of the field: the reason is what turns an
      // exemption into a decision someone can audit later, and content-lint
      // prints every exemption it honours so an exempt post cannot quietly
      // become an invisible one. An exemption with no reason is just a gap.
      noEnglishOriginal: z.string().min(1).optional(),

      // The canonical (original) URL — point every reprint back here for SEO.
      canonical_url: z.string().url().optional(),

      // Faceted taxonomy — terms from the unified list (src/lib/terms.ts).
      topic: z.enum(TOPIC), // primary axis (header nav) — required, single
      audience: z.enum(ROLE), // who it's written for — required, single
      solutions: z.array(z.enum(SOLUTION)).default([]), // optional, 0..n
      industries: z.array(z.enum(INDUSTRY)).default([]), // optional, 0..n
      tags: z.array(z.string()).default([]), // long-tail (freeform)
      cover: image().optional(),

      // Where this article has been published externally.
      channels: z.array(channel).default([]),
    })
      // An `updated` that precedes `date` is not a typo to tolerate — it is a
      // claim that the article was revised before it existed. Reject it here,
      // at the producer, so no renderer has to guess which of the two is real.
      .superRefine((data, ctx) => {
        if (data.updated && data.updated.getTime() < data.date.getTime()) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['updated'],
            message:
              `updated (${data.updated.toISOString().slice(0, 10)}) is earlier than ` +
              `date (${data.date.toISOString().slice(0, 10)}); ` +
              `\`date\` is the first-publication date and must not be rewritten when refreshing.`,
          });
        }
      }),
});

// The product films, one folder each and one file per language, named as the
// blog names them: `index.md` is English, `index.zh-Hans.md` Chinese. The body
// is the text of the film's page; content/videos/README.md describes it. The
// film itself is on media.objectos.ai, and scripts/videos.mjs fills in the
// fields that say where. A file without `video` is a translation: its page
// plays the English film (src/lib/videos.ts).
const videos = defineCollection({
  loader: glob({
    pattern: '*/index*.md',
    base: './content/videos',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/\/index(\.[\w-]+)?$/, '$1'),
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        // The question the film opens with, drawn on its cover.
        hook: z.string().optional(),
        // Built only when `published` and its `date` has come (src/lib/release.ts).
        // Each language has its own status.
        status: z.enum(['draft', 'published', 'archived']),
        category: z.enum(VIDEO_CATEGORIES.map((c) => c.id) as [string, ...string[]]),
        // Who speaks; `ai` is stated on the page.
        voice: z.enum(['ai', 'human', 'none']),
        // Product and version on screen: what to check after a release.
        recordedWith: z.string().optional(),
        // The day it goes live. A re-cut does not change it.
        date: z.coerce.date().optional(),
        // The day the film, its cover or its words last changed after that: the
        // page's `lastmod` in the sitemap. scripts/videos.mjs sets it.
        updated: z.coerce.date().optional(),
        duration: z.number().int().positive().optional(),
        cover: image().optional(),
        video: z
          .object({
            url: z.string().startsWith('https://media.objectos.ai/'),
            width: z.number().int(),
            height: z.number().int(),
            bytes: z.number().int(),
          })
          .optional(),
        channels: z.array(channel).default([]),
      })
      .superRefine((data, ctx) => {
        if (data.updated && data.date && data.updated < data.date) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['updated'], message: 'updated is earlier than date' });
        }
        if (data.status !== 'published') return;
        for (const key of data.video ? (['date', 'recordedWith', 'duration', 'cover'] as const) : (['date'] as const)) {
          if (data[key] === undefined) {
            ctx.addIssue({ code: z.ZodIssueCode.custom, path: [key], message: `a published film needs ${key}; scripts/videos.mjs release fills it in` });
          }
        }
      }),
});

// A course puts films in order; the films stay in content/videos. The same
// files per language as a film: `content/courses/<course>/index[.<locale>].md`.
const courses = defineCollection({
  loader: glob({
    pattern: '*/index*.md',
    base: './content/courses',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/\/index(\.[\w-]+)?$/, '$1'),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['draft', 'published', 'archived']),
    date: z.coerce.date().optional(),
    // Folder names in content/videos. A film may be in more than one course.
    chapters: z.array(z.object({ title: z.string(), films: z.array(z.string()).min(1) })).min(1),
  }),
});

// A page that gathers films on one subject, in the order to watch them:
// `content/topics/<topic>/index[.<locale>].md`.
const topics = defineCollection({
  loader: glob({
    pattern: '*/index*.md',
    base: './content/topics',
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/\/index(\.[\w-]+)?$/, '$1'),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(['draft', 'published', 'archived']),
    date: z.coerce.date().optional(),
    // Folder names in content/videos. A film may be in more than one topic.
    films: z.array(z.string()).min(1),
  }),
});

export const collections = { blog, videos, courses, topics };
