import { getCollection, type CollectionEntry } from 'astro:content';
import { isLive } from './release';
import { s2t } from './zhconvert';
import { LOCALES, videosPath, type Locale } from './i18n';
import { YOUTUBE_CHANNEL_URL } from './positioning';
import { VIDEO_CATEGORIES } from './video-categories';

/**
 * The /[lang]/videos/ page: the published films of content/videos/, by
 * category. The files stream from media.objectos.ai, which the CSP in
 * `public/_headers` allows as a media source.
 */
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

type VideoData = CollectionEntry<'videos'>['data'];
export type Film = { id: string } & Omit<VideoData, 'date' | 'duration' | 'poster' | 'video'> &
  Required<Pick<VideoData, 'date' | 'duration' | 'poster' | 'video'>>;

export interface FilmGroup {
  id: string;
  title: string;
  films: Film[];
}

/** `lead-form.zh-Hans` -> film `lead-form` in zh-Hans; `lead-form` -> in English. */
function splitId(id: string): { slug: string; locale: Locale } {
  const dot = id.lastIndexOf('.');
  const suffix = id.slice(dot + 1);
  return dot > 0 && (LOCALES as string[]).includes(suffix)
    ? { slug: id.slice(0, dot), locale: suffix as Locale }
    : { slug: id, locale: 'en' };
}

let loaded: Promise<Map<Locale, FilmGroup[]>> | undefined;

/** The films published in each language, by category, newest first. Read once per build. */
function published(): Promise<Map<Locale, FilmGroup[]>> {
  loaded ??= getCollection('videos', ({ data }) => data.status === 'published' && isLive(data)).then((entries) => {
    const groups = (language: Locale, text: (value: string) => string): FilmGroup[] =>
      VIDEO_CATEGORIES.map((category) => ({
        id: category.id,
        title: text(category[language === 'en' ? 'en' : 'zh-Hans']),
        films: entries
          .filter(({ id, data }) => splitId(id).locale === language && data.category === category.id)
          // The schema refuses a published film without these fields.
          .map(({ id, data }) => ({ ...data, id: splitId(id).slug, title: text(data.title), description: text(data.description) }) as Film)
          .sort((a, b) => b.date.getTime() - a.date.getTime() || a.id.localeCompare(b.id)),
      })).filter((group) => group.films.length > 0);
    return new Map<Locale, FilmGroup[]>([
      ['en', groups('en', (value) => value)],
      ['zh-Hans', groups('zh-Hans', (value) => value)],
      // Traditional Chinese readers get the Chinese films; the text is converted.
      ['zh-Hant', groups('zh-Hans', s2t)],
    ]);
  });
  return loaded;
}

export const filmGroups = async (locale: Locale): Promise<FilmGroup[]> => (await published()).get(locale) ?? [];

/** The locales with a published film. The rest have no page rather than an empty one. */
export const videoLocales = async (): Promise<Locale[]> =>
  [...(await published())].filter(([, groups]) => groups.length > 0).map(([locale]) => locale);

/** The nav's Videos link: this site's page where there is one, else the YouTube channel. */
export const videosLink = async (locale: Locale): Promise<{ href: string; external?: boolean }> =>
  (await videoLocales()).includes(locale)
    ? { href: videosPath(locale) }
    : { href: YOUTUBE_CHANNEL_URL, external: true };

/** 37 -> 0:37 */
export const clock = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
