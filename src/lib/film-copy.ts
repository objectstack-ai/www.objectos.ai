import type { Locale } from './i18n';
import type { Film } from './videos';
import { s2tDeep } from './zhconvert';

/**
 * How the menu, the home page and the product pages introduce a film: what it answers, then whom
 * or what it is about. A film's own title and description are for its page;
 * the words here sit under a small cover beside others.
 */
export type IntroducedFilm =
  | 'objectos-overview' | 'expense-approval' | 'critical-case' | 'discount-approval'
  | 'story-projects' | 'enterprise-overview' | 'row-access' | 'payment-plan' | 'story-subscription'
  | 'ai-build-app' | 'claude-code-tutorial' | 'objectstack-overview'
  | 'hotcrm-overview' | 'ask-data' | 'ai-update-record' | 'home-dashboard' | 'data-views' | 'lead-form'
  | 'add-field' | 'build-tables' | 'story-product' | 'code-and-studio';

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

/**
 * The films a page shows beside its subject, by the page's slug: one to three,
 * each about what that page says. A page with no film on its subject has none.
 */
export const PAGE_FILMS: Partial<Record<string, IntroducedFilm[]>> = {
  // /ai/ and /customization/ show these under the film they name themselves
  // (`film` in their page data).
  ai: ['code-and-studio', 'ai-update-record', 'ask-data'],
  analytics: ['ask-data', 'home-dashboard'],
  'app-ui': ['data-views', 'lead-form'],
  automation: ['expense-approval', 'discount-approval', 'critical-case'],
  'crm-case-management-ai': ['hotcrm-overview', 'critical-case'],
  customization: ['code-and-studio', 'data-views', 'build-tables'],
  'data-modeling': ['add-field', 'build-tables'],
  'product-tour': ['objectos-overview'],
  'use-cases': ['story-product', 'story-projects', 'story-subscription'],
};

const zhHans: FilmCopy = {
  'objectos-overview': ['规矩只写一次，系统照着运行', '认识 ObjectOS'],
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
  'hotcrm-overview': ['从第一条线索到最后一笔回款', 'HotCRM 客户管理'],
  'ask-data': ['一句话问出数字，还看得到怎么算的', 'AI 问数'],
  'ai-update-record': ['要改什么，AI 先列出来等你确认', 'AI 改数据'],
  'home-dashboard': ['打开首页，经营数据已经在了', '仪表盘'],
  'data-views': ['一份数据，看板、表格、日历换着看', '数据视图'],
  'lead-form': ['客户在官网留言，自动变成线索', '公开表单'],
  'add-field': ['业务要多记一项，管理员自己就能加', '加字段'],
  'build-tables': ['从零建出三张互相关联的表', '采购管理课程'],
  'story-product': ['一笔生意，从询价一直走到回款', '产品销售'],
  'code-and-studio': ['AI 写代码，你在界面上审和改', '界面上改，代码跟着变'],
};

