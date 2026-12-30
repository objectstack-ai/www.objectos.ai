import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Written for a Chinese buyer from the English cluster in src/lib/clusters.ts:
// the same claims, in plain words, not a line-by-line translation.
const page: AuthoredClusterCopy = {
  slug: 'crm-case-management-ai',
  title: 'CRM 客户管理与工单系统：AI 帮着整理，人来决定',
  shortTitle: '客户与工单管理',
  description:
    '客户、商机、工单放在一处，AI 帮你理清来龙去脉，提醒停住的商机和快超时的工单。改状态、退款、工单升级这些事，仍然由人点头。',
  eyebrow: '解决方案',
  lead:
    '客户的事散在销售系统、客服、合同和表格里，谁也说不全。先让 AI 把它们理清楚，再由人决定下一步，这是最稳的开始。',
  definition:
    '客户、联系人、商机、跟进、工单和审批，都是同一套系统里的记录。AI 用提问人自己的权限来查，能回答问题、整理经过、提出建议；要改动记录，先过权限，该审批的先审批。',
  whyNow: [
    '同一个客户，销售、客服、合同各记一份，接手的人得挨个去问。',
    '经理想看清进展，不想每周再催人导一次表。',
    '大家想用 AI 帮忙，又担心它自己去联系客户、改掉工单。',
  ],
  capabilities: [
    '客户、商机、工单、跟进记录和负责人放在一处，商机和工单的状态按你定的步骤走。',
    'AI 回答业务问题时，只看提问人有权看的客户。',
    '退款、工单升级、改状态这类事，先送给该批的人。',
    '看板、流程和 AI 用的是同一份数据，数字对得上。',
  ],
  useCases: [
    '见客户前，让 AI 理一遍往来经过，看看哪笔商机停住了。',
    '先处理快超时、客户着急的工单，AI 给出建议，客服来定。',
    '把自己的流程讲清楚，让 AI 搭出一套合用的客户或工单系统，人审过再用。',
  ],
  faq: [
    {
      question: '为什么先从客户管理用 AI？',
      answer:
        '离收入最近，数据也现成：客户、商机、联系人和跟进记录都在。先让团队看清发生了什么、该先管哪件，见效快。',
    },
    {
      question: 'AI 会自己联系客户吗？',
      answer:
        '建议一开始不要。先让它在内部查资料、写小结、提醒风险，由人看过再联系客户。',
    },
    {
      question: '工单处理会变成什么样？',
      answer:
        'AI 帮着分类、写摘要、排先后、提建议。谁负责、多久要回、什么时候往上报、谁来批，仍然按你定的规矩走。',
    },
    {
      question: '有现成的系统可以直接用吗？',
      answer:
        '有。HotCRM 是用 ObjectOS 搭好的客户管理系统，装上就能用，也能照着自己的流程改。',
    },
  ],
};

export default page;
