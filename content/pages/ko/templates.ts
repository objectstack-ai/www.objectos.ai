import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'templates',
    navLabel: '템플릿',
    title: '통제되는 AI 앱을 위한 ObjectStack 템플릿',
    description:
      'AI에게 앱 코드 전체를 생성하게 하는 대신, 포크할 수 있는 ObjectStack 템플릿 여덟 가지로 시작하세요. 할 일, 계약, 구매, 컴플라이언스, 헬프데스크, 콘텐츠, 인사, 프로젝트.',
    eyebrow: '템플릿',
    heroTitle: '빈 앱이 아니라 업무 모델에서 시작하세요.',
    lead:
      '템플릿은 코딩 에이전트에게 구체적인 목표를 줍니다. 객체 모델, 뷰, 권한, 워크플로, 액션, AI 도구를 복사하고, 검토하고, 고쳐서 ObjectOS에서 실행할 수 있습니다.',
    primary: { label: '템플릿 소스 열기', href: 'https://github.com/objectstack-ai/templates' },
    secondary: { label: '제품 둘러보기', href: '/ko/product-tour/' },
    metrics: [
      { value: '템플릿 8가지', label: '할 일, 계약, 구매, 컴플라이언스, 헬프데스크, 콘텐츠, 인사, 프로젝트' },
      { value: '하나의 계층', label: '객체, 화면, 워크플로, API, AI 도구가 같은 정의에서' },
      { value: '검토 가능', label: '템플릿을 고치면 메타데이터 변경 내용으로 남습니다' },
    ],
    artifact: {
      eyebrow: '템플릿의 구성',
      title: '템플릿은 업무 시스템처럼 읽혀야 합니다',
      body:
        '쓸모 있는 AI 앱 템플릿은 화면이 전부가 아닙니다. 업무를 통제할 수 있게 해 주는 객체, 권한, 상태 전이, 승인, 보고서, 에이전트 도구에 이름을 붙입니다.',
      steps: [
        '객체 모델: 레코드, 관계, 상태, 검증 규칙.',
        '권한 모델: 누가 읽고, 쓰고, 승인하고, 내보내고, 위임할 수 있는가.',
        '워크플로 모델: 상태 전이, SLA 기한, 상위자 전달 규칙, 승인.',
        '에이전트 도구: MCP나 앱 안의 AI에 공개하는 안전한 조회와 액션.',
      ],
    },
    sections: [
      {
        id: 'catalog',
        eyebrow: '카탈로그',
        title: '기본 카탈로그에 들어 있는 것',
        copy:
          '포크할 수 있는 시작점 여덟 가지는 모두 제대로 갖춰진 실제 앱입니다. 마켓플레이스에서 한 번의 클릭으로 설치하거나, CLI로 복제해 확장할 TypeScript 코드로 받을 수 있습니다. Apache-2.0이라 허락 없이 포크할 수 있습니다. 에이전트가 포크하고, 메타데이터를 바꾸고, 검토할 변경 내용을 올릴 수 있습니다.',
        items: [
          {
            id: 'template-todo',
            title: 'todo',
            body: '‘할 일을 묶어서 관리하는’ 모든 도구의 시작점.',
            meta: '작업과 프로젝트',
          },
          {
            id: 'template-contracts',
            title: 'contracts',
            body: '승인과 AI 문서 읽기의 시작점.',
            meta: 'AI 조항 추출을 갖춘 계약 관리',
          },
          {
            id: 'template-procurement',
            title: 'procurement',
            body: '승인 단계와 입고의 시작점.',
            meta: '공급업체, 발주서, 3자 대조',
          },
          {
            id: 'template-compliance',
            title: 'compliance',
            body: '증빙 수집 업무의 시작점.',
            meta: 'SOC 2 / ISO 27001 통제 항목',
          },
          {
            id: 'template-helpdesk',
            title: 'helpdesk',
            body: '티켓, SLA, AI 보조의 시작점.',
            meta: 'AI가 먼저 살피는 고객 지원',
          },
          {
            id: 'template-content',
            title: 'content',
            body: '수명 주기와 지표의 시작점.',
            meta: '편집 일정과 채널별 ROI',
          },
          {
            id: 'template-hr',
            title: 'hr',
            body: '사람 중심 앱의 시작점.',
            meta: '직원 명부, 조직도, 휴가',
          },
          {
            id: 'template-project',
            title: 'project',
            body: '프로젝트 관리 도구의 시작점.',
            meta: '프로젝트, 작업, 마일스톤 추적',
          },
        ],
      },
      {
        id: 'why',
        eyebrow: '템플릿이 중요한 이유',
        title: '만드는 시간과 검토 위험을 함께 줄입니다',
        copy:
          'AI가 만드는 소프트웨어의 가장 안전한 길은 빈 프롬프트가 아닙니다. 검토자가 객체와 규칙을 알아볼 수 있는, 익숙한 업무 모델입니다.',
        items: [
          {
            title: '에이전트가 이름 규칙을 이어받습니다',
            body: '객체, 필드, 워크플로, 권한의 이름이 일관되어 이후 변경이 사람에게도 모델에게도 쉬워집니다.',
          },
          {
            title: '검토자에게 익숙한 기준이 있습니다',
            body: 'IT와 현업 담당자는 처음 보는 코드 전체가 아니라 이미 아는 기준과의 차이를 비교합니다.',
          },
          {
            title: '팀이 소유권을 유지합니다',
            body: '템플릿은 자체 저장소에 소스 메타데이터로 있으며, 공급업체의 로드맵을 기다리지 않고 고칠 수 있습니다.',
          },
        ],
      },
    ],
    table: {
      columns: ['방법', '할 일', '얻는 것'],
      rows: [
        ['마켓플레이스에서 설치', '마켓플레이스를 열고 템플릿을 찾아 설치를 누른 뒤 새로 고침', '메뉴에 나타난 앱. 레코드, 뷰, 흐름, 권한이 모두 바로 동작'],
        ['코드로 포크', 'pnpm dlx @objectstack/cli create my-app --template todo', '독립된 pnpm 패키지. *.object.ts, *.view.ts, *.flow.ts 파일을 편집, 검사, 테스트, 커밋할 수 있습니다'],
        ['내 포크 게시', 'pnpm build 후 os package publish', '나만의 마켓플레이스. 포크를 설치한 고객은 내 브랜드와 내 변경을 받습니다'],
      ],
    },
    checklistTitle: '템플릿 검토 목록',
    checklist: [
      '검토자가 5분 안에 객체 모델을 이해할 수 있는가?',
      '위험이 큰 액션이 제안과 분리되어 있는가?',
      '기본 권한이 보수적인가?',
      '감사 이벤트의 이름이 분명한가?',
      '운영 환경에 닿기 전에 예시 데이터로 실행할 수 있는가?',
    ],
    faqs: [
      {
        question: '템플릿은 바로 쓰는 운영 시스템인가요?',
        answer:
          '출발점입니다. 운영에 배포하기 전에 객체 이름, 권한, 워크플로, 모델 라우팅, 예시 데이터, 연동 범위, 감사 정책을 검토해야 합니다.',
      },
      {
        question: '에이전트가 템플릿을 고칠 수 있나요?',
        answer:
          '네, 그러라고 있는 것입니다. 에이전트에게는 분명한 목표 형식을, 검토자에게는 작은 메타데이터 변경 내용을 줍니다.',
      },
    ],
  } satisfies MarketingPage;

export default page;
