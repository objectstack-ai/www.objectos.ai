import { phraseHtml } from '../../scripts/lib/cjk-phrases.mjs';
import type { Locale } from './i18n';

/**
 * A heading as HTML that breaks between its clauses first, so a clause that
 * fits a line stays whole. In zh and ja a clause ends at a comma or a full
 * stop, and one wider than the line breaks between phrases
 * (scripts/lib/cjk-phrases.mjs); elsewhere a clause is a sentence. `.clause`
 * is styled in Base.astro.
 */
export const clauseHtml = (text: string, locale: Locale): string =>
  text
    .split(/(?<=[，。？！])|(?<=[.?!])(?= )/)
    .map((part) => {
      const clause = part.trimStart();
      const space = part.length > clause.length ? ' ' : '';
      return `${space}<span class="clause">${phraseHtml(clause, locale)}</span>`;
    })
    .join('');
