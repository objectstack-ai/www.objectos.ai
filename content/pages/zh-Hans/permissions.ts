import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'permissions',
  navLabel: '治理与安全',
  title: '治理与安全：员工和 AI 共用一套权限',
  description:
    '谁能看什么、谁能改什么，你定一次，员工和 AI 都照着办。按人、按记录、按字段管权限，重要的事等人审批，每次操作都有记录，删错了还能恢复。',
  heroTitle: '人和 AI，都守同一套规矩',
  lead: '谁能看什么、谁能改什么，你定一次。员工点开页面，或者让 AI 去查，走的都是同一套权限，做过什么都有记录。',
  question: '两个人问 AI 同一句话：未结商机按阶段分布，各是多少金额？',
  hero: [
    {
      image: 'permissions/ask-manager',
      alt: 'AI 回答销售经理：未结商机共 5 个阶段 10 条，合计 2,017,500 元',
      captionTitle: '10 笔，2,017,500',
      caption: '销售经理孟婷，管整个团队',
    },
    {
      image: 'permissions/ask-rep',
      alt: 'AI 回答销售：未结商机共 3 条，合计 226,500 元',
      captionTitle: '3 笔，226,500',
      caption: '销售罗毅，只负责欧洲区',
    },
  ],
  concerns: {
    title: 'AI 进了公司，有三件事得先说清',
    items: [
      { title: '它会不会看到不该看的？', body: '给 AI 开一个什么都能查的账号最省事，也最危险。谁来问，都能问出全公司的数字。' },
      { title: '出了事，查得到是谁吗？', body: '数字被改了，是同事改的，还是 AI 替谁改的，什么时候改的，得有据可查。' },
      { title: '重要的事，谁来点头？', body: '大额折扣、合同变更这类决定，不能因为 AI 手快就自动过去。' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: '不管从哪里进来，都过同一道门',
    from: [
      { title: '员工', body: '点页面、看报表、导出数据' },
      { title: '系统里的 AI', body: '回答员工的问题' },
      { title: '你自己接的 AI 和其他系统', body: '以某个人的身份接入' },
    ],
    gate: { title: '同一套权限', body: '能打开哪些表，能看到哪些记录和字段，能不能改' },
    to: [
      { title: '允许的', body: '只给出这个人有权看的那部分' },
      { title: '要审批的', body: '送到负责人那里，等他决定' },
      { title: '不允许的', body: '直接拒绝' },
    ],
    foot: '做过的操作都留下记录',
  },
  steps: [
    {
      id: 'admin',
      title: '每个人打开，只有自己该看的',
      body: '同一张商机列表，管全队的经理看到 10 笔，管欧洲区的销售看到 3 笔。连合计也只算各自看得到的那几笔，别人的数字不会从合计里透出来。',
      shots: [
        { image: 'permissions/list-manager', alt: '经理的商机列表：10 条记录，合计 2,017,500', caption: '销售经理孟婷打开' },
        { image: 'permissions/list-rep', alt: '销售的商机列表：3 条记录，合计 226,500', caption: '销售罗毅打开' },
      ],
    },
    {
      id: 'ai-safety',
      title: 'AI 查过什么，一条条翻得到',
      body: '谁让它查的、查了哪张表、放行还是拒绝，都在记录里。图里标出的这一条是客服潘雅：她没有权限看商机，改从外部 AI 用的入口去查，照样被拒绝。',
      note: 'AI 调用记录由 ObjectOS 企业版提供',
      shots: [{ image: 'permissions/ai-log', alt: 'AI 审计日志：一次越权查询被拒绝，其余查询被允许' }],
    },
    {
      title: '重要的事，等人点头',
      body: '折扣超过标准、金额过了门槛，就停下来等负责人决定。批的是哪一份内容、谁批的、什么时候批的，都留在单子上。',
      shots: [{ image: 'permissions/approved', alt: '报价单折扣审批：销售经理审核，已批准', caption: '上面是审批结果，下面是提交那一刻的报价单' }],
    },
    {
      title: '谁动过数据，翻记录就知道',
      body: '新增、修改、删除、恢复，按人、按时间、按表都能查。不用再挨个问“是不是你改的”。',
      shots: [{ image: 'permissions/audit', alt: '审计日志：按操作、对象、操作者和日期筛选' }],
    },
    {
      title: '删错了，点一下就回来',
      body: '删掉的记录先进回收站，默认保留 30 天，云端免费方案是 7 天。谁删的、什么时候删的写得清楚，恢复时，一起删掉的相关记录也跟着回来。',
      shots: [{ image: 'permissions/bin', alt: '回收站：一条已删除的线索，可以恢复' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: '看一分钟短片',
    title: '一分多钟，看企业版怎么管住 AI',
    body: '主管看得到下属的商机，没有汇报关系的同事看不到；客服没有权限，从外部 AI 的入口去查也拿不到。每个画面都来自真实运行的系统。',
  },
  more: {
    title: '接进公司现有的管理方式',
    items: [
      { title: '用公司账号登录', body: '装在自己服务器上的开源版和企业版，支持 OIDC 和 SAML 统一登录，员工不用再记一套密码。也可以要求所有人开启两步验证。' },
      { title: '人员变动自动同步', body: '企业版通过 SCIM 从公司的账号系统同步人员。人离职了，账号跟着停用。' },
      { title: '部署在哪里由你定', body: '用 ObjectOS 云端，或者把系统和数据都放在自己的服务器上。' },
    ],
  },
  faqs: [
    { question: 'AI 会把员工看不到的数据说出来吗？', answer: '不会。AI 用提问者本人的权限去查，查不到的内容，它也拿不到。' },
    { question: '我们想用自己的 AI，规矩还管用吗？', answer: '管用。外部的 AI 要以某个人的身份接入，这个人没有的权限，它也没有。' },
    { question: '权限要让开发来配吗？', answer: '不用。管理员在后台按岗位勾选就行：能打开哪些表，能看到哪些字段，能不能改。' },
    {
      question: '能接我们现在的账号系统吗？',
      answer: '支持 OIDC、SAML 和 SCIM 这几种通用标准。预约演示时告诉我们你用的是哪一家，我们先核对，再答复你怎么接。',
    },
    {
      question: '要买企业版才有这些吗？',
      answer: '权限、审批、修改记录、回收站和公司账号统一登录，免费的开源版就有。系统内的 AI 问数在云端和企业版里，AI 调用记录和 SCIM 人员同步在企业版里。',
    },
  ],
  closing: {
    title: '带上你最担心的一个权限问题来',
    body: '演示时，我们当场让两个人去问，你来看结果。',
    secondary: { label: '安全评审资料', href: '/en/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
