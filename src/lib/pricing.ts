import { s2t } from './zhconvert';
import type { Locale } from './i18n';
import { CLOUD_SIGNUP_URL } from './positioning';
import { CONTACT_URL } from './contact';

export interface PricingPlan {
  name: string;
  price: string; // headline: "Free", "$0", "$20", or "Contact sales" where there is no public price
  cadence?: string; // "self-hosted", "forever", "per seat / month", "contact sales"
  billedNote?: string; // "billed annually"
  altPrice?: string; // "$24 billed monthly"
  tagline: string;
  /** A chip beside the plan name, e.g. "Coming soon" on Business. */
  badge?: string;
  features: PlanFeature[];
  cta: string;
  /**
   * A URL, or a function of the page's locale for a target that has one per
   * locale (/contact/). The non-zh locales share the English copy object, so a
   * per-locale target cannot be baked into the copy; `planHref` resolves it.
   */
  ctaHref: string | ((locale: Locale) => string);
  /** A secondary text link under the CTA, e.g. the free Cloud sign-up on the Enterprise card. */
  secondaryLink?: { label: string; href: string };
  highlight?: boolean;
}

/**
 * One line of a plan card: a plain string is shipped; `{ label, dev: true }`
 * is in development and draws the ◷ mark (Business, "Coming soon").
 */
export type PlanFeature = string | { label: string; dev: true };

/**
 * One cell of the edition comparison. `mark` draws ✓ (`yes`) or — (`no`)
 * with a spoken label, or the grey "In development" chip (`dev`); `text` is the qualifier beside it, or the whole cell
 * when there is no mark.
 */
export interface ComparisonCell {
  mark?: 'yes' | 'no' | 'dev';
  text?: string;
}

/**
 * One row of the Community | ObjectOS Enterprise comparison. `id` is stable
 * across locales, so a row the maintainer re-rules (wording, or which column
 * holds it) is found by id in both copies.
 */
export interface ComparisonRow {
  id: string;
  feature: string;
  /** A marketing page slug the feature name links to, resolved per locale. */
  link?: string;
  community: ComparisonCell;
  enterprise: ComparisonCell;
}

/** A roadmap row: an Enterprise feature that has not shipped, or only as a preview, no date. */
export interface RoadmapRow {
  id: string;
  feature: string;
  status: 'soon' | 'dev' | 'planned' | 'preview';
}

/** A run of rows under an optional sub-heading row. */
export interface ComparisonGroup {
  heading?: string;
  rows: ComparisonRow[];
}

/**
 * The comparison table under the Self-hosted cards, in the maintainer's
 * short wording and order (2026-11-17: price, then "Core platform", what
 * both editions have, then "Enterprise adds"; one line per row, ✓ / — or a
 * few words). Every
 * shipped row is sourced from the docs edition matrix and licensing pages
 * (docs.objectos.ai/docs/editions/compare, /docs/editions/license,
 * /docs/deploy/licensing, /docs/deploy/air-gapped, /docs/configure/mcp,
 * /docs/configure/permissions/hierarchy-visibility, /docs/operate/audit-logs).
 * Building apps is the `ai-build` row: the agent writes metadata in the
 * repository and os verify checks it. Building through MCP (`mcp-build`) is
 * in development for both editions (maintainer, 2026-11-17); today the MCP
 * build tools are Cloud-only. In-app building (`in-app-build`) is the in-app
 * assistant's admin skill: off by default on the Enterprise image until the
 * operator turns it on (`OS_AI_ADMIN_SKILL`), listed as a preview (maintainer,
 * 2026-12-06). Customer-managed keys cover secrets only
 * (/docs/deploy/licensing). Single sign-on is not on the table or the cards
 * (maintainer, 2026-11-17): Enterprise turns SCIM on by default, so the row
 * is SCIM only, and Community's — means "not on by default and supported".
 * Multiple organizations on one deployment: an open-source plugin you
 * integrate yourself on Community, licensed and supported on Enterprise
 * (maintainer, 2026-11-17). Asking your data (`in-app-ai`) carries
 * no preview label here, although the docs matrix calls it one (maintainer,
 * 2027-01-02). `roadmap` holds what no Enterprise release carries
 * as a supported feature: "Coming soon", built and waiting for its release (no
 * row today: the six that were shipped by Enterprise 18.6.0 and moved up, #474),
 * "In development", "Planned", not started, and "Preview", usable but not in
 * the contract (multiple replicas, with no high-availability promise); all are
 * published with no date (maintainer, 2026-11-17). External AI calls over MCP
 * are in the AI audit since Enterprise 18.6.0 (/docs/configure/ai-governance),
 * so the `ai-governance` row says so (maintainer, 2027-01-02). An external AI
 * runs an action marked `ai: { requiresConfirmation: true }` only once a person
 * confirms it, in both editions since 18.6.0 (/docs/configure/mcp): the
 * `external-ai-approval` row, which covers marked actions only. The two "Connect existing systems" rows link to that page.
 */
export interface PricingComparison {
  title: string;
  featureHeader: string;
  communityHeader: string;
  enterpriseHeader: string;
  /** Spoken labels for the ✓ and — marks; the visible status chips. */
  yesLabel: string;
  noLabel: string;
  soonLabel: string;
  devLabel: string;
  plannedLabel: string;
  previewLabel: string;
  groups: ComparisonGroup[];
  /**
   * The second, smaller table under the main one, with an Enterprise column
   * only: what has not shipped, each "Coming soon", "In development",
   * "Planned" or "Preview".
   */
  roadmap: { title: string; rows: RoadmapRow[] };
  footer: string;
  footerLinkLabel: string;
  footerHref: string;
}

/** One deployment tab of the pricing page: its own intro, plans and billing note. */
export interface PricingTab {
  /** The switch label: "ObjectOS Cloud", "Self-hosted". */
  label: string;
  intro: string;
  billingNote: string;
  plans: PricingPlan[];
  /** The edition comparison under the cards (Self-hosted only). */
  comparison?: PricingComparison;
}

export interface PricingCopy {
  title: string;
  description: string;
  /** Optional limited-time promotional banner shown above the plans. */
  promo?: string;
  /** Accessible name of the Cloud / Self-hosted switch. */
  switchLabel: string;
  /**
   * The two tabs, both rendered into the static page. `cloud` is the default;
   * `selfHosted` opens at `#self-hosted` (src/components/Pricing.astro).
   */
  tabs: { cloud: PricingTab; selfHosted: PricingTab };
  /** Spoken label for a plan line's ◷ mark ("In development"). */
  devFeatureLabel: string;
  morNote: string;
  refundsLabel: string;
}

// CTA targets. The Free and Team buttons open the ObjectOS Cloud sign-up page;
// Enterprise opens the locale's /contact/ page (#397), which names sales@ —
// the address the public licence page (docs.objectos.ai/docs/editions/license)
// names for "contact sales" on Enterprise and OEM terms — beside support@, the
// billing and refunds address. Enterprise shows no price and no buy button: it
// is sold by contract only (cloud#3844 D9, cloud#3583).
const GET_STARTED = CLOUD_SIGNUP_URL;
const CONTACT = (locale: Locale): string => CONTACT_URL[locale];
// ObjectOS Community has no checkout: its button goes to the objectstack
// deployment docs (the runtime image and `os start` live in that repository).
const COMMUNITY = 'https://objectstack.ai/docs/deployment';
const COMPARE_DOCS = 'https://docs.objectos.ai/docs/editions/compare';
// The Self-hosted tab, from the Cloud tab's Enterprise card.
const SELF_HOSTED_TAB = '#self-hosted';

const yes = (text?: string): ComparisonCell => ({ mark: 'yes', text });
const no = (text?: string): ComparisonCell => ({ mark: 'no', text });
const text = (t: string): ComparisonCell => ({ text: t });
const dev: ComparisonCell = { mark: 'dev' };
const devLine = (label: string): PlanFeature => ({ label, dev: true });

