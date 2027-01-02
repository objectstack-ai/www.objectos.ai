import { s2t } from './zhconvert';
import type { Locale } from './i18n';
import roadmapData from './roadmap-data.json';

/**
 * The /[lang]/roadmap/ page: the ObjectOS Enterprise roadmap, in the wording
 * the maintainer approved for publication.
 *
 * The roadmap is not authored here. Its single source is `ROADMAP.md` in the
 * private objectstack-ai/cloud repository; only rows the maintainer marks
 * External = yes may appear on a public surface, and only in their External
 * wording (cloud#3835 item 4, cloud#3887). The site never reads that
 * repository: `scripts/roadmap-export.mjs` there writes `roadmap-data.json`,
 * and the file is committed here unchanged, so the build reads a snapshot and
 * never the network. To change the page, change the table in cloud, re-run the
 * export into this file, and land it in a PR. ⛔ Do not edit
 * `roadmap-data.json` by hand: the next export overwrites it, and a hand edit
 * is wording the maintainer never approved.
 *
 * Each item has a bucket (now = shipped, next = in development, later =
 * planned), the table's tier, and its wording in English and Simplified
 * Chinese. The page does not show the tier: tiers 1 and 2 are quarters, and a
 * quarter on a public page reads as a date promise the roadmap does not make.
 * Traditional Chinese is derived from the Simplified wording with `s2t`, like
 * every other zh-Hant string on the site.
 */
export type RoadmapBucket = 'now' | 'next' | 'later';

export const ROADMAP_BUCKETS: readonly RoadmapBucket[] = ['now', 'next', 'later'];

/** The page languages whose item wording is translated in this file, not in the export. */
type TranslatedLocale = Exclude<Locale, 'en' | 'zh-Hans' | 'zh-Hant'>;

export interface RoadmapItem {
  bucket: RoadmapBucket;
  tier: number | null;
  wording: { en: string; 'zh-Hans': string };
}

export interface RoadmapSnapshot {
  schema: 1;
  items: RoadmapItem[];
}

/**
 * The committed export, checked when the module loads: a file of another
 * schema, an unknown bucket or an empty wording fails the build instead of
 * rendering a wrong page. The export already refuses these; this guards a
 * hand edit or a future schema the page does not know.
 */
function checked(data: unknown): RoadmapSnapshot {
  const fail = (why: string): never => {
    throw new Error(`src/lib/roadmap-data.json: ${why} (re-run the export in objectstack-ai/cloud)`);
  };
  const snapshot = data as Partial<RoadmapSnapshot>;
  if (snapshot?.schema !== 1) fail(`schema ${JSON.stringify(snapshot?.schema)} is not 1`);
  if (!Array.isArray(snapshot.items)) fail('items is not an array');
  snapshot.items!.forEach((item, i) => {
    const keys = Object.keys(item ?? {}).sort().join(',');
    if (keys !== 'bucket,tier,wording') fail(`item ${i} has keys ${keys}, not bucket, tier, wording`);
    if (!ROADMAP_BUCKETS.includes(item.bucket)) fail(`item ${i} has bucket ${JSON.stringify(item.bucket)}`);
    if (item.tier !== null && !Number.isInteger(item.tier)) fail(`item ${i} has tier ${JSON.stringify(item.tier)}`);
    const wordingKeys = Object.keys(item.wording ?? {}).sort().join(',');
    if (wordingKeys !== 'en,zh-Hans') fail(`item ${i} wording has keys ${wordingKeys}, not en, zh-Hans`);
    if (!item.wording.en.trim() || !item.wording['zh-Hans'].trim()) fail(`item ${i} has an empty wording`);
  });
  return snapshot as RoadmapSnapshot;
}

export const roadmapSnapshot: RoadmapSnapshot = checked(roadmapData);

export interface RoadmapBucketCopy {
  heading: string;
  /** What the bucket means for a reader: whether its items can be used today. */
  note: string;
  /** A short status shown on each item of the bucket. */
  status: string;
}

export interface RoadmapCopy {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
  buckets: Record<RoadmapBucket, RoadmapBucketCopy>;
  /** The whole roadmap has no published item. */
  empty: string;
  /** One bucket has no published item. */
  bucketEmpty: string;
}

