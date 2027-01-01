import type { Locale } from './i18n';
import { s2t } from './zhconvert';

/**
 * Links from this site into docs.objectos.ai, by article and by product page.
 *
 * Search Console (2026-12-31) listed 51 English and Japanese docs pages as
 * "Crawled - currently not indexed", the MCP, Docker, flows and environment
 * variable pages among them, and 105 of the 122 English docs pages had no link
 * from any English or Simplified Chinese page here. An article that explains a
 * concept is the natural place to link the page that documents it.
 *
 * `label` says what the page is for, not only its title ("Docker" alone tells
 * neither a reader nor a crawler much). The docs have English, Simplified
 * Chinese, Traditional Chinese and Japanese; every other locale of a docs page
 * renders English with `noindex`, so de, es, fr and ko link the English page.
 * `enOnly` marks a page whose own translation does not exist yet.
 */
interface DocPage {
  path: string;
  en: string;
  zh: string;
  ja: string;
  enOnly?: true;
}

const DOCS = {
  architecture: { path: 'architecture', en: 'ObjectOS architecture', zh: 'ObjectOS 架构', ja: 'ObjectOS のアーキテクチャ' },
  why: { path: 'why', en: 'When to use ObjectOS, and when not to', zh: '什么时候用 ObjectOS，什么时候不用', ja: 'ObjectOS を使う場面、使わない場面' },
  ontology: { path: 'ontology', en: 'Your ontology in ObjectOS', zh: 'ObjectOS 中你的本体', ja: 'ObjectOS におけるあなたのオントロジー' },
  community: { path: 'start/community', en: 'Run ObjectOS Community locally', zh: '在本地运行 ObjectOS Community', ja: 'ObjectOS Community をローカルで実行する' },
  cloud: { path: 'start/cloud', en: 'Start on ObjectOS Cloud', zh: '在 ObjectOS Cloud 上开始', ja: 'ObjectOS Cloud で始める' },
  agents: { path: 'build/agents', en: 'Build agents', zh: '构建 Agent', ja: 'エージェントを構築する' },
  aiBuilder: { path: 'build/ai-builder', en: 'Build apps with the AI Builder', zh: '用 AI Builder 构建应用', ja: 'AI Builder でアプリを構築する' },
  aiSkills: { path: 'build/ai-skills', en: 'IDE skills for Claude Code, Cursor and Copilot', zh: '用于 Claude Code、Cursor 和 Copilot 的 IDE Skills', ja: 'Claude Code、Cursor、Copilot 向けの IDE スキル' },
  approvals: { path: 'build/automation/approvals', en: 'Configure approvals', zh: '配置审批流程', ja: '承認を設定する' },
  flows: { path: 'build/automation/flows', en: 'Build flows and automation', zh: '构建流程与自动化', ja: 'フローと自動化を構築する' },
  queues: { path: 'build/automation/queues', en: 'Queues and assignment rules', zh: '队列与分配规则', ja: 'キューと割り当てルール' },
  data: { path: 'build/data', en: 'Define the data model', zh: '定义数据模型', ja: 'データモデルを定義する' },
  formulas: { path: 'build/data/formulas', en: 'Write formulas', zh: '编写公式', ja: '数式を書く' },
  relationships: { path: 'build/data/relationships', en: 'Model relationships between objects', zh: '建立对象之间的关系', ja: 'オブジェクト間のリレーションシップを定義する' },
  validation: { path: 'build/data/validation-rules', en: 'Write validation rules', zh: '编写验证规则', ja: '検証ルールを書く' },
  extend: { path: 'build/extend-existing-systems', en: 'Extend an existing system', zh: '扩展现有系统', ja: '既存システムを拡張する' },
  actions: { path: 'build/interface/actions', en: 'Define actions', zh: '定义动作', ja: 'アクションを定義する' },
  apps: { path: 'build/interface/apps', en: 'Assemble an app', zh: '组装应用', ja: 'アプリを組み立てる' },
  dashboards: { path: 'build/interface/dashboards', en: 'Build dashboards', zh: '构建仪表盘', ja: 'ダッシュボードを作成する' },
  forms: { path: 'build/interface/forms', en: 'Build forms', zh: '构建表单', ja: 'フォームを作成する' },
  views: { path: 'build/interface/views', en: 'Build list, kanban and calendar views', zh: '构建列表、看板和日历视图', ja: 'リスト、カンバン、カレンダーのビューを作成する' },
  marketplace: { path: 'build/marketplace', en: 'Install apps from the Marketplace', zh: '从市场安装应用', ja: 'マーケットプレイスからアプリをインストールする' },
  packages: { path: 'build/packages', en: 'Create, version and install packages', zh: '创建、发布和安装包', ja: 'パッケージの作成、バージョン管理、インストール' },
  reports: { path: 'build/reports', en: 'Build reports', zh: '构建报表', ja: 'レポートを作成する' },
  templates: { path: 'build/templates', en: 'Start from a template', zh: '', ja: '', enOnly: true },
  aiGovernance: { path: 'configure/ai-governance', en: 'Govern AI usage', zh: '治理 AI 的使用', ja: 'AI の利用を統制する' },
  aiWriteApprovals: { path: 'configure/ai-write-approvals', en: 'Approve AI writes before they land', zh: '', ja: '', enOnly: true },
  ai: { path: 'configure/ai', en: 'Connect an AI model provider', zh: '接入 AI 模型服务', ja: 'AI モデルのプロバイダーを接続する' },
  apiAccess: { path: 'configure/api-access', en: 'Manage API access', zh: '管理 API 访问', ja: 'API アクセスを管理する' },
  authentication: { path: 'configure/authentication', en: 'Configure authentication', zh: '配置认证', ja: '認証を設定する' },
  dataSources: { path: 'configure/data-sources', en: 'Connect data sources', zh: '连接数据源', ja: 'データソースを接続する' },
  dataSync: { path: 'configure/data-sync', en: 'Sync data from another system', zh: '从其他系统同步数据', ja: '他システムからデータを同期する' },
  mcp: { path: 'configure/mcp', en: 'Connect AI tools over MCP', zh: '通过 MCP 接入 AI 工具', ja: 'MCP で AI ツールを接続する' },
  notifications: { path: 'configure/notifications', en: 'Configure notifications', zh: '配置通知', ja: '通知を設定する' },
  externalUsers: { path: 'configure/permissions/external-users', en: 'Give external users access', zh: '为外部用户授权', ja: '外部ユーザーにアクセスを付与する' },
  fieldSecurity: { path: 'configure/permissions/field-level-security', en: 'Set field-level security', zh: '设置字段级安全', ja: 'フィールドレベルのセキュリティを設定する' },
  permissions: { path: 'configure/permissions', en: 'How permissions work', zh: '权限如何工作', ja: '権限の仕組み' },
  managingAccess: { path: 'configure/permissions/managing-access', en: 'Assign and explain access', zh: '分配和查明访问权限', ja: 'アクセスを割り当て、確認する' },
  permissionSets: { path: 'configure/permissions/permission-sets', en: 'Define permission sets', zh: '定义权限集', ja: '権限セットを定義する' },
  positions: { path: 'configure/permissions/positions', en: 'Assign permissions by position', zh: '按岗位分配权限', ja: 'ポジションで権限を割り当てる' },
  recordAccess: { path: 'configure/permissions/record-access', en: 'Control record access', zh: '控制记录访问', ja: 'レコードアクセスを制御する' },
  storage: { path: 'configure/storage', en: 'Configure file storage', zh: '配置文件存储', ja: 'ファイルストレージを設定する' },
  webhooks: { path: 'configure/webhooks', en: 'Send webhooks', zh: '发送 Webhook', ja: 'Webhook を送信する' },
  airGapped: { path: 'deploy/air-gapped', en: 'Deploy in an air-gapped network', zh: '在物理隔离网络中部署', ja: 'エアギャップ環境にデプロイする' },
  docker: { path: 'deploy/docker', en: 'Run ObjectOS with Docker', zh: '用 Docker 运行 ObjectOS', ja: 'Docker で ObjectOS を実行する' },
  kubernetes: { path: 'deploy/kubernetes', en: 'Deploy on Kubernetes', zh: '在 Kubernetes 上部署', ja: 'Kubernetes にデプロイする' },
  compareEditions: { path: 'editions/compare', en: 'Compare the editions', zh: '', ja: '', enOnly: true },
  license: { path: 'editions/license', en: 'License and pricing', zh: '许可与定价', ja: 'ライセンスと料金' },
  auditLogs: { path: 'operate/audit-logs', en: 'Read the audit logs', zh: '查看审计日志', ja: '監査ログを確認する' },
  auditCompliance: { path: 'operate/audit-compliance', en: 'Keep audit evidence for compliance', zh: '为合规保留审计证据', ja: 'コンプライアンスのための監査証跡を残す' },
  backup: { path: 'operate/backup', en: 'Back up and recover', zh: '备份与灾难恢复', ja: 'バックアップと災害復旧' },
  observability: { path: 'operate/observability', en: 'Monitor a deployment', zh: '监控部署', ja: 'デプロイを監視する' },
  production: { path: 'operate/production', en: 'Production readiness checklist', zh: '生产就绪检查', ja: '本番環境への準備' },
  upgrade: { path: 'operate/upgrade', en: 'Upgrade and roll back', zh: '升级与回滚', ja: 'アップグレードとロールバック' },
  cel: { path: 'reference/cel', en: 'CEL expression reference', zh: 'CEL 表达式参考', ja: 'CEL 式のリファレンス' },
  cli: { path: 'reference/cli', en: 'CLI reference', zh: 'CLI 参考', ja: 'CLI リファレンス' },
  env: { path: 'reference/environment-variables', en: 'Environment variable reference', zh: '环境变量参考', ja: '環境変数のリファレンス' },
  fieldTypes: { path: 'reference/field-types', en: 'Field type reference', zh: '字段类型参考', ja: 'フィールドタイプのリファレンス' },
  objectql: { path: 'reference/objectql', en: 'ObjectQL reference', zh: 'ObjectQL 参考', ja: 'ObjectQL リファレンス' },
  restApi: { path: 'reference/rest-api', en: 'REST API reference', zh: 'REST API 参考', ja: 'REST API リファレンス' },
  capabilities: { path: 'reference/runtime-capabilities', en: 'What the runtime provides', zh: '运行时提供的能力', ja: 'ランタイムが提供する機能' },
  security: { path: 'reference/security', en: 'Security and compliance reference', zh: '安全与合规参考', ja: 'セキュリティとコンプライアンスのリファレンス' },
  skillsCli: { path: 'reference/skills-cli', en: 'skills CLI reference', zh: 'skills CLI 参考', ja: 'skills CLI リファレンス' },
  faq: { path: 'resources/faq', en: 'Frequently asked questions', zh: '常见问题', ja: 'よくある質問' },
  import: { path: 'use/import', en: 'Import data', zh: '导入数据', ja: 'データをインポートする' },
  records: { path: 'use/records', en: 'Work with records', zh: '操作记录', ja: 'レコードを操作する' },
  recycleBin: { path: 'use/recycle-bin', en: 'Restore from the recycle bin', zh: '从回收站恢复', ja: 'ごみ箱から復元する' },
} satisfies Record<string, DocPage>;