// Prices/quotas mirror the product's source of truth: cloud
// `packages/service-cloud/src/plan-entitlements.ts` (PLAN_PRICING +
// PLAN_MATRIX) and the console's Billing page
// (`packages/service-tenant/src/pages/pricing.page.ts`), under cloud ADR-0120
// (2026-11-27): Cloud is priced per user, every member holds a seat and has
// AI; Free holds at most 3 users; Team (and Business) start at 3; the AI
// question estimates only ever go up. The Cloud tab carries the Billing page's
// four columns. Business is "Coming soon" with its planned price, its ◷ lines
// in development and no checkout: ADR-0120 D3 is that column's one named
// exception to "write only what is implemented" — do not read it as a
// violation, and do not take it as precedent for any other unbuilt line.
// Enterprise is private deployment; cloud hosting is by invitation only
// (ADR-0120 D7), with no public price (cloud#3583). The headline is the
// annual-billed price; monthly is shown as the alt price.
const pricingEn: PricingCopy = {
  title: 'Pricing',
  description:
    'ObjectOS pricing: Community is free and open source; Cloud is free for up to 3 users, then billed per user, and every member has the in-app AI; Enterprise is licensed per AI user.',
  switchLabel: 'Deployment',
  tabs: {
    cloud: {
      label: 'ObjectOS Cloud',
      intro:
        'ObjectOS Cloud is ObjectOS hosted for you: sign up and build in the browser, with nothing to install. Start free with up to 3 users; on Team you pay per user, and every member can ask AI about your data and have AI act on it.',
      billingNote:
        'Prices in USD. Every member of your organization holds a seat. Annual billing saves about two months; cancel anytime, and your data stays. ◷ marks a feature in development: Business launches when its features are complete, at the price set at launch. Enterprise is a private deployment; hosting on ObjectOS Cloud is by invitation only.',
      plans: [
        {
          name: 'Free',
          price: '$0',
          cadence: 'forever',
          tagline: 'For evaluating and small personal projects on ObjectOS Cloud.',
          features: [
            'Up to 3 users',
            'AI that answers questions about your data and acts on it: about 30 questions a week for the whole organization',
            '1 GB storage',
            'AI through MCP — bring your own model; 20 requests / min and 1,000 / day per environment',
            'Approval workflows',
          ],
          cta: 'Start free',
          ctaHref: GET_STARTED,
        },
        {
          name: 'Team',
          price: '$20',
          cadence: 'per user / month',
          billedNote: 'billed annually',
          altPrice: '$24 billed monthly',
          tagline: 'For teams that share apps and work on their data with AI.',
          features: [
            'From 3 users; every member has AI',
            'About 100 AI questions per user a week, shared within the team: a personal share plus a team pool',
            'AI credit packs when you need more: $10 for about 400 questions, valid for 7 days',
            'Admins build and change apps in the AI assistant; it saves drafts, and a person publishes them',
            'Scheduled flows',
            'AI through MCP with higher limits, no daily cap',
            '20 GB storage',
          ],
          cta: 'Get started',
          ctaHref: GET_STARTED,
          highlight: true,
        },
        {
          name: 'Business',
          badge: 'Coming soon',
          price: '$40',
          cadence: 'planned price, per user / month',
          billedNote: 'billed annually',
          altPrice: '$48 billed monthly',
          tagline: 'In development: it launches when its features are complete.',
          features: [
            'From 3 users',
            devLine("Twice Team's AI allowance"),
            'AI credit packs, as on Team',
            devLine('100 GB storage'),
            devLine('Sign-in with your own identity provider (SSO)'),
            devLine('Audit log export'),
            devLine('AI governance'),
            devLine('Priority support'),
          ],
          cta: 'Notify me at launch',
          ctaHref: CONTACT,
        },
        {
          name: 'Enterprise',
          price: 'Contact sales',
          tagline: 'For organizations that run ObjectOS on their own infrastructure.',
          features: [
            'Private deployment; cloud hosting by invitation only',
            'Priced per AI user, yearly, 25 minimum',
            'Every feature in the license',
            'SCIM provisioning',
            'Standard support; priority and SLA by contract',
          ],
          cta: 'Contact sales',
          ctaHref: CONTACT,
          secondaryLink: { label: 'See Self-hosted', href: SELF_HOSTED_TAB },
        },
      ],
    },
    selfHosted: {
      label: 'Self-hosted',
      intro:
        'Run ObjectOS on your own servers. ObjectOS Community is open source and free; ObjectOS Enterprise is the licensed edition, sold by annual contract.',
      billingNote:
        "Enterprise is priced per AI user, with a 25-user minimum, billed annually by invoice; there is no public price. People who don't use the in-app AI are free; an agent that connects over MCP with its own API key counts as one AI user. No per-node fees; perpetual licenses are available; if a subscription ends, it falls back to Community with your data intact.",
      plans: [
        {
          name: 'Community',
          price: 'Free',
          cadence: 'self-hosted',
          tagline: 'The open-source edition: build, run and self-host your apps for free.',
          features: [
            'Apache-2.0, free forever, no license key',
            'Build apps and ask your data with your own AI',
            'Community support',
          ],
          cta: 'Run it yourself',
          ctaHref: COMMUNITY,
        },
        {
          name: 'ObjectOS Enterprise',
          price: 'Contact sales',
          tagline: 'For organizations that want the in-app AI and enterprise controls on their own infrastructure.',
          features: [
            'Everything in Community, plus in-app AI that answers questions about your data and lets admins build apps by chat (preview), and AI governance',
            'SCIM provisioning on by default, with a management console and our support',
            'Standard support; priority and SLA by contract',
          ],
          cta: 'Contact sales',
          ctaHref: CONTACT,
          secondaryLink: { label: 'Sign up free to try ObjectOS Cloud first', href: GET_STARTED },
        },
      ],
      comparison: {
        title: 'Community and ObjectOS Enterprise compared',
        featureHeader: 'Feature',
        communityHeader: 'Community',
        enterpriseHeader: 'ObjectOS Enterprise',
        yesLabel: 'Included',
        noLabel: 'Not included',
        soonLabel: 'Coming soon',
        devLabel: 'In development',
        plannedLabel: 'Planned',
        previewLabel: 'Preview',
        groups: [
          {
            rows: [
              {
                id: 'price',
                feature: 'Price',
                community: text('Free (Apache-2.0)'),
                enterprise: text('Per AI user, yearly, 25 minimum'),
              },
            ],
          },
          {
            heading: 'Core platform',
            rows: [
              {
                id: 'data-modeling',
                feature: 'Data modeling: objects, fields, relationships, formulas, validation',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'app-ui',
                feature: 'App UI: views, forms, pages, buttons',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'dashboards-reports',
                feature: 'Dashboards and reports',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'packages',
                feature: 'Packages, templates and marketplace',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'integration',
                feature: 'REST API, webhooks, email and notifications',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'localization',
                feature: 'Multiple languages',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'ai-build',
                feature: 'Build apps with your own AI: metadata in your repo, checked by os verify',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'mcp-build',
                feature: 'Build apps with your own AI through MCP',
                community: dev,
                enterprise: dev,
              },
              {
                id: 'mcp-ask',
                feature: 'Ask your data with your own AI over MCP',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'external-ai-approval',
                feature: "A person confirms an external AI's actions marked “needs confirmation”",
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'record-security',
                feature: 'Record- and field-level security',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'hierarchy-visibility',
                feature: 'Visibility by org hierarchy',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'company-sign-in',
                feature: 'Sign-in with company accounts (OIDC, SAML)',
                link: 'free-enterprise-features',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'audit',
                feature: 'Audit log and field history',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'automation',
                feature: 'Approvals and scheduled flows',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'federation',
                feature: 'Connect an existing database (read-only by default)',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'sync-in',
                feature: 'One-way sync from external systems',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'offline',
                feature: 'Offline operation',
                community: yes(),
                enterprise: yes('(air-gap license, by contract)'),
              },
              {
                id: 'high-availability',
                feature: 'High availability',
                community: text('One node + backup and restore'),
                enterprise: text('One node + backup and restore'),
              },
              {
                id: 'support',
                feature: 'Support',
                community: text('Community'),
                enterprise: text('Standard; priority and SLA by contract'),
              },
            ],
          },
          {
            heading: 'Enterprise adds',
            rows: [
              {
                id: 'in-app-ai',
                feature: 'In-app AI: ask your data',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'in-app-build',
                feature: 'In-app AI: admins build apps by chat, as drafts a person publishes',
                community: no(),
                enterprise: yes('(preview)'),
              },
              {
                id: 'ai-governance',
                feature: 'AI governance: call audit (external AI over MCP included), permission checks, field masking',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-write-approval',
                feature: 'AI writes approved by risk',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-tracing-reports',
                feature: 'AI call tracing and governance reports',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-usage-inventory',
                feature: 'AI inventory: see which AIs are in use, turn one off',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim',
                feature: 'SCIM provisioning on by default, with our support',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim-console',
                feature: 'SCIM console',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'audit-export',
                feature: 'Audit export, and streaming to Splunk or Datadog',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'access-policy-console',
                feature: 'Access-policy console',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'multi-org',
                feature: 'Multiple organizations on one deployment',
                community: text('Open-source plugin, integrate it yourself'),
                enterprise: text('Licensed and supported'),
              },
              {
                id: 'customer-managed-keys',
                feature: 'Customer-managed keys for secrets',
                community: no(),
                enterprise: yes(),
              },
            ],
          },
        ],
        roadmap: {
          title: 'Enterprise roadmap',
          rows: [
            { id: 'data-markings', feature: 'Data markings and purpose limits', status: 'planned' },
            { id: 'record-lineage', feature: 'Record-level lineage', status: 'planned' },
            { id: 'multiple-replicas', feature: 'Multiple replicas', status: 'preview' },
          ],
        },
        footer: 'The full matrix is in the docs:',
        footerLinkLabel: 'Compare editions',
        footerHref: COMPARE_DOCS,
      },
    },
  },
  devFeatureLabel: 'In development',
  morNote:
    'Payments and billing are securely handled by our reseller and Merchant of Record, Paddle.com. Applicable sales tax or VAT is calculated at checkout.',
  refundsLabel: 'See our refund and cancellation policy',
};

