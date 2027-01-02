import type { Locale } from './i18n';
import { positioning } from './positioning';
import { s2tDeep } from './zhconvert';

/**
 * The home page's words, in the order they appear. The page is for a buyer who
 * has never heard of us: what they get, shown on the running product. The only
 * code is in `rules`: a few lines short enough for that buyer to read, which is
 * what the section says of them. The headline is the line every film ends on;
 * the canonical slogan (T1, `./positioning`) sits above it and leads to
 * /ontology/, which explains it.
 *
 * Claims stay inside what the product does today: the built-in AI saves a
 * record change only after the person confirms, and it comes with ObjectOS
 * Cloud and Enterprise (building apps is a preview on Enterprise). Sizes, never
 * a speed multiple.
 */
interface Shot {
  /** What the picture shows, for a reader who cannot see it. */
  alt: string;
}

interface CaptionedShot extends Shot {
  title: string;
  line: string;
}

interface Step {
  title: string;
  body: string;
  /** The same for an app written as code, over the film that shows it. */
  code?: string;
  /** Where the reader gets this, when it is not in every edition. */
  note?: string;
  link: string;
  shots: Shot[];
}

/**
 * What the AI writes, line by line beside the rule it states. The lines are
 * quoted from the expense app in the pictures above them (`…` marks a cut), so a
 * changed picture means checking them again.
 */
interface Rules {
  title: string;
  body: string;
  /** The heads of the two columns: the rule as people say it, as it is written. */
  columns: [said: string, written: string];
  rows: { said: string; written: string }[];
  size: string;
  link: string;
}

interface HomeCopy {
  title: string;
  description: string;
  /** The headline: the rule-setting half, then what the system does. */
  hero: [string, string];
  lead: string;
  heroShots: [rule: CaptionedShot, result: CaptionedShot];
  shotsNote: string;
  rules: Rules;
  /** In MarketingHome's order: AI builds, one set of rules, each sees their part, ask. */
  steps: [Step, Step, Step, Step];
  filmsTitle: string;
  filmsLead: string;
  filmsAll: string;
  editionsTitle: string;
  /** Cloud, Enterprise, Community. */
  editions: [Edition, Edition, Edition];
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  closingTitle: string;
  closingBody: string;
  /** The heading of the blog index (src/pages/[lang]/blog/). */
  insightsTitle: string;
}

interface Edition {
  title: string;
  line: string;
  body: string;
  link: string;
}

const zhHans: HomeCopy = {
  title: `ObjectOS · ${positioning['zh-Hans'].t1}`,
  description: `${positioning['zh-Hans'].t2}ObjectOS 有三个版本：${positioning['zh-Hans'].descriptor}。`,
  hero: ['你定规矩，', '系统照办'],
  lead: '报销谁批，客户归谁看，改动谁点头。你说清楚，AI 写成你看得懂的规矩。你点头，它就成了能用的系统，员工照着走，AI 也照着走。',
  heroShots: [
    { title: '你定：满 2,000 元，要过财务', line: '在流程图上改一个数就行', alt: '报销审批的流程图：提交报销、主管审批、判断金额、财务审批，条件是金额大于等于 2000' },
    { title: '系统照办：2,600 元，到了财务', line: '主管批完，自动送到方蕾那里', alt: '审批进度：主管审批已通过，正等待财务审批，金额 2,600 元' },
  ],
  shotsNote: '画面录自真实运行的系统，人物和数据是虚构的。',
  rules: {
    title: 'AI 写的，是你看得懂的业务规矩',
    body: '填什么、谁来批、谁能看，AI 都写成一条条规矩。存数据、走审批、查权限，由平台照着办。下面四条，摘自上面这套报销系统。',
    columns: ['你的规矩', '写下来是这样'],
    rows: [
      { said: '每张报销单，金额必填', written: "amount: Field.currency({ label: '金额', required: true, …" },
      { said: '满 2,000 元，要过财务', written: "label: '大额', condition: 'record.amount >= 2000'" },
      { said: '报销单默认只有本人看得到', written: "sharingModel: 'private', // 默认只有本人看得到" },
      { said: '主管和财务，能看所有人的', written: "label: '主管和财务', … viewAllRecords: true … // 所有人的" },
    ],
    size: '从表单、审批到报表，整套系统一共两百多行。平时在界面上看和改就行，想查原文，也读得完。',
    link: '看 AI 怎么搭应用',
  },
  steps: [
    {
      title: 'AI 搭好，你在界面上审和改，点头才上线',
      body: '用平常的话写下需求，AI 起草表格、看板和菜单。哪里不合适，让它再改，或者自己在界面上改。你点了发布，大家才用得到。',
      code: '开发用 Claude Code 这类工具写的应用，先发到测试环境，你也能打开来审。表格、报表、菜单在界面上改好，改动同步回代码，AI 接着写。',
      note: 'ObjectOS Cloud 付费方案内置，企业版为预览版',
      link: 'AI 搭建应用',
      shots: [{ alt: '写给 AI 的需求：登记设备、登记借用、按状态做成看板' }, { alt: 'AI 搭好的设备借用看板' }],
    },
    {
      title: '人和 AI，都守同一套规矩',
      body: '员工让 AI 跳过审批，直接把报销改成已批准。系统不让，因为这个人自己也改不了。',
      link: '治理与安全',
      shots: [{ alt: '员工要求 AI 把报销改成已批准，系统拒绝，AI 说明要等主管审批' }],
    },
    {
      title: '同一张表，各看各的',
      body: '主管打开，看到 11 张报销单。倪娜打开，只有自己的 3 张，合计也只算这 3 张。',
      link: '看权限怎么定',
      shots: [{ alt: '主管看到的 11 张报销单' }, { alt: '倪娜看到的 3 张报销单' }],
    },
    {
      title: '问一句，答案查得到出处',
      body: '问“收入是多少”，AI 先问清你要的是哪一种，再给出数字。数字从哪里算来，就写在下面。',
      note: 'ObjectOS Cloud 和企业版内置',
      link: '问数与报表',
      shots: [{ alt: 'AI 先问清是哪一种收入，再给出赢单金额和来源' }],
    },
  ],
  filmsTitle: '你的公司，也有这些事吗？',
  filmsLead: '每支一两分钟，画面都是真实操作。',
  filmsAll: '看全部视频',
  editionsTitle: '云上用，或者装在自己的机房',
  editions: [
    { title: 'ObjectOS Cloud', line: '打开浏览器就能用', body: '我们来运行和升级。3 人以内一直免费。', link: '免费试用' },
    { title: 'ObjectOS 企业版', line: '装在你自己的服务器上', body: '数据、账号和日志都不出你的网络，断网也能用。', link: '预约演示' },
    { title: 'ObjectOS Community', line: '开源免费，自己运行', body: 'Apache-2.0 许可，拿到源码就能装。', link: '去 GitHub' },
  ],
  faqTitle: '大家常问的',
  faqs: [
    { question: '现有的系统要换掉吗？', answer: '不用。先接进来，让 AI 读得懂现有的数据，再决定哪一块值得换。' },
    { question: '员工要重新学一套软件吗？', answer: '不用。界面是常见的列表、看板和表单，也可以在常用的 AI 助手里直接问、直接办。' },
    { question: 'AI 会不会乱改数据？', answer: 'AI 用的是提问人自己的权限。产品内的 AI 改一条记录，会先列出改前改后，本人确认了才保存。' },
    { question: '系统和数据在谁手里？', answer: '在你手里。可以装在自己的服务器上，用自己选的模型。内核是开源的。' },
    { question: '做一套新系统，要写多少东西？', answer: 'AI 只写业务规矩。表格、页面、接口和权限检查都由平台生成，要写的只有原来的十分之一，甚至更少。' },
  ],
  closingTitle: '带上你最头疼的一条流程来',
  closingBody: '演示时，我们就按你这条流程，一步步走给你看。',
  insightsTitle: 'AI 编写软件的实践思考',
};