type DocId = keyof typeof DOCS;

/** Article slug -> the docs pages that cover what it discusses. */
const POST_DOCS: Record<string, DocId[]> = {
  'agent-operable-apps-mcp-tools-user-permissions': ['mcp', 'actions', 'permissionSets'],
  'ai-agent-business-data-security-boundaries': ['permissions', 'fieldSecurity', 'aiGovernance'],
  'ai-agent-workbench': ['agents', 'ai', 'views'],
  'ai-business-layer-over-an-existing-database': ['dataSources', 'extend', 'mcp'],
  'ai-compliance-control': ['approvals', 'auditCompliance', 'flows'],
  'ai-content-workbench': ['aiBuilder', 'views', 'flows'],
  'ai-contract-risk': ['aiBuilder', 'approvals', 'storage'],
  'ai-employee-service-center': ['queues', 'approvals', 'notifications'],
  'ai-expense-audit': ['approvals', 'validation', 'auditLogs'],
  'ai-ontology-open-protocol': ['ontology', 'mcp', 'architecture'],
  'ai-procurement-risk': ['approvals', 'flows', 'dashboards'],
  'ai-project-risk-assistant': ['views', 'dashboards', 'ai'],
  'ai-sales-assistant': ['ai', 'records', 'recordAccess'],
  'ai-ticket-hub': ['queues', 'flows', 'ai'],
  'ai-wrote-your-app-dare-to-merge': ['aiBuilder', 'packages', 'permissionSets'],
  'airtable-omni-vs-governed-ai-app-platform': ['aiBuilder', 'views', 'permissions'],
  'airtable-style-ai-builder': ['aiBuilder', 'views', 'fieldTypes'],
  'audit-trail-for-ai-agents-on-behalf-of': ['auditLogs', 'auditCompliance', 'mcp'],
  'automation-cross-system-flows': ['flows', 'webhooks', 'observability'],
  'automation-governed-flow-changes': ['flows', 'aiBuilder', 'packages'],
  'automation-pause-resume-approvals': ['approvals', 'flows', 'env'],
  'automation-trigger-model': ['flows', 'webhooks', 'actions'],
  'beyond-agentforce-copilot-open-runtime': ['architecture', 'docker', 'agents'],
  'business-app-in-16k-tokens': ['aiSkills', 'data', 'packages'],
  'can-you-trust-the-ai-pipeline-number': ['dashboards', 'reports', 'mcp'],
  'catch-ai-silent-permission-change-access-matrix-gate': ['permissionSets', 'cli', 'managingAccess'],
  'connect-an-old-system-that-only-has-an-api': ['dataSync', 'extend', 'restApi'],
  'context-bottleneck-read-half': ['mcp', 'ontology', 'objectql'],
  'context-window-is-the-constraint': ['aiSkills', 'aiBuilder', 'data'],
  'conversational-app-iteration': ['aiBuilder', 'flows', 'fieldTypes'],
  'crm-ai-understands-customers': ['recordAccess', 'ai', 'dataSources'],
  'enterprise-agent-true-cost': ['license', 'docker', 'ai'],
  'enterprise-ontology-platform-comparison': ['ontology', 'architecture', 'why'],
  'enterprise-ontology-race-open-vs-closed': ['ontology', 'packages', 'license'],
  'eu-ai-act-runtime-audit': ['auditCompliance', 'security', 'aiGovernance'],
  'executable-ontology-vs-knowledge-ontology': ['ontology', 'relationships', 'actions'],
  'extend-existing-systems-with-ai': ['extend', 'dataSources', 'mcp'],
  'forward-deployed-engineer-tools': ['cli', 'aiSkills', 'docker'],
  'forward-deployed-engineer-trap': ['packages', 'upgrade', 'extend'],
  'forward-deployed-engineer-vs-solutions-architect': ['community', 'templates', 'production'],
  'from-requirement-to-app': ['aiBuilder', 'data', 'apps'],
  'give-your-agent-rules-for-governable-apps': ['aiSkills', 'skillsCli', 'cli'],
  'how-to-build-a-crm-with-an-ai-agent': ['aiSkills', 'views', 'dashboards'],
  'how-to-build-an-ontology-for-ai': ['ontology', 'data', 'relationships'],
  'how-to-import-a-spreadsheet-from-an-old-system': ['import', 'fieldTypes', 'validation'],
  'how-to-let-anonymous-visitors-submit-a-form': ['forms', 'externalUsers', 'security'],
  'how-to-move-an-internal-system-to-metadata': ['import', 'dataSources', 'production'],
  'how-to-point-your-agent-at-objectstack': ['aiSkills', 'mcp', 'skillsCli'],
  'how-to-review-ai-generated-app-changes': ['permissionSets', 'validation', 'cli'],
  'how-to-self-host-objectstack': ['docker', 'env', 'backup'],
  'is-lovable-safe-for-production': ['permissions', 'recordAccess', 'production'],
  'low-code-vs-ai-native-app-platform': ['why', 'aiBuilder', 'flows'],
  'manufacturing-legacy-systems-ai': ['extend', 'reports', 'dataSources'],
  'mcp-governed-tool-layer': ['mcp', 'apiAccess', 'aiWriteApprovals'],
  'metadata-driven-architecture': ['architecture', 'data', 'capabilities'],
  'metadata-not-code-generation': ['aiBuilder', 'architecture', 'packages'],
  'natural-language-to-app-metadata': ['aiBuilder', 'data', 'views'],
  'objectos-action-tools': ['actions', 'mcp', 'aiWriteApprovals'],
  'objectos-agent-permission-boundaries': ['recordAccess', 'fieldSecurity', 'mcp'],
  'objectos-automation-engine': ['flows', 'approvals', 'observability'],
  'ontology-based-ai-agent-vs-plain-agent': ['agents', 'ontology', 'mcp'],
  'ontology-based-semantic-layer-for-ai-agents': ['reports', 'ontology', 'formulas'],
  'ontology-mcp-agent-tools': ['mcp', 'ontology', 'actions'],
  'ontology-permissions-ai-agents-field-level-security': ['fieldSecurity', 'recordAccess', 'mcp'],
  'ontology-vs-semantic-layer-vs-knowledge-graph': ['ontology', 'relationships', 'reports'],
  'palantir-foundry-renewal-questions-after-a-year-pilot': ['why', 'license', 'docker'],
  'power-platform-lock-in-dataverse-self-host': ['docker', 'dataSources', 'backup'],
  'protocol-first-development': ['architecture', 'restApi', 'objectql'],
  'prove-who-opened-a-customer-record-view-auditing': ['auditLogs', 'auditCompliance', 'recordAccess'],
  'restore-deleted-records-who-deleted-it': ['recycleBin', 'auditLogs', 'backup'],
  'retool-vs-ai-native-app-platform': ['permissions', 'auditLogs', 'aiBuilder'],
  'retool-vs-lovable-for-enterprise-apps': ['aiBuilder', 'permissionSets', 'authentication'],
  'sales-cant-see-the-customer-how-does-an-admin-answer': ['managingAccess', 'recordAccess', 'positions'],
  'self-hosted-ai-app-platform': ['docker', 'airGapped', 'ai'],
  'should-you-federate-external-data-or-copy-it-in': ['dataSources', 'dataSync', 'import'],
  'the-ontology-is-the-software': ['ontology', 'architecture', 'apps'],
  'validation-rule-hook-or-flow': ['validation', 'flows', 'cel'],
  'vibe-coding-technical-debt-2026': ['aiBuilder', 'upgrade', 'packages'],
  'views-dashboards-apps-are-projections-of-the-ontology': ['views', 'dashboards', 'apps'],
  'what-do-ai-models-lack-in-the-enterprise': ['agents', 'mcp', 'permissions'],
  'what-does-the-ontology-is-the-software-mean': ['ontology', 'data', 'actions'],
  'what-makes-a-business-app-ai-writable': ['aiSkills', 'validation', 'fieldTypes'],
  'what-os-verify-proves-in-two-stages': ['cli', 'production', 'env'],
  'when-ai-agent-deletes-production-database': ['backup', 'aiWriteApprovals', 'recycleBin'],
  'when-not-to-use-an-executable-business-ontology': ['why', 'ontology', 'faq'],
  'where-should-a-business-app-definition-live': ['packages', 'upgrade', 'env'],
  'who-approved-this-purchase-can-you-prove-it': ['approvals', 'auditLogs', 'flows'],
  'who-owns-the-business-ontology-when-the-platform-is-hosted': ['cloud', 'license', 'packages'],
  'who-signs-off-on-an-ai-built-system': ['production', 'security', 'auditCompliance'],
  'why-ai-agent-pilots-fail-four-layers': ['permissions', 'aiGovernance', 'observability'],
  'why-custom-systems-die': ['extend', 'upgrade', 'import'],
};