const pricingZhHans: PricingCopy = {
  title: '定价',
  description:
    'ObjectOS 定价：Community 开源免费；Cloud 最多 3 人免费，付费方案按用户计费，每位成员都带产品内 AI；ObjectOS 企业版按 AI 用户数授权。',
  switchLabel: '部署方式',
  tabs: {
    cloud: {
      label: 'ObjectOS Cloud',
      intro:
        'ObjectOS Cloud 是我们为你托管的 ObjectOS：注册后直接在浏览器里搭建，无需安装。免费方案最多 3 人；Team 方案按用户计费，每位成员都可以向 AI 问询数据、让 AI 操作数据。',
      billingNote:
        '价格以美元计。组织里每位成员都占一个席位。年付约省两个月；可随时取消，数据保留。◷ 表示开发中：Business 功能开发完成后上线，价格以上线时为准。ObjectOS 企业版是私有部署；在 ObjectOS Cloud 上托管仅限受邀开通。',
      plans: [
        {
          name: 'Free',
          price: '$0',
          cadence: '永久免费',
          tagline: '用于在 ObjectOS Cloud 上评估和小型个人项目。',
          features: [
            '最多 3 人',
            '向 AI 问询数据、让 AI 操作数据：整个组织每周约 30 次',
            '1 GB 存储',
            'AI 经 MCP — 自带模型；每环境每分钟 20 次、每天 1,000 次请求',
            '审批流',
          ],
          cta: '免费试用',
          ctaHref: GET_STARTED,
        },
        {
          name: 'Team',
          price: '$20',
          cadence: '每用户 / 月',
          billedNote: '按年付',
          altPrice: '月付 $24',
          tagline: '面向共享应用、用 AI 处理数据的团队。',
          features: [
            '3 人起，每位成员都带 AI',
            '每用户每周约 100 次 AI 问答，团队内共享：个人额度加团队共享池',
            '额度不够可加购 AI 额度包：$10 约 400 次问答，7 天内有效',
            '管理员可在 AI 助手里搭建和修改应用；助手只存草稿，由人审阅后发布',
            '定时流程',
            'AI 经 MCP，更高限额、不设日上限',
            '20 GB 存储',
          ],
          cta: '开始使用',
          ctaHref: GET_STARTED,
          highlight: true,
        },
        {
          name: 'Business',
          badge: '即将推出',
          price: '$40',
          cadence: '预定价格 · 每用户 / 月',
          billedNote: '按年付',
          altPrice: '月付 $48',
          tagline: '开发中，功能完成后上线。',
          features: [
            '3 人起',
            devLine('Team 的 2 倍 AI 额度'),
            'AI 额度包，同 Team',
            devLine('100 GB 存储'),
            devLine('自有身份提供方登录（SSO）'),
            devLine('审计日志导出'),
            devLine('AI 治理'),
            devLine('优先支持'),
          ],
          cta: '上线时通知我',
          ctaHref: CONTACT,
        },
        {
          name: 'ObjectOS 企业版',
          price: '联系销售',
          tagline: '面向在自有基础设施上运行 ObjectOS 的组织。',
          features: [
            '私有部署；云端托管仅限受邀开通',
            '按 AI 用户年付，25 人起',
            '许可证内的全部功能',
            'SCIM 用户同步',
            '标准支持；优先支持与 SLA 按合同提供',
          ],
          cta: '联系销售',
          ctaHref: CONTACT,
          secondaryLink: { label: '查看私有部署', href: SELF_HOSTED_TAB },
        },
      ],
    },
    selfHosted: {
      label: '私有部署',
      intro:
        '在你自己的服务器上运行 ObjectOS。ObjectOS Community 开源免费；ObjectOS 企业版（私有部署）是需要许可的版本，按年度合同销售。',
      billingNote:
        'ObjectOS 企业版按 AI 用户数计价，最低 25 人，按年开票付款，不公开报价。不使用产品内 AI 的人免费；以自己的 API 密钥经 MCP 接入的 Agent 计为一个 AI 用户。不按节点收费；可买永久许可证；订阅到期回落为 Community，数据照常可用。',
      plans: [
        {
          name: 'Community',
          price: '免费',
          cadence: '自托管',
          tagline: '开源版本：免费搭建、运行并自托管你的应用。',
          features: ['Apache-2.0，永久免费，无需许可证密钥', '用你自己的 AI 搭建应用、经 MCP 问数据', '社区支持'],
          cta: '自己运行',
          ctaHref: COMMUNITY,
        },
        {
          name: 'ObjectOS 企业版',
          price: '联系销售',
          tagline: '面向要在自己基础设施上使用产品内 AI 与企业级管控的组织。',
          features: [
            'Community 的全部能力，另加产品内 AI 问数据、管理员对话搭建应用（预览版）与 AI 治理',
            'SCIM 用户同步默认开启，带管理台，享官方支持',
            '标准支持；优先支持与 SLA 按合同提供',
          ],
          cta: '联系销售',
          ctaHref: CONTACT,
          secondaryLink: { label: '免费注册云端账户，先体验产品', href: GET_STARTED },
        },
      ],
      comparison: {
        title: 'Community 与 ObjectOS 企业版对比',
        featureHeader: '功能',
        communityHeader: 'Community',
        enterpriseHeader: 'ObjectOS 企业版',
        yesLabel: '包含',
        noLabel: '不包含',
        soonLabel: '即将发布',
        devLabel: '开发中',
        plannedLabel: '计划中',
        previewLabel: '预览',
        groups: [
          {
            rows: [
              {
                id: 'price',
                feature: '价格',
                community: text('免费（Apache-2.0）'),
                enterprise: text('按 AI 用户年付，25 人起'),
              },
            ],
          },
          {
            heading: '平台核心能力',
            rows: [
              {
                id: 'data-modeling',
                feature: '数据建模：对象、字段、关系、公式、校验',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'app-ui',
                feature: '应用界面：视图、表单、页面、按钮',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'dashboards-reports',
                feature: '仪表盘与报表',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'packages',
                feature: '应用包、模板与市场',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'integration',
                feature: 'REST API、Webhook、邮件与通知',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'localization',
                feature: '多语言',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'ai-build',
                feature: '用你自己的 AI 搭建应用：在代码仓库里写元数据，os verify 校验',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'mcp-build',
                feature: '用你自己的 AI 经 MCP 搭建应用',
                community: dev,
                enterprise: dev,
              },
              {
                id: 'mcp-ask',
                feature: '用你自己的 AI 经 MCP 问数据',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'external-ai-approval',
                feature: '外部 AI 执行标了“需确认”的动作，须真人批准',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'record-security',
                feature: '记录级、字段级安全',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'hierarchy-visibility',
                feature: '按组织架构控制可见范围',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'company-sign-in',
                feature: '用公司账号登录（OIDC、SAML）',
                link: 'free-enterprise-features',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'audit',
                feature: '审计日志与字段历史',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'automation',
                feature: '审批与定时流程',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'federation',
                feature: '直连现有数据库（默认只读）',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'sync-in',
                feature: '外部系统单向同步',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'offline',
                feature: '离线运行',
                community: yes(),
                enterprise: yes('（离线许可，按合同）'),
              },
              {
                id: 'high-availability',
                feature: '高可用',
                community: text('单节点 + 备份恢复'),
                enterprise: text('单节点 + 备份恢复'),
              },
              {
                id: 'support',
                feature: '支持',
                community: text('社区'),
                enterprise: text('标准；优先与 SLA 按合同'),
              },
            ],
          },
          {
            heading: '企业版增值能力',
            rows: [
              {
                id: 'in-app-ai',
                feature: '产品内 AI 问数据',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'in-app-build',
                feature: '产品内 AI 对话搭建：管理员用对话搭建应用，存为草稿，由人审阅后发布',
                community: no(),
                enterprise: yes('（预览）'),
              },
              {
                id: 'ai-governance',
                feature: 'AI 治理：调用审计（含经 MCP 接入的外部 AI）、权限校验、敏感字段脱敏',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-write-approval',
                feature: 'AI 写入按风险审批',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-tracing-reports',
                feature: 'AI 调用追踪与治理报告',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-usage-inventory',
                feature: 'AI 清单：看到有哪些 AI 在用，可一键停用',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim',
                feature: 'SCIM 用户同步默认开启，享官方支持',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim-console',
                feature: 'SCIM 管理台',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'audit-export',
                feature: '审计导出，推送到 Splunk 或 Datadog',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'access-policy-console',
                feature: '访问策略控制台',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'multi-org',
                feature: '多组织（一个部署跑多个组织）',
                community: text('开源插件，需自行集成'),
                enterprise: text('授权并提供支持'),
              },
              {
                id: 'customer-managed-keys',
                feature: '客户自管密钥（用于机密信息）',
                community: no(),
                enterprise: yes(),
              },
            ],
          },
        ],
        roadmap: {
          title: '企业版路线',
          rows: [
            { id: 'data-markings', feature: '数据密级标签与用途限制', status: 'planned' },
            { id: 'record-lineage', feature: '记录级血缘', status: 'planned' },
            { id: 'multiple-replicas', feature: '多副本', status: 'preview' },
          ],
        },
        footer: '完整对照表见文档：',
        footerLinkLabel: '版本对比',
        footerHref: COMPARE_DOCS,
      },
    },
  },
  devFeatureLabel: '开发中',
  morNote:
    '支付与计费由我们的经销商及 Merchant of Record（销售记录商）Paddle.com 安全处理。适用的销售税或增值税在结账时计算。',
  refundsLabel: '查看我们的退款与取消政策',
};

const pricingJa: PricingCopy = {
  title: '料金',
  description:
    'ObjectOS の料金。Community は無料のオープンソース。Cloud は 3 ユーザーまで無料、その後はユーザー単位で、全員がアプリ内 AI を使えます。Enterprise は AI ユーザー単位のライセンスです。',
  switchLabel: '導入の形',
  tabs: {
    cloud: {
      label: 'ObjectOS Cloud',
      intro:
        'ObjectOS Cloud は、私たちが運用する ObjectOS です。登録すればブラウザですぐに作り始められ、インストールは要りません。3 ユーザーまで無料です。Team ではユーザー単位の料金になり、全員が AI にデータについて質問したり、データの操作を任せたりできます。',
      billingNote:
        '価格は米ドルです。組織のメンバー全員が 1 席ずつ使います。年払いなら約 2 か月分お得です。いつでも解約でき、データは残ります。◷ は開発中の機能です。Business は機能がそろった時点で、発表時に決める価格で始まります。Enterprise は自社環境への導入で、ObjectOS Cloud でのホスティングは招待制です。',
      plans: [
        {
          name: 'Free',
          price: '$0',
          cadence: 'ずっと無料',
          tagline: 'ObjectOS Cloud の評価や、小さな個人プロジェクトに。',
          features: [
            '3 ユーザーまで',
            'データについての質問に答え、操作もする AI：組織全体で週に約 30 問',
            'ストレージ 1 GB',
            'MCP で AI を接続：モデルは持ち込み。環境ごとに毎分 20 回、1 日 1,000 回まで',
            '承認ワークフロー',
          ],
          cta: '無料で始める',
          ctaHref: GET_STARTED,
        },
        {
          name: 'Team',
          price: '$20',
          cadence: '1 ユーザー / 月',
          billedNote: '年払い',
          altPrice: '月払いは $24',
          tagline: 'アプリを共有し、AI とデータを扱うチームに。',
          features: [
            '3 ユーザーから。全員が AI を使えます',
            'AI への質問は 1 ユーザーあたり週に約 100 問。個人の分とチームの共有分を合わせて使えます',
            '足りないときは AI の追加パック：$10 で約 400 問、7 日間有効',
            '管理者が AI アシスタントでアプリを作り、変更できます。AI は下書きを保存し、人が公開します',
            '予約フロー',
            'MCP での AI 接続は上限が高く、1 日の回数制限なし',
            'ストレージ 20 GB',
          ],
          cta: '始める',
          ctaHref: GET_STARTED,
          highlight: true,
        },
        {
          name: 'Business',
          badge: '近日公開',
          price: '$40',
          cadence: '予定価格、1 ユーザー / 月',
          billedNote: '年払い',
          altPrice: '月払いは $48',
          tagline: '開発中です。機能がそろった時点で始まります。',
          features: [
            '3 ユーザーから',
            devLine('AI の利用枠は Team の 2 倍'),
            'Team と同じ AI の追加パック',
            devLine('ストレージ 100 GB'),
            devLine('自社の ID プロバイダーでのサインイン（SSO）'),
            devLine('監査ログの書き出し'),
            devLine('AI のガバナンス'),
            devLine('優先サポート'),
          ],
          cta: '提供開始のお知らせを受け取る',
          ctaHref: CONTACT,
        },
        {
          name: 'Enterprise',
          price: 'お問い合わせ',
          tagline: 'ObjectOS を自社のインフラで動かす組織に。',
          features: [
            '自社環境に導入。クラウドでのホスティングは招待制',
            'AI ユーザー単位、年契約、25 ユーザーから',
            'ライセンスにすべての機能を含む',
            'SCIM によるアカウント連携',
            '標準サポート。優先対応と SLA は契約による',
          ],
          cta: 'お問い合わせ',
          ctaHref: CONTACT,
          secondaryLink: { label: 'セルフホストの料金を見る', href: SELF_HOSTED_TAB },
        },
      ],
    },
    selfHosted: {
      label: 'セルフホスト',
      intro:
        'ObjectOS を自社のサーバーで動かします。ObjectOS Community はオープンソースで無料です。ObjectOS Enterprise はライセンス版で、年契約で提供します。',
      billingNote:
        'Enterprise は AI ユーザー単位で、25 ユーザーから、年 1 回の請求書払いです。公開価格はありません。アプリ内 AI を使わない人は無料です。自分の API キーで MCP 接続するエージェントは、1 つを 1 AI ユーザーと数えます。サーバー台数による料金はなく、永続ライセンスも選べます。契約が終わると Community に戻り、データはそのまま残ります。',
      plans: [
        {
          name: 'Community',
          price: '無料',
          cadence: 'セルフホスト',
          tagline: 'オープンソース版です。アプリの作成、実行、セルフホストが無料でできます。',
          features: [
            'Apache-2.0、ずっと無料、ライセンスキー不要',
            '手持ちの AI でアプリを作り、データに質問できる',
            'コミュニティによるサポート',
          ],
          cta: '自分で動かす',
          ctaHref: COMMUNITY,
        },
        {
          name: 'ObjectOS Enterprise',
          price: 'お問い合わせ',
          tagline: 'アプリ内 AI と企業向けの管理機能を、自社のインフラで使いたい組織に。',
          features: [
            'Community のすべてに加え、データの質問に答え、管理者がチャットでアプリを作れる（プレビュー）アプリ内 AI と、AI のガバナンス',
            'SCIM は最初から有効で、管理画面とサポート付き',
            '標準サポート。優先対応と SLA は契約による',
          ],
          cta: 'お問い合わせ',
          ctaHref: CONTACT,
          secondaryLink: { label: 'まずは ObjectOS Cloud を無料で試す', href: GET_STARTED },
        },
      ],
      comparison: {
        title: 'Community と ObjectOS Enterprise の比較',
        featureHeader: '機能',
        communityHeader: 'Community',
        enterpriseHeader: 'ObjectOS Enterprise',
        yesLabel: '含まれる',
        noLabel: '含まれない',
        soonLabel: '近日公開',
        devLabel: '開発中',
        plannedLabel: '計画中',
        previewLabel: 'プレビュー',
        groups: [
          {
            rows: [
              {
                id: 'price',
                feature: '価格',
                community: text('無料（Apache-2.0）'),
                enterprise: text('AI ユーザー単位、年契約、25 ユーザーから'),
              },
            ],
          },
          {
            heading: 'プラットフォームの基本機能',
            rows: [
              {
                id: 'data-modeling',
                feature: 'データモデル：オブジェクト、項目、リレーション、数式、検証ルール',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'app-ui',
                feature: 'アプリの画面：ビュー、フォーム、ページ、ボタン',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'dashboards-reports',
                feature: 'ダッシュボードとレポート',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'packages',
                feature: 'パッケージ、テンプレート、マーケットプレイス',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'integration',
                feature: 'REST API、Webhook、メールと通知',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'localization',
                feature: '多言語',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'ai-build',
                feature: '手持ちの AI でアプリを作る：リポジトリのメタデータを os verify が検査',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'mcp-build',
                feature: '手持ちの AI で、MCP からアプリを作る',
                community: dev,
                enterprise: dev,
              },
              {
                id: 'mcp-ask',
                feature: '手持ちの AI で、MCP からデータに質問する',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'external-ai-approval',
                feature: '外部の AI が「要確認」のアクションを実行するには、人の承認が必要',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'record-security',
                feature: 'レコード単位、項目単位の権限',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'hierarchy-visibility',
                feature: '組織階層に基づく閲覧範囲',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'company-sign-in',
                feature: '会社のアカウントでのサインイン（OIDC、SAML）',
                link: 'free-enterprise-features',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'audit',
                feature: '監査ログと項目の変更履歴',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'automation',
                feature: '承認と予約フロー',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'federation',
                feature: '既存データベースへの接続（初期設定は読み取り専用）',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'sync-in',
                feature: '外部システムからの一方向の取り込み',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'offline',
                feature: 'オフラインでの運用',
                community: yes(),
                enterprise: yes('（オフライン用ライセンス、契約による）'),
              },
              {
                id: 'high-availability',
                feature: '高可用性',
                community: text('1 ノード + バックアップと復元'),
                enterprise: text('1 ノード + バックアップと復元'),
              },
              {
                id: 'support',
                feature: 'サポート',
                community: text('コミュニティ'),
                enterprise: text('標準。優先対応と SLA は契約による'),
              },
            ],
          },
          {
            heading: 'Enterprise で加わるもの',
            rows: [
              {
                id: 'in-app-ai',
                feature: 'アプリ内 AI：データに質問する',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'in-app-build',
                feature: 'アプリ内 AI：管理者がチャットでアプリを作り、下書きを人が公開する',
                community: no(),
                enterprise: yes('（プレビュー）'),
              },
              {
                id: 'ai-governance',
                feature: 'AI のガバナンス：呼び出しの監査（MCP で接続する外部の AI も対象）、権限の確認、項目のマスキング',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-write-approval',
                feature: 'AI の書き込みをリスクに応じて承認',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-tracing-reports',
                feature: 'AI の呼び出しの追跡とガバナンスのレポート',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-usage-inventory',
                feature: 'AI の一覧：どの AI が使われているかを確認し、個別に停止',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim',
                feature: 'SCIM は最初から有効、サポート付き',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim-console',
                feature: 'SCIM の管理画面',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'audit-export',
                feature: '監査ログの書き出しと、Splunk または Datadog への送信',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'access-policy-console',
                feature: 'アクセス方針の管理画面',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'multi-org',
                feature: '1 つの環境で複数の組織',
                community: text('オープンソースのプラグインを自分で組み込む'),
                enterprise: text('ライセンスとサポートの対象'),
              },
              {
                id: 'customer-managed-keys',
                feature: '機密情報を自社の鍵で管理',
                community: no(),
                enterprise: yes(),
              },
            ],
          },
        ],
        roadmap: {
          title: 'Enterprise のロードマップ',
          rows: [
            { id: 'data-markings', feature: 'データの区分表示と利用目的の制限', status: 'planned' },
            { id: 'record-lineage', feature: 'レコード単位の来歴', status: 'planned' },
            { id: 'multiple-replicas', feature: '複数台での冗長化', status: 'preview' },
          ],
        },
        footer: 'すべての項目はドキュメントにあります（英語）：',
        footerLinkLabel: 'エディションを比較',
        footerHref: COMPARE_DOCS,
      },
    },
  },
  devFeatureLabel: '開発中',
  morNote:
    'お支払いと請求は、販売代理店であり販売元（Merchant of Record）の Paddle.com が安全に処理します。消費税や VAT は購入手続きの際に計算されます。',
  refundsLabel: '返金と解約の規定を見る（英語）',
};

