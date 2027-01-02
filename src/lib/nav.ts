import type { ImageMetadata } from 'astro';
import { getCapabilityPage, marketingPagePath } from '../content-pages/registry';
import { glossaryIndexPath } from '../glossary/registry';
import { clusterPath } from './clusters';
import { filmCopy, introduced, type IntroducedFilm } from './film-copy';
import { blogPath, changelogPath, roadmapPath, securityPath, type Locale } from './i18n';
import { navCopy, type NavEntryId, type NavPlainId } from './nav-copy';
import { GITHUB_REPO_URL, OBJECTSTACK_URL } from './positioning';
import { clock, filmPath, filmsIn, videosLink } from './videos';

/**
 * The main menu: one model for the desktop panels, the phone sheet and the
 * footer, so that they cannot drift apart. The words are in `nav-copy.ts`.
 *
 * A menu holds two columns of entries, each with a line on what the reader
 * gets; a card with a film; and a row of further pages named without a line.
 * `footer` lists the pages that have no place in the menu: each keeps its URL
 * and is found in the footer column of the menu it belongs to.
 */
export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
  active: boolean;
}
export interface NavEntry extends NavLink {
  line: string;
}
export interface NavCard {
  href: string;
  external?: boolean;
  title: string;
  line: string;
  cover: ImageMetadata;
  /** The film's length, "1:30"; none on a card that does not open a film. */
  length?: string;
}
export interface NavMenu {
  id: string;
  label: string;
  active: boolean;
  columns: { head: string; entries: NavEntry[] }[];
  card?: NavCard;
  more: NavLink[];
  footer: NavLink[];
}

const DOCS_URL = 'https://docs.objectos.ai';
const HOTCRM_SITE = 'https://hotcrm.com/';

export async function navMenus(locale: Locale, pathname: string): Promise<NavMenu[]> {
  const copy = navCopy[locale];
  const page = (slug: string) => marketingPagePath(locale, slug);
  const useCases = page('use-cases');
  const videos = await videosLink(locale);
  const films = await filmsIn(locale);

  // A page's section is active below it too: a post under the blog, a term
  // under the glossary. A link to a section of a page (#sales) never is: the
  // address the server sees does not say which section the reader is at.
  const isActive = (href: string, below: boolean) => pathname === href || (below && pathname.startsWith(href));
  const link = (label: string, href: string, below = false): NavLink => ({
    label,
    href,
    external: /^https:/.test(href) || undefined,
    active: isActive(href, below),
  });
  const entry = (id: NavEntryId, href: string, below = false): NavEntry => {
    const [label, line] = copy.entries[id];
    return { ...link(label, href, below), line };
  };
  const plain = (id: NavPlainId, href: string) => link(copy.plain[id], href);
  // Written in some languages only, and listed only there.
  const written = (id: NavEntryId, slug: string) => (getCapabilityPage(locale, slug) ? [entry(id, page(slug))] : []);

  // The first of these films that this language has.
  const filmCard = (...slugs: IntroducedFilm[]): NavCard | undefined => {
    const [film] = introduced(films, slugs);
    if (!film) return undefined;
    const [title, line] = filmCopy[locale][film.slug];
    return { href: filmPath(locale, film.slug), title, line, cover: film.cover, length: film.duration > 0 ? clock(film.duration) : undefined };
  };
  const hotcrm = films.find(({ slug }) => slug === 'hotcrm-overview');

  const menus: Omit<NavMenu, 'active'>[] = [
    {
      id: 'product',
      label: copy.product,
      columns: [
        {
          head: copy.heads.build,
          entries: [
            entry('ai', page('ai')),
            entry('automation', page('automation')),
            entry('analytics', page('analytics')),
            entry('connect', page('connect-existing-systems')),
          ],
        },
        {
          head: copy.heads.govern,
          entries: [
            entry('permissions', page('permissions')),
            ...written('customization', 'customization'),
            ...written('deployment', 'deployment'),
          ],
        },
      ],
      card: filmCard('objectos-overview'),
      more: [
        plain('platform', page('platform')),
        plain('tour', page('product-tour')),
        plain('security', securityPath(locale)),
      ],
      footer: [
        plain('dataModeling', page('data-modeling')),
        plain('appUi', page('app-ui')),
        plain('trustCenter', page('trust-center')),
        plain('freeEdition', page('free-enterprise-features')),
      ],
    },
    {
      id: 'solutions',
      label: copy.solutions,
      columns: [
        {
          head: copy.heads.team,
          entries: [
            entry('sales', `${useCases}#sales`),
            entry('service', `${useCases}#service`),
            entry('finance', `${useCases}#finance-procurement`),
            entry('hr', `${useCases}#hr`),
          ],
        },
        {
          head: copy.heads.goal,
          entries: [
            entry('modernize', clusterPath(locale, 'legacy-system-modernization')),
            entry('selfHosted', clusterPath(locale, 'self-hosted-ai')),
            entry('manufacturing', clusterPath(locale, 'manufacturing-ai')),
            entry('adoption', page('enterprise-ai-adoption')),
          ],
        },
      ],
      card: hotcrm && { href: HOTCRM_SITE, external: true, title: copy.hotcrm[0], line: copy.hotcrm[1], cover: hotcrm.cover },
      more: [
        plain('templates', page('templates')),
        plain('crm', clusterPath(locale, 'crm-case-management-ai')),
      ],
      footer: [plain('stories', page('customer-stories'))],
    },
    {
      id: 'developers',
      label: copy.developers,
      columns: [
        {
          head: copy.heads.start,
          entries: [entry('agent', page('agent-developer')), entry('mcp', page('mcp')), entry('docs', DOCS_URL)],
        },
        {
          head: copy.heads.open,
          entries: [entry('objectstack', OBJECTSTACK_URL), entry('github', GITHUB_REPO_URL), entry('ontology', page('ontology'))],
        },
      ],
      card: filmCard('claude-code-tutorial', 'objectstack-overview', 'ai-build-app'),
      more: [plain('compare', page('compare'))],
      footer: [
        plain('aiNative', clusterPath(locale, 'ai-native-app-platform')),
        plain('fde', page('forward-deployed-engineers')),
        plain('community', `${GITHUB_REPO_URL}/discussions`),
      ],
    },
    {
      id: 'resources',
      label: copy.resources,
      columns: [
        {
          head: copy.heads.watch,
          entries: [entry('videos', videos.href, true), entry('blog', blogPath(locale), true)],
        },
        {
          head: copy.heads.lookUp,
          entries: [
            entry('changelog', changelogPath(locale)),
            entry('roadmap', roadmapPath(locale)),
            entry('glossary', glossaryIndexPath(locale), true),
          ],
        },
      ],
      card: filmCard('enterprise-overview', 'story-projects'),
      more: [],
      footer: [],
    },
  ];

  return menus.map((menu) => ({
    ...menu,
    active:
      (menu.id === 'solutions' && pathname === useCases) ||
      [...menu.columns.flatMap(({ entries }) => entries), ...menu.more, ...menu.footer].some(({ active }) => active),
  }));
}
