import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.ko;

const page = {
    slug: 'platform',
    navLabel: '플랫폼',
    title: 'ObjectOS 플랫폼: AI가 쓰는 업무 앱을 떠받치는 기능',
    description: `${p.descriptor}: 개방적이고 통제되는 ObjectStack 런타임 위에 앱 안의 AI 개발과 질문, 배포, 팀 운영을 더했습니다.`,
    eyebrow: '플랫폼',
    heroTitle: '업무 시스템에 필요한 모든 것. 바로 운영에 쓸 수 있습니다.',
    lead: `에이전트는 업무를 타입이 있는 ObjectStack 온톨로지 하나로 기술합니다. 개방형 ObjectStack 런타임이 여기서 데이터베이스, API, 권한에 맞는 화면, 자동화된 프로세스, 승인 대기열, 대시보드를 만들어 내고, 모든 호출에 규칙을 적용합니다. ${p.t4}`,
    primary: { label: '데모 예약', href: '/ko/contact/' },
    secondary: { label: '내 에이전트로 시작하기', href: '/ko/agent-developer/' },
    metrics: [
      { value: '12', label: '객체와 권한부터 AI 도구와 데이터 소스까지, 런타임이 이해하는 타입 있는 구성 요소' },
      { value: '6', label: '데이터 모델링부터 분석까지의 기능 영역' },
      { value: '4개의 관문', label: '타입, 검증, 검토, 통제. 에이전트와 사용자 사이에 있습니다' },
    ],
    artifact: {
      eyebrow: '에이전트가 쓰는 타입 있는 메타데이터',
      title: '정의는 하나. 그 뒤에 애플리케이션 전체가 있습니다.',
      body:
        '통제되는 주문 객체는 이런 모습입니다. 권한 집합, 승인 흐름, 뷰, AI 도구도 같은 형식의 검토 가능한 ObjectStack 정의로 나란히 놓이고, 테이블, API, 화면, 대기열, 감사는 ObjectStack 런타임이 만들어 냅니다.',
      code: `import { ObjectSchema, Field } from '@objectstack/spec/data';

export const Order = ObjectSchema.create({
  name: 'sales_order',
  label: 'Order',
  fields: {
    customer: Field.lookup('crm_account', { label: 'Customer', required: true }),
    total: Field.currency({ label: 'Total', min: 0 }),
    discount: Field.percent({ label: 'Discount', max: 30 }),
    status: Field.select({
      label: 'Status',
      trackHistory: true,
      options: [
        { label: 'Draft', value: 'draft', default: true },
        { label: 'Submitted', value: 'submitted' },
        { label: 'Approved', value: 'approved' },
        { label: 'Fulfilled', value: 'fulfilled' },
      ],
    }),
  },
});`,
    },
    sections: [
      {
        id: 'capabilities',
        eyebrow: '기능 지도',
        title: '여섯 가지 기능 영역, 개방적이고 통제되는 하나의 런타임',
        copy:
          '성숙한 업무 플랫폼에서 기대하는 기능 그대로입니다. 다만 AI가 ObjectStack 정의를 쓰고, 조립은 런타임이 합니다.',
        items: [
          {
            title: '데이터 모델링',
            body: '객체, 관계, 검증 규칙이 테이블, 마이그레이션, 쿼리 언어, REST API가 됩니다. PostgreSQL, MySQL, SQLite, MongoDB 등에서 동작합니다.',
            meta: '자세히 보기',
            href: '/ko/data-modeling/',
          },
          {
            title: '앱 화면',
            body: '폼, 뷰, 대시보드는 메타데이터에서 바로 그려지고, 모두가 자기 권한이 허용하는 것만 봅니다. 프런트엔드를 직접 만들 필요가 없습니다.',
            meta: '자세히 보기',
            href: '/ko/app-ui/',
          },
          {
            title: '프로세스 자동화',
            body: '멈췄다가 이어서 실행되는 흐름, 레코드 변경·일정·API 트리거, 백그라운드 작업, 안정적인 웹훅 전송.',
            meta: '자세히 보기',
            href: '/ko/automation/',
          },
          {
            title: '승인',
            body: '사용자, 역할, 팀, 상하 관계로 승인자를 정하는 다단계 승인. 기한이 지나면 상위자에게 올라가고, 결정을 기다리는 동안 레코드가 잠깁니다.',
            meta: '자세히 보기',
            href: '/ko/approvals/',
          },
          {
            title: '권한과 보안',
            body: '역할, 행, 필드 수준의 제어에 레코드 공유, 테넌트 격리, 변경할 수 없는 감사 기록을 갖췄습니다.',
            meta: '자세히 보기',
            href: '/ko/permissions/',
          },
          {
            title: '분석과 보고서',
            body: '같은 객체 위에서 집계, 시계열, 퍼널, 대시보드를 씁니다. 별도의 BI 도구를 연결할 필요가 없습니다.',
            meta: '자세히 보기',
            href: '/ko/analytics/',
          },
        ],
      },
      {
        id: 'ai-native',
        eyebrow: 'AI를 위한 설계',
        title: '에이전트가 쓰고 사람이 검토하도록 설계했습니다',
        copy:
          `위의 ObjectStack 기능은 모두 메타데이터로 정의됩니다. 그래서 작성자가 AI일 때도 메타데이터 기반 개발이 가능합니다. 정의 전체를 한 번에 파악하고, 변경 내용은 읽기 쉽고, 규칙은 실행 시점에 지켜집니다. ObjectOS에는 세 가지 에디션(${p.descriptor})이 있습니다. Cloud에는 데이터에 질문하는 기능이 들어 있고, AI 앱 개발은 Team 요금제부터 쓸 수 있습니다. Enterprise는 자체 서버에서 실행되며 질문 기능과 AI 거버넌스를 갖추고, AI 앱 개발은 미리보기입니다.`,
        items: [
          {
            title: 'AI로 만들고 질문하기',
            body: '원하는 변경을 말로 설명하고 변경 내용을 검토하거나, 실시간 업무 데이터에 질문합니다. 언제나 로그인한 사용자의 권한 안에서 동작합니다. 질문 기능은 ObjectOS Cloud와 Enterprise에 있고, 앱 개발은 Cloud의 Team 요금제에 포함되며 Enterprise에서는 미리보기입니다.',
            meta: '자세히 보기',
            href: '/ko/ai/',
          },
          {
            title: '도구와 MCP',
            body: '객체, 쿼리, 액션이 Claude, Cursor 등 어떤 MCP 클라이언트에서나 쓸 수 있는, 권한을 확인하는 도구가 됩니다. 메타데이터로 선언하며 연결 코드를 직접 짜지 않습니다.',
            meta: '자세히 보기',
            href: '/ko/mcp/',
          },
          {
            title: '디자이너와 콘솔',
            body: '오픈소스 Console이 실제 앱을 보여 주고, Studio는 같은 메타데이터를 화면에서 편집합니다. 객체 디자이너, 흐름 캔버스, 승인함, 권한 매트릭스, 감사 뷰어가 있어 AI가 만든 초안을 사람이 다듬을 수 있습니다.',
          },
          {
            title: '검토 과정',
            body: '에이전트의 구조 변경은 작은 메타데이터 변경 내용(diff)으로 나타나고, 사람이 검토한 뒤 병합합니다. ObjectOS Cloud에서는 이미 레코드가 있는 운영 중인 앱에 AI Builder가 변경을 가하면 초안으로 대기하고, 사람이 게시합니다.',
            meta: '자세히 보기',
            href: '/ko/product-tour/',
          },
        ],
      },
    ],
    table: {
      columns: ['업무상 필요', 'AI가 쓰는 것', 'ObjectStack 런타임이 만들어 내는 것'],
      rows: [
        ['API를 갖춘 고객 데이터베이스', '객체, 필드, 관계', '테이블, 마이그레이션, 쿼리 언어, REST 엔드포인트'],
        ['팀별 화면', '뷰, 폼, 대시보드', '각 사용자의 권한을 따르는 화면'],
        ['할인을 내기 전의 승인', '승인 단계가 있는 흐름 규칙', '승인 대기열, 상위자 전달, 레코드 잠금, 감사'],
        ['실시간 데이터로 답하는 AI', '도구와 액션의 계약', '로그인한 사용자의 범위로 제한되고 권한을 확인하는 MCP 도구'],
      ],
    },
    faqs: [
      {
        question: '오픈소스 ObjectStack에는 어떤 기능이 들어 있나요?',
        answer:
          '이 페이지의 런타임 기능(데이터, 화면, 자동화, 승인, 권한, 분석)은 Apache-2.0 오픈소스 ObjectStack에 포함됩니다. 프로토콜, 커널, CLI, 운영용 런타임, Console, MCP 서버가 있고, 개발과 운영 사이에 기능 차이가 없습니다. AI는 직접 준비합니다. 코딩 에이전트가 메타데이터를 소스 파일로 쓰고, 어떤 MCP 클라이언트든 객체를 조회할 수 있습니다. 앱 안의 AI Builder와 질문 기능은 ObjectOS가 Cloud와 Enterprise에서 더하는 것입니다.',
      },
      {
        question: '자체 인프라에서 실행할 수 있나요?',
        answer:
          '네. ObjectOS Community는 무료로 직접 호스팅하고, AI는 MCP로 자신의 것을 연결합니다. ObjectOS Enterprise는 앱 안의 AI, AI 거버넌스, 기업용 관리 기능을 더한 라이선스 에디션으로, 자체 모델이나 키로 동작하며 기업 지원이 포함됩니다. 둘 다 VPC, 로컬 서버, 외부와 분리된 네트워크(오프라인 라이선스가 있는 Enterprise)에서 로컬 모델과 자체 비밀 정보 관리로 실행됩니다. 현재 배포는 한 노드에서 실행되며 백업과 복원을 지원합니다. 여러 복제본을 쓰는 고가용성은 개발 중이며 아직 제공하지 않습니다.',
      },
    ],
  } satisfies MarketingPage;

export default page;