const pricingDe: PricingCopy = {
  title: 'Preise',
  description:
    'Preise für ObjectOS: Community ist kostenlos und Open Source; Cloud ist bis 3 Nutzer kostenlos, danach je Nutzer, mit KI für alle Mitglieder; Enterprise wird je KI-Nutzer lizenziert.',
  switchLabel: 'Bereitstellung',
  tabs: {
    cloud: {
      label: 'ObjectOS Cloud',
      intro:
        'ObjectOS Cloud ist ObjectOS, von uns betrieben: anmelden und im Browser bauen, ohne etwas zu installieren. Der Einstieg ist mit bis zu 3 Nutzern kostenlos. Mit Team zahlen Sie je Nutzer, und jedes Mitglied kann die KI zu Ihren Daten befragen und Aufgaben darin erledigen lassen.',
      billingNote:
        'Preise in US-Dollar. Jedes Mitglied Ihrer Organisation belegt einen Platz. Jährliche Zahlung spart etwa zwei Monate; Sie können jederzeit kündigen, Ihre Daten bleiben erhalten. ◷ kennzeichnet eine Funktion in Entwicklung: Business startet, sobald seine Funktionen vollständig sind, zum dann festgelegten Preis. Enterprise wird privat installiert; ein Betrieb in ObjectOS Cloud ist nur auf Einladung möglich.',
      plans: [
        {
          name: 'Free',
          price: '$0',
          cadence: 'dauerhaft',
          tagline: 'Zum Ausprobieren und für kleine persönliche Projekte in ObjectOS Cloud.',
          features: [
            'Bis zu 3 Nutzer',
            'KI, die Fragen zu Ihren Daten beantwortet und darin handelt: etwa 30 Fragen pro Woche für die ganze Organisation',
            '1 GB Speicher',
            'KI über MCP mit eigenem Modell; 20 Anfragen pro Minute und 1.000 pro Tag je Umgebung',
            'Freigabe-Workflows',
          ],
          cta: 'Kostenlos starten',
          ctaHref: GET_STARTED,
        },
        {
          name: 'Team',
          price: '$20',
          cadence: 'pro Nutzer / Monat',
          billedNote: 'jährlich abgerechnet',
          altPrice: '$24 bei monatlicher Zahlung',
          tagline: 'Für Teams, die Apps teilen und mit KI an ihren Daten arbeiten.',
          features: [
            'Ab 3 Nutzern; alle Mitglieder haben KI',
            'Etwa 100 KI-Fragen pro Nutzer und Woche, im Team geteilt: ein persönlicher Anteil plus ein gemeinsamer Topf',
            'KI-Guthaben bei Mehrbedarf: $10 für etwa 400 Fragen, 7 Tage gültig',
            'Admins bauen und ändern Apps im KI-Assistenten; er speichert Entwürfe, ein Mensch veröffentlicht sie',
            'Geplante Flows',
            'KI über MCP mit höheren Grenzen, ohne Tageslimit',
            '20 GB Speicher',
          ],
          cta: 'Loslegen',
          ctaHref: GET_STARTED,
          highlight: true,
        },
        {
          name: 'Business',
          badge: 'Demnächst',
          price: '$40',
          cadence: 'geplanter Preis, pro Nutzer / Monat',
          billedNote: 'jährlich abgerechnet',
          altPrice: '$48 bei monatlicher Zahlung',
          tagline: 'In Entwicklung: Start, sobald die Funktionen vollständig sind.',
          features: [
            'Ab 3 Nutzern',
            devLine('Doppeltes KI-Kontingent von Team'),
            'KI-Guthaben wie bei Team',
            devLine('100 GB Speicher'),
            devLine('Anmeldung über Ihren eigenen Identitätsanbieter (SSO)'),
            devLine('Export des Audit-Logs'),
            devLine('KI-Governance'),
            devLine('Bevorzugter Support'),
          ],
          cta: 'Zum Start benachrichtigen',
          ctaHref: CONTACT,
        },
        {
          name: 'Enterprise',
          price: 'Vertrieb kontaktieren',
          tagline: 'Für Organisationen, die ObjectOS in eigener Infrastruktur betreiben.',
          features: [
            'Private Installation; Betrieb in der Cloud nur auf Einladung',
            'Je KI-Nutzer, jährlich, mindestens 25',
            'Alle Funktionen in der Lizenz enthalten',
            'Benutzerbereitstellung per SCIM',
            'Standard-Support; Priorität und SLA per Vertrag',
          ],
          cta: 'Vertrieb kontaktieren',
          ctaHref: CONTACT,
          secondaryLink: { label: 'Self-Hosting ansehen', href: SELF_HOSTED_TAB },
        },
      ],
    },
    selfHosted: {
      label: 'Selbst gehostet',
      intro:
        'ObjectOS auf Ihren eigenen Servern. ObjectOS Community ist Open Source und kostenlos; ObjectOS Enterprise ist die lizenzierte Edition mit Jahresvertrag.',
      billingNote:
        'Enterprise wird je KI-Nutzer berechnet, ab 25 Nutzern, jährlich per Rechnung; einen öffentlichen Preis gibt es nicht. Wer die KI in der App nicht nutzt, ist kostenlos; ein Agent, der sich mit eigenem API-Schlüssel über MCP verbindet, zählt als ein KI-Nutzer. Keine Gebühren pro Knoten; unbefristete Lizenzen sind möglich. Endet ein Abonnement, fällt es auf Community zurück, und Ihre Daten bleiben unberührt.',
      plans: [
        {
          name: 'Community',
          price: 'Kostenlos',
          cadence: 'selbst gehostet',
          tagline: 'Die quelloffene Edition: Apps kostenlos bauen, betreiben und selbst hosten.',
          features: [
            'Apache-2.0, dauerhaft kostenlos, kein Lizenzschlüssel',
            'Apps bauen und Daten befragen mit Ihrer eigenen KI',
            'Community-Support',
          ],
          cta: 'Selbst betreiben',
          ctaHref: COMMUNITY,
        },
        {
          name: 'ObjectOS Enterprise',
          price: 'Vertrieb kontaktieren',
          tagline: 'Für Organisationen, die KI in der App und Unternehmenskontrollen in eigener Infrastruktur wollen.',
          features: [
            'Alles aus Community, dazu KI in der App, die Fragen zu Ihren Daten beantwortet und mit der Admins per Chat Apps bauen (Vorschau), sowie KI-Governance',
            'SCIM standardmäßig aktiv, mit Verwaltungskonsole und unserem Support',
            'Standard-Support; Priorität und SLA per Vertrag',
          ],
          cta: 'Vertrieb kontaktieren',
          ctaHref: CONTACT,
          secondaryLink: { label: 'Zuerst ObjectOS Cloud kostenlos testen', href: GET_STARTED },
        },
      ],
      comparison: {
        title: 'Community und ObjectOS Enterprise im Vergleich',
        featureHeader: 'Funktion',
        communityHeader: 'Community',
        enterpriseHeader: 'ObjectOS Enterprise',
        yesLabel: 'Enthalten',
        noLabel: 'Nicht enthalten',
        soonLabel: 'Demnächst',
        devLabel: 'In Entwicklung',
        plannedLabel: 'Geplant',
        previewLabel: 'Vorschau',
        groups: [
          {
            rows: [
              {
                id: 'price',
                feature: 'Preis',
                community: text('Kostenlos (Apache-2.0)'),
                enterprise: text('Je KI-Nutzer, jährlich, mindestens 25'),
              },
            ],
          },
          {
            heading: 'Kernplattform',
            rows: [
              {
                id: 'data-modeling',
                feature: 'Datenmodell: Objekte, Felder, Beziehungen, Formeln, Validierung',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'app-ui',
                feature: 'App-Oberfläche: Ansichten, Formulare, Seiten, Schaltflächen',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'dashboards-reports',
                feature: 'Dashboards und Berichte',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'packages',
                feature: 'Pakete, Vorlagen und Marketplace',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'integration',
                feature: 'REST-API, Webhooks, E-Mail und Benachrichtigungen',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'localization',
                feature: 'Mehrere Sprachen',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'ai-build',
                feature: 'Apps mit eigener KI bauen: Metadaten in Ihrem Repository, geprüft von os verify',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'mcp-build',
                feature: 'Apps mit eigener KI über MCP bauen',
                community: dev,
                enterprise: dev,
              },
              {
                id: 'mcp-ask',
                feature: 'Daten mit eigener KI über MCP befragen',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'external-ai-approval',
                feature: 'Aktionen externer KI mit dem Merkmal „Bestätigung nötig“ gibt ein Mensch frei',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'record-security',
                feature: 'Sicherheit auf Datensatz- und Feldebene',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'hierarchy-visibility',
                feature: 'Sichtbarkeit nach Organisationshierarchie',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'company-sign-in',
                feature: 'Anmeldung mit Firmenkonten (OIDC, SAML)',
                link: 'free-enterprise-features',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'audit',
                feature: 'Audit-Log und Feldhistorie',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'automation',
                feature: 'Freigaben und geplante Flows',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'federation',
                feature: 'Bestehende Datenbank anbinden (standardmäßig nur lesend)',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'sync-in',
                feature: 'Einseitige Übernahme aus externen Systemen',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'offline',
                feature: 'Offline-Betrieb',
                community: yes(),
                enterprise: yes('(Offline-Lizenz, per Vertrag)'),
              },
              {
                id: 'high-availability',
                feature: 'Hochverfügbarkeit',
                community: text('Ein Knoten + Sicherung und Wiederherstellung'),
                enterprise: text('Ein Knoten + Sicherung und Wiederherstellung'),
              },
              {
                id: 'support',
                feature: 'Support',
                community: text('Community'),
                enterprise: text('Standard; Priorität und SLA per Vertrag'),
              },
            ],
          },
          {
            heading: 'Zusätzlich in Enterprise',
            rows: [
              {
                id: 'in-app-ai',
                feature: 'KI in der App: Daten befragen',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'in-app-build',
                feature: 'KI in der App: Admins bauen Apps per Chat, als Entwürfe, die ein Mensch veröffentlicht',
                community: no(),
                enterprise: yes('(Vorschau)'),
              },
              {
                id: 'ai-governance',
                feature: 'KI-Governance: Audit der Aufrufe (auch externer KI über MCP), Berechtigungsprüfung, Feldmaskierung',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-write-approval',
                feature: 'KI-Schreibzugriffe nach Risiko freigeben',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-tracing-reports',
                feature: 'Nachverfolgung von KI-Aufrufen und Governance-Berichte',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-usage-inventory',
                feature: 'KI-Verzeichnis: sehen, welche KI genutzt wird, einzelne abschalten',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim',
                feature: 'SCIM standardmäßig aktiv, mit unserem Support',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim-console',
                feature: 'SCIM-Konsole',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'audit-export',
                feature: 'Audit-Export und Übertragung an Splunk oder Datadog',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'access-policy-console',
                feature: 'Konsole für Zugriffsrichtlinien',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'multi-org',
                feature: 'Mehrere Organisationen auf einer Installation',
                community: text('Quelloffenes Plugin, selbst einzubinden'),
                enterprise: text('Lizenziert und unterstützt'),
              },
              {
                id: 'customer-managed-keys',
                feature: 'Kundeneigene Schlüssel für Secrets',
                community: no(),
                enterprise: yes(),
              },
            ],
          },
        ],
        roadmap: {
          title: 'Enterprise-Roadmap',
          rows: [
            { id: 'data-markings', feature: 'Datenkennzeichnung und Zweckbindung', status: 'planned' },
            { id: 'record-lineage', feature: 'Herkunft auf Datensatzebene', status: 'planned' },
            { id: 'multiple-replicas', feature: 'Mehrere Replikate', status: 'preview' },
          ],
        },
        footer: 'Die vollständige Übersicht steht in der Dokumentation (Englisch):',
        footerLinkLabel: 'Editionen vergleichen',
        footerHref: COMPARE_DOCS,
      },
    },
  },
  devFeatureLabel: 'In Entwicklung',
  morNote:
    'Zahlung und Abrechnung wickelt unser Wiederverkäufer und Merchant of Record Paddle.com sicher ab. Umsatzsteuer wird an der Kasse berechnet.',
  refundsLabel: 'Rückerstattung und Kündigung (Englisch)',
};