const en: RoadmapCopy = {
  title: 'Roadmap · ObjectOS Enterprise',
  description:
    'The ObjectOS Enterprise roadmap: what ships now, what is in development next, and what is planned later, in the wording approved for publication.',
  eyebrow: 'ObjectOS Enterprise',
  heading: 'Roadmap',
  lead: 'Now is what ships today. Next is in development: at most a preview of it is available. Later is planned. An item appears here only once its wording is approved for publication, and nothing under Next or Later is promised until it ships.',
  buckets: {
    now: {
      heading: 'Now',
      note: 'Shipped and available. A preview is labelled as one.',
      status: 'Available',
    },
    next: {
      heading: 'Next',
      note: 'In development. At most a preview is available, and nothing is promised until it ships.',
      status: 'In development',
    },
    later: {
      heading: 'Later',
      note: 'Planned. Not available, and not promised until it ships.',
      status: 'Planned',
    },
  },
  empty: 'Nothing is on the public roadmap yet.',
  bucketEmpty: 'Nothing published here yet.',
};

const zhHans: RoadmapCopy = {
  title: '路线图 · ObjectOS 企业版',
  description: 'ObjectOS 企业版（私有部署）路线图：现在已经提供什么、接下来在开发什么、以后计划做什么，只用批准对外发布的说法。',
  eyebrow: 'ObjectOS 企业版',
  heading: '路线图',
  lead: '「现在」是已经交付的能力；「接下来」正在开发，最多提供预览；「以后」是计划中的工作。条目的说法经批准对外发布后才会出现在这里；「接下来」和「以后」中的条目在交付前都不构成承诺。',
  buckets: {
    now: {
      heading: '现在',
      note: '已交付，可以使用。预览功能标有「预览」。',
      status: '已提供',
    },
    next: {
      heading: '接下来',
      note: '开发中，最多提供预览，交付前不承诺。',
      status: '开发中',
    },
    later: {
      heading: '以后',
      note: '计划中，尚不可用，交付前不承诺。',
      status: '计划中',
    },
  },
  empty: '公开路线图暂无条目。',
  bucketEmpty: '暂无公开条目。',
};

const ja: RoadmapCopy = {
  title: 'ロードマップ · ObjectOS Enterprise',
  description: 'ObjectOS Enterprise のロードマップ。いま使えるもの、開発中のもの、今後の計画を、公開が承認された内容だけで示します。',
  eyebrow: 'ObjectOS Enterprise',
  heading: 'ロードマップ',
  lead: '「現在」はいま提供しているもの、「次」は開発中で、使えるとしてもプレビューまでのもの、「今後」は計画しているものです。項目は、公開が承認されてからここに載ります。「次」と「今後」の内容は、提供を始めるまで約束するものではありません。',
  buckets: {
    now: {
      heading: '現在',
      note: '提供中で、使えます。プレビューの機能には「プレビュー」と書いています。',
      status: '提供中',
    },
    next: {
      heading: '次',
      note: '開発中です。使えるとしてもプレビューまでで、提供を始めるまで約束するものではありません。',
      status: '開発中',
    },
    later: {
      heading: '今後',
      note: '計画中です。まだ使えず、提供を始めるまで約束するものではありません。',
      status: '計画中',
    },
  },
  empty: '公開しているロードマップの項目はまだありません。',
  bucketEmpty: '公開している項目はまだありません。',
};

const de: RoadmapCopy = {
  title: 'Roadmap · ObjectOS Enterprise',
  description: 'Die Roadmap von ObjectOS Enterprise: was heute verfügbar ist, was gerade entwickelt wird und was geplant ist, nur mit zur Veröffentlichung freigegebenen Punkten.',
  eyebrow: 'ObjectOS Enterprise',
  heading: 'Roadmap',
  lead: '„Jetzt“ ist heute verfügbar. „Als Nächstes“ ist in Entwicklung und höchstens als Vorschau verfügbar. „Später“ ist geplant. Ein Punkt erscheint hier erst, wenn er zur Veröffentlichung freigegeben ist, und nichts unter „Als Nächstes“ oder „Später“ ist zugesagt, bevor es ausgeliefert wird.',
  buckets: {
    now: {
      heading: 'Jetzt',
      note: 'Ausgeliefert und verfügbar. Eine Vorschau ist als solche gekennzeichnet.',
      status: 'Verfügbar',
    },
    next: {
      heading: 'Als Nächstes',
      note: 'In Entwicklung. Höchstens als Vorschau verfügbar und bis zur Auslieferung nicht zugesagt.',
      status: 'In Entwicklung',
    },
    later: {
      heading: 'Später',
      note: 'Geplant. Nicht verfügbar und bis zur Auslieferung nicht zugesagt.',
      status: 'Geplant',
    },
  },
  empty: 'Auf der öffentlichen Roadmap steht noch nichts.',
  bucketEmpty: 'Hier ist noch nichts veröffentlicht.',
};

