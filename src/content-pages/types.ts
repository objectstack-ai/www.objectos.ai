export interface MarketingPageMetric {
  value: string;
  label: string;
}

export interface MarketingPageAction {
  label: string;
  href: string;
}

/**
 * How far a /use-cases/ scenario is from running (#370), a closed set:
 * - `today`: it works on the shipped platform, shown by its linked template
 *   or post;
 * - `integration`: it needs a connection to a system the reader runs (e-mail,
 *   chat, OCR, ERP, quality, IAM, analytics…);
 * - `rule`: the business rule it applies has to be written down first.
 * The tier comes from evidence, never optimism: in doubt, the more
 * conservative one. `MarketingEvidencePage.astro` fails `astro build` on a
 * scenario whose value is missing or not in this list.
 */
export const SCENARIO_READINESS = ['today', 'integration', 'rule'] as const;
export type ScenarioReadiness = (typeof SCENARIO_READINESS)[number];

/**
 * A scenario card on /use-cases/: the item's `body` is the "today" line, and
 * these two lines finish the shape "today → with AI → what a person approves,
 * and how permissions and audit hold". Every card is a summary of one existing
 * scenario post, never a new claim; the links are checked at build time
 * (MarketingEvidencePage.astro): the post must exist, the template must be a
 * catalog entry on /templates/, the guide must be a cluster.
 */
export interface MarketingPageScenario {
  /** Blog post slug the card summarizes; linked in the reader's locale. */
  post: string;
  /** Template name in the /templates/ catalog, where the scenario has one. */
  template?: string;
  /** Cluster slug of a pillar guide that goes deeper, where one exists. */
  guide?: string;
  /** How far the scenario is from running; one of `SCENARIO_READINESS`. */
  readiness: ScenarioReadiness;
  withAi: string;
  approves: string;
}

export interface MarketingPageItem {
  title: string;
  body: string;
  meta?: string;
  /** Optional link target; written as /en/<slug>/ and localized at render time. */
  href?: string;
  /** Optional anchor id, for items other pages link to (the template catalog). */
  id?: string;
  scenario?: MarketingPageScenario;
}

export interface MarketingPageSection {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  items: MarketingPageItem[];
  /**
   * `in-development` marks a section of capabilities that are not in the
   * current release (pre-announcing ruling of 2026-11-14, recorded on #267):
   * they sit in their own visibly separate section, never mixed into shipped
   * prose, with no dates and no "no schedule" wording. The section renders
   * dashed cards with the item label in the status colour. Absent, the section
   * describes what ships.
   */
  status?: 'in-development';
}

export interface MarketingPageTable {
  /**
   * Heading over the table. Absent, the shared "decision surface" heading in
   * `ui.ts` renders; a page whose table is not a decision surface (the
   * side-by-side comparison on /compare/) names its own.
   */
  eyebrow?: string;
  title?: string;
  columns: [string, string, string];
  rows: [string, string, string][];
}

export interface MarketingPageArtifact {
  eyebrow: string;
  title: string;
  body: string;
  code?: string;
  steps?: string[];
}

export interface MarketingPage {
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  heroTitle: string;
  lead: string;
  primary: MarketingPageAction;
  secondary: MarketingPageAction;
  metrics: MarketingPageMetric[];
  artifact: MarketingPageArtifact;
  sections: MarketingPageSection[];
  table?: MarketingPageTable;
  checklistTitle?: string;
  checklist?: string[];
  faqs: { question: string; answer: string }[];
}

/**
 * One address on /contact/ (#397): the purpose, one plain sentence on when to
 * use it, and the mailbox. `email` is always one of the constants in
 * `src/lib/contact.ts`, never typed into the content file, so the page cannot
 * name an address the rest of the site does not.
 */
export interface ContactPageGroup {
  id: string;
  title: string;
  body: string;
  email: string;
  /** Further reading for this purpose; `/en/<route>/` is localized at render time. */
  links?: MarketingPageAction[];
}