const pricingEs: PricingCopy = {
  title: 'Precios',
  description:
    'Precios de ObjectOS: Community es gratis y de código abierto; Cloud es gratis hasta 3 usuarios y después se paga por usuario, con IA para todos; Enterprise se licencia por usuario de IA.',
  switchLabel: 'Despliegue',
  tabs: {
    cloud: {
      label: 'ObjectOS Cloud',
      intro:
        'ObjectOS Cloud es ObjectOS alojado por nosotros: te registras y construyes en el navegador, sin instalar nada. Empieza gratis con hasta 3 usuarios; en Team pagas por usuario y todos pueden preguntar a la IA sobre tus datos y pedirle que actúe sobre ellos.',
      billingNote:
        'Precios en dólares estadounidenses. Cada miembro de tu organización ocupa una plaza. El pago anual ahorra unos dos meses; cancela cuando quieras y tus datos se conservan. ◷ marca una función en desarrollo: Business se lanzará cuando esté completo, al precio que se fije entonces. Enterprise es un despliegue privado; alojarlo en ObjectOS Cloud es solo por invitación.',
      plans: [
        {
          name: 'Free',
          price: '$0',
          cadence: 'para siempre',
          tagline: 'Para evaluar y para pequeños proyectos personales en ObjectOS Cloud.',
          features: [
            'Hasta 3 usuarios',
            'IA que responde preguntas sobre tus datos y actúa sobre ellos: unas 30 preguntas por semana para toda la organización',
            '1 GB de almacenamiento',
            'IA por MCP con tu propio modelo; 20 solicitudes por minuto y 1.000 al día por entorno',
            'Flujos de aprobación',
          ],
          cta: 'Empezar gratis',
          ctaHref: GET_STARTED,
        },
        {
          name: 'Team',
          price: '$20',
          cadence: 'por usuario / mes',
          billedNote: 'facturación anual',
          altPrice: '$24 con pago mensual',
          tagline: 'Para equipos que comparten apps y trabajan sus datos con IA.',
          features: [
            'Desde 3 usuarios; todos tienen IA',
            'Unas 100 preguntas a la IA por usuario y semana, compartidas en el equipo: una parte personal y otra común',
            'Paquetes de créditos de IA si necesitas más: $10 por unas 400 preguntas, válidos 7 días',
            'Los administradores crean y cambian apps con el asistente de IA; guarda borradores y una persona los publica',
            'Flujos programados',
            'IA por MCP con límites más altos, sin tope diario',
            '20 GB de almacenamiento',
          ],
          cta: 'Empezar',
          ctaHref: GET_STARTED,
          highlight: true,
        },
        {
          name: 'Business',
          badge: 'Próximamente',
          price: '$40',
          cadence: 'precio previsto, por usuario / mes',
          billedNote: 'facturación anual',
          altPrice: '$48 con pago mensual',
          tagline: 'En desarrollo: se lanzará cuando sus funciones estén completas.',
          features: [
            'Desde 3 usuarios',
            devLine('El doble de IA que en Team'),
            'Paquetes de créditos de IA, como en Team',
            devLine('100 GB de almacenamiento'),
            devLine('Inicio de sesión con tu propio proveedor de identidad (SSO)'),
            devLine('Exportación del registro de auditoría'),
            devLine('Gobernanza de la IA'),
            devLine('Soporte prioritario'),
          ],
          cta: 'Avísame del lanzamiento',
          ctaHref: CONTACT,
        },
        {
          name: 'Enterprise',
          price: 'Contactar con ventas',
          tagline: 'Para organizaciones que ejecutan ObjectOS en su propia infraestructura.',
          features: [
            'Despliegue privado; alojamiento en la nube solo por invitación',
            'Por usuario de IA, anual, mínimo 25',
            'Todas las funciones en la licencia',
            'Aprovisionamiento SCIM',
            'Soporte estándar; prioridad y SLA por contrato',
          ],
          cta: 'Contactar con ventas',
          ctaHref: CONTACT,
          secondaryLink: { label: 'Ver autoalojado', href: SELF_HOSTED_TAB },
        },
      ],
    },
    selfHosted: {
      label: 'Autoalojado',
      intro:
        'Ejecuta ObjectOS en tus propios servidores. ObjectOS Community es de código abierto y gratis; ObjectOS Enterprise es la edición con licencia, por contrato anual.',
      billingNote:
        'Enterprise se cobra por usuario de IA, con un mínimo de 25, y se paga cada año contra factura; no hay precio público. Quien no usa la IA de la app no paga; un agente que se conecta por MCP con su propia clave de API cuenta como un usuario de IA. Sin cargos por nodo; hay licencias perpetuas. Si la suscripción termina, vuelve a Community con tus datos intactos.',
      plans: [
        {
          name: 'Community',
          price: 'Gratis',
          cadence: 'autoalojado',
          tagline: 'La edición de código abierto: crea, ejecuta y aloja tus apps gratis.',
          features: [
            'Apache-2.0, gratis para siempre, sin clave de licencia',
            'Crea apps y pregunta a tus datos con tu propia IA',
            'Soporte de la comunidad',
          ],
          cta: 'Ejecútalo tú',
          ctaHref: COMMUNITY,
        },
        {
          name: 'ObjectOS Enterprise',
          price: 'Contactar con ventas',
          tagline: 'Para organizaciones que quieren la IA de la app y controles empresariales en su propia infraestructura.',
          features: [
            'Todo lo de Community, más la IA de la app, que responde preguntas sobre tus datos y permite a los administradores crear apps por chat (vista previa), y gobernanza de la IA',
            'Aprovisionamiento SCIM activado por defecto, con consola de gestión y nuestro soporte',
            'Soporte estándar; prioridad y SLA por contrato',
          ],
          cta: 'Contactar con ventas',
          ctaHref: CONTACT,
          secondaryLink: { label: 'Prueba antes ObjectOS Cloud gratis', href: GET_STARTED },
        },
      ],
      comparison: {
        title: 'Community y ObjectOS Enterprise, comparados',
        featureHeader: 'Función',
        communityHeader: 'Community',
        enterpriseHeader: 'ObjectOS Enterprise',
        yesLabel: 'Incluido',
        noLabel: 'No incluido',
        soonLabel: 'Próximamente',
        devLabel: 'En desarrollo',
        plannedLabel: 'Previsto',
        previewLabel: 'Vista previa',
        groups: [
          {
            rows: [
              {
                id: 'price',
                feature: 'Precio',
                community: text('Gratis (Apache-2.0)'),
                enterprise: text('Por usuario de IA, anual, mínimo 25'),
              },
            ],
          },
          {
            heading: 'Núcleo de la plataforma',
            rows: [
              {
                id: 'data-modeling',
                feature: 'Modelado de datos: objetos, campos, relaciones, fórmulas, validaciones',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'app-ui',
                feature: 'Interfaz de la app: vistas, formularios, páginas, botones',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'dashboards-reports',
                feature: 'Paneles e informes',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'packages',
                feature: 'Paquetes, plantillas y tienda de apps',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'integration',
                feature: 'API REST, webhooks, correo y notificaciones',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'localization',
                feature: 'Varios idiomas',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'ai-build',
                feature: 'Crear apps con tu propia IA: metadatos en tu repositorio, comprobados por os verify',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'mcp-build',
                feature: 'Crear apps con tu propia IA por MCP',
                community: dev,
                enterprise: dev,
              },
              {
                id: 'mcp-ask',
                feature: 'Preguntar a tus datos con tu propia IA por MCP',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'external-ai-approval',
                feature: 'Una persona aprueba las acciones de una IA externa marcadas «requiere confirmación»',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'record-security',
                feature: 'Seguridad por registro y por campo',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'hierarchy-visibility',
                feature: 'Visibilidad según la jerarquía de la organización',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'company-sign-in',
                feature: 'Inicio de sesión con cuentas de empresa (OIDC, SAML)',
                link: 'free-enterprise-features',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'audit',
                feature: 'Registro de auditoría e historial de campos',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'automation',
                feature: 'Aprobaciones y flujos programados',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'federation',
                feature: 'Conectar una base de datos existente (solo lectura por defecto)',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'sync-in',
                feature: 'Copia en un sentido desde sistemas externos',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'offline',
                feature: 'Funcionamiento sin conexión',
                community: yes(),
                enterprise: yes('(licencia sin conexión, por contrato)'),
              },
              {
                id: 'high-availability',
                feature: 'Alta disponibilidad',
                community: text('Un nodo + copia de seguridad y restauración'),
                enterprise: text('Un nodo + copia de seguridad y restauración'),
              },
              {
                id: 'support',
                feature: 'Soporte',
                community: text('De la comunidad'),
                enterprise: text('Estándar; prioridad y SLA por contrato'),
              },
            ],
          },
          {
            heading: 'Lo que añade Enterprise',
            rows: [
              {
                id: 'in-app-ai',
                feature: 'IA en la app: pregunta a tus datos',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'in-app-build',
                feature: 'IA en la app: los administradores crean apps por chat, como borradores que publica una persona',
                community: no(),
                enterprise: yes('(vista previa)'),
              },
              {
                id: 'ai-governance',
                feature: 'Gobernanza de la IA: auditoría de llamadas (también de IA externas por MCP), control de permisos, enmascarado de campos',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-write-approval',
                feature: 'Escrituras de la IA aprobadas según el riesgo',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-tracing-reports',
                feature: 'Trazas de llamadas de IA e informes de gobernanza',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-usage-inventory',
                feature: 'Inventario de IA: ver qué IA están en uso y desactivar cualquiera',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim',
                feature: 'Aprovisionamiento SCIM activado por defecto, con nuestro soporte',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim-console',
                feature: 'Consola SCIM',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'audit-export',
                feature: 'Exportación de auditoría y envío a Splunk o Datadog',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'access-policy-console',
                feature: 'Consola de políticas de acceso',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'multi-org',
                feature: 'Varias organizaciones en un despliegue',
                community: text('Plugin de código abierto, lo integras tú'),
                enterprise: text('Con licencia y soporte'),
              },
              {
                id: 'customer-managed-keys',
                feature: 'Claves propias para los secretos',
                community: no(),
                enterprise: yes(),
              },
            ],
          },
        ],
        roadmap: {
          title: 'Hoja de ruta de Enterprise',
          rows: [
            { id: 'data-markings', feature: 'Marcado de datos y límites de finalidad', status: 'planned' },
            { id: 'record-lineage', feature: 'Linaje por registro', status: 'planned' },
            { id: 'multiple-replicas', feature: 'Varias réplicas', status: 'preview' },
          ],
        },
        footer: 'La tabla completa está en la documentación (en inglés):',
        footerLinkLabel: 'Comparar ediciones',
        footerHref: COMPARE_DOCS,
      },
    },
  },
  devFeatureLabel: 'En desarrollo',
  morNote:
    'Los pagos y la facturación los gestiona de forma segura nuestro revendedor y Merchant of Record, Paddle.com. El impuesto sobre las ventas o el IVA aplicable se calcula al pagar.',
  refundsLabel: 'Ver la política de reembolso y cancelación (en inglés)',
};