const en: HomeCopy = {
  title: `ObjectOS · ${positioning.en.t1}`,
  description: `${positioning.en.t2} ObjectOS comes in three editions, ${positioning.en.descriptor}.`,
  hero: ['You set the rules.', 'The system follows them.'],
  lead: 'Who approves an expense, who sees a customer, who signs off a change. Say it, and AI writes it down as rules you can understand. Approve them, and they become a working system that people and AI both follow.',
  heroShots: [
    { title: 'You set it: from $2,000, finance approves too', line: 'Change one number in the flow', alt: 'The expense approval flow: submitted, manager approval, large amount check, finance approval, with the condition amount >= 2000' },
    { title: 'It follows: $2,600 is now with finance', line: 'Sent to Farah as soon as the manager approved', alt: 'Approval progress: manager approved, waiting on finance, amount $2,600' },
  ],
  shotsNote: 'Recorded in a real running system. People and data are fictional.',
  rules: {
    title: 'AI writes business rules you can understand',
    body: 'What to fill in, who approves, who can see it: AI writes each one down as a rule. The platform stores the data, runs the approvals and checks the permissions by those rules. These four come from the expense app above.',
    columns: ['Your rule', 'How it is written'],
    rows: [
      { said: 'Every expense needs an amount', written: "amount: Field.currency({ label: 'Amount', required: true, …" },
      { said: 'From $2,000, finance approves too', written: "label: 'Large', condition: 'record.amount >= 2000'" },
      { said: 'By default, you see only your own expenses', written: "sharingModel: 'private', // by default, only its owner sees it" },
      { said: 'Managers and finance see everyone’s', written: "label: 'Manager and finance', … viewAllRecords: true … // everyone's" },
    ],
    size: 'Forms, approvals and reports included, the whole app is a little over two hundred lines. Day to day you read and change it on screen. The original is there when you want it, and short enough to read through.',
    link: 'See how AI builds apps',
  },
  steps: [
    {
      title: 'AI builds it. You review and edit on screen, then publish.',
      body: 'Describe the app in plain words. AI drafts the tables, the board and the menu. If something is off, ask AI to change it, or change it yourself on screen. People get it once you publish.',
      code: 'Apps that developers write with tools like Claude Code go to a test system first, where you can open and review them too. Edit tables, reports and menus on screen. Developers pull the edits into the code, and AI carries on from there.',
      note: 'Built into paid ObjectOS Cloud plans, a preview on Enterprise',
      link: 'Build apps with AI',
      shots: [{ alt: 'The request written to AI: devices, loans, and a board of loans by status' }, { alt: 'The equipment loan board AI built' }],
    },
    {
      title: 'People and AI follow the same rules',
      body: 'An employee asks AI to skip the approval and mark an expense approved. The system refuses, because that employee can’t do it either.',
      link: 'Governance and security',
      shots: [{ alt: 'An employee asks AI to mark an expense approved; the system refuses and AI explains why' }],
    },
    {
      title: 'One table, and everyone sees their part',
      body: 'The manager opens it and sees 11 expenses. Nina sees her own 3, and the total counts only those 3.',
      link: 'See how permissions work',
      shots: [{ alt: 'The 11 expenses the manager sees' }, { alt: 'The 3 expenses Nina sees' }],
    },
    {
      title: 'Ask a question and see where the answer came from',
      body: 'Ask “What is our revenue?” AI checks which revenue you mean, then gives you the figure. The source is written under it.',
      note: 'Built into ObjectOS Cloud and Enterprise',
      link: 'Ask and report',
      shots: [{ alt: 'AI asks which revenue is meant, then answers with won revenue and its source' }],
    },
  ],
  filmsTitle: 'Does this happen at your company?',
  filmsLead: 'A minute or two each, all recorded in the real product.',
  filmsAll: 'All videos',
  editionsTitle: 'In the cloud or in your own data center',
  editions: [
    { title: 'ObjectOS Cloud', line: 'Open a browser and start', body: 'We run it and upgrade it. Free for up to 3 people.', link: 'Start free' },
    { title: 'ObjectOS Enterprise', line: 'Installed on your own servers', body: 'Data, accounts and logs stay in your network. It also runs offline.', link: 'Book a demo' },
    { title: 'ObjectOS Community', line: 'Open source, free to run yourself', body: 'Apache-2.0. Get the source and install it.', link: 'Go to GitHub' },
  ],
  faqTitle: 'Common questions',
  faqs: [
    { question: 'Do we have to replace our current systems?', answer: 'No. Connect them so AI can read the data you already have, then decide what is worth replacing.' },
    { question: 'Do employees need to learn new software?', answer: 'No. The screens are familiar lists, boards and forms, and people can also ask and act in the AI assistant they already use.' },
    { question: 'Could AI change data it shouldn’t?', answer: 'It works with the permissions of the person using it. When the built-in AI edits a record, it lists the old and new values and saves only after the person confirms.' },
    { question: 'Who holds the system and the data?', answer: 'You do. Install it on your own servers with the model you choose. The core is open source.' },
    { question: 'How much has to be written for a new system?', answer: 'AI writes only the business rules. The platform generates the tables, screens, APIs and permission checks, so there is a tenth as much to write, often less.' },
  ],
  closingTitle: 'Bring the process that gives you the most trouble',
  closingBody: 'We’ll walk through it step by step in the demo.',
  insightsTitle: 'Practical thinking on AI-written software',
};

