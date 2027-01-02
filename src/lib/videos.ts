import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALES, videosPath, type Locale } from './i18n';
import { YOUTUBE_CHANNEL_URL } from './positioning';
import draftCover from '../assets/film-draft-cover.png';
import { isLive } from './release';
import { VIDEO_CATEGORIES } from './video-categories';
import { s2t } from './zhconvert';

export { videosCopy } from './videos-copy';

/**
 * The films of content/videos/ and the courses of content/courses/, resolved
 * per language.
 *
 * Which language a page shows: its own, else English. Traditional Chinese has
 * no files of its own: it is converted from Simplified. The words and the film
 * are looked up apart, because a translation costs far less than a recording:
 * a Japanese file may hold only the words and captions and play the English
 * film. A film that has neither the page's language nor English is not on that
 * page.
 *
 * The files stream from media.objectos.ai, which the CSP in `public/_headers`
 * allows as a media source.
 */
type FilmEntry = CollectionEntry<'videos'>;
type CourseEntry = CollectionEntry<'courses'>;
type TopicEntry = CollectionEntry<'topics'>;

export interface Category {
  id: string;
  label: string;
  lead: string;
}

export interface Film {
  slug: string;
  title: string;
  description: string;
  /** The page's text as HTML. */
  html: string;
  category: Category;
  /** Whose words these are; another language than the page's on a fallback. */
  textLocale: Locale;
  voice: 'ai' | 'human' | 'none';
  voiceLocale: Locale;
  date: Date;
  /** 0 while the film is not made. */
  duration: number;
  cover: ImageMetadata;
  /** The language written on the cover: another than the page's on a fallback. */
  coverLocale: Locale;
  /** Always there on the site; a preview also shows films that are not made. */
  video?: { url: string; width: number; height: number; bytes: number };
  /** Only a preview shows drafts. */
  draft: boolean;
  captions: { locale: Locale; src: string }[];
}

export interface Lesson {
  /** Undefined while the film is not live in this language. */
  film?: Film;
  title: string;
}

export interface Course {
  slug: string;
  title: string;
  description: string;
  html: string;
  textLocale: Locale;
  chapters: { title: string; lessons: Lesson[] }[];
}

/** Films on one subject, gathered on a page of their own. */
export interface Topic {
  slug: string;
  title: string;
  description: string;
  html: string;
  textLocale: Locale;
  films: Film[];
}

/** `lead-form.zh-Hans` -> `lead-form` in zh-Hans; `lead-form` -> in English. */
function splitId(id: string): { slug: string; locale: Locale } {
  const dot = id.lastIndexOf('.');
  const suffix = id.slice(dot + 1);
  return dot > 0 && (LOCALES as string[]).includes(suffix)
    ? { slug: id.slice(0, dot), locale: suffix as Locale }
    : { slug: id, locale: 'en' };
}

function bySlug<T extends { id: string }>(entries: T[]): Map<string, Partial<Record<Locale, T>>> {
  const map = new Map<string, Partial<Record<Locale, T>>>();
  for (const entry of entries) {
    const { slug, locale } = splitId(entry.id);
    map.set(slug, { ...map.get(slug), [locale]: entry });
  }
  return map;
}

/**
 * Set for the preview site (.github/workflows/preview.yml), which shows drafts
 * and scheduled films beside the live ones. Never set for the site itself.
 */
const SHOW_DRAFTS = process.env.SHOW_DRAFTS === '1';

const live = ({ data }: { data: { status: string; date?: Date } }) =>
  SHOW_DRAFTS ? data.status !== 'archived' : data.status === 'published' && isLive(data);

/** The locales whose files serve `locale`, best first. */
const sources = (locale: Locale): Locale[] => (locale === 'en' ? ['en'] : [locale === 'zh-Hant' ? 'zh-Hans' : locale, 'en']);

const pick = <T>(langs: Partial<Record<Locale, T>>, locale: Locale, wanted: (entry: T) => boolean = () => true) =>
  sources(locale)
    .map((source) => ({ source, entry: langs[source] }))
    .find((found): found is { source: Locale; entry: T } => found.entry !== undefined && wanted(found.entry));

