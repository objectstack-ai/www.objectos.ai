import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Written for a Chinese buyer from the English cluster in src/lib/clusters.ts:
// the same claims, in plain words, not a line-by-line translation.
const page: AuthoredClusterCopy = {
  slug: 'manufacturing-ai',
  title: '制造业 AI 怎么落地：不换 ERP、MES，先把数据接起来',
  shortTitle: '制造业 AI',
  description:
    'ERP、MES、仓库和设备的数据各管各的，出了异常要翻好几个系统。先把数据只读接起来，让 AI 解读报表、整理工单、找出异常，不用换掉正在跑产线的系统。',
  eyebrow: '解决方案',
  lead:
    '产线不能停，系统也不能说换就换。制造业用 AI，先从报表、工单和异常分析做起：数据接起来就能用，正在跑的系统不动。',
  definition:
    'ERP 管订单，MES 管生产，仓库、质量和设备又各有一套。ObjectOS 把这些数据接到一处，整理成订单、工单、设备、异常这样的业务记录，让人和 AI 都能查、能跟进，原来的系统照常运行。',
  whyNow: [
    '数据都在，但分散在好几套老系统和表格里，查一个异常要问一圈人。',
    '现场需要的是不影响生产的切入点，不是又一个大项目。',
    '报表、工单和异常处理天天都在做，见没见效一眼看得出。',
  ],
  capabilities: [
    '把生产、库存、设备、质量和工单数据接进来，默认只读，不往原来的系统里写。',
    'AI 解释报表为什么变了，指出异常，把前后情况整理出来。',
    '设备报修、质量问题、供应商跟进，都有负责人、有时限、有进度。',
    '产线上的系统不动，新的看板和流程加在旁边。',
  ],
  useCases: [
    '产量或良率变了，让 AI 对着报表说明主要差在哪里。',
    '接手一台故障设备，先看 AI 整理好的维修和停机记录。',
    '一个异常牵涉 ERP、MES 和仓库，在同一张单子上跟到底。',
  ],
  faq: [
    {
      question: '制造企业用 AI，先从哪里开始？',
      answer:
        '从报表和工单开始。大家都熟，数据现成，也不用先换 ERP 或 MES。',
    },
    {
      question: '要换掉 ERP 或 MES 吗？',
      answer:
        '不用。先只读接上现有数据库，让 AI 能查、能分析，原来的系统继续管生产。直接读外部数据库的功能还在早期，建议先用在查询和报表上。',
    },
    {
      question: '制造业做 AI，难在哪里？',
      answer:
        '难在数据散：ERP、MES、仓库、质量、设备和表格各记各的，叫法也不一样。先把它们整理成同一套业务记录，AI 才讲得清前因后果。',
    },
  ],
};

export default page;
