import { s2t } from './zhconvert';
import type { Locale } from './i18n';

/**
 * The /[lang]/changelog/ page: ObjectStack's release history, read from the
 * per-release pages in objectstack-ai/objectstack `content/docs/releases/`.
 *
 * The releases are not authored here. `scripts/sync-changelog.mjs` reads them
 * from a local objectstack checkout and writes `changelog-data.ts`, which is
 * committed: the build reads that snapshot and never the network. Each
 * release carries the date its notes state (or none), up to four highlights
 * taken from its notes' own "Highlights" bullets or "New ..." headings, and
 * the URL of its full notes on objectstack.ai/docs. The script's header has
 * the rules.
 */
export interface ChangelogRelease {
  /** The page's own version, e.g. `18.3.0`; a v9-v16 page is its major's `.0.0`. */
  version: string;
  /**
   * The release date as the docs state it: `YYYY-MM-DD`, or `YYYY-MM` where
   * they give only a month. `null` when no docs page states one.
   */
  date: string | null;
  /** The docs page the date was read from, relative to the objectstack repo. */
  dateSource: string | null;
  /** In the notes' own words, inline code in backticks. English only. */
  highlights: string[];
  /** The full release notes on objectstack.ai. */
  url: string;
}

export interface ChangelogSnapshot {
  source: { repo: string; commit: string; commitDate: string };
  /** Newest first, in the order the release notes' navigation lists them. */
  releases: ChangelogRelease[];
}

export interface ChangelogCopy {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  /** Says the highlights are the notes' English text; empty in English. */
  languageNote: string;
  /** The snapshot line; `{date}` marks where the snapshot's date goes. */
  snapshot: string;
  fullNotes: string;
  undated: string;
  allNotes: string;
}

const en: ChangelogCopy = {
  title: 'Changelog · ObjectOS',
  description:
    'Every ObjectStack platform release, newest first: the date its release notes state, highlights in their own words, and a link to the full notes.',
  eyebrow: 'Release history',
  heading: 'Changelog',
  lead: 'ObjectStack is the runtime and Console every ObjectOS edition runs on, and all of its packages ship under one version number. Each release below shows the date its notes state and up to four highlights quoted from those notes; the full notes carry the breaking changes and the upgrade checklist.',
  languageNote: '',
  snapshot: 'Snapshot of the release notes as of {date}',
  fullNotes: 'Full release notes',
  undated: 'Date not stated in the notes',
  allNotes: 'All release notes',
};

const zhHans: ChangelogCopy = {
  title: '更新日志 · ObjectOS',
  description: 'ObjectStack 平台的每个版本，从新到旧：发布说明写明的日期、摘自原文的要点，以及完整说明的链接。',
  eyebrow: '发布历史',
  heading: '更新日志',
  lead: 'ObjectStack 是所有 ObjectOS 版本共同运行的运行时与控制台，它的全部包使用同一个版本号发布。下面每个版本列出其发布说明写明的日期，以及摘自该说明的最多四条要点；破坏性变更与升级清单见完整说明。',
  languageNote: '发布说明只有英文版，要点保留英文原文，未作翻译。',
  snapshot: '发布说明快照日期：{date}',
  fullNotes: '完整发布说明（英文）',
  undated: '发布说明未写明日期',
  allNotes: '全部发布说明（英文）',
};

const ja: ChangelogCopy = {
  title: '更新履歴 · ObjectOS',
  description: 'ObjectStack プラットフォームの全リリースを新しい順に。リリースノートに記された日付、原文から引いた要点、全文へのリンク。',
  eyebrow: 'リリースの履歴',
  heading: '更新履歴',
  lead: 'ObjectStack は、すべての ObjectOS エディションが動くランタイムと Console で、パッケージはすべて同じバージョン番号で公開されます。下の各リリースには、リリースノートに記された日付と、そこから引いた最大 4 つの要点を載せています。互換性のない変更とアップグレードの手順は、リリースノートの全文にあります。',
  languageNote: 'リリースノートは英語だけのため、要点は英語の原文のまま載せています。',
  snapshot: '{date} 時点のリリースノート',
  fullNotes: 'リリースノート全文（英語）',
  undated: 'リリースノートに日付の記載なし',
  allNotes: 'すべてのリリースノート（英語）',
};

const de: ChangelogCopy = {
  title: 'Änderungsprotokoll · ObjectOS',
  description: 'Alle Releases der ObjectStack-Plattform, das neueste zuerst: Datum laut Release Notes, Highlights im Originalwortlaut und ein Link zum vollständigen Text.',
  eyebrow: 'Release-Historie',
  heading: 'Änderungsprotokoll',
  lead: 'ObjectStack ist die Runtime mit Console, auf der jede ObjectOS-Edition läuft; alle Pakete erscheinen unter einer gemeinsamen Versionsnummer. Zu jedem Release stehen unten das Datum aus den Release Notes und bis zu vier daraus zitierte Highlights. Inkompatible Änderungen und die Checkliste für das Upgrade finden Sie in den vollständigen Release Notes.',
  languageNote: 'Die Release Notes gibt es nur auf Englisch; die Highlights stehen daher im englischen Original.',
  snapshot: 'Stand der Release Notes: {date}',
  fullNotes: 'Vollständige Release Notes (Englisch)',
  undated: 'In den Release Notes ohne Datum',
  allNotes: 'Alle Release Notes (Englisch)',
};