/** The transcript stays in the file, for captions and for translators. The page does not show it. */
const TRANSCRIPT = /<h2[^>]*>(?:文字稿|Transcript)<\/h2>[\s\S]*?(?=<h2|$)/;

/** The words of a file in the language of the page; a converted page links to its own language. */
function words(entry: FilmEntry | CourseEntry | TopicEntry, source: Locale, locale: Locale) {
  const converted = locale === 'zh-Hant' && source === 'zh-Hans';
  const text = converted ? s2t : (value: string) => value;
  const html = (entry.rendered?.html ?? '').replace(TRANSCRIPT, '');
  return {
    text,
    title: text(entry.data.title),
    description: text(entry.data.description),
    html: converted ? s2t(html).replaceAll('href="/zh-Hans/', 'href="/zh-Hant/') : html,
    textLocale: converted ? locale : source,
  };
}

export const categories = (locale: Locale): Category[] =>
  VIDEO_CATEGORIES.map(({ id, label, lead }) =>
    locale === 'zh-Hant'
      ? { id, label: s2t(label['zh-Hans']), lead: s2t(lead['zh-Hans']) }
      : { id, label: label[locale], lead: lead[locale] }
  );

const CAPTIONS = import.meta.glob<string>('/content/videos/*/captions.*.vtt', { query: '?url&no-inline', import: 'default', eager: true });

const captionsOf = (slug: string): Film['captions'] =>
  LOCALES.flatMap((locale) => {
    const src = CAPTIONS[`/content/videos/${slug}/captions.${locale}.vtt`];
    return src ? [{ locale, src }] : [];
  });

let filmEntries: Promise<ReturnType<typeof bySlug<FilmEntry>>> | undefined;

/** The films a page in `locale` shows, newest first. */
export async function filmsIn(locale: Locale): Promise<Film[]> {
  filmEntries ??= getCollection('videos', live).then(bySlug);
  const labels = categories(locale);
  const films: Film[] = [];
  for (const [slug, langs] of await filmEntries) {
    const text = pick(langs, locale);
    const recorded = pick(langs, locale, (entry) => entry.data.video !== undefined) ?? (SHOW_DRAFTS ? text : undefined);
    if (!text || !recorded) continue;
    const { data } = recorded.entry;
    films.push({
      slug,
      ...words(text.entry, text.source, locale),
      category: labels.find((category) => category.id === data.category)!,
      voice: data.voice,
      voiceLocale: recorded.source,
      // The schema refuses a published film with a `video` and without these,
      // so only a preview takes the values on the right.
      date: data.date ?? new Date(),
      duration: data.duration ?? 0,
      cover: text.entry.data.cover ?? data.cover ?? draftCover,
      coverLocale: text.entry.data.cover ? text.source : recorded.source,
      video: data.video,
      draft: data.status === 'draft',
      captions: captionsOf(slug),
    });
  }
  // Drafts last, so that a preview's order is the site's.
  return films.sort((a, b) => Number(a.draft) - Number(b.draft) || b.date.getTime() - a.date.getTime() || a.slug.localeCompare(b.slug));
}

let courseEntries: Promise<ReturnType<typeof bySlug<CourseEntry>>> | undefined;
let filmTitles: Promise<ReturnType<typeof bySlug<FilmEntry>>> | undefined;

