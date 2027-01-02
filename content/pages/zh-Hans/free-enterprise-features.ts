import type { CapabilityPage } from '../../../src/content-pages/types';
import { SUPPORT_CONTACT } from '../../../src/lib/contact';

// 别家的版本和价格，2027-01-02 逐页核对各家公开价格页（Twenty 的自建价格在它价格页的
// 常见问题里，ToolJet 的要点开 Self-hosted 一栏）。
// 改动任何一格之前，先重新打开对应的价格页，并更新表下的日期。
const page = {
  kind: 'capability',
  slug: 'free-enterprise-features',
  navLabel: '免费版有什么',
  title: '单点登录和审计日志要加钱吗？ObjectOS 免费版和 6 款产品对照',
  description:
    '单点登录、审计日志、自己部署，常见的几款同类产品各从哪个版本开始给，要多少钱。ObjectOS 免费开源版三项都有，不限人数。附各家价格页和核对日期。',
  heroTitle: '企业要的这几项，不用等到买企业版',
  lead: '用公司账号登录，查得到谁改过什么，装在自己的服务器上。很多产品把其中几项放进付费版。ObjectOS 的免费开源版三项都有，不限人数。',
  hero: [],
  diagram: {
    kind: 'table',
    title: '这三项，各家从哪个版本开始给',
    columns: ['产品', '用公司账号登录', '审计日志', '装在自己的服务器上'],
    rows: [
      { name: 'ObjectOS', ours: true, cells: [{ free: true, text: '免费开源版' }, { free: true, text: '免费开源版' }, { free: true, text: '免费开源版' }] },
      {
        name: 'NocoBase 3',
        href: 'https://www.nocobase.com/pricing/',
        cells: [{ free: true, text: '免费社区版' }, { text: '企业版，价格面议' }, { free: true, text: '免费社区版' }],
      },
      {
        name: 'Budibase',
        href: 'https://budibase.com/pricing/',
        cells: [{ free: true, text: '免费社区版' }, { text: '企业版，价格面议' }, { free: true, text: '免费社区版' }],
      },
      {
        name: 'Twenty',
        href: 'https://twenty.com/pricing',
        cells: [
          { text: '自己部署：每人每月 19 美元，50 人以内；云端：每人每月 39 美元' },
          { text: '自己部署：每人每月 19 美元，50 人以内；云端：每人每月 39 美元' },
          { free: true, text: '免费版' },
        ],
      },
      {
        name: 'Appsmith',
        href: 'https://www.appsmith.com/pricing',
        cells: [
          { text: '企业版，100 人每月 2,500 美元' },
          { text: '商业版，每人每月 15 美元' },
          { free: true, text: '免费社区版' },
        ],
      },
      {
        name: 'ToolJet',
        href: 'https://www.tooljet.com/pricing',
        cells: [
          { text: '团队版，每位搭建者每月 199 美元，云端和自己部署同价' },
          { text: '团队版，同上，保留 14 天' },
          { free: true, text: '免费版' },
        ],
      },
      {
        name: 'Retool',
        href: 'https://retool.com/pricing',
        cells: [
          { text: '企业版，价格面议' },
          { text: '商业版，每位搭建者每月 50 美元，每位使用者 15 美元' },
          { text: '企业版，价格面议' },
        ],
      },
    ],
    foot:
      '按各家公开价格页整理，2027 年 1 月 2 日核对，点产品名可以看原页。Retool、ToolJet 和 Twenty 是按年付的每月价格。「用公司账号登录」也叫单点登录（SSO），指接入公司自己的账号系统，走 OIDC 或 SAML 这两种通用标准。只能用谷歌或 GitHub 账号登录的不算。',
  },
  steps: [
    {
      title: '员工用公司账号登录',
      body: '管理员在后台登记公司的账号系统，员工就不用再记一套密码。',
      points: {
        items: [
          { title: '通用标准', body: '支持 OIDC 和 SAML 2.0' },
          { title: '两步验证', body: '可以要求所有人开启' },
          { title: '密码和登录规则', body: '密码强度、连续输错后锁定、闲置多久自动退出，都能设' },
        ],
      },
    },
    {
      title: '谁改过什么，翻记录就知道',
      body: '新增、修改、删除、恢复，按人、按时间、按表都能查。改之前是什么、改之后是什么，也写在记录里。',
      shots: [{ image: 'permissions/audit', alt: '审计日志：按操作、对象、操作者和日期筛选' }],
    },
    {
      title: '重要的事，等人点头',
      body: '折扣超过标准、金额过了门槛，就停下来等负责人决定。谁批的、什么时候批的，都留在单子上。',
      shots: [{ image: 'permissions/approved', alt: '报价单折扣审批：销售经理审核，已批准' }],
    },
    {
      title: '同一张表，各看各的',
      body: '按岗位、按记录、按字段定权限。同一张商机列表，经理看到 10 笔，销售只看到自己的 3 笔。',
      shots: [
        { image: 'permissions/list-manager', alt: '经理的商机列表：10 条记录，合计 2,017,500', caption: '销售经理打开' },
        { image: 'permissions/list-rep', alt: '销售的商机列表：3 条记录，合计 226,500', caption: '销售打开' },
      ],
    },
  ],
  more: {
    title: '什么时候才需要买企业版',
    items: [
      { title: '想用系统内的 AI', body: '员工直接在系统里问数、让 AI 办事，AI 查过什么都有记录。免费版可以接你自己的 AI，也按每个人的权限来。' },
      { title: '人多，管得细', body: '人员跟着公司账号系统自动同步，审计记录推送到 Splunk 或 Datadog。' },
      { title: '要有人负责到底', body: '企业版有官方支持，响应时间可以写进合同。免费版靠社区支持。' },
    ],
  },
  faqs: [
    {
      question: '免费版真的不收钱吗？',
      answer: '软件不收钱，也不限人数，不需要许可证密钥。它用 Apache-2.0 许可开源。你要付的是自己的服务器，还要有人来安装和升级。',
    },
    {
      question: '云端的免费方案也有这三项吗？',
      answer: '不全有。云端免费方案最多 3 人，由我们运行，目前不能接公司自己的账号系统。这一页说的是装在你自己服务器上的免费开源版。',
    },
    {
      question: '别家的免费版是不是就不好？',
      answer: '不是。NocoBase 和 Budibase 的免费版同样不限人数，也能用公司账号登录，NocoBase 的免费版还有审批和按行、按字段的权限。两家的审计日志在企业版里。选之前，先列出你必须有的几项，再去看各家的价格页。',
    },
    {
      question: '能接我们现在的账号系统吗？',
      answer: '只要它支持 OIDC 或 SAML 2.0，就可以先试。预约演示时告诉我们你用的是哪一家，我们先核对，再答复你怎么接。',
    },
    {
      question: '表里的信息变了怎么办？',
      answer: `各家会改版本和价格，以对方的价格页为准。发现哪一格不对，请写信到 ${SUPPORT_CONTACT}，我们核对后改。`,
    },
  ],
  closing: {
    title: '先用免费版跑起来',
    body: '想先看看实际效果，就约一次演示，我们把这几项一样样点给你看。',
    secondary: { label: '看两个版本的完整对比', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