export const filmCopy: Record<Locale, FilmCopy> = {
  'zh-Hans': zhHans,
  'zh-Hant': s2tDeep(zhHans),
  en: {
    'objectos-overview': ['Write your rules once. The system runs on them.', 'Meet ObjectOS'],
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
    'hotcrm-overview': ['From the first lead to the final payment', 'HotCRM'],
    'ask-data': ['Ask for a number, and see how it was counted', 'Ask AI'],
    'ai-update-record': ['AI lists what will change and waits for your yes', 'AI edits'],
    'home-dashboard': ['Open the home page, and the numbers are there', 'Dashboards'],
    'data-views': ['One set of data as a board, a list or a calendar', 'Views'],
    'lead-form': ['A message on your website becomes a lead', 'Public forms'],
    'add-field': ['Need one more field? An admin adds it', 'Fields'],
    'build-tables': ['Build three linked tables from scratch', 'Purchasing app course'],
    'story-product': ['One deal, from inquiry to payment', 'Product sales'],
    'code-and-studio': ['AI writes the code, you review and edit on screen', 'Edit on screen, the code follows'],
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
    'hotcrm-overview': ['最初のリードから最後の入金まで', 'HotCRM'],
    'ask-data': ['一言で数字を聞けて、計算の根拠も見える', 'AI への質問'],
    'ai-update-record': ['何を変えるか、AI が先に示して確認を待つ', 'AI によるデータ更新'],
    'home-dashboard': ['ホームを開けば、経営の数字がそこに', 'ダッシュボード'],
    'data-views': ['一つのデータを、ボードでも表でもカレンダーでも', 'ビュー'],
    'lead-form': ['サイトへの問い合わせが、自動でリードに', '公開フォーム'],
    'add-field': ['項目を増やしたいとき、管理者がすぐ追加', '項目の追加'],
    'build-tables': ['つながった三つの表を、ゼロから作る', '購買管理アプリの講座'],
    'story-product': ['一件の取引を、引き合いから入金まで', '製品販売'],
    'code-and-studio': ['AI がコードを書き、人が画面で確認して直す', '画面で直せば、コードにも反映'],
  },
  de: {
    'objectos-overview': ['Ihre Regeln in einer Definition, und das System führt sie aus', 'ObjectOS kennenlernen'],
    'expense-approval': ['Spesen finden selbst, wer unterschreiben muss', 'Finanzen'],
    'critical-case': ['Dringende Fälle zuerst bei der richtigen Person', 'Kundenservice'],
    'discount-approval': ['Hohe Rabatte prüft zuerst die Teamleitung', 'Vertrieb'],
    'story-projects': ['Vor dem Projektende wissen, ob es sich rechnet', 'Projekte'],
    'enterprise-overview': ['Ihre Daten bleiben im eigenen Rechenzentrum', 'Betrieb im Unternehmen'],
    'row-access': ['Dieselbe Tabelle, und jeder sieht seinen Teil', 'Berechtigungen'],
    'payment-plan': ['Auftrag bestätigt, und der Zahlungsplan steht', 'Finanzen'],
    'story-subscription': ['Vom Vertrag bis zur Verlängerung, rechtzeitig erinnert', 'Abonnements'],
    'ai-build-app': ['Sagen Sie, was Sie brauchen, und KI entwirft die App', 'Live geht sie erst nach Ihrer Prüfung'],
    'claude-code-tutorial': ['Eine kleine App mit Claude Code bauen', 'Bedarf nennen, prüfen lassen, öffnen'],
    'objectstack-overview': ['Eine Definition, und die ganze App läuft', 'ObjectStack kennenlernen'],
    'hotcrm-overview': ['Vom ersten Lead bis zur letzten Zahlung', 'HotCRM'],
    'ask-data': ['Nach einer Zahl fragen und sehen, wie sie entsteht', 'KI-Abfragen'],
    'ai-update-record': ['Die KI zeigt, was sich ändert, und wartet auf Ihr Ja', 'Änderungen durch KI'],
    'home-dashboard': ['Startseite öffnen, und die Zahlen sind da', 'Dashboards'],
    'data-views': ['Dieselben Daten als Board, Liste oder Kalender', 'Ansichten'],
    'lead-form': ['Aus einer Anfrage auf der Website wird ein Lead', 'Öffentliche Formulare'],
    'add-field': ['Ein Feld fehlt? Die Administration ergänzt es selbst', 'Felder'],
    'build-tables': ['Drei verknüpfte Tabellen von Grund auf anlegen', 'Kurs: Einkaufs-App'],
    'story-product': ['Ein Geschäft von der Anfrage bis zur Zahlung', 'Produktverkauf'],
    'code-and-studio': ['KI schreibt den Code, Sie prüfen und ändern am Bildschirm', 'Am Bildschirm ändern, der Code zieht nach'],
  },
  es: {
    'objectos-overview': ['Tus reglas en una definición, y el sistema las cumple', 'Conoce ObjectOS'],
    'expense-approval': ['Cada gasto encuentra a quien debe firmarlo', 'Finanzas'],
    'critical-case': ['Los casos urgentes llegan primero al responsable', 'Atención al cliente'],
    'discount-approval': ['Un responsable revisa antes los descuentos grandes', 'Ventas'],
    'story-projects': ['Descubre si un proyecto deja dinero antes de que acabe', 'Proyectos'],
    'enterprise-overview': ['Tus datos se quedan en tu centro de datos', 'Despliegue en la empresa'],
    'row-access': ['La misma tabla, y cada persona ve su parte', 'Permisos'],
    'payment-plan': ['Se confirma el pedido y el plan de cobros ya está', 'Finanzas'],
    'story-subscription': ['De la firma a la renovación, con aviso a tiempo', 'Suscripciones'],
    'ai-build-app': ['Di qué necesitas y la IA prepara la app', 'Se publica cuando la revisas y la apruebas'],
    'claude-code-tutorial': ['Crea una app pequeña con Claude Code', 'Explica qué necesitas, valida y ábrela'],
    'objectstack-overview': ['Una definición pone en marcha toda la app', 'Conoce ObjectStack'],
    'hotcrm-overview': ['Del primer lead al último cobro', 'HotCRM'],
    'ask-data': ['Pide una cifra y mira cómo se calculó', 'Preguntas a la IA'],
    'ai-update-record': ['La IA muestra qué va a cambiar y espera tu sí', 'Cambios con IA'],
    'home-dashboard': ['Abres el inicio y las cifras ya están ahí', 'Paneles'],
    'data-views': ['Los mismos datos en tablero, lista o calendario', 'Vistas'],
    'lead-form': ['Un mensaje en tu web se convierte en lead', 'Formularios públicos'],
    'add-field': ['¿Falta un campo? Un administrador lo añade', 'Campos'],
    'build-tables': ['Crea desde cero tres tablas relacionadas', 'Curso: app de compras'],
    'story-product': ['Una venta, de la consulta al cobro', 'Venta de productos'],
    'code-and-studio': ['La IA escribe el código y tú lo revisas y ajustas en pantalla', 'Cambias en pantalla y el código se pone al día'],
  },
  fr: {
    'objectos-overview': ['Vos règles dans une définition, et le système les applique', 'Découvrir ObjectOS'],
    'expense-approval': ['Chaque note de frais trouve qui doit la signer', 'Finance'],
    'critical-case': ['Les demandes urgentes vont d’abord au bon responsable', 'Service client'],
    'discount-approval': ['Un responsable vérifie d’abord les grosses remises', 'Ventes'],
    'story-projects': ['Savoir si un projet est rentable avant la fin', 'Projets'],
    'enterprise-overview': ['Vos données restent dans votre centre de données', 'Déploiement en entreprise'],
    'row-access': ['La même table, et chacun voit sa part', 'Droits d’accès'],
    'payment-plan': ['Commande confirmée, échéancier prêt', 'Finance'],
    'story-subscription': ['De la signature au renouvellement, avec un rappel à temps', 'Abonnements'],
    'ai-build-app': ['Dites ce qu’il vous faut, l’IA prépare l’appli', 'Elle est publiée après votre relecture'],
    'claude-code-tutorial': ['Créer une petite appli avec Claude Code', 'Décrivez le besoin, validez, ouvrez'],
    'objectstack-overview': ['Une définition fait tourner toute l’appli', 'Découvrir ObjectStack'],
    'hotcrm-overview': ['Du premier lead au dernier paiement', 'HotCRM'],
    'ask-data': ['Demandez un chiffre et voyez comment il est calculé', 'Questions à l’IA'],
    'ai-update-record': ['L’IA montre ce qui va changer et attend votre accord', 'Modifications par l’IA'],
    'home-dashboard': ['Ouvrez l’accueil, les chiffres sont déjà là', 'Tableaux de bord'],
    'data-views': ['Les mêmes données en tableau, liste ou calendrier', 'Vues'],
    'lead-form': ['Un message sur votre site devient un lead', 'Formulaires publics'],
    'add-field': ['Il manque un champ ? Un administrateur l’ajoute', 'Champs'],
    'build-tables': ['Créer trois tables liées en partant de zéro', 'Cours : appli d’achats'],
    'story-product': ['Une vente, de la demande au paiement', 'Vente de produits'],
    'code-and-studio': ['L’IA écrit le code, vous relisez et ajustez à l’écran', 'Modifiez à l’écran, le code suit'],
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
    'hotcrm-overview': ['첫 리드부터 마지막 입금까지', 'HotCRM'],
    'ask-data': ['한마디로 숫자를 묻고, 계산 근거까지 확인합니다', 'AI 질문'],
    'ai-update-record': ['무엇이 바뀌는지 AI가 먼저 보여 주고 확인을 기다립니다', 'AI 데이터 수정'],
    'home-dashboard': ['홈을 열면 경영 수치가 이미 있습니다', '대시보드'],
    'data-views': ['같은 데이터를 보드, 표, 캘린더로 바꿔 봅니다', '보기'],
    'lead-form': ['웹사이트 문의가 자동으로 리드가 됩니다', '공개 양식'],
    'add-field': ['항목이 더 필요하면 관리자가 바로 추가합니다', '필드 추가'],
    'build-tables': ['서로 연결된 표 세 개를 처음부터 만듭니다', '구매 관리 앱 강좌'],
    'story-product': ['거래 한 건, 문의부터 입금까지', '제품 판매'],
    'code-and-studio': ['코드는 AI가 쓰고, 검토와 수정은 화면에서', '화면에서 고치면 코드도 따라옵니다'],
  },
};

type Introduced = Film & { slug: IntroducedFilm };

/** Those of `slugs` that are among `films`, in the order of `slugs`. */
export const introduced = (films: Film[], slugs: IntroducedFilm[]): Introduced[] =>
  slugs.flatMap((slug) => films.filter((film): film is Introduced => film.slug === slug));
