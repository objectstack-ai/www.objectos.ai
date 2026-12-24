import type { Locale } from './i18n';
import type { Film } from './videos';
import { s2tDeep } from './zhconvert';

/**
 * How the menu and the home page introduce a film: what it answers, then whom
 * or what it is about. A film's own title and description are for its page;
 * the words here sit under a small cover beside others.
 */
export type IntroducedFilm =
  | 'objectos-overview' | 'expense-approval' | 'critical-case' | 'discount-approval'
  | 'story-projects' | 'enterprise-overview' | 'row-access' | 'payment-plan' | 'story-subscription'
  | 'ai-build-app' | 'claude-code-tutorial' | 'objectstack-overview';

type FilmCopy = Record<IntroducedFilm, readonly [answer: string, about: string]>;

/** The home page shows the first six of these that the reader's language has. */
export const HOME_FILMS: IntroducedFilm[] = [
  'objectos-overview',
  'expense-approval',
  'critical-case',
  'discount-approval',
  'story-projects',
  'enterprise-overview',
  'row-access',
  'payment-plan',
  'story-subscription',
];

const zhHans: FilmCopy = {
  'objectos-overview': ['规矩写成一份定义，系统照它运行', '认识 ObjectOS'],
  'expense-approval': ['报销单自动找到该签字的人', '财务'],
  'critical-case': ['紧急工单先到负责人手上', '客服'],
  'discount-approval': ['折扣给多了，经理先把关', '销售'],
  'story-projects': ['项目还没做完，就知道赚不赚', '项目'],
  'enterprise-overview': ['数据留在自己的机房', '企业部署'],
  'row-access': ['同一张表，每人看到的不同', '权限'],
  'payment-plan': ['订单一确认，回款计划就有了', '财务'],
  'story-subscription': ['从签约到续约，到期自动提醒', '订阅业务'],
  'ai-build-app': ['说出需求，AI 起草一个应用', '你审过、点发布，应用才上线'],
  'claude-code-tutorial': ['用 Claude Code 搭一个小应用', '说清需求，过了校验就能打开'],
  'objectstack-overview': ['一份定义，跑出整个应用', '认识 ObjectStack'],
};