const pricingFr: PricingCopy = {
  title: 'Tarifs',
  description:
    'Tarifs d’ObjectOS : Community est gratuit et open source ; Cloud est gratuit jusqu’à 3 utilisateurs, puis facturé par utilisateur, avec l’IA pour tous ; Enterprise est sous licence par utilisateur d’IA.',
  switchLabel: 'Déploiement',
  tabs: {
    cloud: {
      label: 'ObjectOS Cloud',
      intro:
        'ObjectOS Cloud, c’est ObjectOS hébergé par nos soins : inscrivez-vous et construisez dans le navigateur, sans rien installer. Commencez gratuitement jusqu’à 3 utilisateurs ; avec Team, vous payez par utilisateur, et chaque membre peut interroger l’IA sur vos données et la faire agir dessus.',
      billingNote:
        'Prix en dollars américains. Chaque membre de votre organisation occupe une place. La facturation annuelle fait économiser environ deux mois ; résiliez à tout moment, vos données restent. ◷ signale une fonction en développement : Business sera lancé une fois ses fonctions complètes, au prix fixé à ce moment. Enterprise est un déploiement privé ; l’hébergement sur ObjectOS Cloud se fait uniquement sur invitation.',
      plans: [
        {
          name: 'Free',
          price: '$0',
          cadence: 'pour toujours',
          tagline: 'Pour évaluer ObjectOS Cloud et pour de petits projets personnels.',
          features: [
            'Jusqu’à 3 utilisateurs',
            'Une IA qui répond aux questions sur vos données et agit dessus : environ 30 questions par semaine pour toute l’organisation',
            '1 Go de stockage',
            'IA via MCP avec votre propre modèle ; 20 requêtes par minute et 1 000 par jour et par environnement',
            'Flux de validation',
          ],
          cta: 'Commencer gratuitement',
          ctaHref: GET_STARTED,
        },
        {
          name: 'Team',
          price: '$20',
          cadence: 'par utilisateur / mois',
          billedNote: 'facturé à l’année',
          altPrice: '24 $ en facturation mensuelle',
          tagline: 'Pour les équipes qui partagent des applis et travaillent leurs données avec l’IA.',
          features: [
            'À partir de 3 utilisateurs ; tous ont l’IA',
            'Environ 100 questions à l’IA par utilisateur et par semaine, partagées dans l’équipe : une part personnelle et une réserve commune',
            'Packs de crédits d’IA si besoin : 10 $ pour environ 400 questions, valables 7 jours',
            'Les administrateurs créent et modifient des applis dans l’assistant d’IA ; il enregistre des brouillons qu’une personne publie',
            'Flux planifiés',
            'IA via MCP avec des limites plus élevées, sans plafond quotidien',
            '20 Go de stockage',
          ],
          cta: 'Commencer',
          ctaHref: GET_STARTED,
          highlight: true,
        },
        {
          name: 'Business',
          badge: 'Bientôt',
          price: '$40',
          cadence: 'prix prévu, par utilisateur / mois',
          billedNote: 'facturé à l’année',
          altPrice: '48 $ en facturation mensuelle',
          tagline: 'En développement : lancement une fois les fonctions complètes.',
          features: [
            'À partir de 3 utilisateurs',
            devLine('Deux fois le quota d’IA de Team'),
            'Packs de crédits d’IA, comme sur Team',
            devLine('100 Go de stockage'),
            devLine('Connexion via votre propre fournisseur d’identité (SSO)'),
            devLine('Export du journal d’audit'),
            devLine('Gouvernance de l’IA'),
            devLine('Support prioritaire'),
          ],
          cta: 'Me prévenir au lancement',
          ctaHref: CONTACT,
        },
        {
          name: 'Enterprise',
          price: 'Contacter l’équipe commerciale',
          tagline: 'Pour les organisations qui exploitent ObjectOS sur leur propre infrastructure.',
          features: [
            'Déploiement privé ; hébergement cloud sur invitation uniquement',
            'Par utilisateur d’IA, à l’année, 25 minimum',
            'Toutes les fonctions dans la licence',
            'Provisionnement SCIM',
            'Support standard ; priorité et SLA par contrat',
          ],
          cta: 'Contacter l’équipe commerciale',
          ctaHref: CONTACT,
          secondaryLink: { label: 'Voir l’auto-hébergement', href: SELF_HOSTED_TAB },
        },
      ],
    },
    selfHosted: {
      label: 'Auto-hébergé',
      intro:
        'Exécutez ObjectOS sur vos propres serveurs. ObjectOS Community est open source et gratuit ; ObjectOS Enterprise est l’édition sous licence, par contrat annuel.',
      billingNote:
        'Enterprise est facturé par utilisateur d’IA, 25 au minimum, une fois par an sur facture ; il n’y a pas de prix public. Les personnes qui n’utilisent pas l’IA intégrée ne paient pas ; un agent connecté par MCP avec sa propre clé d’API compte pour un utilisateur d’IA. Aucun frais par nœud ; des licences perpétuelles existent. Si l’abonnement prend fin, vous revenez à Community, vos données intactes.',
      plans: [
        {
          name: 'Community',
          price: 'Gratuit',
          cadence: 'auto-hébergé',
          tagline: 'L’édition open source : créez, exécutez et hébergez vos applis gratuitement.',
          features: [
            'Apache-2.0, gratuit pour toujours, sans clé de licence',
            'Créez des applis et interrogez vos données avec votre propre IA',
            'Support communautaire',
          ],
          cta: 'L’exécuter vous-même',
          ctaHref: COMMUNITY,
        },
        {
          name: 'ObjectOS Enterprise',
          price: 'Contacter l’équipe commerciale',
          tagline: 'Pour les organisations qui veulent l’IA intégrée et les contrôles d’entreprise sur leur propre infrastructure.',
          features: [
            'Tout Community, plus l’IA intégrée, qui répond aux questions sur vos données et permet aux administrateurs de créer des applis par chat (préversion), et la gouvernance de l’IA',
            'Provisionnement SCIM actif par défaut, avec une console de gestion et notre support',
            'Support standard ; priorité et SLA par contrat',
          ],
          cta: 'Contacter l’équipe commerciale',
          ctaHref: CONTACT,
          secondaryLink: { label: 'Essayer d’abord ObjectOS Cloud gratuitement', href: GET_STARTED },
        },
      ],
      comparison: {
        title: 'Community et ObjectOS Enterprise comparés',
        featureHeader: 'Fonction',
        communityHeader: 'Community',
        enterpriseHeader: 'ObjectOS Enterprise',
        yesLabel: 'Inclus',
        noLabel: 'Non inclus',
        soonLabel: 'Bientôt',
        devLabel: 'En développement',
        plannedLabel: 'Prévu',
        previewLabel: 'Préversion',
        groups: [
          {
            rows: [
              {
                id: 'price',
                feature: 'Prix',
                community: text('Gratuit (Apache-2.0)'),
                enterprise: text('Par utilisateur d’IA, à l’année, 25 minimum'),
              },
            ],
          },
          {
            heading: 'Plateforme de base',
            rows: [
              {
                id: 'data-modeling',
                feature: 'Modèle de données : objets, champs, relations, formules, règles de validité',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'app-ui',
                feature: 'Interface des applis : vues, formulaires, pages, boutons',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'dashboards-reports',
                feature: 'Tableaux de bord et rapports',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'packages',
                feature: 'Paquets, modèles et place de marché',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'integration',
                feature: 'API REST, webhooks, e-mail et notifications',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'localization',
                feature: 'Plusieurs langues',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'ai-build',
                feature: 'Créer des applis avec votre propre IA : métadonnées dans votre dépôt, contrôlées par os verify',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'mcp-build',
                feature: 'Créer des applis avec votre propre IA via MCP',
                community: dev,
                enterprise: dev,
              },
              {
                id: 'mcp-ask',
                feature: 'Interroger vos données avec votre propre IA via MCP',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'external-ai-approval',
                feature: 'Une personne valide les actions d’une IA externe marquées « à confirmer »',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'record-security',
                feature: 'Sécurité par enregistrement et par champ',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'hierarchy-visibility',
                feature: 'Visibilité selon la hiérarchie de l’organisation',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'company-sign-in',
                feature: 'Connexion avec les comptes de l’entreprise (OIDC, SAML)',
                link: 'free-enterprise-features',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'audit',
                feature: 'Journal d’audit et historique des champs',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'automation',
                feature: 'Validations et flux planifiés',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'federation',
                feature: 'Connecter une base existante (lecture seule par défaut)',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'sync-in',
                feature: 'Copie à sens unique depuis des systèmes externes',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'offline',
                feature: 'Fonctionnement hors ligne',
                community: yes(),
                enterprise: yes('(licence hors ligne, par contrat)'),
              },
              {
                id: 'high-availability',
                feature: 'Haute disponibilité',
                community: text('Un nœud + sauvegarde et restauration'),
                enterprise: text('Un nœud + sauvegarde et restauration'),
              },
              {
                id: 'support',
                feature: 'Support',
                community: text('Community'),
                enterprise: text('Standard ; priorité et SLA par contrat'),
              },
            ],
          },
          {
            heading: 'Ce qu’ajoute Enterprise',
            rows: [
              {
                id: 'in-app-ai',
                feature: 'IA intégrée : interroger vos données',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'in-app-build',
                feature: 'IA intégrée : les administrateurs créent des applis par chat, en brouillons qu’une personne publie',
                community: no(),
                enterprise: yes('(préversion)'),
              },
              {
                id: 'ai-governance',
                feature: 'Gouvernance de l’IA : audit des appels (y compris des IA externes via MCP), contrôle des droits, masquage de champs',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-write-approval',
                feature: 'Écritures de l’IA validées selon le risque',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-tracing-reports',
                feature: 'Traçage des appels d’IA et rapports de gouvernance',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-usage-inventory',
                feature: 'Inventaire des IA : voir quelles IA sont utilisées, en désactiver une',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim',
                feature: 'Provisionnement SCIM actif par défaut, avec notre support',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim-console',
                feature: 'Console SCIM',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'audit-export',
                feature: 'Export d’audit et envoi vers Splunk ou Datadog',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'access-policy-console',
                feature: 'Console des règles d’accès',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'multi-org',
                feature: 'Plusieurs organisations sur un déploiement',
                community: text('Plugin open source, à intégrer vous-même'),
                enterprise: text('Sous licence, avec support'),
              },
              {
                id: 'customer-managed-keys',
                feature: 'Clés gérées par le client pour les secrets',
                community: no(),
                enterprise: yes(),
              },
            ],
          },
        ],
        roadmap: {
          title: 'Feuille de route Enterprise',
          rows: [
            { id: 'data-markings', feature: 'Marquage des données et limites de finalité', status: 'planned' },
            { id: 'record-lineage', feature: 'Traçabilité par enregistrement', status: 'planned' },
            { id: 'multiple-replicas', feature: 'Plusieurs réplicas', status: 'preview' },
          ],
        },
        footer: 'Le tableau complet est dans la documentation (en anglais) :',
        footerLinkLabel: 'Comparer les éditions',
        footerHref: COMPARE_DOCS,
      },
    },
  },
  devFeatureLabel: 'En développement',
  morNote:
    'Paiements et facturation sont gérés en toute sécurité par notre revendeur et Merchant of Record, Paddle.com. La TVA ou les taxes applicables sont calculées au paiement.',
  refundsLabel: 'Voir les conditions de remboursement et de résiliation (en anglais)',
};