const es: RoadmapCopy = {
  title: 'Hoja de ruta · ObjectOS Enterprise',
  description: 'La hoja de ruta de ObjectOS Enterprise: qué está disponible hoy, qué se está desarrollando y qué está previsto, solo con puntos aprobados para su publicación.',
  eyebrow: 'ObjectOS Enterprise',
  heading: 'Hoja de ruta',
  lead: '«Ahora» es lo que ya se ofrece. «Siguiente» está en desarrollo y, como mucho, disponible en vista previa. «Más adelante» está previsto. Un punto aparece aquí solo cuando se aprueba su publicación, y nada de «Siguiente» o «Más adelante» es un compromiso hasta que se entrega.',
  buckets: {
    now: {
      heading: 'Ahora',
      note: 'Entregado y disponible. Las vistas previas se indican como tales.',
      status: 'Disponible',
    },
    next: {
      heading: 'Siguiente',
      note: 'En desarrollo. Como mucho hay una vista previa, y no es un compromiso hasta que se entregue.',
      status: 'En desarrollo',
    },
    later: {
      heading: 'Más adelante',
      note: 'Previsto. No está disponible ni es un compromiso hasta que se entregue.',
      status: 'Previsto',
    },
  },
  empty: 'Todavía no hay nada en la hoja de ruta pública.',
  bucketEmpty: 'Todavía no hay nada publicado aquí.',
};

const fr: RoadmapCopy = {
  title: 'Feuille de route · ObjectOS Enterprise',
  description: 'La feuille de route d’ObjectOS Enterprise : ce qui est disponible aujourd’hui, ce qui est en développement et ce qui est prévu, avec les seuls points approuvés pour publication.',
  eyebrow: 'ObjectOS Enterprise',
  heading: 'Feuille de route',
  lead: '« Maintenant » est disponible aujourd’hui. « Ensuite » est en développement et disponible tout au plus en préversion. « Plus tard » est prévu. Un point n’apparaît ici qu’une fois sa publication approuvée, et rien sous « Ensuite » ou « Plus tard » n’est promis avant sa livraison.',
  buckets: {
    now: {
      heading: 'Maintenant',
      note: 'Livré et disponible. Une préversion est indiquée comme telle.',
      status: 'Disponible',
    },
    next: {
      heading: 'Ensuite',
      note: 'En développement. Disponible tout au plus en préversion, et non promis avant sa livraison.',
      status: 'En développement',
    },
    later: {
      heading: 'Plus tard',
      note: 'Prévu. Pas disponible, ni promis avant sa livraison.',
      status: 'Prévu',
    },
  },
  empty: 'La feuille de route publique est encore vide.',
  bucketEmpty: 'Rien n’est encore publié ici.',
};

const ko: RoadmapCopy = {
  title: '로드맵 · ObjectOS Enterprise',
  description: 'ObjectOS Enterprise 로드맵: 지금 제공하는 것, 개발 중인 것, 앞으로 계획하는 것을 공개가 승인된 내용으로만 보여 줍니다.',
  eyebrow: 'ObjectOS Enterprise',
  heading: '로드맵',
  lead: '‘지금’은 오늘 제공하는 것입니다. ‘다음’은 개발 중이며 쓸 수 있더라도 미리보기까지입니다. ‘나중’은 계획 중입니다. 항목은 공개가 승인된 뒤에만 여기에 오르며, ‘다음’과 ‘나중’의 내용은 출시 전까지 약속이 아닙니다.',
  buckets: {
    now: {
      heading: '지금',
      note: '출시되어 쓸 수 있습니다. 미리보기는 미리보기라고 표시합니다.',
      status: '제공 중',
    },
    next: {
      heading: '다음',
      note: '개발 중입니다. 쓸 수 있더라도 미리보기까지이며 출시 전까지 약속이 아닙니다.',
      status: '개발 중',
    },
    later: {
      heading: '나중',
      note: '계획 중입니다. 쓸 수 없으며 출시 전까지 약속이 아닙니다.',
      status: '계획 중',
    },
  },
  empty: '공개 로드맵에 아직 항목이 없습니다.',
  bucketEmpty: '아직 공개된 항목이 없습니다.',
};

