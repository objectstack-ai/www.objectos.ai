import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'ai',
  navLabel: 'AI 搭建与问数',
  title: 'AI 搭建应用：说清要什么，AI 搭好，你点头才上线',
  description:
    '把需求说给 AI，它起草表、页面和菜单，全是草稿，你审过、点了发布才上线。应用搭好以后，员工直接问 AI 要数字、让 AI 改记录，用的都是自己的权限。',
  heroTitle: '说清要什么，AI 搭好，你点头才上线',
  lead: '借设备、登记样品、排值班，这类小系统不用再排队等开发。把需求说给 AI，它把表、页面和菜单起草好，你看过再发布。',
  hero: [
    {
      image: 'ai/said',
      alt: '管理员向 AI 说明设备借用的需求，AI 列出起草好的两张表、一个看板和菜单，并注明还没有发布',
      captionTitle: '这样说',
      caption: '一段平常的话，AI 用了不到一分钟起草',
    },
    {
      image: 'ai/board',
      alt: '发布后的设备借用应用：借用看板分为借用中和已归还两列',
      captionTitle: '得到这个',
      caption: '发布之后的应用，谁借走了、哪天该还，一眼看到',
    },
  ],
  concerns: {
    title: '小需求没人接，多半卡在这三处',
    items: [
      { title: '找开发，排不上', body: '需求太小，总排在大项目后面。等轮到它，当初提的人已经换了办法凑合。' },
      { title: '用表格，越用越乱', body: '一人存一份，谁改过说不清，该还的没还也没人知道。' },
      { title: '让 AI 随便写，不敢用', body: '程序是写出来了，可谁能看、谁负责、出了错怎么办，没有人答得上来。' },
    ],
  },
  diagram: {
    kind: 'path',
    title: '从一句话，到大家用上',
    stops: [
      { title: '你说需求', body: '用平常的话，要登记什么、想怎么看' },
      { title: 'AI 起草', body: '表、页面、菜单，存成草稿' },
      { title: '你来审', body: '新增了什么，一项一项看' },
      { title: '你点发布', body: '一起发布，要么全部生效，要么都不生效' },
      { title: '大家来用', body: '每个人只看到自己该看的' },
    ],
    foot: '没有人点发布，就没有任何东西上线',
  },
  steps: [
    {
      title: '用平常的话说需求',
      body: '有哪些设备，谁借走了，哪天该还，想怎么看，照实说就行。说漏了也没关系，接着补一句，它在草稿上继续改。',
      shots: [{ image: 'ai/need', phone: 'whole', alt: '在问 AI 的输入框里写下设备借用的需求' }],
    },
    {
      title: 'AI 交出来的，全是草稿',
      body: '起草了几张表、几个页面，列得清清楚楚，每一项还标着能不能发布。这时候员工什么都看不到。',
      shots: [{ image: 'ai/drafts', phone: 'whole', alt: '本轮保存的草稿：两张表、一个视图和一个应用，都标着可以发布' }],
    },
    {
      title: '上线之前，看清每一处改动',
      body: '哪张表是新增的，里面有哪些字段，哪些是 AI 起草的，点开就能看到。不满意就让它再改，或者自己动手改。',
      shots: [{ image: 'ai/review', phone: 'whole', alt: '待发布的变更：展开设备借用，列出新增的字段，并注明包含由 AI 助手起草的更改' }],
    },
    {
      title: '发布了，马上能用',
      body: '不用另外部署，也不用另建账号。新应用和公司已有的应用在同一个系统里，登录、权限、修改记录用的是同一套，谁能用由你定。',
      shots: [{ image: 'ai/devices', alt: '设备列表：五台设备的编号、类别和是否可借' }],
    },
    {
      title: '要数字，直接问',
      body: '不用等人做报表。问一句，AI 从系统里算出来，写明按什么时间、什么范围算的，数字出自哪里。',
      shots: [{ image: 'ai/ask', phone: 'whole', alt: 'AI 回答近 12 个月每位销售赢了多少单，并注明时间范围和数据来源' }],
    },
    {
      title: '让 AI 改数据，先等你确认',
      body: '要改哪几项，原来是什么，改成什么，先列给你看。点了确认才写进系统。系统里的 AI 一次只改一条，也不会替你删除。',
      shots: [{ image: 'ai/confirm', phone: 'whole', alt: '修改商机的确认卡片：列出预计成交日期和下一步的旧值与新值' }],
    },
  ],
  film: {
    slug: 'ai-build-app',
    heroLabel: '看一分钟短片',
    title: '一分多钟，看一个应用从无到有',
    body: '从一个空白应用开始，到借用看板能用。每个画面都来自真实运行的系统，只剪掉了等待的时间。',
  },
  more: {
    title: '不想用 AI，或者想用自己的 AI，都行',
    items: [
      { title: '自己动手改', body: '加字段、改页面、画流程，在后台点一点就能改，不用写代码。' },
      { title: '开发用自己的编程工具', body: '开源版可以配合 Claude Code 这类工具来搭，改动进代码库，照常评审。' },
      { title: '接上你在用的 AI 助手', body: '通过 MCP 把系统接到你在用的 AI 助手里，它按你本人的权限查询和办事。' },
    ],
  },
  faqs: [
    {
      question: 'AI 会不会把正在用的系统改坏？',
      answer: '它没有机会直接改。AI 搭建的内容只能存成草稿，员工看不到，要等管理员审过、点了发布才生效。',
    },
    {
      question: '谁可以让 AI 搭应用？',
      answer:
        '管理员。ObjectOS 云端从 Team 方案起提供。私有部署的企业版里，AI 搭建目前是预览功能，默认关闭，由管理员打开。',
    },
    { question: '要懂技术吗？', answer: '不用懂代码，说得清要登记什么、怎么看就够了。要对接别的系统，或者规则特别复杂，建议请开发一起看。' },
    { question: 'AI 搭好以后，还能自己改吗？', answer: '能。它做出来的表、页面和菜单，和你在后台自己做的完全一样，随时可以改。' },
    {
      question: '员工问 AI，会看到不该看的数据吗？',
      answer: '不会。AI 用提问者本人的权限去查，他打不开的记录，AI 也查不到。',
    },
  ],
  closing: {
    title: '带一个一直没人接的小需求来',
    body: '演示时当场说给 AI 听，看它起草，要不要发布由你定。',
    secondary: { label: '看价格', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