const pricingKo: PricingCopy = {
  title: '요금',
  description:
    'ObjectOS 요금: Community는 무료 오픈소스입니다. Cloud는 3명까지 무료이고 이후 사용자 단위로 과금하며 모두가 앱 안의 AI를 씁니다. Enterprise는 AI 사용자 단위 라이선스입니다.',
  switchLabel: '배포 방식',
  tabs: {
    cloud: {
      label: 'ObjectOS Cloud',
      intro:
        'ObjectOS Cloud는 저희가 대신 운영하는 ObjectOS입니다. 가입하면 브라우저에서 바로 만들 수 있고 설치할 것이 없습니다. 3명까지 무료로 시작하세요. Team은 사용자 단위로 요금을 내며, 모든 구성원이 AI에 데이터를 묻고 데이터 작업을 맡길 수 있습니다.',
      billingNote:
        '가격은 미국 달러 기준입니다. 조직의 모든 구성원이 한 자리씩 차지합니다. 연간 결제는 약 두 달분을 아낍니다. 언제든 해지할 수 있고 데이터는 남습니다. ◷는 개발 중인 기능입니다. Business는 기능이 모두 갖춰지면 그때 정한 가격으로 출시합니다. Enterprise는 자체 환경 배포이며, ObjectOS Cloud 호스팅은 초대를 통해서만 가능합니다.',
      plans: [
        {
          name: 'Free',
          price: '$0',
          cadence: '계속 무료',
          tagline: 'ObjectOS Cloud를 평가하거나 작은 개인 프로젝트에.',
          features: [
            '최대 3명',
            '데이터 질문에 답하고 작업도 하는 AI: 조직 전체 주당 약 30개 질문',
            '저장 공간 1GB',
            'MCP로 AI 연결: 자체 모델 사용, 환경당 분당 20회, 하루 1,000회',
            '승인 워크플로',
          ],
          cta: '무료로 시작',
          ctaHref: GET_STARTED,
        },
        {
          name: 'Team',
          price: '$20',
          cadence: '사용자당 / 월',
          billedNote: '연간 결제',
          altPrice: '월간 결제 시 $24',
          tagline: '앱을 함께 쓰고 AI로 데이터를 다루는 팀에.',
          features: [
            '3명부터, 모든 구성원이 AI 사용',
            '사용자당 주당 약 100개의 AI 질문. 개인 몫과 팀 공용 몫으로 나누어 씁니다',
            '더 필요하면 AI 크레딧 팩: $10에 약 400개 질문, 7일간 유효',
            '관리자가 AI 어시스턴트로 앱을 만들고 바꿉니다. AI는 초안을 저장하고 사람이 게시합니다',
            '예약 흐름',
            'MCP로 AI 연결: 더 높은 한도, 하루 제한 없음',
            '저장 공간 20GB',
          ],
          cta: '시작하기',
          ctaHref: GET_STARTED,
          highlight: true,
        },
        {
          name: 'Business',
          badge: '출시 예정',
          price: '$40',
          cadence: '예정 가격, 사용자당 / 월',
          billedNote: '연간 결제',
          altPrice: '월간 결제 시 $48',
          tagline: '개발 중입니다. 기능이 모두 갖춰지면 출시합니다.',
          features: [
            '3명부터',
            devLine('Team의 두 배인 AI 사용량'),
            'Team과 같은 AI 크레딧 팩',
            devLine('저장 공간 100GB'),
            devLine('자체 ID 공급자로 로그인(SSO)'),
            devLine('감사 로그 내보내기'),
            devLine('AI 거버넌스'),
            devLine('우선 지원'),
          ],
          cta: '출시되면 알림 받기',
          ctaHref: CONTACT,
        },
        {
          name: 'Enterprise',
          price: '영업팀 문의',
          tagline: 'ObjectOS를 자체 인프라에서 운영하는 조직에.',
          features: [
            '자체 환경 배포, 클라우드 호스팅은 초대만',
            'AI 사용자 단위, 연간, 최소 25명',
            '라이선스에 모든 기능 포함',
            'SCIM 계정 연동',
            '표준 지원, 우선 대응과 SLA는 계약에 따름',
          ],
          cta: '영업팀 문의',
          ctaHref: CONTACT,
          secondaryLink: { label: '직접 호스팅 보기', href: SELF_HOSTED_TAB },
        },
      ],
    },
    selfHosted: {
      label: '직접 호스팅',
      intro:
        'ObjectOS를 자체 서버에서 실행합니다. ObjectOS Community는 오픈소스이고 무료입니다. ObjectOS Enterprise는 연간 계약으로 제공하는 라이선스 에디션입니다.',
      billingNote:
        'Enterprise는 AI 사용자 단위로, 최소 25명부터, 매년 청구서로 결제합니다. 공개 가격은 없습니다. 앱 안의 AI를 쓰지 않는 사람은 무료이고, 자체 API 키로 MCP에 연결하는 에이전트는 AI 사용자 한 명으로 셉니다. 노드당 요금은 없으며 영구 라이선스도 가능합니다. 구독이 끝나면 Community로 돌아가고 데이터는 그대로 남습니다.',
      plans: [
        {
          name: 'Community',
          price: '무료',
          cadence: '직접 호스팅',
          tagline: '오픈소스 에디션입니다. 앱을 무료로 만들고, 실행하고, 직접 호스팅하세요.',
          features: [
            'Apache-2.0, 계속 무료, 라이선스 키 없음',
            '자신의 AI로 앱을 만들고 데이터에 질문',
            '커뮤니티 지원',
          ],
          cta: '직접 실행하기',
          ctaHref: COMMUNITY,
        },
        {
          name: 'ObjectOS Enterprise',
          price: '영업팀 문의',
          tagline: '앱 안의 AI와 기업용 통제 기능을 자체 인프라에서 원하는 조직에.',
          features: [
            'Community의 모든 기능에 더해, 데이터 질문에 답하고 관리자가 채팅으로 앱을 만드는(미리보기) 앱 안의 AI, 그리고 AI 거버넌스',
            'SCIM이 기본으로 켜져 있고 관리 콘솔과 지원도 제공',
            '표준 지원, 우선 대응과 SLA는 계약에 따름',
          ],
          cta: '영업팀 문의',
          ctaHref: CONTACT,
          secondaryLink: { label: '먼저 ObjectOS Cloud를 무료로 써 보기', href: GET_STARTED },
        },
      ],
      comparison: {
        title: 'Community와 ObjectOS Enterprise 비교',
        featureHeader: '기능',
        communityHeader: 'Community',
        enterpriseHeader: 'ObjectOS Enterprise',
        yesLabel: '포함',
        noLabel: '미포함',
        soonLabel: '출시 예정',
        devLabel: '개발 중',
        plannedLabel: '계획 중',
        previewLabel: '미리보기',
        groups: [
          {
            rows: [
              {
                id: 'price',
                feature: '가격',
                community: text('무료(Apache-2.0)'),
                enterprise: text('AI 사용자 단위, 연간, 최소 25명'),
              },
            ],
          },
          {
            heading: '핵심 플랫폼',
            rows: [
              {
                id: 'data-modeling',
                feature: '데이터 모델링: 객체, 필드, 관계, 수식, 검증 규칙',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'app-ui',
                feature: '앱 화면: 뷰, 양식, 페이지, 버튼',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'dashboards-reports',
                feature: '대시보드와 보고서',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'packages',
                feature: '패키지, 템플릿, 마켓플레이스',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'integration',
                feature: 'REST API, 웹훅, 이메일과 알림',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'localization',
                feature: '다국어',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'ai-build',
                feature: '자신의 AI로 앱 만들기: 저장소의 메타데이터를 os verify가 검사',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'mcp-build',
                feature: '자신의 AI로 MCP를 통해 앱 만들기',
                community: dev,
                enterprise: dev,
              },
              {
                id: 'mcp-ask',
                feature: '자신의 AI로 MCP를 통해 데이터에 질문',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'external-ai-approval',
                feature: '외부 AI가 ‘확인 필요’로 표시된 액션을 실행하려면 사람의 승인이 필요',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'record-security',
                feature: '레코드·필드 단위 보안',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'hierarchy-visibility',
                feature: '조직 계층에 따른 열람 범위',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'company-sign-in',
                feature: '회사 계정으로 로그인(OIDC, SAML)',
                link: 'free-enterprise-features',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'audit',
                feature: '감사 로그와 필드 변경 이력',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'automation',
                feature: '승인과 예약 흐름',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'federation',
                feature: '기존 데이터베이스 연결(기본은 읽기 전용)',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'sync-in',
                feature: '외부 시스템에서 한 방향 가져오기',
                link: 'connect-existing-systems',
                community: yes(),
                enterprise: yes(),
              },
              {
                id: 'offline',
                feature: '오프라인 운영',
                community: yes(),
                enterprise: yes('(오프라인 라이선스, 계약에 따름)'),
              },
              {
                id: 'high-availability',
                feature: '고가용성',
                community: text('노드 하나 + 백업과 복원'),
                enterprise: text('노드 하나 + 백업과 복원'),
              },
              {
                id: 'support',
                feature: '지원',
                community: text('Community'),
                enterprise: text('표준, 우선 대응과 SLA는 계약에 따름'),
              },
            ],
          },
          {
            heading: 'Enterprise에서 추가되는 것',
            rows: [
              {
                id: 'in-app-ai',
                feature: '앱 안의 AI: 데이터에 질문',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'in-app-build',
                feature: '앱 안의 AI: 관리자가 채팅으로 앱을 만들고, 초안을 사람이 게시',
                community: no(),
                enterprise: yes('(미리보기)'),
              },
              {
                id: 'ai-governance',
                feature: 'AI 거버넌스: 호출 감사(MCP로 연결된 외부 AI 포함), 권한 확인, 필드 마스킹',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-write-approval',
                feature: '위험도에 따른 AI 쓰기 승인',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-tracing-reports',
                feature: 'AI 호출 추적과 거버넌스 보고서',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'ai-usage-inventory',
                feature: 'AI 목록: 어떤 AI가 쓰이는지 확인하고 개별로 끄기',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim',
                feature: 'SCIM이 기본으로 켜져 있고 지원 제공',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'scim-console',
                feature: 'SCIM 콘솔',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'audit-export',
                feature: '감사 내보내기와 Splunk 또는 Datadog 전송',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'access-policy-console',
                feature: '접근 정책 콘솔',
                community: no(),
                enterprise: yes(),
              },
              {
                id: 'multi-org',
                feature: '한 배포 환경에서 여러 조직',
                community: text('오픈소스 플러그인, 직접 통합'),
                enterprise: text('라이선스와 지원 제공'),
              },
              {
                id: 'customer-managed-keys',
                feature: '비밀 정보에 고객 관리 키 사용',
                community: no(),
                enterprise: yes(),
              },
            ],
          },
        ],
        roadmap: {
          title: 'Enterprise 로드맵',
          rows: [
            { id: 'data-markings', feature: '데이터 라벨과 사용 목적 제한', status: 'planned' },
            { id: 'record-lineage', feature: '레코드 단위 계보', status: 'planned' },
            { id: 'multiple-replicas', feature: '여러 복제본', status: 'preview' },
          ],
        },
        footer: '전체 표는 문서에 있습니다(영어):',
        footerLinkLabel: '에디션 비교',
        footerHref: COMPARE_DOCS,
      },
    },
  },
  devFeatureLabel: '개발 중',
  morNote:
    '결제와 청구는 재판매사이자 Merchant of Record인 Paddle.com이 안전하게 처리합니다. 해당 판매세나 VAT는 결제할 때 계산됩니다.',
  refundsLabel: '환불 및 해지 정책 보기(영어)',
};

