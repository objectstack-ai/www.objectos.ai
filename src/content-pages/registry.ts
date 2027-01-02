import { LOCALES, type Locale } from '../lib/i18n';
import { s2t } from '../lib/zhconvert';
import {
  isCapabilityPage,
  isContactPage,
  type CapabilityPage,
  type ContactPage,
  type MarketingPage,
  type RegisteredPage,
} from './types';

const PAGE_ORDER = [
  'ontology',
  'product-tour',
  'platform',
  'compare',
  'free-enterprise-features',
  'ai',
  'mcp',
  'permissions',
  'deployment',
  'customization',
  'data-modeling',
  'connect-existing-systems',
  'app-ui',
  'automation',
  'approvals',
  'analytics',
  'trust-center',
  'templates',
  'agent-developer',
  'forward-deployed-engineers',
  'customer-stories',
  'use-cases',
  'enterprise-ai-adoption',
];

const FALLBACK_LOCALE: Locale = 'en';
const localeSet = new Set<string>(LOCALES);
const pageModules = import.meta.glob<RegisteredPage>('../../content/pages/*/*.ts', {
  eager: true,
  import: 'default',
});

const orderOf = (slug: string): number => {
  const index = PAGE_ORDER.indexOf(slug);
  return index === -1 ? PAGE_ORDER.length : index;
};

const RAW_PAGES_BY_LOCALE = Object.entries(pageModules).reduce<
  Partial<Record<Locale, RegisteredPage[]>>
>((pagesByLocale, [modulePath, page]) => {
  const match = modulePath.match(/content\/pages\/([^/]+)\/([^/]+)\.ts$/);
  if (!match) return pagesByLocale;
  const [, locale, fileSlug] = match;
  if (!localeSet.has(locale) || fileSlug !== page.slug) return pagesByLocale;
  const pages = pagesByLocale[locale as Locale] ?? [];
  pages.push(page);
  pages.sort((a, b) => orderOf(a.slug) - orderOf(b.slug) || a.slug.localeCompare(b.slug));
  pagesByLocale[locale as Locale] = pages;
  return pagesByLocale;
}, {});

// Traditional-Chinese marketing content is derived from Simplified (s2t),
// never hand-kept — though a hand-written zh-Hant file, if ever added,
// takes precedence over the derived copy.
const deepS2t = <T,>(value: T): T => {
  if (typeof value === 'string') return s2t(value) as unknown as T;
  if (Array.isArray(value)) return value.map(deepS2t) as unknown as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, entry]) => [key, deepS2t(entry)])
    ) as unknown as T;
  }
  return value;
};

{
  const hansPages = RAW_PAGES_BY_LOCALE['zh-Hans'] ?? [];
  const hantPages = RAW_PAGES_BY_LOCALE['zh-Hant'] ?? [];
  const hantSlugs = new Set(hantPages.map((page) => page.slug));
  const derived = hansPages.filter((page) => !hantSlugs.has(page.slug)).map((page) => deepS2t(page));
  if (derived.length > 0) {
    RAW_PAGES_BY_LOCALE['zh-Hant'] = [...hantPages, ...derived].sort(
      (a, b) => orderOf(a.slug) - orderOf(b.slug) || a.slug.localeCompare(b.slug)
    );
  }
}

const fallbackPages = RAW_PAGES_BY_LOCALE[FALLBACK_LOCALE] ?? [];

const pageMapForLocale = (locale: Locale): Map<string, RegisteredPage> =>
  new Map((RAW_PAGES_BY_LOCALE[locale] ?? []).map((page) => [page.slug, page]));

const localizedPage = (locale: Locale, slug: string): RegisteredPage | undefined =>
  RAW_PAGES_BY_LOCALE[locale]?.find((page) => page.slug === slug);

/** A page of any kind in this locale, else its English source. */
const resolvedPage = (locale: Locale, slug: string): RegisteredPage | undefined =>
  localizedPage(locale, slug) ?? localizedPage(FALLBACK_LOCALE, slug);

/** A page about the product, in either of its two shapes: everything but /contact/. */
export type ProductPage = MarketingPage | CapabilityPage;

const isProductPage = (page: RegisteredPage): page is ProductPage => !isContactPage(page);