const ja: HomeCopy = {
  title: `ObjectOS · ${positioning.ja.t1}`,
  description: `${positioning.ja.t2}ObjectOS には ${positioning.ja.descriptor} の 3 つのエディションがあります。`,
  hero: ['ルールはあなたが決める。', 'システムがその通りに動く。'],
  lead: '経費は誰が承認するか、顧客は誰が見られるか、変更は誰が認めるか。伝えれば、読んでわかるルールとして AI が書き起こします。あなたが認めれば、そのまま使えるシステムになり、社員も AI も同じルールで動きます。',
  heroShots: [
    { title: '決める：2,000 ドル以上は経理も承認', line: 'フロー図の数字を一つ変えるだけ', alt: '経費承認のフロー図（画面は英語）：申請、上長の承認、金額の判定、経理の承認' },
    { title: 'その通りに動く：2,600 ドルの申請は経理へ', line: '上長が承認すると、担当の Farah に自動で届きます', alt: '承認の進み具合（画面は英語）：上長は承認済み、経理の承認待ち、金額 2,600 ドル' },
  ],
  shotsNote: '実際に動いているシステムの画面です。人物とデータは架空のものです。',
  rules: {
    title: 'AI が書くのは、読んでわかる業務ルール',
    body: '何を入力するか、誰が承認するか、誰が見られるか。AI はその一つひとつをルールとして書きます。データの保存、承認の進行、権限の確認は、プラットフォームがルール通りに行います。次の 4 つは、上の経費システムからの抜粋です（原文は英語）。',
    columns: ['あなたのルール', '書くとこうなります'],
    rows: [
      { said: '経費の申請には、金額が必須', written: "amount: Field.currency({ label: 'Amount', required: true, …" },
      { said: '2,000 ドル以上は、経理も承認', written: "label: 'Large', condition: 'record.amount >= 2000'" },
      { said: '申請は、初期設定では本人だけが見られる', written: "sharingModel: 'private', // by default, only its owner sees it" },
      { said: '上長と経理は、全員の申請を見られる', written: "label: 'Manager and finance', … viewAllRecords: true … // everyone's" },
    ],
    size: 'フォームから承認、レポートまで、システム全体で 200 行あまりです。普段は画面で見て直すだけ。原文を確かめたいときも、最後まで読み切れる長さです。',
    link: 'AI でアプリを作る流れを見る',
  },
  steps: [
    {
      title: 'AI が作る。画面で確認して直し、公開する。',
      body: '普段の言葉で書けば、AI が表、ボード、メニューを下書きします。違うところは AI に直してもらうか、自分で画面上で直します。あなたが公開するまで、社員には届きません。',
      code: '開発者が Claude Code などのツールで書いたアプリも、テスト環境に送れば、開いて確認できます。表、レポート、メニューを画面で直し、その変更をコードに取り込めば、AI がその続きを書きます。',
      note: 'ObjectOS Cloud の有料プランに内蔵、Enterprise ではプレビュー',
      link: 'AI でアプリを作る',
      shots: [{ alt: 'AI への依頼文（英語）：機器の登録、貸出の登録、状態別のボード' }, { alt: 'AI が作った機器貸出のボード（画面は英語）' }],
    },
    {
      title: '人も AI も、同じルールに従う',
      body: '社員が AI に、承認を飛ばして経費を承認済みにするよう頼みました。システムは断ります。その社員本人にもできない操作だからです。',
      link: 'ガバナンスとセキュリティ',
      shots: [{ alt: '経費を承認済みにするよう頼まれた AI をシステムが拒否し、AI が理由を説明している（画面は英語）' }],
    },
    {
      title: '同じ表でも、見える範囲は人それぞれ',
      body: '上長が開くと経費は 11 件。Nina が開くと自分の 3 件だけで、合計もその 3 件分です。',
      link: '権限の決め方を見る',
      shots: [{ alt: '上長に見える 11 件の経費（画面は英語）' }, { alt: 'Nina に見える 3 件の経費（画面は英語）' }],
    },
    {
      title: '質問すれば、答えの出どころまでわかる',
      body: '「売上はいくら？」と聞くと、AI はまずどの売上かを確認し、それから数字を答えます。どこから計算したかも、すぐ下に書かれています。',
      note: 'ObjectOS Cloud と Enterprise に内蔵',
      link: '質問とレポート',
      shots: [{ alt: 'AI がどの売上かを確認し、受注金額と出どころを答えている（画面は英語）' }],
    },
  ],
  filmsTitle: 'あなたの会社でも、起きていませんか？',
  filmsLead: '1 本 1〜2 分。すべて実際の製品で録画しました。',
  filmsAll: 'すべての動画',
  editionsTitle: 'クラウドでも、自社のデータセンターでも',
  editions: [
    { title: 'ObjectOS Cloud', line: 'ブラウザを開けば使えます', body: '運用とアップグレードは当社が行います。3 人までずっと無料です。', link: '無料で試す' },
    { title: 'ObjectOS Enterprise', line: '自社のサーバーに導入', body: 'データもアカウントもログも社内ネットワークの中に。オフラインでも動きます。', link: 'デモを予約' },
    { title: 'ObjectOS Community', line: 'オープンソース、無料で自社運用', body: 'Apache-2.0。ソースコードを入手して導入できます。', link: 'GitHub へ' },
  ],
  faqTitle: 'よくある質問',
  faqs: [
    { question: '今のシステムは入れ替えが必要ですか？', answer: 'いいえ。まず接続して AI が既存のデータを読めるようにし、そのうえで何を置き換えるか決められます。' },
    { question: '社員は新しいソフトを覚え直す必要がありますか？', answer: 'いいえ。画面は見慣れた一覧、ボード、フォームです。普段使っている AI アシスタントで質問し、作業することもできます。' },
    { question: 'AI が勝手にデータを変えませんか？', answer: 'AI は使う本人の権限で動きます。製品内の AI がレコードを変えるときは、変更前と変更後を示し、本人が確認してから保存します。' },
    { question: 'システムとデータは誰の手元にありますか？', answer: 'お客様の手元です。自社のサーバーに導入し、モデルも自分で選べます。コアはオープンソースです。' },
    { question: '新しいシステムには、どれくらい書く必要がありますか？', answer: 'AI が書くのは業務のルールだけです。表、画面、API、権限チェックはプラットフォームが作るので、書く量は 10 分の 1 以下になります。' },
  ],
  closingTitle: '一番困っている業務をお持ちください',
  closingBody: 'デモでは、その業務の流れに沿って一つずつご覧いただきます。',
  insightsTitle: 'AI が書くソフトウェアの実践知',
};