const planToHant = (plan: PricingPlan): PricingPlan => ({
  ...plan,
  name: s2t(plan.name),
  price: s2t(plan.price),
  cadence: plan.cadence ? s2t(plan.cadence) : undefined,
  billedNote: plan.billedNote ? s2t(plan.billedNote) : undefined,
  altPrice: plan.altPrice ? s2t(plan.altPrice) : undefined,
  tagline: s2t(plan.tagline),
  badge: plan.badge ? s2t(plan.badge) : undefined,
  features: plan.features.map((f) => (typeof f === 'string' ? s2t(f) : { ...f, label: s2t(f.label) })),
  cta: s2t(plan.cta),
  secondaryLink: plan.secondaryLink
    ? { label: s2t(plan.secondaryLink.label), href: plan.secondaryLink.href }
    : undefined,
});

const cellToHant = (cell: ComparisonCell): ComparisonCell => ({
  ...cell,
  text: cell.text ? s2t(cell.text) : undefined,
});

const rowToHant = (row: ComparisonRow): ComparisonRow => ({
  ...row,
  feature: s2t(row.feature),
  community: cellToHant(row.community),
  enterprise: cellToHant(row.enterprise),
});

const groupToHant = (g: ComparisonGroup): ComparisonGroup => ({
  heading: g.heading ? s2t(g.heading) : undefined,
  rows: g.rows.map(rowToHant),
});

const comparisonToHant = (c: PricingComparison): PricingComparison => ({
  title: s2t(c.title),
  featureHeader: s2t(c.featureHeader),
  communityHeader: s2t(c.communityHeader),
  enterpriseHeader: s2t(c.enterpriseHeader),
  yesLabel: s2t(c.yesLabel),
  noLabel: s2t(c.noLabel),
  soonLabel: s2t(c.soonLabel),
  devLabel: s2t(c.devLabel),
  plannedLabel: s2t(c.plannedLabel),
  previewLabel: s2t(c.previewLabel),
  groups: c.groups.map(groupToHant),
  roadmap: {
    title: s2t(c.roadmap.title),
    rows: c.roadmap.rows.map((r) => ({ ...r, feature: s2t(r.feature) })),
  },
  footer: s2t(c.footer),
  footerLinkLabel: s2t(c.footerLinkLabel),
  footerHref: c.footerHref,
});

const tabToHant = (tab: PricingTab): PricingTab => ({
  label: s2t(tab.label),
  intro: s2t(tab.intro),
  billingNote: s2t(tab.billingNote),
  plans: tab.plans.map(planToHant),
  comparison: tab.comparison ? comparisonToHant(tab.comparison) : undefined,
});

const toHant = (p: PricingCopy): PricingCopy => ({
  title: s2t(p.title),
  description: s2t(p.description),
  promo: p.promo ? s2t(p.promo) : undefined,
  switchLabel: s2t(p.switchLabel),
  tabs: { cloud: tabToHant(p.tabs.cloud), selfHosted: tabToHant(p.tabs.selfHosted) },
  devFeatureLabel: s2t(p.devFeatureLabel),
  morNote: s2t(p.morNote),
  refundsLabel: s2t(p.refundsLabel),
});

/** A plan's CTA target on a page in `locale`. */
export const planHref = (plan: PricingPlan, locale: Locale): string =>
  typeof plan.ctaHref === 'function' ? plan.ctaHref(locale) : plan.ctaHref;

export const pricingCopy: Record<Locale, PricingCopy> = {
  en: pricingEn,
  'zh-Hans': pricingZhHans,
  'zh-Hant': toHant(pricingZhHans),
  ja: pricingJa,
  de: pricingDe,
  es: pricingEs,
  fr: pricingFr,
  ko: pricingKo,
};