/**
 * The product pages a locale builds, in `PAGE_ORDER`: its own, else English. The
 * contact page is not one of them: it has its own shape and is fetched with
 * `getContactPage`, so it never lands in a "next pages" list, the template
 * lookup or llms.txt's product map.
 */
export const getProductPages = (locale: Locale): readonly ProductPage[] => {
  const localizedPages = pageMapForLocale(locale);
  const mergedPages = fallbackPages.map((page) => localizedPages.get(page.slug) ?? page);
  const fallbackSlugs = new Set(fallbackPages.map((page) => page.slug));
  const localizedOnlyPages = (RAW_PAGES_BY_LOCALE[locale] ?? []).filter(
    (page) => !fallbackSlugs.has(page.slug)
  );
  return [...mergedPages, ...localizedOnlyPages]
    .filter(isProductPage)
    .sort((a, b) => orderOf(a.slug) - orderOf(b.slug) || a.slug.localeCompare(b.slug));
};

export const getProductPage = (locale: Locale, slug: string): ProductPage | undefined => {
  const page = resolvedPage(locale, slug);
  return page && isProductPage(page) ? page : undefined;
};

export const getMarketingPage = (locale: Locale, slug: string): MarketingPage | undefined => {
  const page = getProductPage(locale, slug);
  return page && !isCapabilityPage(page) ? page : undefined;
};

/**
 * The menu and the footer list a capability page by its own name, so only one
 * written in this locale counts: a reader of German gets no English label.
 */
export const getCapabilityPage = (locale: Locale, slug: string): CapabilityPage | undefined => {
  const page = localizedPage(locale, slug);
  return page && isCapabilityPage(page) ? page : undefined;
};

/** The /contact/ page in this locale, else the English one (#397). */
export const getContactPage = (locale: Locale): ContactPage | undefined => {
  const page = resolvedPage(locale, 'contact');
  return page && isContactPage(page) ? page : undefined;
};

export const getMarketingPageSourceLocale = (
  locale: Locale,
  slug: string
): Locale | undefined =>
  localizedPage(locale, slug)
    ? locale
    : localizedPage(FALLBACK_LOCALE, slug)
      ? FALLBACK_LOCALE
      : undefined;

export const marketingPagePath = (locale: Locale, slug: string): string =>
  `/${locale}/${slug}/`;

/**
 * hreflang targets for a page — real equivalents only, never fallback pages.
 *
 * Filters on `localizedPage`, not `resolvedPage`: the latter falls back to
 * English, so every locale would pass for any slug authored in English and the
 * page would advertise `hreflang` for the very URLs this same code path marks
 * `noindex, nofollow` and canonicalizes back to the source locale. An hreflang
 * annotation claims the target is a real, indexable equivalent; pointing one at
 * a noindexed URL contradicts that. Derived zh-Hant counts as authored — the
 * s2t pages are injected into `RAW_PAGES_BY_LOCALE` above, so `localizedPage`
 * finds them. Same rule as `glossaryTermAlternates`.
 */
export const marketingPageAlternates = (
  slug: string
): Partial<Record<Locale, string>> =>
  Object.fromEntries(
    LOCALES.filter((locale) => Boolean(localizedPage(locale, slug))).map((locale) => [
      locale,
      marketingPagePath(locale, slug),
    ])
  );

/**
 * Language-switcher targets — a different question from `hreflang`.
 *
 * The switcher should offer the reader the same page in the locale they pick,
 * including the locales that render fallback content: those URLs are really
 * built (`getStaticPaths` emits them from `getProductPages` and
 * `getContactPage`), they read fine,
 * and they are the page the reader asked for. Sending them to the locale home
 * instead loses their place. So this filters on `resolvedPage`, which
 * resolves through the English fallback — deliberately the opposite of
 * `marketingPageAlternates` above, which must name authored locales only
 * because an hreflang annotation claims the target is indexable.
 */
export const marketingPageNavTargets = (
  slug: string
): Partial<Record<Locale, string>> =>
  Object.fromEntries(
    LOCALES.filter((locale) => Boolean(resolvedPage(locale, slug))).map((locale) => [
      locale,
      marketingPagePath(locale, slug),
    ])
  );
