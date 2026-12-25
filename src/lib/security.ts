import { s2t } from './zhconvert';
import type { Locale } from './i18n';
import { positioning } from './positioning';

/**
 * Where security reports go. This is the address docs.objectos.ai already
 * publishes (reference/security "Vulnerability disclosure" and
 * resources/support, which also sets the one-business-day reply), so the site
 * and the docs name one mailbox. `public/.well-known/security.txt` carries the
 * same address as its `Contact:`; `pnpm seo:smoke` checks that they agree.
 */
export const SECURITY_CONTACT = 'security@objectstack.ai';

export interface SecurityCopy {
  title: string;
  description: string;
  eyebrow: string;
  hero: [string, string];
  lead: string;
  metrics: { value: string; label: string }[];
  /**
   * Section kickers (the small uppercase line above each h2). They are short
   * phrases that say what the section answers, never a copy of the heading
   * under them: the eyebrow and the h2 used to print the same string five
   * times on this page.
   */
  residencyKicker: string;
  residencyTitle: string;
  residencyLead: string;
  residencyColumns: [string, string, string];
  residencyRows: { data: string; location: string; leaves: string }[];
  aiKicker: string;
  aiTitle: string;
  aiLead: string;
  aiSteps: { title: string; copy: string }[];
  permissionKicker: string;
  permissionTitle: string;
  permissionLead: string;
  permissionLayers: { title: string; copy: string }[];
  /**
   * The hub's sub-sections. /security/ is the one menu entry for trust; the
   * trust center and the permissions page keep their URLs and are reached
   * from these two cards (and from the footer). `slug` is the marketing page
   * the card opens; SecurityPage.astro localizes the href.
   */
  hubKicker: string;
  hubTitle: string;
  hubLead: string;
  hubPages: { slug: 'trust-center' | 'permissions'; title: string; copy: string; cta: string }[];
  deploymentKicker: string;
  deploymentTitle: string;
  deploymentLead: string;
  deployments: { title: string; copy: string }[];
  faqKicker: string;
  faqTitle: string;
  faqs: { question: string; answer: string }[];
  /**
   * Vulnerability disclosure: where to report, what to include, what happens
   * next, and the safe-harbour terms. The address itself is not copy — it is
   * `SECURITY_CONTACT`, the one value this section, the docs' support page and
   * `public/.well-known/security.txt` all name. `pnpm seo:smoke` fails when
   * security.txt and the built page name different addresses.
   */
  disclosureKicker: string;
  disclosureTitle: string;
  disclosureLead: string;
  disclosureContactLabel: string;
  disclosureFacts: { label: string; value: string }[];
  disclosureIncludeTitle: string;
  disclosureInclude: string[];
  disclosureProcessTitle: string;
  disclosureProcess: string[];
  disclosureSafeHarbourTitle: string;
  disclosureSafeHarbour: string;
  disclosureSafeHarbourRules: string[];
  ctaKicker: string;
  ctaTitle: string;
  ctaCopy: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

const zhHans: SecurityCopy = {
  title: '安全与治理 · ObjectOS',
  description: '了解 ObjectOS 如何让 AI Agent 安全接触业务数据，并在 ObjectOS 企业版私有部署中保护权限边界、审批和审计证据。',
  eyebrow: '安全与治理',
  hero: ['让 AI Agent 安全接触', '真实业务数据'],
  lead: `ObjectOS 有三个版本：${positioning['zh-Hans'].descriptor}。它不把 AI 挡在业务系统外面，而是让 Agent 在明确的身份、权限、工具、审批和审计边界内工作。在自托管部署中——Community 或 ObjectOS 企业版（私有部署）——数据仍在你的基础设施里；在每个版本中，AI 的每一步都受 ObjectStack 运行时约束。`,
  metrics: [
    { value: 'Agent', label: '继承用户身份' },
    { value: 'Tool', label: '受控工具访问' },
    { value: 'Audit', label: '审批与审计留痕' },
  ],
  residencyKicker: '数据放在哪里',
  residencyTitle: '数据驻留',
  residencyLead: '自托管部署（Community 或 ObjectOS 企业版）不要求你把业务数据搬到我们的云上。ObjectStack 运行时连接你的数据库、存储和身份系统，数据驻留边界由你的部署方式决定。',
  residencyColumns: ['数据类别', '存放位置', '是否离开网络'],
  residencyRows: [
    { data: '业务记录', location: '你的数据库', leaves: '否' },
    { data: '用户账号、会话、OAuth token', location: '你的数据库', leaves: '否' },
    { data: '审计日志', location: '你的数据库', leaves: '否' },
    { data: '上传文件', location: '本地磁盘、S3 或 R2', leaves: '否' },
    { data: '密钥与设置', location: '你的密钥管理器或加密设置存储', leaves: '否' },
    { data: 'AI 请求内容', location: '由你选择的模型提供方或本地模型处理', leaves: '仅在你配置外部模型时' },
  ],
  aiKicker: 'Agent 如何行动',
  aiTitle: 'AI Agent 安全模型',
  aiLead: 'ObjectOS 不把模型当作超级管理员。AI 先理解业务对象，再通过声明式工具查询、分析或触发动作；工具输入经过校验，每次调用都受同一套权限系统约束；产品内 AI 要等用户确认后才会改动一条记录。',
  aiSteps: [
    { title: '以用户身份行动', copy: 'Agent 代表某个登录用户执行任务，而不是使用不受限制的后台账号。用户看不到的记录，Agent 也看不到。' },
    { title: '通过工具访问对象', copy: 'Agent 调用 query、action、metadata 等结构化工具，不直接拥有数据库连接，也不会把整张表塞进提示词。' },
    { title: '改动等人确认', copy: '产品内 AI 提出记录修改时列出新旧值，用户本人确认后才以其权限执行。在 ObjectOS Cloud 中，AI Builder 对已上线且已有记录的应用所做的变更存为草稿，由人来发布。' },
    { title: '留下审计证据', copy: '记录的读取与写入、批准、拒绝和权限变更都写入审计日志，方便安全复盘和合规取证。界面内 AI 每次工具调用的审计属于 ObjectOS 企业版的 AI 治理。' },
  ],
  permissionKicker: '谁能做什么',
  permissionTitle: '权限与审计',
  permissionLead: '权限模型沿用企业软件成熟词汇：身份、角色、权限集、记录访问和字段安全。简单应用可以只用权限集，复杂 CRM 或多租户应用可以逐层加上更细边界。',
  permissionLayers: [
    { title: '身份', copy: '认证用户、组织、成员关系、会话和 API key 都在你的项目数据库中。' },
    { title: '权限集', copy: '授予应用访问、对象 CRUD、字段读写、系统能力和集成能力。' },
    { title: '记录访问', copy: '通过所有权、组织作用域、共享规则或显式共享决定用户能触达哪些行。' },
    { title: '字段安全', copy: '即使用户能看到记录，敏感字段也可以隐藏或设为只读，并在 API、ObjectQL 和 Console 中统一生效。' },
    { title: '审计日志', copy: '记录 CRUD、权限授予、会话撤销和审批结果，ObjectOS 企业版还记录界面内 AI 的工具调用；审计行不可变，只能归档。' },
  ],
  hubKicker: '继续深入',
  hubTitle: '这一页背后的两张页面',
  hubLead: '本页是安全评审的入口。还有两张页面讲得更细：信任中心汇集评审材料；权限页把访问模型写成评审者能直接阅读的元数据。',
  hubPages: [
    { slug: 'trust-center', title: '信任中心', copy: '数据驻留、部署路径、身份、审批、审计，以及评审者签字前应当收到的安全评审材料包。', cta: '打开信任中心' },
    { slug: 'permissions', title: '权限与安全', copy: '角色、行级和字段级控制与它保护的对象一起声明，评审者以 diff 的形式阅读权限集；对人和 Agent 同样生效。', cta: '打开权限页' },
  ],
  deploymentKicker: '跑在哪里',
  deploymentTitle: '部署边界',
  deploymentLead: 'ObjectOS 企业版可在企业内网中运营 ObjectStack：一个 Node.js 运行时、你的数据库、你的密钥和你的入口层。需要更严格边界时，也可以使用文件制品和离线镜像。',
  deployments: [
    { title: 'VPC / 私有网络', copy: '运行在你的云账号或私有网络中，只开放必要的入站 HTTP/HTTPS 和数据库连接。' },
    { title: '本地服务器', copy: '用 Docker、systemd 或自有平台运行，连接本地数据库、对象存储和身份系统。' },
    { title: '隔离网络', copy: '企业版使用本地校验的离线隔离许可证，并关闭云控制面；Community 无需许可证即可离线运行。' },
    { title: '本地模型', copy: '可将 AI 服务指向 Ollama、vLLM 或内部模型端点，避免业务上下文发往外部模型提供方。' },
  ],
  faqKicker: '常见问题',
  faqTitle: '安全评审常见问题',
  faqs: [
    { question: 'ObjectOS 会回传数据吗？', answer: 'ObjectOS 企业版在线校验许可证，也可使用离线许可证离线校验。除此之外，除非你显式配置 OIDC、邮件、AI 提供方、Webhook 或外部存储等集成，否则业务数据不会离开你的部署。开源 ObjectStack 运行时没有遥测、不查许可证、也不检查更新。' },
    { question: 'AI 请求会发什么给模型厂商？', answer: '只会发送模型完成任务所需的对话上下文、工具定义和必要工具输出。你可以选择外部模型，也可以配置本地模型，让这些内容留在边界内。' },
    { question: '如何限制 Agent 写入？', answer: '可以使用只读数据源、对象级权限、字段级权限、动作权限，以及承载业务决定的流程审批节点。Agent 无法绕过运行时权限。产品内 AI 一次只改一条记录，要等用户确认，不能删除记录，也不能批量修改；在 ObjectOS Cloud 中，AI Builder 对已上线且已有记录的应用所做的变更存为草稿，由人来发布。' },
    { question: '谁负责 TLS、数据库加密和密钥管理？', answer: '这些属于你的部署责任。ObjectStack 运行时提供权限执行、审计、API key 哈希存储和设置加密；TLS、数据库静态加密、备份和密钥注入由你的基础设施负责。' },
    { question: '它适合合规行业吗？', answer: 'ObjectOS 提供访问控制、审计、数据驻留和隔离部署这些技术原语。具体认证取决于你的运行中部署，而不是单个二进制。' },
  ],
  disclosureKicker: '发现漏洞？',
  disclosureTitle: '漏洞披露',
  disclosureLead: '如发现 ObjectOS Cloud、ObjectOS 企业版、开源 ObjectStack 运行时及其软件包或本网站的安全问题，请通过邮件私下报告。请不要为安全问题创建公开的 GitHub issue、讨论或 pull request。',
  disclosureContactLabel: '报告邮箱',
  disclosureFacts: [
    { label: '确认收到', value: '1 个工作日内' },
    { label: '语言', value: '中文或英文' },
  ],
  disclosureIncludeTitle: '报告里请写明',
  disclosureInclude: [
    '受影响的产品和版本：Cloud 请注明测试的日期和时间，自管部署请注明镜像或软件包版本。',
    '复现步骤；如有概念验证（PoC），请一并附上。',
    '你观察到的影响：攻击者能读取、修改或执行什么。',
    '是否已告知他人，以及你计划公开的时间。',
    '联系方式，以及希望致谢时使用的署名（如需要）。',
  ],
  disclosureProcessTitle: '之后会发生什么',
  disclosureProcess: [
    '我们会在 1 个工作日内确认收到你的报告。',
    '我们会确认或排除该问题，并在修复期间持续同步进展。',
    '修复发布后，我们与你商定公开披露的日期；如你愿意，会署名致谢。',
  ],
  disclosureSafeHarbourTitle: '安全港',
  disclosureSafeHarbour: '我们视依照本政策进行的善意安全研究为已获授权，不会因此对你提起或支持任何法律行动。善意是指你：',
  disclosureSafeHarbourRules: [
    '只在你拥有或获准使用的账号和环境中测试，一旦触及不属于你的数据立即停止。',
    '除证明问题所需的最小范围外，不查看、留存、修改或删除他人的数据。',
    '不进行拒绝服务、垃圾信息、社会工程或物理攻击。',
    '在公开披露前，给我们合理的修复时间。',
  ],
  ctaKicker: '下一步',
  ctaTitle: '让 AI 接近业务，但不要让它越过边界。',
  ctaCopy: '先确认 Agent 如何识别用户、访问对象、触发动作、进入审批和留下审计，再把它接到真实业务数据上。',
  ctaPrimary: '阅读安全文档',
  ctaSecondary: '查看安全边界博客',
};

const en: SecurityCopy = {
  title: 'Security and Governance · ObjectOS',
  description: 'Learn how ObjectOS gives AI agents governed access to business data while protecting permissions, approvals, and audit evidence, including on ObjectOS Enterprise self-managed deployments.',
  eyebrow: 'Security and governance',
  hero: ['Give AI agents governed access', 'to real business data.'],
  lead: `ObjectOS comes in three editions, ${positioning.en.descriptor}. It lets agents read, analyze, and move work forward inside explicit boundaries for identity, permissions, tools, approvals, and audit. On a self-hosted deployment (Community or Enterprise), data stays on your infrastructure; on every edition, every AI action is constrained by the ObjectStack runtime.`,
  metrics: [
    { value: 'Agent', label: 'inherits user identity' },
    { value: 'Tool', label: 'governed access path' },
    { value: 'Audit', label: 'approval and evidence' },
  ],
  residencyKicker: 'Where data lives',
  residencyTitle: 'Data residency',
  residencyLead: 'A self-hosted deployment (Community or Enterprise) does not require moving business data into our cloud: the ObjectStack runtime connects to your databases, storage, and identity systems, so residency follows your deployment boundary.',
  residencyColumns: ['Data', 'Location', 'Leaves boundary?'],
  residencyRows: [
    { data: 'Business records', location: 'Your database', leaves: 'No' },
    { data: 'Users, sessions, OAuth tokens', location: 'Your database', leaves: 'No' },
    { data: 'Audit logs', location: 'Your database', leaves: 'No' },
    { data: 'Uploaded files', location: 'Local disk, S3, or R2', leaves: 'No' },
    { data: 'Secrets and settings', location: 'Your secret manager or encrypted settings store', leaves: 'No' },
    { data: 'AI request context', location: 'Your chosen model provider or local model', leaves: 'Only if you configure an external model' },
  ],
  aiKicker: 'How agents act',
  aiTitle: 'AI agent safety model',
  aiLead: 'ObjectOS does not treat the model as an administrator. Agents work through business objects and use declarative tools to query, analyze, or trigger actions. Tool input is validated, every call is checked against the same permission system, and the in-product AI changes a record only after the user confirms it.',
  aiSteps: [
    { title: 'Acts as a user', copy: 'An agent represents a signed-in user, not an unrestricted service account. If the user cannot see a record, the agent cannot see it either.' },
    { title: 'Uses governed tools', copy: 'Agents call structured query, action, and metadata tools instead of holding raw database credentials or dumping whole tables into prompts.' },
    { title: 'Waits for a person', copy: 'The in-product AI proposes a record change with the old and new values, and runs it as the user only after that user confirms. On ObjectOS Cloud, an AI Builder change to a live app that already holds records is saved as a draft for a person to publish.' },
    { title: 'Leaves evidence', copy: 'Record reads and writes, approvals, rejections, and permission changes are written to the audit log. Per-call audit of the in-app AI’s tool calls is part of AI governance on Enterprise.' },
  ],
  permissionKicker: 'Who may do what',
  permissionTitle: 'Permissions and audit',
  permissionLead: 'The access model uses enterprise software vocabulary: identity, roles, permission sets, record access, and field security. Simple apps can start with permission sets; regulated, CRM, or multi-tenant apps can add finer boundaries later.',
  permissionLayers: [
    { title: 'Identity', copy: 'Users, organizations, memberships, sessions, and API keys live in your project database.' },
    { title: 'Permission sets', copy: 'Grant app access, object CRUD, field read/write, system capabilities, and integration capabilities.' },
    { title: 'Record access', copy: 'Ownership, organization scope, sharing rules, and explicit shares decide which rows a user can touch.' },
    { title: 'Field security', copy: 'Sensitive fields can be hidden or read-only even when the record is visible, consistently across API, ObjectQL, and Console.' },
    { title: 'Audit logs', copy: 'Record CRUD, permission grants, session revocation, and approval decisions, plus the in-app AI’s tool calls on Enterprise; audit rows are immutable and can only be archived.' },
  ],
  hubKicker: 'Go deeper',
  hubTitle: 'The two pages behind this one',
  hubLead: 'This page is the entry point for a security review. Two pages go further: the trust center collects the review materials, and the permissions page shows the access model as metadata a reviewer can read.',
  hubPages: [
    { slug: 'trust-center', title: 'Trust center', copy: 'Data residency, deployment paths, identity, approvals, audit, and the security review packet a reviewer should receive before sign-off.', cta: 'Open the trust center' },
    { slug: 'permissions', title: 'Permissions & security', copy: 'Role, row, and field-level control declared beside the objects it protects, with the permission set a reviewer reads as a diff, enforced on people and agents alike.', cta: 'Open the permissions page' },
  ],
  deploymentKicker: 'Where it runs',
  deploymentTitle: 'Deployment boundary',
  deploymentLead: 'ObjectOS Enterprise can operate ObjectStack inside your network: one Node.js runtime, your database, your secrets, and your ingress. Stricter environments can use file-backed artifacts and offline images.',
  deployments: [
    { title: 'VPC / private network', copy: 'Run in your cloud account or private network with only required HTTP/HTTPS and database connectivity.' },
    { title: 'Local servers', copy: 'Run with Docker, systemd, or your own platform while connecting local databases, object storage, and identity.' },
    { title: 'Air-gapped', copy: 'On Enterprise, an air-gap license verified locally, with the control plane set to off; Community runs offline with no license at all.' },
    { title: 'Local models', copy: 'Point AI services at Ollama, vLLM, or internal model endpoints to keep business context inside your boundary.' },
  ],
  faqKicker: 'FAQ',
  faqTitle: 'Security review FAQ',
  faqs: [
    { question: 'Does ObjectOS phone home?', answer: 'ObjectOS Enterprise validates its license online; air-gapped Enterprise licenses validate offline. Beyond that, unless you explicitly configure integrations such as OIDC, email, AI providers, webhooks, or external storage, no business data leaves your deployment. The open-source ObjectStack runtime has no telemetry, no license check, and no update ping.' },
    { question: 'What goes to a model provider?', answer: 'Only the context required for the model task: conversation context, tool definitions, and necessary tool output. You can use an external model or configure a local model endpoint.' },
    { question: 'How do we limit agent writes?', answer: 'Use read-only data sources, object permissions, field permissions, action permissions, and flow approval steps for business decisions. Agents cannot bypass runtime permissions. The in-product AI changes one record at a time after the user confirms it, and cannot delete records or edit them in bulk; on ObjectOS Cloud, an AI Builder change to a live app that already holds records is saved as a draft for a person to publish.' },
    { question: 'Who owns TLS, database encryption, and secrets?', answer: 'Those are deployment responsibilities. The ObjectStack runtime provides authorization, audit, API key hashing, and settings encryption; your infrastructure owns TLS, at-rest database encryption, backups, and secret injection.' },
    { question: 'Is it suitable for regulated environments?', answer: 'ObjectOS provides the technical primitives: access control, audit, data residency, and isolated deployment. Certification depends on your running deployment, not a binary alone.' },
  ],
  disclosureKicker: 'Found a vulnerability?',
  disclosureTitle: 'Vulnerability disclosure',
  disclosureLead: 'Report security problems in ObjectOS Cloud, ObjectOS Enterprise, the open-source ObjectStack runtime and packages, or this website privately by e-mail. Please do not open a public GitHub issue, discussion, or pull request for a security problem.',
  disclosureContactLabel: 'Report to',
  disclosureFacts: [
    { label: 'Acknowledgement', value: 'Within one business day' },
    { label: 'Languages', value: 'English or Chinese' },
  ],
  disclosureIncludeTitle: 'What to include',
  disclosureInclude: [
    'The product and version affected: for Cloud, the date and time you tested; for a self-managed deployment, the image or package version.',
    'Steps to reproduce, with a proof of concept if you have one.',
    'The impact you observed: what an attacker could read, change, or run.',
    'Whether you have shared the finding with anyone else, and when you plan to publish it.',
    'How to reach you, and the name you want credited, if any.',
  ],
  disclosureProcessTitle: 'What happens next',
  disclosureProcess: [
    'We acknowledge your report within one business day.',
    'We confirm or rule out the issue and keep you updated while we fix it.',
    'Once a fix is available, we agree a public disclosure date with you and credit you if you want.',
  ],
  disclosureSafeHarbourTitle: 'Safe harbour',
  disclosureSafeHarbour: 'We consider good-faith security research under this policy authorized, and we will not bring or support legal action against you for it. Good faith means you:',
  disclosureSafeHarbourRules: [
    'Test only accounts and environments you own or have permission to use, and stop as soon as you reach data that is not yours.',
    'Do not view, keep, change, or delete other people’s data beyond the minimum needed to show the issue.',
    'Do not run denial-of-service, spam, social-engineering, or physical attacks.',
    'Give us reasonable time to fix the issue before you disclose it publicly.',
  ],
  ctaKicker: 'Next step',
  ctaTitle: 'Let agents work with business data without crossing the boundary.',
  ctaCopy: 'Confirm how agents identify users, access objects, trigger actions, enter approval, and leave audit evidence before connecting them to production data.',
  ctaPrimary: 'Read the security docs',
  ctaSecondary: 'Read the agent security boundaries article',
};

const ja: SecurityCopy = {
  title: 'セキュリティとガバナンス · ObjectOS',
  description: 'ObjectOS が、権限、承認、監査の証跡を守りながら、AI エージェントに業務データへの統制の効いたアクセスを与えるしくみを説明します。ObjectOS Enterprise のセルフマネージド環境も対象です。',
  eyebrow: 'セキュリティとガバナンス',
  hero: ['AI エージェントに、統制の効いた形で', '実際の業務データを。'],
  lead: `ObjectOS には ${positioning.ja.descriptor} の 3 つのエディションがあります。エージェントは、ID、権限、ツール、承認、監査というはっきりした境界の中で、データを読み、分析し、仕事を進めます。セルフホストの環境（Community または Enterprise）では、データは自社のインフラに残ります。どのエディションでも、AI の操作はすべて ObjectStack ランタイムの制約を受けます。`,
  metrics: [
    { value: 'Agent', label: 'ユーザーの ID を継承' },
    { value: 'Tool', label: '統制の効いたアクセス経路' },
    { value: 'Audit', label: '承認と証跡' },
  ],
  residencyKicker: 'データの所在',
  residencyTitle: 'データ所在地',
  residencyLead: 'セルフホストの環境（Community または Enterprise）では、業務データを当社のクラウドへ移す必要はありません。ObjectStack ランタイムが自社のデータベース、ストレージ、ID 基盤に接続するので、データの所在地は導入した環境の範囲で決まります。',
  residencyColumns: ['データ', '保存場所', '外部へ出るか'],
  residencyRows: [
    { data: '業務レコード', location: '自社のデータベース', leaves: 'いいえ' },
    { data: 'ユーザー、セッション、OAuth トークン', location: '自社のデータベース', leaves: 'いいえ' },
    { data: '監査ログ', location: '自社のデータベース', leaves: 'いいえ' },
    { data: 'アップロードしたファイル', location: 'ローカルディスク、S3、R2', leaves: 'いいえ' },
    { data: 'シークレットと設定', location: '自社のシークレット管理、または暗号化した設定ストア', leaves: 'いいえ' },
    { data: 'AI への依頼内容', location: '自社で選んだモデル提供元、またはローカルモデル', leaves: '外部モデルを設定した場合だけ' },
  ],
  aiKicker: 'エージェントの動き方',
  aiTitle: 'AI エージェントの安全モデル',
  aiLead: 'ObjectOS はモデルを管理者として扱いません。エージェントは業務オブジェクトを通して動き、宣言的なツールで検索、分析、アクションの実行を行います。ツールへの入力は検証され、すべての呼び出しが同じ権限のしくみで確認されます。製品内 AI がレコードを変更するのは、ユーザーが確定した後だけです。',
  aiSteps: [
    { title: 'ユーザーとして動く', copy: 'エージェントはサインインしたユーザーの代理で動き、制限のないサービスアカウントは使いません。ユーザーに見えないレコードは、エージェントにも見えません。' },
    { title: '統制の効いたツールを使う', copy: 'エージェントは検索、アクション、メタデータの構造化されたツールを呼び出します。データベースの認証情報は持たず、テーブル全体をプロンプトに入れることもありません。' },
    { title: '人の確認を待つ', copy: '製品内 AI は、変更前と変更後の値を示してレコードの変更を提案し、本人が確定した後にだけ、その人の権限で実行します。ObjectOS Cloud では、すでにレコードのある公開中のアプリに AI Builder が加えた変更は下書きとして保存され、人が公開します。' },
    { title: '証跡を残す', copy: 'レコードの読み書き、承認、却下、権限の変更は監査ログに残ります。アプリ内 AI のツール呼び出しを 1 件ずつ監査する機能は、Enterprise の AI ガバナンスに含まれます。' },
  ],
  permissionKicker: '誰が何をできるか',
  permissionTitle: '権限と監査',
  permissionLead: 'ID、ロール、権限セット、レコードアクセス、項目のセキュリティという、企業向けソフトウェアでおなじみの言葉でアクセスを管理します。単純なアプリは権限セットから始められます。規制のある業務、CRM、マルチテナントのアプリでは、後からより細かい境界を加えられます。',
  permissionLayers: [
    { title: 'ID', copy: 'ユーザー、組織、所属、セッション、API キーは、プロジェクトのデータベースにあります。' },
    { title: '権限セット', copy: 'アプリの利用、オブジェクトの作成・閲覧・編集・削除、項目の読み書き、システム機能、連携機能を許可します。' },
    { title: 'レコードアクセス', copy: '所有者、組織の範囲、共有ルール、個別の共有で、ユーザーが触れられる行が決まります。' },
    { title: '項目のセキュリティ', copy: 'レコードが見えていても、機密の項目は非表示や読み取り専用にできます。API、ObjectQL、Console で同じように効きます。' },
    { title: '監査ログ', copy: 'レコードの操作、権限の付与、セッションの取り消し、承認の結果を記録し、Enterprise ではアプリ内 AI のツール呼び出しも記録します。監査の行は変更できず、アーカイブだけができます。' },
  ],
  hubKicker: 'さらに詳しく',
  hubTitle: 'このページの先にある 2 つのページ',
  hubLead: 'このページはセキュリティレビューの入口です。トラストセンターはレビュー資料をまとめ、権限ページはアクセスモデルをレビュー担当者が読めるメタデータとして示します。',
  hubPages: [
    { slug: 'trust-center', title: 'トラストセンター', copy: 'データ所在地、導入の形、ID、承認、監査、そして最終承認の前にレビュー担当者が受け取るべきセキュリティレビュー資料。', cta: 'トラストセンターを開く' },
    { slug: 'permissions', title: '権限とセキュリティ', copy: 'ロール、行、項目単位の制御を、保護する対象の隣で宣言します。権限セットは差分として読め、人とエージェントに同じく適用されます。', cta: '権限ページを開く' },
  ],
  deploymentKicker: 'どこで動くか',
  deploymentTitle: '導入環境の境界',
  deploymentLead: 'ObjectOS Enterprise は、ObjectStack を自社のネットワークの中で動かせます。必要なのは、1 つの Node.js ランタイム、自社のデータベース、自社のシークレット、自社の ingress です。より厳しい環境では、ファイルベースの成果物とオフラインイメージを使えます。',
  deployments: [
    { title: 'VPC / プライベートネットワーク', copy: '自社のクラウドアカウントやプライベートネットワークで動かし、必要な HTTP/HTTPS とデータベースの接続だけを開きます。' },
    { title: '自社のサーバー', copy: 'Docker、systemd、または自社の基盤で動かし、社内のデータベース、オブジェクトストレージ、ID 基盤につなぎます。' },
    { title: '隔離ネットワーク', copy: 'Enterprise では、手元で検証するオフライン用ライセンスを使い、クラウド側の管理機能を切ります。Community はライセンスなしでオフラインで動きます。' },
    { title: 'ローカルモデル', copy: 'AI の接続先を Ollama、vLLM、社内のモデルに向ければ、業務の内容は社外に出ません。' },
  ],
  faqKicker: 'よくある質問',
  faqTitle: 'セキュリティレビュー FAQ',
  faqs: [
    { question: 'ObjectOS は外部にデータを送りますか？', answer: 'ObjectOS Enterprise はライセンスをオンラインで検証します。オフライン用ライセンスならオフラインで検証します。それ以外では、OIDC、メール、AI の提供元、Webhook、外部ストレージなどの連携を明示的に設定しない限り、業務データが環境の外に出ることはありません。オープンソースの ObjectStack ランタイムには、テレメトリも、ライセンスの確認も、更新の確認もありません。' },
    { question: 'モデルの提供元には何が送られますか？', answer: 'モデルの仕事に必要な内容だけです。会話の文脈、ツールの定義、必要なツールの出力です。外部のモデルも、ローカルのモデルも使えます。' },
    { question: 'エージェントの書き込みはどう制限しますか？', answer: '読み取り専用のデータソース、オブジェクトの権限、項目の権限、アクションの権限、そして業務上の判断にはフローの承認ステップを使います。エージェントはランタイムの権限を迂回できません。製品内 AI がレコードを変更するのは本人が確定した後に 1 件ずつで、削除や一括編集はできません。ObjectOS Cloud では、すでにレコードのある公開中のアプリに AI Builder が加えた変更は下書きとして保存され、人が公開します。' },
    { question: 'TLS、データベースの暗号化、シークレットは誰が管理しますか？', answer: '導入する側の責任です。ObjectStack ランタイムは、認可、監査、API キーのハッシュ化、設定の暗号化を行います。TLS、保存データの暗号化、バックアップ、シークレットの受け渡しは、自社のインフラが受け持ちます。' },
    { question: '規制のある業界でも使えますか？', answer: 'ObjectOS は、アクセス制御、監査、データの所在、隔離した導入という技術的な土台を提供します。認証は、ソフトウェアだけでなく、実際に動いている環境に対して行われます。' },
  ],
  disclosureKicker: '脆弱性を見つけたら',
  disclosureTitle: '脆弱性の開示',
  disclosureLead: 'ObjectOS Cloud、ObjectOS Enterprise、オープンソースの ObjectStack ランタイムとパッケージ、または本サイトのセキュリティ問題は、メールで非公開に報告してください。セキュリティ問題について、公開の GitHub issue、ディスカッション、プルリクエストを作成しないでください。',
  disclosureContactLabel: '報告先',
  disclosureFacts: [
    { label: '受領確認', value: '1 営業日以内' },
    { label: '言語', value: '英語または中国語' },
  ],
  disclosureIncludeTitle: '報告に含めてほしいこと',
  disclosureInclude: [
    '影響を受ける製品とバージョン。Cloud ではテストした日時、セルフマネージド環境ではイメージまたはパッケージのバージョンを記載してください。',
    '再現手順。概念実証（PoC）があれば添付してください。',
    '確認した影響。攻撃者が何を読み取り、変更し、実行できるか。',
    'ほかの誰かに共有したかどうかと、公開を予定している時期。',
    '連絡先と、クレジットへの記載を希望する名前（希望する場合）。',
  ],
  disclosureProcessTitle: 'その後の流れ',
  disclosureProcess: [
    '1 営業日以内に報告の受領を確認します。',
    '問題の有無を確認し、修正の間も進捗をお知らせします。',
    '修正が用意できたら公開日をご相談のうえ決め、ご希望があればクレジットを記載します。',
  ],
  disclosureSafeHarbourTitle: 'セーフハーバー',
  disclosureSafeHarbour: '本ポリシーに沿った善意のセキュリティ調査は許可されたものとみなし、それを理由に法的措置を取ったり支援したりすることはありません。善意とは、次のことを守っていただくことです。',
  disclosureSafeHarbourRules: [
    '自分が所有する、または利用を許可されたアカウントと環境だけでテストし、自分のものではないデータに触れた時点で中止する。',
    '問題を示すのに必要な最小限を超えて、他人のデータを閲覧、保持、変更、削除しない。',
    'サービス妨害、スパム、ソーシャルエンジニアリング、物理的な攻撃を行わない。',
    '公開する前に、修正のための妥当な時間を設ける。',
  ],
  ctaKicker: '次のステップ',
  ctaTitle: 'エージェントに業務データを扱わせる。ただし、境界は越えさせない。',
  ctaCopy: '本番データにつなぐ前に、エージェントがユーザーをどう識別し、オブジェクトにアクセスし、アクションを実行し、承認に入り、監査の証跡を残すかを確認してください。',
  ctaPrimary: 'セキュリティ文書を読む',
  ctaSecondary: 'エージェントのセキュリティ境界の記事を読む',
};

const de: SecurityCopy = {
  title: 'Sicherheit und Governance · ObjectOS',
  description: 'Wie ObjectOS KI-Agenten kontrollierten Zugriff auf Geschäftsdaten gibt und dabei Berechtigungen, Freigaben und Audit-Nachweise schützt, auch in selbst verwalteten Installationen von ObjectOS Enterprise.',
  eyebrow: 'Sicherheit und Governance',
  hero: ['Geben Sie KI-Agenten kontrollierten Zugriff', 'auf echte Geschäftsdaten.'],
  lead: `ObjectOS gibt es in drei Editionen, ${positioning.de.descriptor}. Agenten lesen, analysieren und bringen Arbeit voran, innerhalb klarer Grenzen für Identität, Berechtigungen, Tools, Freigaben und Audit. In einer selbst gehosteten Installation (Community oder Enterprise) bleiben die Daten in Ihrer Infrastruktur; in jeder Edition begrenzt die ObjectStack Runtime jede KI-Aktion.`,
  metrics: [
    { value: 'Agent', label: 'übernimmt die Identität des Nutzers' },
    { value: 'Tool', label: 'kontrollierter Zugriffsweg' },
    { value: 'Audit', label: 'Freigaben und Nachweise' },
  ],
  residencyKicker: 'Wo Daten liegen',
  residencyTitle: 'Datenresidenz',
  residencyLead: 'Eine selbst gehostete Installation (Community oder Enterprise) verlangt nicht, Geschäftsdaten in unsere Cloud zu verschieben: Die ObjectStack Runtime verbindet sich mit Ihren Datenbanken, Speichern und Identitätssystemen, der Speicherort der Daten folgt also der Grenze Ihrer Installation.',
  residencyColumns: ['Daten', 'Speicherort', 'Verlässt es das Netzwerk?'],
  residencyRows: [
    { data: 'Geschäftsdatensätze', location: 'Ihre Datenbank', leaves: 'Nein' },
    { data: 'Nutzer, Sitzungen, OAuth-Tokens', location: 'Ihre Datenbank', leaves: 'Nein' },
    { data: 'Audit-Logs', location: 'Ihre Datenbank', leaves: 'Nein' },
    { data: 'Hochgeladene Dateien', location: 'Lokale Festplatte, S3 oder R2', leaves: 'Nein' },
    { data: 'Secrets und Einstellungen', location: 'Ihr Secret-Manager oder verschlüsselter Einstellungsspeicher', leaves: 'Nein' },
    { data: 'Kontext von KI-Anfragen', location: 'Der von Ihnen gewählte Modellanbieter oder ein lokales Modell', leaves: 'Nur wenn Sie ein externes Modell einrichten' },
  ],
  aiKicker: 'Wie Agenten handeln',
  aiTitle: 'Sicherheitsmodell für KI-Agenten',
  aiLead: 'ObjectOS behandelt das Modell nicht als Administrator. Agenten arbeiten über Geschäftsobjekte und nutzen deklarative Tools, um abzufragen, zu analysieren oder Aktionen auszulösen. Tool-Eingaben werden validiert, und jeder Aufruf wird gegen dasselbe Berechtigungssystem geprüft. Die KI in der App ändert einen Datensatz erst, nachdem der Nutzer bestätigt hat.',
  aiSteps: [
    { title: 'Handelt als Nutzer', copy: 'Ein Agent vertritt einen angemeldeten Nutzer, kein uneingeschränktes Dienstkonto. Was der Nutzer nicht sehen darf, sieht auch der Agent nicht.' },
    { title: 'Nutzt kontrollierte Tools', copy: 'Agenten rufen strukturierte Tools für Abfragen, Aktionen und Metadaten auf, statt Datenbankzugänge zu besitzen oder ganze Tabellen in Prompts zu laden.' },
    { title: 'Wartet auf einen Menschen', copy: 'Die KI im Produkt schlägt eine Änderung mit altem und neuem Wert vor und führt sie erst nach Bestätigung dieses Nutzers mit dessen Rechten aus. In ObjectOS Cloud wird eine Änderung des AI Builder an einer laufenden App mit Datensätzen als Entwurf gespeichert, den ein Mensch veröffentlicht.' },
    { title: 'Hinterlässt Nachweise', copy: 'Lese- und Schreibzugriffe, Freigaben, Ablehnungen und Berechtigungsänderungen stehen im Audit-Log. Das Audit jedes einzelnen Tool-Aufrufs der KI in der App gehört zur KI-Governance von Enterprise.' },
  ],
  permissionKicker: 'Wer was darf',
  permissionTitle: 'Berechtigungen und Audit',
  permissionLead: 'Das Modell nutzt die vertraute Sprache von Unternehmenssoftware: Identität, Rollen, Berechtigungssätze, Datensatz-Zugriff und Feldsicherheit. Einfache Apps können mit Berechtigungssätzen beginnen; regulierte, CRM- oder mandantenfähige Apps ergänzen später feinere Grenzen.',
  permissionLayers: [
    { title: 'Identität', copy: 'Nutzer, Organisationen, Mitgliedschaften, Sitzungen und API-Schlüssel liegen in Ihrer Projektdatenbank.' },
    { title: 'Berechtigungssätze', copy: 'Sie gewähren App-Zugriff, Anlegen, Lesen, Ändern und Löschen von Objekten, Lese- und Schreibrechte auf Felder sowie System- und Integrationsfunktionen.' },
    { title: 'Datensatz-Zugriff', copy: 'Eigentümer, Organisationsbereich, Regeln zum Teilen und einzeln geteilte Datensätze bestimmen, welche Zeilen ein Nutzer erreicht.' },
    { title: 'Feldsicherheit', copy: 'Sensible Felder lassen sich ausblenden oder schreibgeschützt setzen, auch wenn der Datensatz sichtbar ist, einheitlich in API, ObjectQL und Console.' },
    { title: 'Audit-Logs', copy: 'Datensatzoperationen, erteilte Berechtigungen, widerrufene Sitzungen und Freigabeentscheidungen, in Enterprise auch die Tool-Aufrufe der KI in der App; Audit-Zeilen sind unveränderlich und können nur archiviert werden.' },
  ],
  hubKicker: 'Weiter im Detail',
  hubTitle: 'Die zwei Seiten hinter dieser',
  hubLead: 'Diese Seite ist der Einstieg in eine Sicherheitsprüfung. Zwei Seiten gehen tiefer: Das Trust Center sammelt die Prüfunterlagen, die Berechtigungsseite zeigt das Zugriffsmodell als Metadaten, die ein Prüfer lesen kann.',
  hubPages: [
    { slug: 'trust-center', title: 'Trust Center', copy: 'Datenresidenz, Bereitstellungswege, Identität, Freigaben, Audit und das Prüfpaket, das ein Prüfer vor der Abnahme erhalten sollte.', cta: 'Trust Center öffnen' },
    { slug: 'permissions', title: 'Berechtigungen und Sicherheit', copy: 'Steuerung nach Rolle, Zeile und Feld, deklariert neben den Objekten, die sie schützt; den Berechtigungssatz liest ein Prüfer als Diff, durchgesetzt für Menschen und Agenten gleichermaßen.', cta: 'Berechtigungsseite öffnen' },
  ],
  deploymentKicker: 'Wo es läuft',
  deploymentTitle: 'Grenze Ihrer Installation',
  deploymentLead: 'ObjectOS Enterprise kann ObjectStack in Ihrem Netzwerk betreiben: eine Node.js-Runtime, Ihre Datenbank, Ihre Secrets und Ihr Ingress. Strengere Umgebungen können dateibasierte Artefakte und Offline-Images nutzen.',
  deployments: [
    { title: 'VPC / privates Netzwerk', copy: 'Betrieb in Ihrem Cloud-Konto oder privaten Netzwerk, nur mit den nötigen HTTP/HTTPS- und Datenbankverbindungen.' },
    { title: 'Eigene Server', copy: 'Betrieb mit Docker, systemd oder Ihrer eigenen Plattform, verbunden mit lokalen Datenbanken, Objektspeicher und Identitätssystem.' },
    { title: 'Isoliertes Netzwerk', copy: 'In Enterprise eine lokal geprüfte Offline-Lizenz bei abgeschalteter Cloud-Steuerung; Community läuft offline ganz ohne Lizenz.' },
    { title: 'Lokale Modelle', copy: 'Richten Sie die KI-Dienste auf Ollama, vLLM oder interne Modelle, dann bleibt der geschäftliche Kontext innerhalb Ihrer Grenze.' },
  ],
  faqKicker: 'Häufige Fragen',
  faqTitle: 'Häufige Fragen zur Sicherheitsprüfung',
  faqs: [
    { question: 'Sendet ObjectOS Daten nach Hause?', answer: 'ObjectOS Enterprise prüft seine Lizenz online, Offline-Lizenzen werden offline geprüft. Darüber hinaus verlassen keine Geschäftsdaten Ihre Installation, solange Sie nicht ausdrücklich Integrationen wie OIDC, E-Mail, KI-Anbieter, Webhooks oder externen Speicher einrichten. Die quelloffene ObjectStack Runtime hat keine Telemetrie, keine Lizenzprüfung und keine Update-Abfrage.' },
    { question: 'Was geht an einen Modellanbieter?', answer: 'Nur der für die Aufgabe nötige Kontext: Gesprächsverlauf, Tool-Definitionen und notwendige Tool-Ausgaben. Sie können ein externes Modell nutzen oder ein lokales einrichten.' },
    { question: 'Wie begrenzen wir Schreibzugriffe von Agenten?', answer: 'Mit nur lesenden Datenquellen, Objekt-, Feld- und Aktionsberechtigungen und mit Freigabeschritten im Flow für geschäftliche Entscheidungen. Agenten können die Berechtigungen der Runtime nicht umgehen. Die KI im Produkt ändert jeweils einen Datensatz, nachdem der Nutzer bestätigt hat; sie kann nichts löschen und keine Massenänderungen vornehmen. In ObjectOS Cloud wird eine Änderung des AI Builder an einer laufenden App mit Datensätzen als Entwurf gespeichert, den ein Mensch veröffentlicht.' },
    { question: 'Wer ist für TLS, Datenbankverschlüsselung und Secrets zuständig?', answer: 'Das liegt bei Ihrer Installation. Die ObjectStack Runtime liefert Autorisierung, Audit, gehashte API-Schlüssel und verschlüsselte Einstellungen; TLS, Verschlüsselung ruhender Daten, Backups und die Bereitstellung von Secrets übernimmt Ihre Infrastruktur.' },
    { question: 'Eignet es sich für regulierte Umgebungen?', answer: 'ObjectOS liefert die technischen Grundlagen: Zugriffskontrolle, Audit, Datenresidenz und isolierten Betrieb. Eine Zertifizierung hängt von Ihrer laufenden Installation ab, nicht allein von der Software.' },
  ],
  disclosureKicker: 'Schwachstelle gefunden?',
  disclosureTitle: 'Offenlegung von Schwachstellen',
  disclosureLead: 'Melden Sie Sicherheitsprobleme in ObjectOS Cloud, ObjectOS Enterprise, der quelloffenen ObjectStack Runtime und ihren Paketen oder auf dieser Website vertraulich per E-Mail. Bitte eröffnen Sie für ein Sicherheitsproblem kein öffentliches GitHub-Issue, keine Diskussion und keinen Pull Request.',
  disclosureContactLabel: 'Meldung an',
  disclosureFacts: [
    { label: 'Eingangsbestätigung', value: 'Innerhalb eines Werktags' },
    { label: 'Sprachen', value: 'Englisch oder Chinesisch' },
  ],
  disclosureIncludeTitle: 'Was die Meldung enthalten sollte',
  disclosureInclude: [
    'Betroffenes Produkt und Version: bei Cloud Datum und Uhrzeit des Tests, bei selbst betriebenen Installationen die Image- oder Paketversion.',
    'Schritte zur Reproduktion, mit einem Proof of Concept, falls vorhanden.',
    'Die beobachtete Auswirkung: was ein Angreifer lesen, ändern oder ausführen könnte.',
    'Ob Sie den Fund mit anderen geteilt haben und wann Sie ihn veröffentlichen möchten.',
    'Wie wir Sie erreichen und unter welchem Namen Sie genannt werden möchten, falls gewünscht.',
  ],
  disclosureProcessTitle: 'Wie es weitergeht',
  disclosureProcess: [
    'Wir bestätigen den Eingang Ihrer Meldung innerhalb eines Werktags.',
    'Wir bestätigen oder verwerfen das Problem und halten Sie während der Behebung auf dem Laufenden.',
    'Sobald eine Korrektur verfügbar ist, vereinbaren wir mit Ihnen einen Termin für die Veröffentlichung und nennen Sie auf Wunsch namentlich.',
  ],
  disclosureSafeHarbourTitle: 'Rechtlicher Schutz',
  disclosureSafeHarbour: 'Sicherheitsforschung in gutem Glauben nach dieser Richtlinie betrachten wir als autorisiert; wir leiten deswegen keine rechtlichen Schritte gegen Sie ein und unterstützen auch keine. Guter Glaube heißt, dass Sie:',
  disclosureSafeHarbourRules: [
    'nur mit Konten und Umgebungen testen, die Ihnen gehören oder für die Sie eine Erlaubnis haben, und sofort aufhören, sobald Sie auf fremde Daten stoßen;',
    'fremde Daten nicht über das zum Nachweis nötige Minimum hinaus ansehen, speichern, ändern oder löschen;',
    'keine Denial-of-Service-, Spam-, Social-Engineering- oder physischen Angriffe durchführen;',
    'uns vor einer Veröffentlichung angemessen Zeit für die Behebung geben.',
  ],
  ctaKicker: 'Nächster Schritt',
  ctaTitle: 'Lassen Sie Agenten mit Geschäftsdaten arbeiten, ohne die Grenze zu überschreiten.',
  ctaCopy: 'Klären Sie, wie Agenten Nutzer identifizieren, auf Objekte zugreifen, Aktionen auslösen, Freigaben durchlaufen und Audit-Nachweise hinterlassen, bevor Sie sie mit Produktivdaten verbinden.',
  ctaPrimary: 'Sicherheitsdokumentation lesen',
  ctaSecondary: 'Artikel zu den Sicherheitsgrenzen für Agenten lesen',
};

const es: SecurityCopy = {
  title: 'Seguridad y gobernanza · ObjectOS',
  description: 'Cómo ObjectOS da a los agentes de IA un acceso gobernado a los datos de negocio y protege los permisos, las aprobaciones y las pruebas de auditoría, también en los despliegues autogestionados de ObjectOS Enterprise.',
  eyebrow: 'Seguridad y gobernanza',
  hero: ['Da a los agentes de IA acceso gobernado', 'a los datos reales del negocio.'],
  lead: `ObjectOS se ofrece en tres ediciones, ${positioning.es.descriptor}. Permite que los agentes lean, analicen y hagan avanzar el trabajo dentro de límites explícitos de identidad, permisos, herramientas, aprobaciones y auditoría. En un despliegue autoalojado (Community o Enterprise), los datos se quedan en tu infraestructura; en todas las ediciones, el runtime de ObjectStack limita cada acción de la IA.`,
  metrics: [
    { value: 'Agente', label: 'hereda la identidad del usuario' },
    { value: 'Herramienta', label: 'vía de acceso gobernada' },
    { value: 'Auditoría', label: 'aprobaciones y pruebas' },
  ],
  residencyKicker: 'Dónde viven los datos',
  residencyTitle: 'Residencia de datos',
  residencyLead: 'Un despliegue autoalojado (Community o Enterprise) no exige mover datos de negocio a nuestra nube: el runtime de ObjectStack se conecta a tus bases de datos, tu almacenamiento y tus sistemas de identidad, así que la residencia de los datos la marca el límite de tu despliegue.',
  residencyColumns: ['Datos', 'Ubicación', '¿Sale de la red?'],
  residencyRows: [
    { data: 'Registros de negocio', location: 'Tu base de datos', leaves: 'No' },
    { data: 'Usuarios, sesiones, tokens OAuth', location: 'Tu base de datos', leaves: 'No' },
    { data: 'Registros de auditoría', location: 'Tu base de datos', leaves: 'No' },
    { data: 'Archivos subidos', location: 'Disco local, S3 o R2', leaves: 'No' },
    { data: 'Secretos y ajustes', location: 'Tu gestor de secretos o el almacén cifrado de ajustes', leaves: 'No' },
    { data: 'Contexto de las peticiones a la IA', location: 'El proveedor de modelos que elijas o un modelo local', leaves: 'Solo si configuras un modelo externo' },
  ],
  aiKicker: 'Cómo actúan los agentes',
  aiTitle: 'Modelo de seguridad para agentes de IA',
  aiLead: 'ObjectOS no trata al modelo como administrador. Los agentes trabajan con objetos de negocio y usan herramientas declarativas para consultar, analizar o lanzar acciones. Las entradas se validan y cada llamada se comprueba con el mismo sistema de permisos. La IA integrada cambia un registro solo después de que el usuario lo confirma.',
  aiSteps: [
    { title: 'Actúa como un usuario', copy: 'Un agente representa a un usuario que ha iniciado sesión, no a una cuenta de servicio sin límites. Si el usuario no puede ver un registro, el agente tampoco.' },
    { title: 'Usa herramientas gobernadas', copy: 'Los agentes llaman a herramientas estructuradas de consulta, acción y metadatos; no tienen credenciales de la base de datos ni vuelcan tablas enteras en un prompt.' },
    { title: 'Espera a una persona', copy: 'La IA del producto propone un cambio con el valor anterior y el nuevo, y lo ejecuta con los permisos del usuario solo cuando este lo confirma. En ObjectOS Cloud, un cambio de AI Builder en una app activa que ya tiene registros se guarda como borrador para que lo publique una persona.' },
    { title: 'Deja pruebas', copy: 'Las lecturas y escrituras de registros, las aprobaciones, los rechazos y los cambios de permisos quedan en la auditoría. Auditar cada llamada de la IA de la app forma parte de la gobernanza de la IA en Enterprise.' },
  ],
  permissionKicker: 'Quién puede hacer qué',
  permissionTitle: 'Permisos y auditoría',
  permissionLead: 'El modelo de acceso usa vocabulario de software empresarial: identidad, roles, conjuntos de permisos, acceso a registros y seguridad de campos. Las apps sencillas pueden empezar con conjuntos de permisos; las reguladas, las de CRM o las de varias organizaciones pueden añadir límites más finos después.',
  permissionLayers: [
    { title: 'Identidad', copy: 'Usuarios, organizaciones, membresías, sesiones y claves de API viven en la base de datos de tu proyecto.' },
    { title: 'Conjuntos de permisos', copy: 'Conceden acceso a apps, crear, leer, editar y borrar en objetos, lectura y escritura de campos, y funciones de sistema e integración.' },
    { title: 'Acceso a registros', copy: 'La propiedad, el ámbito de la organización, las reglas de uso compartido y los permisos puntuales deciden qué filas puede tocar un usuario.' },
    { title: 'Seguridad de campos', copy: 'Los campos sensibles pueden ocultarse o ser de solo lectura aunque el registro sea visible, igual en la API, ObjectQL y la Console.' },
    { title: 'Registros de auditoría', copy: 'Operaciones sobre registros, permisos concedidos, sesiones revocadas y decisiones de aprobación y, en Enterprise, también las llamadas de la IA de la app; las filas de auditoría son inmutables y solo se pueden archivar.' },
  ],
  hubKicker: 'Profundizar',
  hubTitle: 'Las dos páginas detrás de esta',
  hubLead: 'Esta página es el punto de entrada de una revisión de seguridad. Dos páginas van más allá: el centro de confianza reúne los materiales de revisión y la página de permisos muestra el modelo de acceso como metadatos que un revisor puede leer.',
  hubPages: [
    { slug: 'trust-center', title: 'Centro de confianza', copy: 'Residencia de datos, rutas de despliegue, identidad, aprobaciones, auditoría y el paquete de revisión de seguridad que un revisor debería recibir antes de aprobar.', cta: 'Abrir el centro de confianza' },
    { slug: 'permissions', title: 'Permisos y seguridad', copy: 'Control por rol, fila y campo declarado junto a los objetos que protege; el revisor lee el conjunto de permisos como un diff, aplicado por igual a personas y agentes.', cta: 'Abrir la página de permisos' },
  ],
  deploymentKicker: 'Dónde se ejecuta',
  deploymentTitle: 'Límite de despliegue',
  deploymentLead: 'ObjectOS Enterprise puede operar ObjectStack dentro de tu red: un runtime de Node.js, tu base de datos, tus secretos y tu punto de entrada (ingress). Los entornos más estrictos pueden usar artefactos en archivos e imágenes sin conexión.',
  deployments: [
    { title: 'VPC / red privada', copy: 'En tu cuenta de nube o tu red privada, solo con las conexiones HTTP/HTTPS y de base de datos necesarias.' },
    { title: 'Servidores propios', copy: 'Con Docker, systemd o tu propia plataforma, conectado a bases de datos, almacenamiento de objetos e identidad locales.' },
    { title: 'Red aislada', copy: 'En Enterprise, una licencia sin conexión que se verifica en local, con el control en la nube desactivado; Community funciona sin conexión y sin licencia.' },
    { title: 'Modelos locales', copy: 'Apunta los servicios de IA a Ollama, vLLM o modelos internos para que el contexto de negocio no salga de tu perímetro.' },
  ],
  faqKicker: 'Preguntas frecuentes',
  faqTitle: 'Preguntas frecuentes sobre la revisión de seguridad',
  faqs: [
    { question: '¿ObjectOS envía datos fuera?', answer: 'ObjectOS Enterprise valida su licencia en línea; las licencias sin conexión se validan en local. Aparte de eso, si no configuras integraciones como OIDC, correo, proveedores de IA, webhooks o almacenamiento externo, ningún dato de negocio sale de tu despliegue. El runtime de código abierto ObjectStack no tiene telemetría, ni comprobación de licencia, ni aviso de actualizaciones.' },
    { question: '¿Qué se envía a un proveedor de modelos?', answer: 'Solo el contexto necesario para la tarea: la conversación, las definiciones de herramientas y los resultados imprescindibles. Puedes usar un modelo externo o configurar uno local.' },
    { question: '¿Cómo limitamos las escrituras de los agentes?', answer: 'Con fuentes de datos de solo lectura, permisos de objeto, de campo y de acción, y pasos de aprobación en el flujo para las decisiones de negocio. Los agentes no pueden saltarse los permisos del runtime. La IA del producto cambia un registro cada vez, tras la confirmación del usuario, y no puede borrar registros ni editarlos en bloque. En ObjectOS Cloud, un cambio de AI Builder en una app activa que ya tiene registros se guarda como borrador para que lo publique una persona.' },
    { question: '¿Quién se encarga de TLS, el cifrado de la base de datos y los secretos?', answer: 'Son responsabilidad de tu despliegue. El runtime de ObjectStack aporta autorización, auditoría, hash de las claves de API y cifrado de ajustes; tu infraestructura se ocupa de TLS, el cifrado en reposo, las copias de seguridad y la entrega de secretos.' },
    { question: '¿Sirve para entornos regulados?', answer: 'ObjectOS aporta la base técnica: control de acceso, auditoría, residencia de datos y despliegue aislado. La certificación depende de tu despliegue en marcha, no solo del software.' },
  ],
  disclosureKicker: '¿Encontraste una vulnerabilidad?',
  disclosureTitle: 'Divulgación de vulnerabilidades',
  disclosureLead: 'Informa en privado, por correo electrónico, de los problemas de seguridad en ObjectOS Cloud, ObjectOS Enterprise, el runtime de código abierto ObjectStack y sus paquetes, o en este sitio web. No abras un issue, una discusión ni un pull request públicos en GitHub para un problema de seguridad.',
  disclosureContactLabel: 'Escribe a',
  disclosureFacts: [
    { label: 'Acuse de recibo', value: 'En un día hábil' },
    { label: 'Idiomas', value: 'Inglés o chino' },
  ],
  disclosureIncludeTitle: 'Qué incluir',
  disclosureInclude: [
    'El producto y la versión afectados: en Cloud, la fecha y la hora de la prueba; en un despliegue autogestionado, la versión de la imagen o del paquete.',
    'Los pasos para reproducirlo, con una prueba de concepto si la tienes.',
    'El impacto observado: qué podría leer, cambiar o ejecutar un atacante.',
    'Si has compartido el hallazgo con alguien más y cuándo piensas publicarlo.',
    'Cómo contactarte y el nombre con el que quieres aparecer en los créditos, si lo deseas.',
  ],
  disclosureProcessTitle: 'Qué pasa después',
  disclosureProcess: [
    'Confirmamos la recepción de tu informe en un día hábil.',
    'Confirmamos o descartamos el problema y te mantenemos al tanto mientras lo corregimos.',
    'Cuando haya una corrección, acordamos contigo la fecha de divulgación pública y te damos crédito si lo deseas.',
  ],
  disclosureSafeHarbourTitle: 'Puerto seguro',
  disclosureSafeHarbour: 'Consideramos autorizada la investigación de seguridad de buena fe realizada conforme a esta política, y no emprenderemos ni apoyaremos acciones legales contra ti por ella. Buena fe significa que:',
  disclosureSafeHarbourRules: [
    'Pruebas solo con cuentas y entornos que son tuyos o que tienes permiso para usar, y te detienes en cuanto llegas a datos que no son tuyos.',
    'No ves, conservas, cambias ni borras datos de otras personas más allá del mínimo necesario para demostrar el problema.',
    'No realizas ataques de denegación de servicio, spam, ingeniería social ni ataques físicos.',
    'Nos das un tiempo razonable para corregirlo antes de divulgarlo públicamente.',
  ],
  ctaKicker: 'Siguiente paso',
  ctaTitle: 'Deja que los agentes trabajen con los datos de negocio sin salirse de los límites.',
  ctaCopy: 'Antes de conectar los agentes a datos de producción, confirma cómo identifican a los usuarios, acceden a los objetos, lanzan acciones, pasan por aprobación y dejan pruebas de auditoría.',
  ctaPrimary: 'Leer documentación de seguridad',
  ctaSecondary: 'Leer el artículo sobre los límites de seguridad de los agentes',
};

const fr: SecurityCopy = {
  title: 'Sécurité et gouvernance · ObjectOS',
  description: 'Comment ObjectOS donne aux agents d’IA un accès gouverné aux données métier tout en protégeant droits, validations et preuves d’audit, y compris dans les déploiements autogérés ObjectOS Enterprise.',
  eyebrow: 'Sécurité et gouvernance',
  hero: ['Donnez aux agents d’IA un accès gouverné', 'aux vraies données métier.'],
  lead: `ObjectOS existe en trois éditions, ${positioning.fr.descriptor}. Il laisse les agents lire, analyser et faire avancer le travail dans des limites explicites d’identité, de droits, d’outils, de validations et d’audit. Dans un déploiement auto-hébergé (Community ou Enterprise), les données restent sur votre infrastructure ; dans toutes les éditions, chaque action de l’IA est encadrée par le runtime ObjectStack.`,
  metrics: [
    { value: 'Agent', label: 'hérite de l’identité de l’utilisateur' },
    { value: 'Outil', label: 'voie d’accès gouvernée' },
    { value: 'Audit', label: 'validations et preuves' },
  ],
  residencyKicker: 'Où vivent les données',
  residencyTitle: 'Résidence des données',
  residencyLead: 'Un déploiement auto-hébergé (Community ou Enterprise) n’exige pas de déplacer vos données métier dans notre cloud : le runtime ObjectStack se connecte à vos bases de données, stockages et systèmes d’identité, et la résidence des données suit donc le périmètre de votre déploiement.',
  residencyColumns: ['Données', 'Emplacement', 'Sort du réseau ?'],
  residencyRows: [
    { data: 'Enregistrements métier', location: 'Votre base de données', leaves: 'Non' },
    { data: 'Utilisateurs, sessions, jetons OAuth', location: 'Votre base de données', leaves: 'Non' },
    { data: 'Journaux d’audit', location: 'Votre base de données', leaves: 'Non' },
    { data: 'Fichiers déposés', location: 'Disque local, S3 ou R2', leaves: 'Non' },
    { data: 'Secrets et paramètres', location: 'Votre gestionnaire de secrets ou le stockage chiffré des paramètres', leaves: 'Non' },
    { data: 'Contexte des requêtes à l’IA', location: 'Le fournisseur de modèles que vous choisissez, ou un modèle local', leaves: 'Seulement si vous configurez un modèle externe' },
  ],
  aiKicker: 'Comment agissent les agents',
  aiTitle: 'Modèle de sécurité des agents d’IA',
  aiLead: 'ObjectOS ne traite pas le modèle comme un administrateur. L’IA passe par des outils déclaratifs, les entrées sont validées et chaque appel respecte le même système de droits. L’IA intégrée ne modifie un enregistrement qu’après la confirmation de l’utilisateur.',
  aiSteps: [
    { title: 'Agit en tant qu’utilisateur', copy: 'Un agent représente un utilisateur connecté, pas un compte de service sans limites. Si l’utilisateur ne voit pas un enregistrement, l’agent non plus.' },
    { title: 'Passe par des outils gouvernés', copy: 'Les agents appellent des outils structurés de requête, d’action et de métadonnées ; ils ne détiennent pas d’accès à la base et ne versent pas des tables entières dans un prompt.' },
    { title: 'Attend une personne', copy: 'L’IA intégrée propose une modification avec l’ancienne et la nouvelle valeur, et ne l’exécute avec les droits de l’utilisateur qu’après sa confirmation. Sur ObjectOS Cloud, une modification de l’AI Builder sur une appli en service qui contient déjà des enregistrements reste en brouillon jusqu’à ce qu’une personne la publie.' },
    { title: 'Laisse des preuves', copy: 'Lectures et écritures d’enregistrements, validations, refus et changements de droits sont inscrits au journal d’audit. L’audit de chaque appel d’outil de l’IA intégrée fait partie de la gouvernance de l’IA dans Enterprise.' },
  ],
  permissionKicker: 'Qui peut faire quoi',
  permissionTitle: 'Droits et audit',
  permissionLead: 'Le modèle d’accès utilise le vocabulaire du logiciel d’entreprise : identité, rôles, jeux de droits, accès aux enregistrements et sécurité des champs. Une appli simple peut commencer par des jeux de droits ; une appli réglementée, un CRM ou une appli multi-locataire peut ajouter ensuite des limites plus fines.',
  permissionLayers: [
    { title: 'Identité', copy: 'Utilisateurs, organisations, appartenances, sessions et clés d’API vivent dans la base de données de votre projet.' },
    { title: 'Jeux de droits', copy: 'Ils accordent l’accès aux applis, la création, la lecture, la modification et la suppression des objets, la lecture et l’écriture des champs, et les fonctions système et d’intégration.' },
    { title: 'Accès aux enregistrements', copy: 'Propriété, périmètre de l’organisation, règles de partage et partages ponctuels décident des lignes qu’un utilisateur peut toucher.' },
    { title: 'Sécurité des champs', copy: 'Un champ sensible peut être masqué ou en lecture seule même si l’enregistrement est visible, de la même façon dans l’API, ObjectQL et la Console.' },
    { title: 'Journaux d’audit', copy: 'Opérations sur les enregistrements, droits accordés, sessions révoquées et décisions de validation, plus les appels d’outils de l’IA intégrée dans Enterprise ; les lignes d’audit sont immuables et ne peuvent qu’être archivées.' },
  ],
  hubKicker: 'Aller plus loin',
  hubTitle: 'Les deux pages derrière celle-ci',
  hubLead: 'Cette page est le point d’entrée d’une revue de sécurité. Deux pages vont plus loin : le centre de confiance rassemble les éléments de revue, et la page des droits montre le modèle d’accès sous forme de métadonnées qu’un relecteur peut lire.',
  hubPages: [
    { slug: 'trust-center', title: 'Centre de confiance', copy: 'Résidence des données, modes de déploiement, identité, validations, audit et le dossier de revue de sécurité qu’un relecteur devrait recevoir avant validation.', cta: 'Ouvrir le centre de confiance' },
    { slug: 'permissions', title: 'Droits et sécurité', copy: 'Contrôle par rôle, par ligne et par champ, déclaré à côté des objets qu’il protège ; le relecteur lit le jeu de droits comme un diff, appliqué aux personnes comme aux agents.', cta: 'Ouvrir la page des droits' },
  ],
  deploymentKicker: 'Où ça tourne',
  deploymentTitle: 'Frontière de déploiement',
  deploymentLead: 'ObjectOS Enterprise peut exploiter ObjectStack dans votre réseau : un runtime Node.js, votre base, vos secrets et votre ingress. Les environnements plus stricts peuvent utiliser des artefacts sous forme de fichiers et des images hors ligne.',
  deployments: [
    { title: 'VPC / réseau privé', copy: 'Dans votre compte cloud ou votre réseau privé, avec les seules connexions HTTP/HTTPS et base de données nécessaires.' },
    { title: 'Serveurs internes', copy: 'Avec Docker, systemd ou votre propre plateforme, relié à vos bases, votre stockage objet et votre système d’identité locaux.' },
    { title: 'Réseau isolé', copy: 'Dans Enterprise, une licence hors ligne vérifiée localement, pilotage cloud désactivé ; Community fonctionne hors ligne sans aucune licence.' },
    { title: 'Modèles locaux', copy: 'Dirigez les services d’IA vers Ollama, vLLM ou des modèles internes pour que le contexte métier reste dans votre périmètre.' },
  ],
  faqKicker: 'Questions fréquentes',
  faqTitle: 'FAQ de revue sécurité',
  faqs: [
    { question: 'ObjectOS envoie-t-il des données à l’extérieur ?', answer: 'ObjectOS Enterprise valide sa licence en ligne ; les licences hors ligne se valident localement. Au-delà, tant que vous ne configurez pas d’intégrations comme OIDC, l’e-mail, un fournisseur d’IA, des webhooks ou un stockage externe, aucune donnée métier ne quitte votre déploiement. Le runtime open source ObjectStack n’a ni télémétrie, ni contrôle de licence, ni vérification de mise à jour.' },
    { question: 'Qu’est-ce qui part vers un fournisseur de modèles ?', answer: 'Seulement le contexte nécessaire à la tâche : conversation, définitions d’outils et résultats d’outils indispensables. Vous pouvez utiliser un modèle externe ou configurer un modèle local.' },
    { question: 'Comment limiter les écritures des agents ?', answer: 'Par des sources en lecture seule, des droits sur les objets, les champs et les actions, et des étapes de validation dans les flux pour les décisions métier. Les agents ne peuvent pas contourner les droits du runtime. L’IA intégrée modifie un enregistrement à la fois, après confirmation de l’utilisateur, et ne peut ni supprimer ni modifier en masse. Sur ObjectOS Cloud, une modification de l’AI Builder sur une appli en service qui contient déjà des enregistrements reste en brouillon jusqu’à ce qu’une personne la publie.' },
    { question: 'Qui gère TLS, le chiffrement de la base et les secrets ?', answer: 'Cela relève de votre déploiement. Le runtime ObjectStack fournit l’autorisation, l’audit, le hachage des clés d’API et le chiffrement des paramètres ; votre infrastructure prend en charge TLS, le chiffrement au repos, les sauvegardes et l’injection des secrets.' },
    { question: 'Convient-il aux environnements réglementés ?', answer: 'ObjectOS fournit les bases techniques : contrôle d’accès, audit, résidence des données et déploiement isolé. La certification dépend de votre déploiement en service, pas du seul logiciel.' },
  ],
  disclosureKicker: 'Vous avez trouvé une vulnérabilité ?',
  disclosureTitle: 'Divulgation des vulnérabilités',
  disclosureLead: 'Signalez en privé, par e-mail, tout problème de sécurité dans ObjectOS Cloud, ObjectOS Enterprise, le runtime open source ObjectStack et ses paquets, ou sur ce site. N’ouvrez pas d’issue, de discussion ni de pull request publics sur GitHub pour un problème de sécurité.',
  disclosureContactLabel: 'Écrire à',
  disclosureFacts: [
    { label: 'Accusé de réception', value: 'Sous un jour ouvré' },
    { label: 'Langues', value: 'Anglais ou chinois' },
  ],
  disclosureIncludeTitle: 'Que mettre dans le signalement',
  disclosureInclude: [
    'Le produit et la version concernés : pour Cloud, la date et l’heure du test ; pour un déploiement autogéré, la version de l’image ou du paquet.',
    'Les étapes de reproduction, avec une preuve de concept si vous en avez une.',
    'L’impact constaté : ce qu’un attaquant pourrait lire, modifier ou exécuter.',
    'Si vous avez partagé la découverte avec d’autres personnes, et quand vous comptez la publier.',
    'Comment vous joindre, et le nom sous lequel vous souhaitez être crédité, le cas échéant.',
  ],
  disclosureProcessTitle: 'Et ensuite',
  disclosureProcess: [
    'Nous accusons réception de votre signalement sous un jour ouvré.',
    'Nous confirmons ou écartons le problème et vous tenons informé pendant la correction.',
    'Une fois le correctif disponible, nous convenons avec vous d’une date de divulgation publique et vous créditons si vous le souhaitez.',
  ],
  disclosureSafeHarbourTitle: 'Protection des chercheurs',
  disclosureSafeHarbour: 'Nous considérons comme autorisée la recherche en sécurité menée de bonne foi dans le cadre de cette politique, et nous n’engagerons ni ne soutiendrons aucune action en justice contre vous à ce titre. De bonne foi signifie que vous :',
  disclosureSafeHarbourRules: [
    'testez uniquement des comptes et des environnements qui vous appartiennent ou que vous êtes autorisé à utiliser, et vous arrêtez dès que vous atteignez des données qui ne sont pas les vôtres ;',
    'ne consultez, ne conservez, ne modifiez ni ne supprimez les données d’autrui au-delà du minimum nécessaire pour démontrer le problème ;',
    'ne menez ni déni de service, ni spam, ni ingénierie sociale, ni attaque physique ;',
    'nous laissez un délai raisonnable pour corriger le problème avant toute divulgation publique.',
  ],
  ctaKicker: 'Étape suivante',
  ctaTitle: 'Laissez les agents travailler sur les données métier sans franchir la limite.',
  ctaCopy: 'Vérifiez comment les agents identifient les utilisateurs, accèdent aux objets, déclenchent des actions, passent en validation et laissent des preuves d’audit avant de les connecter aux données de production.',
  ctaPrimary: 'Lire la documentation sécurité',
  ctaSecondary: 'Lire l’article sur les frontières de sécurité des agents',
};

const ko: SecurityCopy = {
  title: '보안 및 거버넌스 · ObjectOS',
  description: 'ObjectOS가 권한, 승인, 감사 증거를 지키면서 AI 에이전트에게 업무 데이터에 대한 통제된 접근을 주는 방식을 설명합니다. ObjectOS Enterprise 자체 운영 환경도 다룹니다.',
  eyebrow: '보안 및 거버넌스',
  hero: ['AI 에이전트가 실제 업무 데이터를', '통제된 범위 안에서 쓰게 합니다'],
  lead: `ObjectOS는 ${positioning.ko.descriptor}의 세 가지 에디션으로 제공됩니다. 에이전트는 신원, 권한, 도구, 승인, 감사의 명시적인 경계 안에서 읽고, 분석하고, 업무를 진행합니다. 직접 호스팅(Community 또는 Enterprise)에서는 데이터가 자체 인프라에 남고, 어느 에디션에서든 AI의 모든 동작은 ObjectStack 런타임의 제약을 받습니다.`,
  metrics: [
    { value: '에이전트', label: '사용자의 ID를 물려받음' },
    { value: '도구', label: '통제되는 접근 경로' },
    { value: '감사', label: '승인과 증거' },
  ],
  residencyKicker: '데이터가 있는 곳',
  residencyTitle: '데이터 소재지',
  residencyLead: '직접 호스팅(Community 또는 Enterprise)에서는 업무 데이터를 저희 클라우드로 옮길 필요가 없습니다. ObjectStack 런타임이 자체 데이터베이스, 스토리지, ID 시스템에 연결되므로, 데이터가 어디에 있는지는 배포 경계가 정합니다.',
  residencyColumns: ['데이터', '위치', '네트워크 이탈 여부'],
  residencyRows: [
    { data: '업무 레코드', location: '자체 데이터베이스', leaves: '아니요' },
    { data: '사용자, 세션, OAuth 토큰', location: '자체 데이터베이스', leaves: '아니요' },
    { data: '감사 로그', location: '자체 데이터베이스', leaves: '아니요' },
    { data: '업로드한 파일', location: '로컬 디스크, S3 또는 R2', leaves: '아니요' },
    { data: '시크릿과 설정', location: '자체 시크릿 관리자 또는 암호화된 설정 저장소', leaves: '아니요' },
    { data: 'AI 요청 내용', location: '직접 고른 모델 제공업체 또는 로컬 모델', leaves: '외부 모델을 설정한 경우에만' },
  ],
  aiKicker: '에이전트의 동작 방식',
  aiTitle: 'AI 에이전트 안전 모델',
  aiLead: 'ObjectOS는 모델을 관리자로 취급하지 않습니다. 에이전트는 업무 객체를 통해 일하며, 선언형 도구로 조회하고 분석하고 액션을 실행합니다. 도구 입력은 검증되고 모든 호출은 같은 권한 시스템의 확인을 거칩니다. 제품 내 AI는 사용자가 확정한 뒤에만 레코드를 변경합니다.',
  aiSteps: [
    { title: '사용자로서 행동', copy: '에이전트는 로그인한 사용자를 대신하며, 제한 없는 서비스 계정을 쓰지 않습니다. 사용자가 볼 수 없는 레코드는 에이전트도 볼 수 없습니다.' },
    { title: '통제되는 도구 사용', copy: '에이전트는 쿼리, 액션, 메타데이터의 구조화된 도구를 호출합니다. 데이터베이스 자격 증명을 갖지 않고, 테이블 전체를 프롬프트에 넣지도 않습니다.' },
    { title: '사람을 기다림', copy: '제품 안의 AI는 이전 값과 새 값을 보여 주며 레코드 변경을 제안하고, 그 사용자가 확인한 뒤에만 사용자 권한으로 실행합니다. ObjectOS Cloud에서는 이미 레코드가 있는 운영 중인 앱에 AI Builder가 만든 변경을 초안으로 저장하고, 사람이 게시합니다.' },
    { title: '증거를 남김', copy: '레코드 읽기와 쓰기, 승인, 반려, 권한 변경은 감사 로그에 남습니다. 앱 안 AI의 도구 호출을 하나하나 감사하는 기능은 Enterprise의 AI 거버넌스에 포함됩니다.' },
  ],
  permissionKicker: '누가 무엇을 할 수 있는가',
  permissionTitle: '권한 및 감사',
  permissionLead: '접근 모델은 기업용 소프트웨어에서 익숙한 용어인 ID, 역할, 권한 집합, 레코드 접근, 필드 보안을 씁니다. 단순한 앱은 권한 집합만으로 시작하고, 규제 대상 앱이나 CRM, 멀티테넌트 앱은 나중에 더 세밀한 경계를 더할 수 있습니다.',
  permissionLayers: [
    { title: 'ID', copy: '사용자, 조직, 소속, 세션, API 키는 프로젝트 데이터베이스에 있습니다.' },
    { title: '권한 집합', copy: '앱 접근, 객체의 생성·읽기·수정·삭제, 필드 읽기와 쓰기, 시스템 기능, 연동 기능을 허용합니다.' },
    { title: '레코드 접근', copy: '소유자, 조직 범위, 공유 규칙, 개별 공유가 사용자가 다룰 수 있는 행을 정합니다.' },
    { title: '필드 보안', copy: '레코드가 보이더라도 민감한 필드는 숨기거나 읽기 전용으로 둘 수 있으며, API, ObjectQL, Console에 똑같이 적용됩니다.' },
    { title: '감사 로그', copy: '레코드 작업, 권한 부여, 세션 취소, 승인 결과를 기록하고, Enterprise에서는 앱 안 AI의 도구 호출도 기록합니다. 감사 행은 바꿀 수 없고 보관 처리만 할 수 있습니다.' },
  ],
  hubKicker: '더 깊이 보기',
  hubTitle: '이 페이지 뒤의 두 페이지',
  hubLead: '이 페이지는 보안 검토의 입구입니다. 두 페이지가 더 깊이 다룹니다. 트러스트 센터는 검토 자료를 모으고, 권한 페이지는 접근 모델을 검토자가 읽을 수 있는 메타데이터로 보여 줍니다.',
  hubPages: [
    { slug: 'trust-center', title: '트러스트 센터', copy: '데이터 소재지, 배포 경로, 신원, 승인, 감사, 그리고 검토자가 승인 전에 받아야 할 보안 검토 자료.', cta: '트러스트 센터 열기' },
    { slug: 'permissions', title: '권한과 보안', copy: '역할, 행, 필드 수준의 제어를 보호 대상 객체 옆에 선언하고, 검토자는 권한 집합을 diff로 읽습니다. 사람과 에이전트에 똑같이 적용됩니다.', cta: '권한 페이지 열기' },
  ],
  deploymentKicker: '실행 위치',
  deploymentTitle: '배포 경계',
  deploymentLead: 'ObjectOS Enterprise는 ObjectStack을 사내 네트워크 안에서 운영할 수 있습니다. Node.js 런타임 하나, 자체 데이터베이스, 자체 시크릿, 자체 인그레스로 이루어집니다. 더 엄격한 환경은 파일 기반 아티팩트와 오프라인 이미지를 사용할 수 있습니다.',
  deployments: [
    { title: 'VPC / 사설 네트워크', copy: '자체 클라우드 계정이나 사설 네트워크에서 필요한 HTTP/HTTPS와 데이터베이스 연결만 열어 실행합니다.' },
    { title: '자체 서버', copy: 'Docker, systemd 또는 자체 플랫폼으로 실행하면서 로컬 데이터베이스, 오브젝트 스토리지, ID 시스템에 연결합니다.' },
    { title: '격리된 네트워크', copy: 'Enterprise에서는 로컬에서 검증하는 오프라인 라이선스를 쓰고 클라우드 제어를 끕니다. Community는 라이선스 없이 오프라인으로 실행됩니다.' },
    { title: '로컬 모델', copy: 'AI 서비스를 Ollama, vLLM 또는 내부 모델로 향하게 하면 업무 내용이 경계 밖으로 나가지 않습니다.' },
  ],
  faqKicker: '자주 묻는 질문',
  faqTitle: '보안 검토 FAQ',
  faqs: [
    { question: 'ObjectOS가 외부로 데이터를 보내나요?', answer: 'ObjectOS Enterprise는 라이선스를 온라인으로 확인하며, 오프라인 라이선스는 오프라인으로 확인합니다. 그 밖에는 OIDC, 이메일, AI 제공업체, 웹훅, 외부 스토리지 같은 연동을 직접 설정하지 않는 한 업무 데이터가 배포 환경 밖으로 나가지 않습니다. 오픈소스 ObjectStack 런타임에는 원격 측정도, 라이선스 확인도, 업데이트 확인도 없습니다.' },
    { question: '모델 제공업체에는 무엇이 전달되나요?', answer: '작업에 필요한 내용만 전달됩니다. 대화 맥락, 도구 정의, 꼭 필요한 도구 출력입니다. 외부 모델을 쓰거나 로컬 모델을 설정할 수 있습니다.' },
    { question: '에이전트의 쓰기는 어떻게 제한하나요?', answer: '읽기 전용 데이터 소스, 객체 권한, 필드 권한, 액션 권한, 그리고 업무 결정에는 흐름의 승인 단계를 씁니다. 에이전트는 런타임 권한을 우회할 수 없습니다. 제품 안의 AI는 사용자가 확인한 뒤 한 번에 한 레코드만 바꾸며, 삭제하거나 일괄 수정할 수 없습니다. ObjectOS Cloud에서는 이미 레코드가 있는 운영 중인 앱에 AI Builder가 만든 변경을 초안으로 저장하고, 사람이 게시합니다.' },
    { question: 'TLS, 데이터베이스 암호화, 시크릿은 누가 맡나요?', answer: '배포하는 쪽의 책임입니다. ObjectStack 런타임은 권한 부여, 감사, API 키 해시, 설정 암호화를 제공합니다. TLS, 저장 데이터 암호화, 백업, 시크릿 주입은 자체 인프라가 맡습니다.' },
    { question: '규제가 있는 환경에도 맞나요?', answer: 'ObjectOS는 접근 제어, 감사, 데이터 소재지, 격리 배포라는 기술적 기반을 제공합니다. 인증은 소프트웨어만이 아니라 실제로 운영되는 배포 환경에 달려 있습니다.' },
  ],
  disclosureKicker: '취약점을 발견했나요?',
  disclosureTitle: '취약점 공개',
  disclosureLead: 'ObjectOS Cloud, ObjectOS Enterprise, 오픈소스 ObjectStack 런타임과 패키지, 또는 이 웹사이트의 보안 문제는 이메일로 비공개 신고해 주세요. 보안 문제로 공개 GitHub 이슈, 토론, 풀 리퀘스트를 만들지 마세요.',
  disclosureContactLabel: '신고 주소',
  disclosureFacts: [
    { label: '접수 확인', value: '영업일 기준 1일 이내' },
    { label: '언어', value: '영어 또는 중국어' },
  ],
  disclosureIncludeTitle: '신고에 포함할 내용',
  disclosureInclude: [
    '영향을 받는 제품과 버전: Cloud는 테스트한 날짜와 시간, 자체 운영 배포는 이미지 또는 패키지 버전.',
    '재현 단계와, 있다면 개념 증명(PoC).',
    '확인한 영향: 공격자가 무엇을 읽고, 바꾸고, 실행할 수 있는지.',
    '다른 사람과 공유했는지 여부와 공개할 계획인 시점.',
    '연락 방법과, 원한다면 감사 표기에 쓸 이름.',
  ],
  disclosureProcessTitle: '이후 절차',
  disclosureProcess: [
    '영업일 기준 1일 이내에 신고 접수를 확인합니다.',
    '문제를 확인하거나 배제하고, 수정하는 동안 진행 상황을 알려 드립니다.',
    '수정이 준비되면 공개 일정을 함께 정하고, 원하시면 이름을 밝혀 감사를 표합니다.',
  ],
  disclosureSafeHarbourTitle: '세이프 하버',
  disclosureSafeHarbour: '이 정책에 따른 선의의 보안 연구는 허가된 것으로 보며, 이를 이유로 법적 조치를 취하거나 지원하지 않습니다. 선의란 다음을 지키는 것을 뜻합니다.',
  disclosureSafeHarbourRules: [
    '본인이 소유하거나 사용 허가를 받은 계정과 환경에서만 테스트하고, 본인 것이 아닌 데이터에 닿으면 즉시 멈춥니다.',
    '문제를 보여 주는 데 필요한 최소한을 넘어 다른 사람의 데이터를 보거나, 보관하거나, 바꾸거나, 삭제하지 않습니다.',
    '서비스 거부, 스팸, 사회공학, 물리적 공격을 하지 않습니다.',
    '공개하기 전에 수정할 합리적인 시간을 줍니다.',
  ],
  ctaKicker: '다음 단계',
  ctaTitle: '에이전트가 경계를 넘지 않고 업무 데이터로 일하게 하세요.',
  ctaCopy: '에이전트를 운영 데이터에 연결하기 전에, 에이전트가 사용자를 어떻게 식별하고, 객체에 접근하고, 액션을 실행하고, 승인을 거치고, 감사 증거를 남기는지 확인하세요.',
  ctaPrimary: '보안 문서 읽기',
  ctaSecondary: '에이전트 보안 경계 글 읽기',
};

const toHant = (value: unknown): unknown => {
  if (typeof value === 'string') return s2t(value);
  if (Array.isArray(value)) return value.map(toHant);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, toHant(item)]));
  }
  return value;
};