const es: ChangelogCopy = {
  title: 'Historial de cambios · ObjectOS',
  description: 'Todas las versiones de la plataforma ObjectStack, de la más nueva a la más antigua: la fecha de sus notas, lo más destacado en el texto original y un enlace a las notas completas.',
  eyebrow: 'Historial de versiones',
  heading: 'Historial de cambios',
  lead: 'ObjectStack es el runtime con la Console sobre el que funcionan todas las ediciones de ObjectOS, y todos sus paquetes se publican con el mismo número de versión. Cada versión muestra la fecha que indican sus notas y hasta cuatro puntos destacados citados de ellas; los cambios incompatibles y la lista de pasos para actualizar están en las notas completas.',
  languageNote: 'Las notas de versión solo existen en inglés, así que los puntos destacados se muestran en su texto original.',
  snapshot: 'Notas de versión a fecha de {date}',
  fullNotes: 'Notas de versión completas (en inglés)',
  undated: 'Las notas no indican fecha',
  allNotes: 'Todas las notas de versión (en inglés)',
};

const fr: ChangelogCopy = {
  title: 'Journal des versions · ObjectOS',
  description: 'Toutes les versions de la plateforme ObjectStack, de la plus récente à la plus ancienne : la date de leurs notes, les points forts dans le texte d’origine et un lien vers les notes complètes.',
  eyebrow: 'Historique des versions',
  heading: 'Journal des versions',
  lead: 'ObjectStack est le runtime, avec sa Console, sur lequel tournent toutes les éditions d’ObjectOS ; tous ses paquets paraissent sous un même numéro de version. Chaque version ci-dessous indique la date donnée par ses notes et jusqu’à quatre points forts cités de celles-ci ; les changements incompatibles et la liste de contrôle de mise à niveau figurent dans les notes complètes.',
  languageNote: 'Les notes de version n’existent qu’en anglais ; les points forts sont donc donnés dans le texte d’origine.',
  snapshot: 'Notes de version au {date}',
  fullNotes: 'Notes de version complètes (en anglais)',
  undated: 'Date non précisée dans les notes',
  allNotes: 'Toutes les notes de version (en anglais)',
};

const ko: ChangelogCopy = {
  title: '변경 기록 · ObjectOS',
  description: 'ObjectStack 플랫폼의 모든 릴리스를 최신순으로 보여 줍니다. 릴리스 노트에 적힌 날짜, 원문에서 뽑은 주요 내용, 전체 노트 링크.',
  eyebrow: '릴리스 이력',
  heading: '변경 기록',
  lead: 'ObjectStack은 모든 ObjectOS 에디션이 실행되는 런타임과 Console이며, 모든 패키지가 같은 버전 번호로 나옵니다. 아래 릴리스마다 릴리스 노트에 적힌 날짜와 거기서 인용한 주요 내용을 최대 네 가지 보여 줍니다. 호환되지 않는 변경과 업그레이드 점검 목록은 전체 노트에 있습니다.',
  languageNote: '릴리스 노트는 영어로만 제공되어 주요 내용은 영어 원문 그대로 실었습니다.',
  snapshot: '{date} 기준 릴리스 노트',
  fullNotes: '전체 릴리스 노트(영어)',
  undated: '노트에 날짜가 없음',
  allNotes: '모든 릴리스 노트(영어)',
};

const toHant = (copy: ChangelogCopy): ChangelogCopy =>
  Object.fromEntries(Object.entries(copy).map(([key, value]) => [key, s2t(value)])) as unknown as ChangelogCopy;

// Every locale has its own frame; the highlights stay in the notes' English,
// and `languageNote` says so.
export const changelogCopy: Record<Locale, ChangelogCopy> = {
  en,
  'zh-Hans': zhHans,
  'zh-Hant': toHant(zhHans),
  ja,
  de,
  es,
  fr,
  ko,
};

/** A highlight split into text and inline-code runs, at its backticks. */
export const codeRuns = (text: string): { code: boolean; text: string }[] =>
  text
    .split('`')
    .map((part, i) => ({ code: i % 2 === 1, text: part }))
    .filter((run) => run.text);

/** A docs date (`YYYY-MM-DD` or `YYYY-MM`) for display in the page's locale. */
export const formatReleaseDate = (locale: Locale, date: string): string =>
  new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'short',
    ...(date.length > 7 ? { day: 'numeric' } : {}),
    timeZone: 'UTC',
  }).format(new Date(`${date.length > 7 ? date : `${date}-01`}T00:00:00Z`));
