import { blogPath, homePath, LANG_NATIVE, LOCALES, ui, type Locale } from './i18n';

export interface LanguageOption {
  locale: Locale;
  name: string;
  href: string;
  /** No translation in this language: the link opens its blog instead. */
  unavailable: boolean;
  note?: string;
}

/**
 * Where a language switcher sends the reader. A blog page that names its
 * per-locale equivalents but has none in some locale (an article not
 * translated into it) sends the reader to that locale's blog, not its home
 * page, and marks the option unavailable. Every other page type either names
 * all eight locales (its fallback design) or names none (the 404s), and falls
 * back to the home page.
 */
export function languageOptions(locale: Locale, targets: Partial<Record<Locale, string>>, inBlog: boolean): LanguageOption[] {
  const named = Object.keys(targets).length > 0;
  return LOCALES.map((option) => {
    const href = targets[option];
    const unavailable = !href && inBlog && named && option !== locale;
    return {
      locale: option,
      name: LANG_NATIVE[option],
      href: href ?? (unavailable ? blogPath(option) : homePath(option)),
      unavailable,
      note: unavailable ? ui[locale].siteNav.langUnavailable(LANG_NATIVE[option]) : undefined,
    };
  });
}