export const securityCopy: Record<Locale, SecurityCopy> = {
  en,
  'zh-Hans': zhHans,
  'zh-Hant': toHant(zhHans) as SecurityCopy,
  ja,
  de,
  es,
  fr,
  ko,
};

/**
 * The fields of a locale's security copy that are still the English text.
 * Every copy is written in full today, so this is empty. A copy can lend
 * itself an untranslated field by spreading `...en`: the field is then the
 * English value itself — the same array for the lists, the same string for
 * the rest — which is what this detects, with no second list to keep in step.
 */
export function securityEnglishFields(locale: Locale): Set<keyof SecurityCopy> {
  if (locale === 'en') return new Set();
  const copy = securityCopy[locale];
  return new Set(
    (Object.keys(en) as (keyof SecurityCopy)[]).filter((field) => copy[field] === en[field])
  );
}

/**
 * Whose copy a locale's security page stands for. A locale counts as authored
 * only when nothing is inherited from English: a partly translated page is an
 * English page with a translated frame, so it falls back — noindexed and
 * canonicalized to /en/security/ by `fallbackRoute` — while the translated
 * parts stay on the page for the reader, and the English parts are marked
 * `lang="en"` (SecurityPage.astro).
 */
export const securitySourceLocale = (locale: Locale): Locale =>
  securityEnglishFields(locale).size === 0 ? locale : 'en';