export const filmCopy: Record<Locale, FilmCopy> = {
  'zh-Hans': zhHans,
  'zh-Hant': s2tDeep(zhHans),
  en: {
    'objectos-overview': ['Your rules in one definition, and the system that runs it', 'Meet ObjectOS'],
    'expense-approval': ['Expenses find the right people to sign', 'Finance'],
    'critical-case': ['Urgent cases reach the right person first', 'Service'],
    'discount-approval': ['A manager checks big discounts first', 'Sales'],
    'story-projects': ['Know if a project makes money before it ends', 'Projects'],
    'enterprise-overview': ['Your data stays in your own data center', 'Enterprise deployment'],
    'row-access': ['Same table, and each person sees their part', 'Permissions'],
    'payment-plan': ['Confirm an order, and the payment plan is ready', 'Finance'],
    'story-subscription': ['From signature to renewal, with a reminder in time', 'Subscriptions'],
    'ai-build-app': ['Say what you need, and AI drafts the app', 'It goes live once you review and publish it'],
    'claude-code-tutorial': ['Build a small app with Claude Code', 'State the need, pass validation, open it'],
    'objectstack-overview': ['One definition runs the whole app', 'Meet ObjectStack'],
  },
  ja: {
    'objectos-overview': ['ルールを一つの定義に。システムはその通りに動きます', 'ObjectOS の紹介'],
    'expense-approval': ['経費申請が、承認すべき人に自動で届く', '経理'],
    'critical-case': ['緊急の問い合わせは、まず責任者へ', 'カスタマーサービス'],
    'discount-approval': ['大きな値引きは、先に上長が確認', '営業'],
    'story-projects': ['終わる前に、利益が出るかどうかわかる', 'プロジェクト'],
    'enterprise-overview': ['データは自社のデータセンターに', 'エンタープライズ導入'],
    'row-access': ['同じ表でも、見える範囲は人それぞれ', '権限'],
    'payment-plan': ['受注が確定すると、入金計画ができている', '経理'],
    'story-subscription': ['契約から更新まで、期限前に自動でお知らせ', 'サブスクリプション'],
    'ai-build-app': ['必要なことを伝えると、AI がアプリを下書き', '確認して公開するまで、使われません'],
    'claude-code-tutorial': ['Claude Code で小さなアプリを作る', '要件を伝え、検証を通れば、すぐ開けます'],
    'objectstack-overview': ['一つの定義で、アプリ全体が動く', 'ObjectStack の紹介'],
  },
  de: {
    'objectos-overview': ['Ihre Regeln in einer Definition, und das System führt sie aus', 'ObjectOS kennenlernen'],
    'expense-approval': ['Spesen finden selbst, wer unterschreiben muss', 'Finanzen'],
    'critical-case': ['Dringende Fälle zuerst bei der richtigen Person', 'Kundenservice'],
    'discount-approval': ['Hohe Rabatte prüft zuerst die Leitung', 'Vertrieb'],
    'story-projects': ['Vor dem Projektende wissen, ob es sich rechnet', 'Projekte'],
    'enterprise-overview': ['Ihre Daten bleiben im eigenen Rechenzentrum', 'Betrieb im Unternehmen'],
    'row-access': ['Dieselbe Tabelle, und jeder sieht seinen Teil', 'Berechtigungen'],
    'payment-plan': ['Auftrag bestätigt, und der Zahlungsplan steht', 'Finanzen'],
    'story-subscription': ['Vom Vertrag bis zur Verlängerung, rechtzeitig erinnert', 'Abonnements'],
    'ai-build-app': ['Sagen Sie, was Sie brauchen, und AI entwirft die App', 'Live geht sie erst nach Ihrer Prüfung'],
    'claude-code-tutorial': ['Eine kleine App mit Claude Code bauen', 'Bedarf nennen, prüfen lassen, öffnen'],
    'objectstack-overview': ['Eine Definition, und die ganze App läuft', 'ObjectStack kennenlernen'],
  },
  es: {
    'objectos-overview': ['Tus reglas en una definición, y el sistema las cumple', 'Conoce ObjectOS'],
    'expense-approval': ['Cada gasto encuentra a quien debe firmarlo', 'Finanzas'],
    'critical-case': ['Los casos urgentes llegan primero al responsable', 'Atención al cliente'],
    'discount-approval': ['Un responsable revisa antes los descuentos grandes', 'Ventas'],
    'story-projects': ['Sabe si un proyecto deja dinero antes de que acabe', 'Proyectos'],
    'enterprise-overview': ['Tus datos se quedan en tu centro de datos', 'Despliegue en la empresa'],
    'row-access': ['La misma tabla, y cada persona ve su parte', 'Permisos'],
    'payment-plan': ['Se confirma el pedido y el plan de cobros ya está', 'Finanzas'],
    'story-subscription': ['De la firma a la renovación, con aviso a tiempo', 'Suscripciones'],
    'ai-build-app': ['Di qué necesitas y la AI prepara la app', 'Se publica cuando la revisas y la apruebas'],
    'claude-code-tutorial': ['Crea una app pequeña con Claude Code', 'Explica qué necesitas, valida y ábrela'],
    'objectstack-overview': ['Una definición pone en marcha toda la app', 'Conoce ObjectStack'],
  },
  fr: {
    'objectos-overview': ['Vos règles dans une définition, et le système les applique', 'Découvrir ObjectOS'],
    'expense-approval': ['Chaque note de frais trouve qui doit la signer', 'Finance'],
    'critical-case': ['Les demandes urgentes vont d’abord au bon responsable', 'Service client'],
    'discount-approval': ['Un responsable vérifie d’abord les grosses remises', 'Ventes'],
    'story-projects': ['Savoir si un projet est rentable avant la fin', 'Projets'],
    'enterprise-overview': ['Vos données restent dans votre centre de données', 'Déploiement en entreprise'],
    'row-access': ['Le même tableau, et chacun voit sa part', 'Droits d’accès'],
    'payment-plan': ['Commande confirmée, échéancier prêt', 'Finance'],
    'story-subscription': ['De la signature au renouvellement, avec un rappel à temps', 'Abonnements'],
    'ai-build-app': ['Dites ce qu’il vous faut, l’AI prépare l’appli', 'Elle est publiée après votre relecture'],
    'claude-code-tutorial': ['Créer une petite appli avec Claude Code', 'Décrivez le besoin, validez, ouvrez'],
    'objectstack-overview': ['Une définition fait tourner toute l’appli', 'Découvrir ObjectStack'],
  },
  ko: {
    'objectos-overview': ['규칙을 하나의 정의로, 시스템은 그대로 움직입니다', 'ObjectOS 소개'],
    'expense-approval': ['경비 신청이 승인할 사람을 알아서 찾아갑니다', '재무'],
    'critical-case': ['긴급 문의는 먼저 담당 책임자에게', '고객 서비스'],
    'discount-approval': ['큰 할인은 관리자가 먼저 확인합니다', '영업'],
    'story-projects': ['끝나기 전에 이익이 나는지 알 수 있습니다', '프로젝트'],
    'enterprise-overview': ['데이터는 자체 데이터 센터에 남습니다', '기업 배포'],
    'row-access': ['같은 표라도 사람마다 보이는 범위가 다릅니다', '권한'],
    'payment-plan': ['주문을 확정하면 입금 계획이 준비됩니다', '재무'],
    'story-subscription': ['계약부터 갱신까지, 만료 전에 자동 알림', '구독 사업'],
    'ai-build-app': ['필요한 것을 말하면 AI가 앱 초안을 만듭니다', '검토하고 게시해야 공개됩니다'],
    'claude-code-tutorial': ['Claude Code로 작은 앱 만들기', '요구를 설명하고 검증을 통과하면 바로 열립니다'],
    'objectstack-overview': ['정의 하나로 앱 전체가 돌아갑니다', 'ObjectStack 소개'],
  },
};

type Introduced = Film & { slug: IntroducedFilm };

/** Those of `slugs` that are among `films`, in the order of `slugs`. */
export const introduced = (films: Film[], slugs: IntroducedFilm[]): Introduced[] =>
  slugs.flatMap((slug) => films.filter((film): film is Introduced => film.slug === slug));
