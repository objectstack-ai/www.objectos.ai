import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Written for a Chinese buyer from the English cluster in src/lib/clusters.ts:
// the same claims, in plain words, not a line-by-line translation.
const page: AuthoredClusterCopy = {
  slug: 'self-hosted-ai',
  title: 'AI 私有化部署：系统装在自己机房，数据不出门',
  shortTitle: '数据不出门的 AI',
  description:
    '客户、合同、薪资这些数据不能出门，还能用 AI 吗？把系统装在自己的服务器上，模型自己选，谁能看什么、AI 做过什么，都由你来管。',
  eyebrow: '解决方案',
  lead:
    '很多公司想用 AI，卡在一句话上：数据不能出门。关键不只是模型装在哪里，更在于 AI 去查数据、改数据的那套系统，是不是握在你自己手里。',
  definition:
    '系统、数据库、账号和日志都装在你自己的服务器上。模型可以用本地的，也可以按公司规定选外部的。不管用哪一种，AI 能看什么、能改什么、哪一步要人批，都由你这边的系统说了算。',
  whyNow: [
    'AI 要真正帮上忙，就得碰客户、合同和财务数据，这些恰恰最不能外传。',
    '审计的时候要说得清：谁看了什么，AI 做了哪一步，是谁批的。',
    '安全部门需要一个能统一管账号、网络、密钥和日志的地方。',
  ],
  capabilities: [
    '业务数据、权限、审批和日志都在自己的机房里运行。',
    '模型自己选：用本地模型，内容不离开你的网络；用外部模型，提问的内容会发给你选的那一家，用不用由你定。',
    '文件、密钥和日志照公司现有的规定管。',
    'AI 只拿到它该用的那几样功能，不给它管理员账号。',
  ],
  useCases: [
    '让员工用 AI 查客户、合同和人事资料，数据留在公司里。',
    '不同的人问同一个问题，各自只看到自己有权看的内容。',
    '受监管的行业需要留痕，随时能拿出访问和审批记录。',
  ],
  faq: [
    {
      question: '一定要用本地模型吗？',
      answer:
        '不一定。先管住系统：数据、权限、审批和日志在自己手里。模型用本地的还是外部的，看公司的规定。如果要求内容一个字都不能出去，就用本地模型。',
    },
    {
      question: '只把聊天窗口装在内网，够不够？',
      answer:
        '不够。聊天窗口管不了谁能看哪条记录、哪个动作要审批。这些要由背后的业务系统来管，AI 从哪里问都一样。',
    },
    {
      question: 'AI 用什么身份查数据？',
      answer:
        '用提问人自己的身份。这个人看不到的，AI 也查不到；AI 做过的事都记在日志里。',
    },
    {
      question: '自己部署要付费吗？',
      answer:
        'ObjectOS Community 开源免费（Apache-2.0），自己装、自己运行。它不带内置的 AI，可以接上你自己的 AI 工具。ObjectOS 企业版要付费：自带 AI 问数，AI 做过什么都有记录可查；AI 搭建应用目前是预览版。模型可以用你自己的，不联网的机房也能装。按使用 AI 的人数计价，25 人起。多台服务器同时运行的高可用还在开发，目前不提供。',
    },
  ],
};

export default page;
