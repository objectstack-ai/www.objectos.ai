import { s2t } from './zhconvert';
import { videosPath, type Locale } from './i18n';
import { YOUTUBE_CHANNEL_URL } from './positioning';
import data from './videos-data.json';

/**
 * The /[lang]/videos/ page: the product films, by category.
 *
 * Nothing is authored here. objectstack-ai/marketing `content/videos/` holds
 * each film's copy, category and status, and `scripts/sync-videos.mjs` writes
 * the published ones to `videos-data.json` and their posters to
 * `public/videos/`. The files themselves stream from media.objectos.ai, which
 * the CSP in `public/_headers` allows as a media source.
 */
export interface FilmVersion {
  title: string;
  summary: string;
  /** Seconds. */
  duration: number;
  /** First published, YYYY-MM-DD. */
  publishedAt: string;
  file: { url: string; width: number; height: number; bytes: number };
  /** Served from this origin, e.g. /videos/add-field.zh-Hans.1a2b3c4d.jpg. */
  poster: string;
}

interface Film {
  id: string;
  category: string;
  /** Who speaks the narration; `ai` is stated on the page. */
  voice: 'ai' | 'human' | 'none';
  versions: Partial<Record<Locale, FilmVersion>>;
}

interface VideosData {
  source: { repo: string; commit: string; commitDate: string } | null;
  categories: { id: string; title: { en: string; 'zh-Hans': string } }[];
  films: Film[];
}

const { categories, films } = data as VideosData;

export interface VideosCopy {
  title: string;
  description: string;
  heading: string;
  lead: string;
  aiVoice: string;
  channel: string;
}

const en: VideosCopy = {
  title: 'Videos · ObjectOS',
  description: 'Short films of ObjectOS at work: everyday business tasks, permissions, approvals and AI, recorded in the running product.',
  heading: 'Videos',
  lead: 'Every screen is recorded in the running product. The customers and figures are made up.',
  aiVoice: 'AI-generated voice',
  channel: 'More on YouTube',
};

const zhHans: VideosCopy = {
  title: '产品视频 · ObjectOS',
  description: '用短片看 ObjectOS 怎么干活：日常业务、数据权限、审批和 AI，画面都录自真实运行的产品。',
  heading: '产品视频',
  lead: '画面都录自真实运行的产品，片中的客户和数据均为虚构。',
  aiVoice: '配音由 AI 合成',
  channel: 'YouTube 上的更多视频',
};

const toHant = (copy: VideosCopy): VideosCopy => ({
  title: s2t(copy.title),
  description: s2t(copy.description),
  heading: s2t(copy.heading),
  lead: s2t(copy.lead),
  aiVoice: s2t(copy.aiVoice),
  channel: s2t(copy.channel),
});

export const videosCopy: Partial<Record<Locale, VideosCopy>> = {
  en,
  'zh-Hans': zhHans,
  'zh-Hant': toHant(zhHans),
};

/** Traditional Chinese readers get the Chinese films; their text is converted. */
const filmLocale = (locale: Locale): Locale => (locale === 'zh-Hant' ? 'zh-Hans' : locale);

export interface FilmGroup {
  id: string;
  title: string;
  films: (FilmVersion & { id: string; voice: Film['voice'] })[];
}

/** The films published in this locale's language, by category; newest first. */
export function filmGroups(locale: Locale): FilmGroup[] {
  const source = filmLocale(locale);
  const text = locale === 'zh-Hant' ? s2t : (value: string) => value;
  return categories
    .map((category) => ({
      id: category.id,
      title: text(source === 'zh-Hans' ? category.title['zh-Hans'] : category.title.en),
      films: films
        .flatMap(({ id, voice, category: own, versions }) => {
          const version = versions[source];
          return own === category.id && version
            ? [{ ...version, id, voice, title: text(version.title), summary: text(version.summary) }]
            : [];
        })
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.id.localeCompare(b.id)),
    }))
    .filter((group) => group.films.length > 0);
}

/**
 * The locales that have the page: those with their own copy and at least one
 * published film. The rest have no page rather than an empty one.
 */
export const videoLocales = (): Locale[] =>
  (Object.keys(videosCopy) as Locale[]).filter((locale) => filmGroups(locale).length > 0);

/** The nav's Videos link: this site's page where there is one, else the YouTube channel. */
export const videosLink = (locale: Locale): { href: string; external?: boolean } =>
  videoLocales().includes(locale)
    ? { href: videosPath(locale) }
    : { href: YOUTUBE_CHANNEL_URL, external: true };

/** 37 -> 0:37 */
export const clock = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
