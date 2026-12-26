import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'deployment',
  navLabel: '部署与运维',
  title: '部署与运维：装在云上，或者装在自己的机房',
  description:
    '不想管服务器，用 ObjectOS 云端；数据不能出公司，把整套系统装在自己的服务器上，不联网的机房也能装，AI 用哪个模型也由你定。升级前先备份，不合适可以退回。',
  heroTitle: '装在云上，或者装在自己的机房',
  lead: '不想管服务器，直接用 ObjectOS 云端。数据不能出公司，就把整套系统装在自己的服务器上，连 AI 用哪个模型都由你定。',
  hero: [{ image: 'deployment/home', alt: 'ObjectOS 工作台：销售经理登录后看到全部应用、待审批和通知', caption: '装在云上还是自己的机房，员工打开看到的都是这个工作台' }],
  concerns: {
    title: '选系统的时候，IT 最怕听到这三句',
    items: [
      { title: '“数据得放在我们那边”', body: '合同、客户、报价都存到别人的服务器上，法务那一关就过不去。' },
      { title: '“升级了就回不去”', body: '升级当晚才发现有问题，业务停着，退也退不回来。' },
      { title: '“机房得先连上外网”', body: '生产网和外网本来就是隔开的，为了一个系统开口子，没有人敢签字。' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: '同一套系统，放在哪里由你选',
    from: [
      { title: '你的应用', body: '买来的、自己搭的，都一样' },
      { title: '权限和审批', body: '规矩定一次，到哪里都管用' },
      { title: 'AI', body: '问数、改记录，照着权限办' },
    ],
    gate: { title: 'ObjectOS', body: '应用、权限和用法都一样，换地方不用重新学' },
    to: [
      { title: 'ObjectOS 云端', body: '我们负责运行和升级，注册就能用' },
      { title: '自己的服务器或私有云', body: '数据、文件、密钥都在你手里' },
      { title: '不连外网的机房', body: '离线安装、离线升级、离线验证授权' },
    ],
  },
  steps: [
    {
      title: '数据、文件、密钥，都在你手里',
      body: '私有部署不是只把一部分放在你那里。系统运行要用的东西全在你自己的服务器上，要查、要备份、要销毁，都由你定。',
      points: {
        items: [
          { title: '业务数据', body: '存在你的 PostgreSQL 里，用自带的，或者接你现有的' },
          { title: '上传的附件', body: '存在你的服务器磁盘上' },
          { title: '加密密钥', body: '用来加密系统里保存的密码和各类凭据。安装时在你的服务器上生成，不经过我们' },
          { title: '发给 AI 的内容', body: '只送到你指定的模型。模型在内网，内容就不出内网' },
        ],
      },
    },
    {
      title: 'AI 用哪个模型，你来定',
      body: '可以用市面上的模型服务，也可以填公司内网里自己部署的模型，只要它提供 OpenAI 兼容的接口。换模型只改这一页设置，应用和权限都不用动。',
      note: '私有部署的企业版可以自选模型，ObjectOS 云端的模型由我们提供',
      shots: [
        { image: 'deployment/providers', phone: 'whole', alt: 'AI 模型服务设置：列出可以开启的多家模型提供商', caption: '用市面上的模型服务：打开其中一家的开关' },
        { image: 'deployment/own-model', phone: 'whole', alt: 'AI 模型服务设置：填写自建模型的名称和内网地址，密钥以圆点遮住', caption: '用自己部署的模型：填名称和内网地址' },
      ],
    },
    {
      title: '不连外网，也能装、能升级',
      body: '在能上网的电脑上打好一个离线包，带进机房安装。之后升级、备份、恢复和授权验证，都不需要连外网。',
      note: '由 ObjectOS 企业版提供，离线授权按合同办理',
      points: {
        ordered: true,
        items: [
          { title: '打包', body: '系统、数据库和要装的应用，放进同一个离线包' },
          { title: '带进机房', body: '按你们的规定拷贝进去' },
          { title: '核对', body: '安装前逐个文件核对，少了或被改过就停下来' },
          { title: '安装', body: '一条命令装好，授权文件在本地验证' },
        ],
      },
    },
    {
      title: '升级之前先备份，不合适就退回去',
      body: '升级不是闭着眼按下去。先检查，再自动备份，升完比对每张表的行数。发现不对，用刚才那份备份回到原来的版本。',
      note: '由 ObjectOS 企业版的安装工具提供，适用于 Docker 安装。Kubernetes 和跨大版本的升级，按升级手册分步操作',
      points: {
        ordered: true,
        items: [
          { title: '先检查，什么都不改', body: '对照新旧两个版本，缺设置、授权不匹配，提前告诉你' },
          { title: '自动备份', body: '数据库、附件和密钥一起存好，备份时系统会暂停一小会儿' },
          { title: '升级并核对', body: '跟备份比对每张表的行数，有几张变了会告诉你' },
          { title: '不合适就退回', body: '恢复到升级前的版本和数据。升级后新录入的不会保留，所以要早做决定' },
        ],
      },
    },
    {
      title: '系统用得怎么样，打开就知道',
      body: '每个人做了多少操作，新增、修改、登录各占多少，设置改过几次，打开系统概览就能看到。不用登录服务器去翻日志。',
      shots: [{ image: 'deployment/overview', phone: 'whole', alt: '系统概览：配置变更次数、每个用户的操作数，以及按操作类型的分布' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: '看企业版短片',
    title: '数据不能出门，AI 还能用吗？',
    body: '一分多钟，看企业版怎么装在公司自己的服务器上，员工照样问 AI。每个画面都来自真实运行的系统。',
  },
  more: {
    title: '接进你们现有的机房规矩',
    items: [
      { title: '装法有两种', body: '一台 Linux 服务器用 Docker 就能装，已经有 Kubernetes 的可以用 Helm 安装。' },
      { title: '用公司账号登录', body: '支持 OIDC 和 SAML 统一登录，可以要求所有人开启两步验证。' },
      { title: '授权到期，数据还在', body: '企业版授权到期后回到开源版的功能，系统照常打开，数据照常使用。' },
    ],
  },
  faqs: [
    {
      question: '先用云端，还是直接私有部署？',
      answer: '想先试、不想管服务器，选云端。有数据不出公司的要求，或者机房不连外网，选私有部署。拿不准可以先在云端试，再定。',
    },
    {
      question: '私有部署要准备什么样的服务器？',
      answer: '一台 x86-64 的 Linux 服务器，装好 Docker 就可以开始。具体配置看用户数和附件量，预约演示时我们一起算。',
    },
    {
      question: '能几台服务器同时跑，做高可用吗？',
      answer: '企业版目前按单节点运行，出了故障靠备份恢复。要求多节点高可用的，请在预约演示时提出来，我们告诉你现在能做到哪一步。',
    },
    {
      question: '私有部署的 AI，内容会发给你们吗？',
      answer: '不会。你的问题，加上 AI 为了回答查到的数据，只发给你设置的那个模型。选外部的模型服务，这些内容会发给那一家；用内网里的模型，就都留在内网。',
    },
    {
      question: '开源版也能装在自己的服务器上吗？',
      answer: '能，而且免费。系统内的 AI、AI 调用记录和离线安装工具在企业版里。',
    },
  ],
  closing: {
    title: '把你们的机房要求发给我们',
    body: '能不能装、怎么装、哪一条做不到，演示时逐条答复。',
    secondary: { label: '安全评审资料', href: '/en/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
