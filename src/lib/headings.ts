import { phraseHtml } from '../../scripts/lib/cjk-phrases.mjs';
import type { Locale } from './i18n';

/**
 * A heading as HTML. In zh and ja it breaks after a comma first, then between
 * phrases (scripts/lib/cjk-phrases.mjs), so a clause that fits a line stays
 * whole. `.clause` is styled in Base.astro.
 */
export const clauseHtml = (text: string, locale: Locale): string =>
  text
    .split(/(?<=[，。？！])/)
    .map((clause) => `<span class="clause">${phraseHtml(clause, locale)}</span>`)
    .join('');