const toHant = (copy: RoadmapCopy): RoadmapCopy => ({
  title: s2t(copy.title),
  description: s2t(copy.description),
  eyebrow: s2t(copy.eyebrow),
  heading: s2t(copy.heading),
  lead: s2t(copy.lead),
  buckets: Object.fromEntries(
    ROADMAP_BUCKETS.map((bucket) => {
      const b = copy.buckets[bucket];
      return [bucket, { heading: s2t(b.heading), note: s2t(b.note), status: s2t(b.status) }];
    })
  ) as Record<RoadmapBucket, RoadmapBucketCopy>,
  empty: s2t(copy.empty),
  bucketEmpty: s2t(copy.bucketEmpty),
});

export const roadmapCopy: Record<Locale, RoadmapCopy> = {
  en,
  'zh-Hans': zhHans,
  'zh-Hant': toHant(zhHans),
  ja,
  de,
  es,
  fr,
  ko,
};

/**
 * The items in the languages the export does not carry, keyed by the approved
 * English wording they translate. The export stays the source: an item whose
 * English wording changes no longer matches its key, and the build fails until
 * the translation is brought up to date, so a page never shows an old promise.
 */
const TRANSLATED_ITEMS: Record<string, Record<TranslatedLocale, string>> = {
  'AI Builder (preview, not in contract)': {
    ja: 'AI Builder（プレビュー、契約の対象外）',
    de: 'AI Builder (Vorschau, nicht Vertragsbestandteil)',
    es: 'AI Builder (vista previa, fuera del contrato)',
    fr: 'AI Builder (préversion, hors contrat)',
    ko: 'AI Builder(미리보기, 계약 대상 아님)',
  },
  'In-product data Q&A (preview)': {
    ja: '製品内でのデータへの質問（プレビュー）',
    de: 'Fragen an Ihre Daten im Produkt (Vorschau)',
    es: 'Preguntas a tus datos dentro del producto (vista previa)',
    fr: 'Questions sur vos données dans le produit (préversion)',
    ko: '제품 안에서 데이터에 질문하기(미리보기)',
  },
  'Install with Docker Compose or Helm; tested upgrades, backup and restore, offline install': {
    ja: 'Docker Compose または Helm でのインストール。検証済みのアップグレード、バックアップと復元、オフラインでのインストール',
    de: 'Installation mit Docker Compose oder Helm; getestete Upgrades, Sicherung und Wiederherstellung, Offline-Installation',
    es: 'Instalación con Docker Compose o Helm; actualizaciones probadas, copia de seguridad y restauración, instalación sin conexión',
    fr: 'Installation avec Docker Compose ou Helm ; mises à niveau testées, sauvegarde et restauration, installation hors ligne',
    ko: 'Docker Compose 또는 Helm으로 설치, 검증된 업그레이드, 백업과 복원, 오프라인 설치',
  },
  'Every tool call by the built-in AI is audited; the AI can never see more than the user can': {
    ja: '組み込みの AI のツール呼び出しはすべて監査。AI に見えるのは、そのユーザーに見える範囲だけ',
    de: 'Jeder Tool-Aufruf der eingebauten KI wird auditiert; die KI sieht nie mehr als der Nutzer',
    es: 'Cada llamada de la IA integrada se audita; la IA nunca ve más de lo que puede ver el usuario',
    fr: 'Chaque appel d’outil de l’IA intégrée est audité ; l’IA ne voit jamais plus que l’utilisateur',
    ko: '내장 AI의 모든 도구 호출을 감사하며, AI는 사용자가 볼 수 있는 것 이상을 볼 수 없음',
  },
  'Multi-organization isolation is open source since ObjectStack 17.4; Enterprise licenses and supports it': {
    ja: '複数組織の分離は ObjectStack 17.4 からオープンソース。Enterprise はそのライセンスとサポートを提供',
    de: 'Die Trennung mehrerer Organisationen ist seit ObjectStack 17.4 Open Source; Enterprise lizenziert und unterstützt sie',
    es: 'El aislamiento entre organizaciones es de código abierto desde ObjectStack 17.4; Enterprise le da licencia y soporte',
    fr: 'L’isolation entre organisations est open source depuis ObjectStack 17.4 ; Enterprise la couvre par sa licence et son support',
    ko: '다중 조직 격리는 ObjectStack 17.4부터 오픈소스이며, Enterprise는 라이선스와 지원을 제공',
  },
  'One Enterprise edition: private deployment, priced per AI user, 25 users minimum — contact sales': {
    ja: 'Enterprise はひとつのエディション：自社環境への導入、AI ユーザー単位の料金、25 ユーザーから。価格はお問い合わせください',
    de: 'Eine Enterprise-Edition: private Installation, Preis je KI-Nutzer, mindestens 25 Nutzer, Preis auf Anfrage',
    es: 'Una sola edición Enterprise: despliegue privado, precio por usuario de IA, mínimo 25 usuarios; contacta con ventas',
    fr: 'Une seule édition Enterprise : déploiement privé, prix par utilisateur d’IA, 25 utilisateurs minimum, prix sur demande',
    ko: 'Enterprise 단일 에디션: 자체 환경 배포, AI 사용자 단위 요금, 최소 25명, 가격은 문의',
  },
  'Secrets sealed under your own KMS key (AWS KMS, Azure Key Vault, HashiCorp Vault); business fields are not encrypted by it': {
    ja: '秘密情報をお客様の KMS の鍵で暗号化（AWS KMS、Azure Key Vault、HashiCorp Vault）。業務項目は暗号化の対象外',
    de: 'Geheimnisse mit Ihrem eigenen KMS-Schlüssel verschlüsselt (AWS KMS, Azure Key Vault, HashiCorp Vault); Geschäftsfelder sind davon nicht erfasst',
    es: 'Secretos cifrados con tu propia clave de KMS (AWS KMS, Azure Key Vault, HashiCorp Vault); los campos de negocio no se cifran con ella',
    fr: 'Secrets chiffrés avec votre propre clé KMS (AWS KMS, Azure Key Vault, HashiCorp Vault) ; les champs métier ne sont pas concernés',
    ko: '비밀 정보를 고객의 KMS 키로 암호화(AWS KMS, Azure Key Vault, HashiCorp Vault), 업무 필드는 암호화 대상이 아님',
  },
  'Multi-replica deployment: preview since 4.4.0, high availability not yet promised': {
    ja: '複数台構成での導入：4.4.0 からプレビュー。高可用性はまだ約束するものではありません',
    de: 'Betrieb mit mehreren Replikaten: Vorschau seit 4.4.0, Hochverfügbarkeit noch nicht zugesagt',
    es: 'Despliegue con varias réplicas: vista previa desde la 4.4.0, sin compromiso todavía de alta disponibilidad',
    fr: 'Déploiement sur plusieurs réplicas : préversion depuis la 4.4.0, haute disponibilité pas encore promise',
    ko: '여러 복제본 배포: 4.4.0부터 미리보기, 고가용성은 아직 약속하지 않음',
  },
};

/** An item's wording in the language a page's copy is written in. */
export function itemWording(item: RoadmapItem, contentLocale: Locale): string {
  if (contentLocale === 'en') return item.wording.en;
  if (contentLocale === 'zh-Hans') return item.wording['zh-Hans'];
  if (contentLocale === 'zh-Hant') return s2t(item.wording['zh-Hans']);
  const translated = TRANSLATED_ITEMS[item.wording.en]?.[contentLocale];
  if (!translated) {
    throw new Error(`src/lib/roadmap.ts: no ${contentLocale} translation of the roadmap item "${item.wording.en}"`);
  }
  return translated;
}

/** The items of one bucket, in the table's order. */
export const itemsIn = (snapshot: RoadmapSnapshot, bucket: RoadmapBucket): RoadmapItem[] =>
  snapshot.items.filter((item) => item.bucket === bucket);