/** For an article not listed above: a new post links its topic's pages. */
const TOPIC_DOCS: Record<string, DocId[]> = {
  'ai-agents': ['mcp', 'agents', 'ai'],
  'app-building': ['aiBuilder', 'views', 'flows'],
  automation: ['flows', 'approvals', 'webhooks'],
  governance: ['permissions', 'auditLogs', 'security'],
  'integration-data': ['dataSources', 'extend', 'restApi'],
  modernization: ['extend', 'import', 'dataSources'],
};
const DEFAULT_DOCS: DocId[] = ['architecture', 'community', 'why'];

/** Product page slug -> docs pages. A page not listed shows no docs links. */
const PAGE_DOCS: Record<string, DocId[]> = {
  'agent-developer': ['aiSkills', 'skillsCli', 'cli'],
  ai: ['ai', 'aiBuilder', 'aiGovernance'],
  analytics: ['dashboards', 'reports', 'formulas'],
  'app-ui': ['views', 'forms', 'apps'],
  approvals: ['approvals', 'flows', 'auditLogs'],
  automation: ['flows', 'webhooks', 'notifications'],
  compare: ['why', 'compareEditions', 'faq'],
  'connect-existing-systems': ['dataSources', 'extend', 'dataSync'],
  customization: ['aiBuilder', 'views', 'packages'],
  'data-modeling': ['data', 'relationships', 'fieldTypes'],
  deployment: ['docker', 'kubernetes', 'env'],
  'enterprise-ai-adoption': ['aiGovernance', 'production', 'security'],
  'forward-deployed-engineers': ['packages', 'cli', 'extend'],
  mcp: ['mcp', 'apiAccess', 'auditLogs'],
  ontology: ['ontology', 'data', 'actions'],
  permissions: ['permissions', 'recordAccess', 'fieldSecurity'],
  platform: ['architecture', 'capabilities', 'restApi'],
  'product-tour': ['community', 'cloud', 'faq'],
  templates: ['templates', 'marketplace', 'packages'],
  'trust-center': ['security', 'auditLogs', 'backup'],
  'use-cases': ['approvals', 'flows', 'ai'],
};

