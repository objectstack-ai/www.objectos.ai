import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.ko;

const page = {
    slug: 'product-tour',
    navLabel: '제품 둘러보기',
    title: 'ObjectOS 둘러보기: 요청에서 통제되는 앱까지',
    description:
      '팀이 ObjectOS로 ObjectStack 앱을 업무 요청에서 운영까지 가져가는 과정입니다. 타입 있는 메타데이터, 사람이 검토하는 변경 내용, 통제되는 운영.',
    eyebrow: '제품 둘러보기',
    heroTitle: '요청 하나에서 통제되는 애플리케이션으로.',
    lead: `${p.t2} ${p.t4}`,
    primary: { label: '내 에이전트로 시작하기', href: '/ko/agent-developer/' },
    secondary: { label: '신뢰 모델 보기', href: '/ko/trust-center/' },
    metrics: [
      { value: '4개의 관문', label: '타입, 검증, 검토, 통제. 에이전트와 사용자 사이에 있습니다' },
      { value: '정의 하나', label: '데이터베이스, REST API, 클라이언트 SDK, 화면, MCP 도구가 모두 여기서 나옵니다' },
      { value: '전체 파악', label: 'AI가 통째로 파악할 만큼 작은 앱. 함께 제공되는 CRM은 처음부터 끝까지 읽어 들일 수 있습니다' },
    ],
    artifact: {
      eyebrow: '검토하는 대상',
      title: '검토할 것은 이 변경 내용입니다.',
      body:
        '생성된 코드 전체를 사람이 점검하게 하는 대신, ObjectStack은 에이전트에게 고칠 수 있는 개방형 타입 정의 계층을 줍니다. 객체, 필드, 뷰, 권한, 워크플로, 액션, API, 도구입니다.',
      code: `import { ObjectSchema, Field } from '@objectstack/spec/data';

export const Case = ObjectSchema.create({
  name: 'support_case',
  label: 'Case',
  fields: {
    subject: Field.text({ label: 'Subject', required: true, searchable: true }),
    customer: Field.lookup('crm_account', { label: 'Customer' }),
    priority: Field.select({
      label: 'Priority',
      options: [
        { label: 'Low', value: 'low', default: true },
        { label: 'Normal', value: 'normal' },
        { label: 'Urgent', value: 'urgent', color: '#EF4444' },
      ],
    }),
    status: Field.select({
      label: 'Status',
      trackHistory: true,
      options: [
        { label: 'New', value: 'new', default: true },
        { label: 'Triage', value: 'triage' },
        { label: 'Waiting', value: 'waiting' },
        { label: 'Resolved', value: 'resolved' },
      ],
    }),
  },
});`,
    },
    sections: [
      {
        id: 'flow',
        eyebrow: '작동 방식',
        title: '통제되는 개발 과정',
        copy:
          '이 과정은 중요한 두 독자를 위해 설계했습니다. 시스템을 쓰는 AI와, 그것을 이해하고 승인해야 하는 사람입니다.',
        items: [
          {
            title: '1. 업무 변경을 설명한다',
            body: '실제 업무 요청에서 시작합니다. 케이스 대기열, 승인 단계, 구매 절차, 고객 포털처럼 이미 담당자와 규칙이 있는 업무입니다.',
            meta: '사람의 의도',
          },
          {
            title: '2. 에이전트가 메타데이터를 쓴다',
            body: '코딩 에이전트는 공개된 Zod 스키마를 따라야 하는 Strict TypeScript ObjectStack 정의를 편집합니다. 컨트롤러, 화면, 마이그레이션, API, 권한 코드를 하나하나 생성하지 않습니다.',
            meta: 'AI가 작성',
          },
          {
            title: '3. 검토자가 승인한다',
            body: '검증을 통과하면 검토자가 작은 변경 내용을 확인합니다. 필드 이름, 관계, 권한, 상태 전이, 워크플로 규칙, 도구 공개 범위입니다.',
            meta: '사람이 검토',
          },
          {
            title: '4. 런타임이 화면과 기능을 만든다',
            body: 'ObjectStack 런타임이 테이블, 뷰, 폼, ObjectQL, API, 감사 기록, MCP 도구, 관리 화면을 만들어 냅니다. 완성된 앱은 ObjectOS가 운영 환경에서 실행합니다.',
            meta: '런타임 계층',
          },
          {
            title: '5. 에이전트는 규칙 안에서 움직인다',
            body: 'AI는 신원, 레코드 규칙, 필드 규칙, 승인, 감사 로그를 그대로 물려받는 통제된 도구로 조회하고 동작합니다.',
            meta: '통제되는 AI',
          },
        ],
      },
      {
        id: 'connect',
        eyebrow: '기존 시스템',
        title: '기존 핵심 시스템 옆에 객체 계층을 더합니다. 기본은 읽기 전용',
        copy:
          `기업 소프트웨어의 가치는 대부분 이미 데이터베이스, ERP, CRM, 티켓 시스템, 파일, 자체 개발 시스템 안에 갇혀 있습니다. ObjectStack은 이미 쓰고 있는 데이터베이스를 외부 데이터 소스로 연결하고, 그 위에 에이전트가 쓸 명확한 객체 모델을 제공합니다. 기본은 읽기 전용이고 아직 초기 단계이며, 행을 쓰는 것은 여전히 원래 시스템입니다. 이 모델 위에 만든 앱은 ObjectOS(${p.descriptor})에서 실행하고 운영합니다.`,
        items: [
          {
            title: '이미 쓰는 데이터베이스 연결',
            body: '먼저 읽기 전용 데이터 소스나 읽기 전용 데이터베이스 사용자로 연결하고, 필요한 테이블을 객체, 관계, 계산 필드, 액션으로 모델링합니다. 쓰기는 모델을 신뢰하게 된 뒤 객체별로 의도적으로 켭니다.',
          },
          {
            title: '권한을 분명하게',
            body: '각 객체에는 누가 읽고, 쓰고, 승인하고, 내보내고, 자동화하고, 도구로 공개할 수 있는지가 적혀 있습니다. 이 권한은 검토할 때도 그대로 보입니다.',
          },
          {
            title: '그 위에 새 화면과 기능을',
            body: '같은 정의로 사내 앱, 대시보드, 포털, 워크플로, API, 보고서, AI 에이전트 도구를 뒷받침할 수 있습니다.',
          },
        ],
      },
    ],
    table: {
      columns: ['계층', 'AI가 쓰는 것', 'ObjectStack 런타임이 만들어 내는 것'],
      rows: [
        ['데이터 모델', '객체, 필드, 관계, 검증 규칙', '테이블, 마이그레이션, ObjectQL, 생성된 API'],
        ['사용 화면', '뷰, 폼, 대시보드, 액션', '화면, 내비게이션, 상태 표시, 접근 확인'],
        ['거버넌스', '역할, 행 규칙, 필드 규칙, 승인', '실행 시점 적용, 감사 로그, 사용자 범위의 도구'],
        ['AI가 쓰는 부분', '에이전트 도구, 스킬, 프롬프트, 액션 계약', 'MCP 공개, 권한 확인, 실행 기록'],
      ],
    },
    checklistTitle: '검토자가 답할 수 있어야 하는 것',
    checklist: [
      '어떤 업무 객체가 바뀌었나?',
      '어떤 사람, 역할, 에이전트의 권한이 늘었나?',
      '실행 전에 승인이 필요한 액션은 무엇인가?',
      '런타임 밖으로 나갈 수 있는 데이터가 있다면 무엇인가?',
      '변경 후 감사 로그에는 무엇이 남는가?',
    ],
    faqs: [
      {
        question: 'ObjectOS는 로우코드 도구인가요?',
        answer: `아니요. 로우코드는 대개 사람이 화면을 쉽게 조립하도록 돕습니다. ObjectOS(${p.descriptor})는 출발점이 다릅니다. ${p.t1} 에이전트가 쓰고, 사람이 변경 내용을 검토하고, ObjectStack 런타임이 메타데이터를 검토할 수 있게 유지하며 모든 호출에 규칙을 적용합니다.`,
      },
      {
        question: 'ObjectStack과 ObjectOS는 어떻게 다른가요?',
        answer: `ObjectStack은 오픈소스 기반입니다. 애플리케이션을 버전 관리되는 개방형 비즈니스 온톨로지 하나로 정의하고 실행합니다. 객체와 필드, 관계, 액션, 권한, 흐름, 에이전트와 도구 정의가 들어 있습니다. ObjectOS(${p.descriptor})는 여기에 앱 안의 AI 개발과 질문, 팀 운영, 배포 방식 선택, 기업 지원을 더합니다. ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