/** The courses a page in `locale` shows: those with at least one lesson to watch. */
export async function coursesIn(locale: Locale): Promise<Course[]> {
  courseEntries ??= getCollection('courses', live).then(bySlug);
  // A lesson still to come is listed by its title, so drafts are read too.
  filmTitles ??= getCollection('videos').then(bySlug);
  const films = new Map((await filmsIn(locale)).map((film) => [film.slug, film]));
  const titles = await filmTitles;
  const courses: Course[] = [];
  for (const [slug, langs] of await courseEntries) {
    const found = pick(langs, locale);
    if (!found) continue;
    const { text, ...own } = words(found.entry, found.source, locale);
    const chapters = found.entry.data.chapters.map((chapter) => ({
      title: text(chapter.title),
      lessons: chapter.films.flatMap((id): Lesson | [] => {
        const film = films.get(id);
        if (film) return { film, title: film.title };
        const planned = pick(titles.get(id) ?? {}, locale);
        if (planned) return { title: words(planned.entry, planned.source, locale).title };
        // Only a preview gets here with a draft: its lessons may still be unwritten.
        if (found.entry.data.status === 'draft') return [];
        throw new Error(`content/courses/${slug}: no film "${id}" in ${found.source} or English`);
      }),
    }));
    if (chapters.some((chapter) => chapter.lessons.some((lesson) => lesson.film))) courses.push({ slug, ...own, chapters });
  }
  return courses;
}

let topicEntries: Promise<ReturnType<typeof bySlug<TopicEntry>>> | undefined;

/** The topics a page in `locale` shows: those with a film to watch, without the films still to come. */
export async function topicsIn(locale: Locale): Promise<Topic[]> {
  topicEntries ??= getCollection('topics', live).then(bySlug);
  const films = new Map((await filmsIn(locale)).map((film) => [film.slug, film]));
  // Any film on record will do here, so that only a wrong name is an error.
  filmTitles ??= getCollection('videos').then(bySlug);
  const known = await filmTitles;
  const topics: Topic[] = [];
  for (const [slug, langs] of await topicEntries) {
    const found = pick(langs, locale);
    if (!found) continue;
    const { text: _, ...own } = words(found.entry, found.source, locale);
    const wrong = found.entry.data.films.find((id) => !known.has(id));
    if (wrong) throw new Error(`content/topics/${slug}: no film "${wrong}"`);
    const shown = found.entry.data.films.flatMap((id) => films.get(id) ?? []);
    if (shown.length) topics.push({ slug, ...own, films: shown });
  }
  return topics;
}

/** The locales with a film to show. The rest have no videos page rather than an empty one. */
export async function videoLocales(): Promise<Locale[]> {
  const counts = await Promise.all(LOCALES.map(async (locale) => (await filmsIn(locale)).length));
  return LOCALES.filter((_, i) => counts[i] > 0);
}

/**
 * How a list page (the videos page, a category, a course) is indexed: as this
 * language's own only where enough of what it lists is written in it. The
 * switcher offers every language that has the page.
 */
export function hubRoutes(own: Map<Locale, number>, pathFor: (locale: Locale) => string, least = 1) {
  const locales = [...own.keys()];
  const paths = (list: Locale[]) => Object.fromEntries(list.map((l) => [l, pathFor(l)]));
  return {
    locales,
    noindex: (locale: Locale) => own.get(locale)! < least,
    alternates: paths(locales.filter((l) => own.get(l)! >= least)),
    navAlternates: paths(locales),
  };
}

/** The nav's Videos link: this site's page where there is one, else the YouTube channel. */
export const videosLink = async (locale: Locale): Promise<{ href: string; external?: boolean }> =>
  (await filmsIn(locale)).length > 0 ? { href: videosPath(locale) } : { href: YOUTUBE_CHANNEL_URL, external: true };

export const filmPath = (locale: Locale, slug: string): string => `${videosPath(locale)}${slug}/`;
/** Share cards and search show the cover small. */
export const THUMBNAIL_WIDTH = 1280;
/** The cover as a JPEG, at an address that stays when the cover is redrawn: src/pages/video-thumbnails/. */
export const thumbnailPath = ({ slug, coverLocale }: Film): string => `/video-thumbnails/${slug}.${coverLocale}.jpg`;
export const categoryPath = (locale: Locale, id: string): string => `${videosPath(locale)}topics/${id}/`;
export const topicPath = (locale: Locale, slug: string): string => `${videosPath(locale)}series/${slug}/`;
export const coursePath = (locale: Locale, slug: string): string => `/${locale}/courses/${slug}/`;

/** 37 -> 0:37 */
export const clock = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