const DOCS_ORIGIN = 'https://docs.objectos.ai';

/** The docs' own locales; a docs URL in any other locale is a noindexed English page. */
const DOCS_LOCALES: ReadonlySet<Locale> = new Set<Locale>(['zh-Hans', 'zh-Hant', 'ja']);

export const DOCS_LINKS_LABEL: Record<Locale, string> = {
  en: 'In the docs',
  'zh-Hans': '相关文档',
  'zh-Hant': s2t('相关文档'),
  ja: '関連ドキュメント',
  ko: '관련 문서(영어)',
  de: 'In der Dokumentation (Englisch)',
  es: 'En la documentación (en inglés)',
  fr: 'Dans la documentation (en anglais)',
};

export interface DocsLink {
  href: string;
  label: string;
  /** Set when the label and the page are English on a page that is not. */
  lang?: 'en';
}

function resolve(ids: readonly DocId[], locale: Locale): DocsLink[] {
  return ids.map((id) => {
    const doc: DocPage = DOCS[id];
    if (locale === 'en') return { href: `${DOCS_ORIGIN}/docs/${doc.path}`, label: doc.en };
    if (doc.enOnly || !DOCS_LOCALES.has(locale)) {
      return { href: `${DOCS_ORIGIN}/docs/${doc.path}`, label: doc.en, lang: 'en' };
    }
    const label = locale === 'ja' ? doc.ja : locale === 'zh-Hant' ? s2t(doc.zh) : doc.zh;
    return { href: `${DOCS_ORIGIN}/${locale}/docs/${doc.path}`, label };
  });
}

export const docsForPost = (slug: string, topic: string, locale: Locale): DocsLink[] =>
  resolve(POST_DOCS[slug] ?? TOPIC_DOCS[topic] ?? DEFAULT_DOCS, locale);

export const docsForPage = (slug: string, locale: Locale): DocsLink[] =>
  resolve(PAGE_DOCS[slug] ?? [], locale);