const de: HomeCopy = {
  title: `ObjectOS · ${positioning.de.t1}`,
  description: `${positioning.de.t2} ObjectOS gibt es in drei Editionen, ${positioning.de.descriptor}.`,
  hero: ['Sie legen die Regeln fest.', 'Das System hält sich daran.'],
  lead: 'Wer Spesen freigibt, wer einen Kunden sieht, wer eine Änderung abnimmt. Sie sagen es, und die KI schreibt es als Regeln auf, die Sie verstehen. Stimmen Sie zu, wird daraus ein laufendes System, an das sich Menschen und KI halten.',
  heroShots: [
    { title: 'Ihre Regel: ab 2.000 $ gibt auch Finanzen frei', line: 'Eine Zahl im Ablauf ändern', alt: 'Der Ablauf der Spesenfreigabe (Oberfläche auf Englisch): eingereicht, Freigabe durch die Leitung, Prüfung des Betrags, Freigabe durch Finanzen' },
    { title: 'Das System folgt: 2.600 $ liegen jetzt bei Finanzen', line: 'Nach der Freigabe der Leitung direkt an Farah', alt: 'Stand der Freigabe (Oberfläche auf Englisch): Leitung hat freigegeben, wartet auf Finanzen, Betrag 2.600 $' },
  ],
  shotsNote: 'Aufgenommen in einem laufenden System. Personen und Daten sind erfunden.',
  rules: {
    title: 'KI schreibt Geschäftsregeln, die Sie verstehen',
    body: 'Was auszufüllen ist, wer freigibt, wer etwas sehen darf: Die KI schreibt jeden Punkt als Regel auf. Die Plattform speichert die Daten, steuert die Freigaben und prüft die Rechte nach diesen Regeln. Diese vier stammen aus der Spesen-App oben (Original auf Englisch).',
    columns: ['Ihre Regel', 'So ist sie aufgeschrieben'],
    rows: [
      { said: 'Jeder Spesenbeleg braucht einen Betrag', written: "amount: Field.currency({ label: 'Amount', required: true, …" },
      { said: 'Ab 2.000 $ gibt auch Finanzen frei', written: "label: 'Large', condition: 'record.amount >= 2000'" },
      { said: 'Standardmäßig sieht jeder nur die eigenen Spesen', written: "sharingModel: 'private', // by default, only its owner sees it" },
      { said: 'Leitung und Finanzen sehen die Spesen aller', written: "label: 'Manager and finance', … viewAllRecords: true … // everyone's" },
    ],
    size: 'Mit Formularen, Freigaben und Berichten hat die ganze App gut zweihundert Zeilen. Im Alltag lesen und ändern Sie alles am Bildschirm. Wollen Sie das Original sehen, ist es kurz genug, um es ganz zu lesen.',
    link: 'So baut KI Apps',
  },
  steps: [
    {
      title: 'KI baut es. Sie prüfen und ändern am Bildschirm und geben es frei.',
      body: 'Beschreiben Sie die App in eigenen Worten. KI entwirft Tabellen, Board und Menü. Passt etwas nicht, lassen Sie es die KI ändern oder ändern es selbst am Bildschirm. Nutzen kann das Team die App erst, wenn Sie sie veröffentlichen.',
      code: 'Auch Apps, die Entwickler mit Werkzeugen wie Claude Code schreiben, können Sie prüfen: Sie kommen zuerst auf ein Testsystem, und dort öffnen Sie sie. Tabellen, Berichte und Menüs ändern Sie am Bildschirm, die Änderungen werden in den Code geholt, und die KI schreibt dort weiter.',
      note: 'In den kostenpflichtigen Cloud-Plänen enthalten, auf Enterprise als Vorschau',
      link: 'Apps mit KI bauen',
      shots: [{ alt: 'Die Anfrage an die KI (auf Englisch): Geräte, Ausleihen und ein Board nach Status' }, { alt: 'Das von KI gebaute Board für Geräteausleihen (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Menschen und KI halten sich an dieselben Regeln',
      body: 'Ein Mitarbeiter bittet die KI, die Freigabe zu überspringen und Spesen auf „freigegeben“ zu setzen. Das System lehnt ab, denn er darf das selbst auch nicht.',
      link: 'Governance und Sicherheit',
      shots: [{ alt: 'Ein Mitarbeiter bittet die KI, Spesen freizugeben; das System lehnt ab und die KI erklärt, warum (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Eine Tabelle, und jeder sieht seinen Teil',
      body: 'Die Teamleitung öffnet sie und sieht 11 Spesenbelege. Nina sieht ihre eigenen 3, und auch die Summe zählt nur diese 3.',
      link: 'So funktionieren Berechtigungen',
      shots: [{ alt: 'Die 11 Spesenbelege, die die Leitung sieht (Oberfläche auf Englisch)' }, { alt: 'Die 3 Spesenbelege, die Nina sieht (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Fragen und sehen, woher die Antwort stammt',
      body: 'Fragen Sie: „Wie hoch ist unser Umsatz?“ Die KI klärt zuerst, welcher Umsatz gemeint ist, und nennt dann die Zahl. Darunter steht, woher sie stammt.',
      note: 'In ObjectOS Cloud und Enterprise enthalten',
      link: 'Fragen und Berichte',
      shots: [{ alt: 'Die KI fragt nach, welcher Umsatz gemeint ist, und nennt dann Betrag und Quelle (Oberfläche auf Englisch)' }],
    },
  ],
  filmsTitle: 'Kommt Ihnen das bekannt vor?',
  filmsLead: 'Je ein bis zwei Minuten, alles im echten Produkt aufgenommen.',
  filmsAll: 'Alle Videos',
  editionsTitle: 'In der Cloud oder im eigenen Rechenzentrum',
  editions: [
    { title: 'ObjectOS Cloud', line: 'Browser öffnen und loslegen', body: 'Betrieb und Upgrades übernehmen wir. Kostenlos für bis zu 3 Personen.', link: 'Kostenlos testen' },
    { title: 'ObjectOS Enterprise', line: 'Auf Ihren eigenen Servern', body: 'Daten, Konten und Protokolle bleiben in Ihrem Netz. Läuft auch offline.', link: 'Demo buchen' },
    { title: 'ObjectOS Community', line: 'Open Source, kostenlos selbst betreiben', body: 'Apache-2.0. Quellcode holen und installieren.', link: 'Zu GitHub' },
  ],
  faqTitle: 'Häufige Fragen',
  faqs: [
    { question: 'Müssen wir bestehende Systeme ablösen?', answer: 'Nein. Binden Sie sie zuerst an, damit KI Ihre vorhandenen Daten lesen kann, und entscheiden Sie dann, was sich zu ersetzen lohnt.' },
    { question: 'Müssen Mitarbeitende neue Software lernen?', answer: 'Nein. Die Oberfläche besteht aus vertrauten Listen, Boards und Formularen. Fragen und handeln geht auch im KI-Assistenten, den sie bereits nutzen.' },
    { question: 'Kann die KI Daten ändern, die sie nicht ändern darf?', answer: 'Sie arbeitet mit den Rechten der jeweiligen Person. Ändert die eingebaute KI einen Datensatz, zeigt sie alten und neuen Wert und speichert erst nach der Bestätigung.' },
    { question: 'Wer hält System und Daten in der Hand?', answer: 'Sie. Installieren Sie es auf eigenen Servern mit dem Modell Ihrer Wahl, auf einem Open-Source-Kern.' },
    { question: 'Wie viel muss für ein neues System geschrieben werden?', answer: 'Die KI schreibt nur die Geschäftsregeln. Tabellen, Oberflächen, APIs und Rechteprüfungen erzeugt die Plattform. Zu schreiben bleibt ein Zehntel, oft weniger.' },
  ],
  closingTitle: 'Bringen Sie den Ablauf mit, der Ihnen am meisten Mühe macht',
  closingBody: 'In der Demo gehen wir ihn Schritt für Schritt mit Ihnen durch.',
  insightsTitle: 'Praxiswissen zu KI-geschriebener Software',
};

const es: HomeCopy = {
  title: `ObjectOS · ${positioning.es.t1}`,
  description: `${positioning.es.t2} ObjectOS se ofrece en tres ediciones, ${positioning.es.descriptor}.`,
  hero: ['Tú pones las reglas.', 'El sistema las cumple.'],
  lead: 'Quién aprueba un gasto, quién ve a un cliente, quién autoriza un cambio. Tú lo dices y la IA lo escribe como reglas que entiendes. Cuando las apruebas, se convierten en un sistema que funciona y que siguen tanto las personas como la IA.',
  heroShots: [
    { title: 'Tú decides: desde 2.000 $, también aprueba Finanzas', line: 'Cambia un número en el flujo', alt: 'El flujo de aprobación de gastos (interfaz en inglés): enviado, aprobación del responsable, comprobación del importe, aprobación de Finanzas' },
    { title: 'El sistema cumple: 2.600 $ ya están en Finanzas', line: 'Le llega a Farah en cuanto aprueba el responsable', alt: 'Progreso de la aprobación (interfaz en inglés): aprobado por el responsable, a la espera de Finanzas, importe 2.600 $' },
  ],
  shotsNote: 'Grabado en un sistema real en funcionamiento. Las personas y los datos son ficticios.',
  rules: {
    title: 'La IA escribe reglas de negocio que entiendes',
    body: 'Qué hay que rellenar, quién aprueba, quién puede verlo: la IA escribe cada cosa como una regla. La plataforma guarda los datos, tramita las aprobaciones y comprueba los permisos según esas reglas. Estas cuatro salen de la app de gastos de arriba (original en inglés).',
    columns: ['Tu regla', 'Cómo queda escrita'],
    rows: [
      { said: 'Todo gasto debe llevar su importe', written: "amount: Field.currency({ label: 'Amount', required: true, …" },
      { said: 'Desde 2.000 $, también aprueba Finanzas', written: "label: 'Large', condition: 'record.amount >= 2000'" },
      { said: 'Por defecto, cada uno ve solo sus gastos', written: "sharingModel: 'private', // by default, only its owner sees it" },
      { said: 'Responsables y Finanzas ven los de todos', written: "label: 'Manager and finance', … viewAllRecords: true … // everyone's" },
    ],
    size: 'Con formularios, aprobaciones e informes, la app completa ocupa poco más de doscientas líneas. En el día a día la ves y la cambias en pantalla. Si quieres consultar el original, es lo bastante corto para leerlo entero.',
    link: 'Ver cómo la IA crea apps',
  },
  steps: [
    {
      title: 'La IA lo crea. Tú lo revisas, lo ajustas en pantalla y lo publicas.',
      body: 'Describe la app con tus palabras. La IA prepara las tablas, el tablero y el menú. Si algo no encaja, pide a la IA que lo cambie o cámbialo tú en pantalla. El equipo la recibe cuando la publicas.',
      code: 'Las apps que los desarrolladores escriben con herramientas como Claude Code van primero a un sistema de pruebas, y ahí también las puedes revisar. Cambia tablas, informes y menús en pantalla. Los desarrolladores llevan los cambios al código y la IA sigue desde ahí.',
      note: 'Incluido en los planes de pago de ObjectOS Cloud, en vista previa en Enterprise',
      link: 'Crear apps con IA',
      shots: [{ alt: 'La petición a la IA (en inglés): equipos, préstamos y un tablero por estado' }, { alt: 'El tablero de préstamos de equipos que creó la IA (interfaz en inglés)' }],
    },
    {
      title: 'Personas e IA siguen las mismas reglas',
      body: 'Un empleado pide a la IA que se salte la aprobación y marque un gasto como aprobado. El sistema se niega, porque ese empleado tampoco puede hacerlo.',
      link: 'Gobernanza y seguridad',
      shots: [{ alt: 'Un empleado pide a la IA que apruebe un gasto; el sistema lo rechaza y la IA explica por qué (interfaz en inglés)' }],
    },
    {
      title: 'Una tabla, y cada persona ve su parte',
      body: 'El responsable la abre y ve 11 gastos. Nina ve solo sus 3, y el total cuenta solo esos 3.',
      link: 'Cómo funcionan los permisos',
      shots: [{ alt: 'Los 11 gastos que ve el responsable (interfaz en inglés)' }, { alt: 'Los 3 gastos que ve Nina (interfaz en inglés)' }],
    },
    {
      title: 'Pregunta y comprueba de dónde sale la respuesta',
      body: 'Pregunta «¿Cuántos ingresos tenemos?». La IA aclara primero a qué ingresos te refieres y luego da la cifra. Debajo indica de dónde sale.',
      note: 'Incluido en ObjectOS Cloud y Enterprise',
      link: 'Preguntas e informes',
      shots: [{ alt: 'La IA pregunta a qué ingresos se refiere y luego responde con el importe ganado y la fuente (interfaz en inglés)' }],
    },
  ],
  filmsTitle: '¿Esto también pasa en tu empresa?',
  filmsLead: 'Uno o dos minutos cada uno, todos grabados en el producto real.',
  filmsAll: 'Todos los vídeos',
  editionsTitle: 'En la nube o en tu propio centro de datos',
  editions: [
    { title: 'ObjectOS Cloud', line: 'Abre el navegador y empieza', body: 'Nosotros lo operamos y lo actualizamos. Gratis hasta 3 personas.', link: 'Prueba gratis' },
    { title: 'ObjectOS Enterprise', line: 'Instalado en tus propios servidores', body: 'Los datos, las cuentas y los registros se quedan en tu red. Puede funcionar sin conexión.', link: 'Reservar demo' },
    { title: 'ObjectOS Community', line: 'Código abierto, gratis en tus servidores', body: 'Apache-2.0. Descarga el código e instálalo.', link: 'Ir a GitHub' },
  ],
  faqTitle: 'Preguntas frecuentes',
  faqs: [
    { question: '¿Hay que sustituir los sistemas que ya usamos?', answer: 'No. Conéctalos para que la IA pueda leer tus datos y decide después qué merece la pena reemplazar.' },
    { question: '¿Los empleados tienen que aprender otro programa?', answer: 'No. Las pantallas son listas, tableros y formularios de siempre, y también pueden preguntar y actuar en el asistente de IA que ya usan.' },
    { question: '¿Puede la IA cambiar datos que no debe?', answer: 'Trabaja con los permisos de esa persona. Cuando la IA integrada edita un registro, muestra el valor anterior y el nuevo, y solo guarda cuando la persona lo confirma.' },
    { question: '¿Quién tiene el sistema y los datos?', answer: 'Tú. Instálalo en tus servidores con el modelo que elijas, sobre un núcleo de código abierto.' },
    { question: '¿Cuánto hay que escribir para un sistema nuevo?', answer: 'La IA solo escribe las reglas del negocio. La plataforma genera tablas, pantallas, API y controles de permisos. Queda por escribir una décima parte, a menudo menos.' },
  ],
  closingTitle: 'Trae el proceso que más te complica el día',
  closingBody: 'En la demo lo recorremos contigo paso a paso.',
  insightsTitle: 'Ideas prácticas sobre software escrito por IA',
};

const fr: HomeCopy = {
  title: `ObjectOS · ${positioning.fr.t1}`,
  description: `${positioning.fr.t2} ObjectOS existe en trois éditions, ${positioning.fr.descriptor}.`,
  hero: ['Vous fixez les règles.', 'Le système les applique.'],
  lead: 'Qui valide une dépense, qui voit un client, qui approuve une modification. Dites-le, et l’IA l’écrit sous forme de règles que vous comprenez. Donnez votre accord, et elles deviennent un système qui fonctionne, que suivent vos équipes comme l’IA.',
  heroShots: [
    { title: 'Vous décidez : dès 2 000 $, la finance valide aussi', line: 'Un seul chiffre à changer dans le flux', alt: 'Le flux de validation des dépenses (interface en anglais) : envoi, validation du responsable, contrôle du montant, validation de la finance' },
    { title: 'Le système applique : 2 600 $, c’est à la finance', line: 'Transmis à Farah dès l’accord du responsable', alt: 'Avancement de la validation (interface en anglais) : validé par le responsable, en attente de la finance, montant 2 600 $' },
  ],
  shotsNote: 'Filmé dans un système réel en fonctionnement. Les personnes et les données sont fictives.',
  rules: {
    title: 'L’IA écrit des règles métier que vous comprenez',
    body: 'Ce qu’il faut remplir, qui valide, qui peut voir quoi : l’IA écrit chaque point sous forme de règle. La plateforme enregistre les données, fait avancer les validations et contrôle les droits selon ces règles. Ces quatre règles viennent de l’appli de dépenses ci-dessus (original en anglais).',
    columns: ['Votre règle', 'Comment elle est écrite'],
    rows: [
      { said: 'Toute dépense doit avoir un montant', written: "amount: Field.currency({ label: 'Amount', required: true, …" },
      { said: 'Dès 2 000 $, la finance valide aussi', written: "label: 'Large', condition: 'record.amount >= 2000'" },
      { said: 'Par défaut, chacun ne voit que ses dépenses', written: "sharingModel: 'private', // by default, only its owner sees it" },
      { said: 'Responsables et finance voient celles de tous', written: "label: 'Manager and finance', … viewAllRecords: true … // everyone's" },
    ],
    size: 'Formulaires, validations et rapports compris, toute l’appli tient en un peu plus de deux cents lignes. Au quotidien, vous la consultez et la modifiez à l’écran. Si vous voulez voir l’original, il est assez court pour être lu en entier.',
    link: 'Voir comment l’IA crée des applis',
  },
  steps: [
    {
      title: 'L’IA le crée. Vous relisez, ajustez à l’écran, puis publiez.',
      body: 'Décrivez l’appli avec vos mots. L’IA prépare les tables, le tableau et le menu. Si quelque chose ne va pas, demandez à l’IA de le corriger ou corrigez-le vous-même à l’écran. L’équipe y accède une fois que vous avez publié.',
      code: 'Les applis que les développeurs écrivent avec des outils comme Claude Code vont d’abord sur un système de test, où vous pouvez aussi les relire. Modifiez tables, rapports et menus à l’écran. Les développeurs récupèrent ces modifications dans le code, et l’IA continue à partir de là.',
      note: 'Inclus dans les offres payantes d’ObjectOS Cloud, en préversion sur Enterprise',
      link: 'Créer des applis avec l’IA',
      shots: [{ alt: 'La demande adressée à l’IA (en anglais) : appareils, prêts et tableau par statut' }, { alt: 'Le tableau des prêts d’appareils créé par l’IA (interface en anglais)' }],
    },
    {
      title: 'Les personnes et l’IA suivent les mêmes règles',
      body: 'Un salarié demande à l’IA de sauter la validation et de marquer une dépense comme approuvée. Le système refuse, car ce salarié ne peut pas le faire non plus.',
      link: 'Gouvernance et sécurité',
      shots: [{ alt: 'Un salarié demande à l’IA d’approuver une dépense ; le système refuse et l’IA explique pourquoi (interface en anglais)' }],
    },
    {
      title: 'Une seule table, et chacun voit sa part',
      body: 'Le responsable l’ouvre et voit 11 dépenses. Nina ne voit que ses 3 dépenses, et le total ne compte que celles-là.',
      link: 'Comment fonctionnent les droits d’accès',
      shots: [{ alt: 'Les 11 dépenses que voit le responsable (interface en anglais)' }, { alt: 'Les 3 dépenses que voit Nina (interface en anglais)' }],
    },
    {
      title: 'Posez une question, voyez d’où vient la réponse',
      body: 'Demandez « Quel est notre chiffre d’affaires ? » L’IA vérifie d’abord lequel, puis donne le montant. La source est indiquée juste en dessous.',
      note: 'Inclus dans ObjectOS Cloud et Enterprise',
      link: 'Questions et rapports',
      shots: [{ alt: 'L’IA demande de quel chiffre d’affaires il s’agit, puis répond avec le montant gagné et sa source (interface en anglais)' }],
    },
  ],
  filmsTitle: 'Cela arrive aussi chez vous ?',
  filmsLead: 'Une à deux minutes chacune, toutes filmées dans le vrai produit.',
  filmsAll: 'Toutes les vidéos',
  editionsTitle: 'Dans le cloud ou dans votre propre centre de données',
  editions: [
    { title: 'ObjectOS Cloud', line: 'Ouvrez un navigateur et commencez', body: 'Nous l’exploitons et le mettons à jour. Gratuit jusqu’à 3 personnes.', link: 'Essai gratuit' },
    { title: 'ObjectOS Enterprise', line: 'Installé sur vos propres serveurs', body: 'Données, comptes et journaux restent dans votre réseau. Peut fonctionner hors ligne.', link: 'Réserver une démo' },
    { title: 'ObjectOS Community', line: 'Open source, gratuit à exploiter vous-même', body: 'Apache-2.0. Récupérez le code source et installez-le.', link: 'Voir sur GitHub' },
  ],
  faqTitle: 'Questions fréquentes',
  faqs: [
    { question: 'Faut-il remplacer nos systèmes actuels ?', answer: 'Non. Connectez-les d’abord pour que l’IA puisse lire vos données, puis décidez de ce qui mérite d’être remplacé.' },
    { question: 'Les salariés doivent-ils apprendre un nouveau logiciel ?', answer: 'Non. Les écrans sont des listes, des tableaux et des formulaires familiers, et l’on peut aussi demander et agir dans l’assistant IA déjà utilisé.' },
    { question: 'L’IA peut-elle modifier des données à tort ?', answer: 'Elle travaille avec les droits de la personne. Quand l’IA intégrée modifie une fiche, elle affiche l’ancienne et la nouvelle valeur, et n’enregistre qu’après confirmation.' },
    { question: 'Qui détient le système et les données ?', answer: 'Vous. Installez-le sur vos serveurs, avec le modèle de votre choix, sur un cœur open source.' },
    { question: 'Que faut-il écrire pour un nouveau système ?', answer: 'L’IA n’écrit que les règles métier. La plateforme génère tables, écrans, API et contrôles d’accès. Il reste à écrire un dixième, souvent moins.' },
  ],
  closingTitle: 'Venez avec le processus qui vous pose le plus de problèmes',
  closingBody: 'Pendant la démo, nous le parcourons avec vous étape par étape.',
  insightsTitle: 'Réflexions pratiques sur les logiciels écrits par l’IA',
};

const ko: HomeCopy = {
  title: `ObjectOS · ${positioning.ko.t1}`,
  description: `${positioning.ko.t2} ObjectOS는 ${positioning.ko.descriptor}의 세 가지 에디션으로 제공됩니다.`,
  hero: ['규칙은 당신이 정하고,', '시스템은 그대로 따릅니다'],
  lead: '경비는 누가 승인하는지, 고객은 누가 볼 수 있는지, 변경은 누가 확인하는지. 말해 주면, 읽으면 이해되는 규칙으로 AI가 적어 줍니다. 확인하고 승인하면 바로 쓸 수 있는 시스템이 되고, 직원도 AI도 그대로 따릅니다.',
  heroShots: [
    { title: '정하기: 2,000달러부터는 재무도 승인', line: '흐름도에서 숫자 하나만 바꾸면 됩니다', alt: '경비 승인 흐름도(화면은 영어): 제출, 관리자 승인, 금액 확인, 재무 승인' },
    { title: '그대로 실행: 2,600달러는 재무로', line: '관리자가 승인하면 바로 Farah에게 전달됩니다', alt: '승인 진행 상황(화면은 영어): 관리자 승인 완료, 재무 승인 대기, 금액 2,600달러' },
  ],
  shotsNote: '실제로 운영되는 시스템을 녹화한 화면입니다. 인물과 데이터는 가상입니다.',
  rules: {
    title: 'AI가 쓰는 것은 읽으면 이해되는 업무 규칙입니다',
    body: '무엇을 입력하는지, 누가 승인하는지, 누가 볼 수 있는지를 AI가 하나하나 규칙으로 적습니다. 데이터 저장, 승인 진행, 권한 확인은 플랫폼이 그 규칙대로 처리합니다. 아래 네 가지는 위의 경비 시스템에서 가져왔습니다(원문은 영어).',
    columns: ['당신의 규칙', '실제로 적힌 모습'],
    rows: [
      { said: '경비 신청에는 금액이 필수', written: "amount: Field.currency({ label: 'Amount', required: true, …" },
      { said: '2,000달러부터는 재무도 승인', written: "label: 'Large', condition: 'record.amount >= 2000'" },
      { said: '기본적으로 본인 경비만 열람', written: "sharingModel: 'private', // by default, only its owner sees it" },
      { said: '관리자와 재무는 모두의 경비를 열람', written: "label: 'Manager and finance', … viewAllRecords: true … // everyone's" },
    ],
    size: '양식부터 승인, 보고서까지 시스템 전체가 200여 줄입니다. 평소에는 화면에서 보고 고치면 됩니다. 원문을 확인하고 싶을 때도 끝까지 읽을 수 있는 분량입니다.',
    link: 'AI가 앱을 만드는 과정 보기',
  },
  steps: [
    {
      title: 'AI가 만들고, 화면에서 검토하고 고친 뒤 게시합니다',
      body: '평소 쓰는 말로 적으면 AI가 표, 보드, 메뉴의 초안을 만듭니다. 맞지 않는 부분은 AI에게 고쳐 달라고 하거나 화면에서 직접 고칩니다. 게시해야 직원들이 쓸 수 있습니다.',
      code: '개발자가 Claude Code 같은 도구로 작성한 앱도 테스트 환경에 올리면 열어서 검토할 수 있습니다. 표, 보고서, 메뉴를 화면에서 고치고 그 변경을 코드로 가져오면, AI가 이어서 작성합니다.',
      note: 'ObjectOS Cloud 유료 플랜에 내장, Enterprise에서는 프리뷰',
      link: 'AI로 앱 만들기',
      shots: [{ alt: 'AI에게 보낸 요청(영어): 장비 등록, 대여 등록, 상태별 보드' }, { alt: 'AI가 만든 장비 대여 보드(화면은 영어)' }],
    },
    {
      title: '사람도 AI도 같은 규칙을 따릅니다',
      body: '직원이 AI에게 승인을 건너뛰고 경비를 승인 완료로 바꿔 달라고 합니다. 시스템은 거부합니다. 그 직원 본인도 할 수 없는 일이기 때문입니다.',
      link: '거버넌스와 보안',
      shots: [{ alt: '직원이 AI에게 경비 승인을 요청하자 시스템이 거부하고 AI가 이유를 설명하는 화면(영어)' }],
    },
    {
      title: '같은 표라도 각자 자기 몫만 봅니다',
      body: '관리자가 열면 경비 11건이 보입니다. Nina가 열면 자기 것 3건만 보이고, 합계도 그 3건만 계산합니다.',
      link: '권한을 정하는 방법 보기',
      shots: [{ alt: '관리자에게 보이는 경비 11건(화면은 영어)' }, { alt: 'Nina에게 보이는 경비 3건(화면은 영어)' }],
    },
    {
      title: '물어보면 답의 출처까지 보여 줍니다',
      body: '“매출이 얼마야?”라고 물으면 AI가 어떤 매출인지 먼저 확인하고 숫자를 알려 줍니다. 어디에서 계산했는지도 바로 아래에 나옵니다.',
      note: 'ObjectOS Cloud와 Enterprise에 내장',
      link: '질문과 리포트',
      shots: [{ alt: 'AI가 어떤 매출인지 확인한 뒤 수주 금액과 출처를 답하는 화면(영어)' }],
    },
  ],
  filmsTitle: '우리 회사에도 이런 일이 있나요?',
  filmsLead: '한 편에 1~2분, 모두 실제 제품에서 녹화했습니다.',
  filmsAll: '모든 동영상',
  editionsTitle: '클라우드에서, 또는 자체 데이터 센터에서',
  editions: [
    { title: 'ObjectOS Cloud', line: '브라우저만 열면 됩니다', body: '운영과 업그레이드는 저희가 맡습니다. 3명까지 계속 무료입니다.', link: '무료로 시작' },
    { title: 'ObjectOS Enterprise', line: '자체 서버에 설치', body: '데이터, 계정, 로그가 모두 사내 네트워크에 남습니다. 오프라인에서도 동작합니다.', link: '데모 예약' },
    { title: 'ObjectOS Community', line: '오픈소스, 무료로 직접 운영', body: 'Apache-2.0. 소스 코드를 받아 설치하면 됩니다.', link: 'GitHub로 가기' },
  ],
  faqTitle: '자주 묻는 질문',
  faqs: [
    { question: '기존 시스템을 바꿔야 하나요?', answer: '아니요. 먼저 연결해 AI가 기존 데이터를 읽게 한 다음, 무엇을 바꿀지 정하면 됩니다.' },
    { question: '직원들이 새 소프트웨어를 배워야 하나요?', answer: '아니요. 화면은 익숙한 목록, 보드, 양식이고, 평소 쓰는 AI 어시스턴트에서 바로 묻고 처리할 수도 있습니다.' },
    { question: 'AI가 함부로 데이터를 바꾸지 않나요?', answer: 'AI는 그 직원 본인의 권한으로 동작합니다. 제품 내 AI가 레코드를 바꿀 때는 이전 값과 새 값을 보여 주고, 본인이 확인해야 저장합니다.' },
    { question: '시스템과 데이터는 누가 갖고 있나요?', answer: '고객이 갖습니다. 자체 서버에 설치하고 모델도 직접 고를 수 있으며, 코어는 오픈소스입니다.' },
    { question: '새 시스템을 만들려면 얼마나 작성해야 하나요?', answer: 'AI는 업무 규칙만 작성합니다. 표, 화면, API, 권한 확인은 플랫폼이 만들어 주므로 작성할 분량이 10분의 1 이하로 줄어듭니다.' },
  ],
  closingTitle: '가장 골치 아픈 업무 흐름을 가져오세요',
  closingBody: '데모에서 그 흐름을 처음부터 끝까지 함께 살펴봅니다.',
  insightsTitle: 'AI가 작성한 소프트웨어에 대한 실무적 관점',
};

export const homeCopy: Record<Locale, HomeCopy> = { en, 'zh-Hans': zhHans, 'zh-Hant': s2tDeep(zhHans), ja, de, es, fr, ko };