/**
 * The /contact/ page (#397). It lives in the marketing tree — same registry,
 * same locale fallback, hreflang, canonical and sitemap rules as the evidence
 * pages — but it is a short page of its own shape, so `kind` tells the two
 * apart: `getProductPages` leaves it out, `getContactPage` returns this
 * one. The company name and mailing address are not content: the page quotes
 * them from `src/lib/legal.ts`; only their labels are here.
 */
export interface ContactPage {
  kind: 'contact';
  slug: 'contact';
  navLabel: string;
  title: string;
  description: string;
  eyebrow: string;
  heroTitle: string;
  lead: string;
  groups: ContactPageGroup[];
  company: { title: string; nameLabel: string; addressLabel: string };
}

/**
 * A picture on a capability page: a file of `src/assets/capabilities/`, named
 * `<page>/<file>` without its extension. An unknown name fails `astro build`.
 */
export interface CapabilityShot {
  image: string;
  alt: string;
  /** Who is looking or what this shows, printed over the picture. */
  caption?: string;
  /** The answer the caption is about, in large type above it. */
  captionTitle?: string;
  /**
   * What a phone shows of a picture that stands alone. By default its left two
   * thirds, enlarged to be readable; `right` when the point is on the right,
   * `whole` for a small picture that says little when cut.
   */
  phone?: 'right' | 'whole';
}

export interface CapabilityPoint {
  title: string;
  body: string;
}

export interface CapabilityStep extends CapabilityPoint {
  /** Optional anchor id, for steps other pages link to. */
  id?: string;
  /** Where the reader gets this, when it is not in every edition. */
  note?: string;
  shots?: CapabilityShot[];
  /** In place of pictures, for what has no screen: what is where, or what happens in order. */
  points?: { ordered?: boolean; items: CapabilityPoint[] };
}

/**
 * How it works, drawn in HTML so that it reads on a phone and translates:
 * - `gate`: several ways in, one check, several outcomes;
 * - `path`: what happens in order, left to right;
 * - `table`: who offers what, and from which plan. Every row but ours links the
 *   page its cells were read from, and `foot` carries the day they were checked.
 */
export interface CapabilityTableRow {
  name: string;
  href?: string;
  ours?: boolean;
  cells: { text: string; free?: boolean }[];
}
export type CapabilityDiagram =
  | { kind: 'table'; title: string; columns: string[]; rows: CapabilityTableRow[]; foot: string }
  | { kind: 'gate'; title: string; from: CapabilityPoint[]; gate: CapabilityPoint; to: CapabilityPoint[]; foot?: string }
  | { kind: 'path'; title: string; stops: CapabilityPoint[]; foot?: string };

/**
 * A capability page: what a buyer can do with one part of the platform, told
 * by the outcome and shown on the real product. It replaces an evidence page of
 * the same slug in the locales that have one (`kind` tells them apart), so the
 * URL stays; a slug with no English file is built only in the locales that
 * have it. No code and no documentation link above the closing section.
 */
export interface CapabilityPage {
  kind: 'capability';
  slug: string;
  navLabel: string;
  title: string;
  description: string;
  heroTitle: string;
  lead: string;
  /** The question both people in the hero asked, over their two pictures. */
  question?: string;
  /** Empty on a page that opens with its table. */
  hero: CapabilityShot[];
  concerns?: { title: string; items: CapabilityPoint[] };
  diagram: CapabilityDiagram;
  steps: CapabilityStep[];
  /** A film of content/videos/; left out while that film is not live. */
  film?: { slug: string; heroLabel: string; title: string; body: string };
  more: { title: string; items: CapabilityPoint[] };
  faqs: { question: string; answer: string }[];
  closing: { title: string; body: string; secondary: MarketingPageAction };
}

/** Everything a `content/pages/<locale>/<slug>.ts` module may export. */
export type RegisteredPage = MarketingPage | CapabilityPage | ContactPage;

export const isContactPage = (page: RegisteredPage): page is ContactPage =>
  'kind' in page && page.kind === 'contact';

export const isCapabilityPage = (page: RegisteredPage): page is CapabilityPage =>
  'kind' in page && page.kind === 'capability';
