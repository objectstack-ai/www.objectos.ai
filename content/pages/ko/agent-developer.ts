import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.ko;

const page = {
    slug: 'agent-developer',
    navLabel: '에이전트로 개발',
    title: '에이전트 개발 안내: AI가 ObjectStack 메타데이터를 쓰는 방법',
    description:
      'README의 순서입니다. npm create objectstack@latest가 AGENTS.md를 만들고, 에이전트가 타입 있는 메타데이터를 쓰고, os validate가 실행 중 실패할 것을 걸러 내고, npx os dev --ui로 앱을 띄워 검토합니다.',
    eyebrow: '에이전트로 개발',
    heroTitle: '모든 개발자에게 앱을 손으로 짜는 법을 가르치지 마세요. 에이전트에게 온톨로지 쓰는 법을 가르치세요.',
    lead:
      `${p.t2} 에이전트가 쓰는 것이 바로 이 온톨로지입니다. README의 네 가지 약속 가운데 ‘${p.t3[1]}’에 해당합니다. 검토는 당신이 합니다. 생성 도구가 AGENTS.md를 써 주므로 에이전트는 처음부터 프로토콜 규칙을 알고 시작합니다. Strict TypeScript, Zod 스키마, os validate가 잘못된 결과를 런타임에 닿기 전에 걸러 냅니다. 앱 전체는 AI가 통째로 파악할 만큼 작게 유지됩니다.`,
    primary: { label: 'README 따라 시작하기(영어)', href: 'https://github.com/objectstack-ai/objectstack#try-it-in-five-minutes' },
    secondary: { label: '템플릿 보기', href: '/ko/templates/' },
    metrics: [
      { value: 'AGENTS.md', label: '생성 도구가 만들어 주며, 에이전트가 프로토콜 규칙을 알고 시작합니다' },
      { value: '4개의 관문', label: '타입, 검증, 검토, 통제. 에이전트와 사용자 사이에 있습니다' },
      { value: '전체 파악', label: 'AI가 통째로 파악할 만큼 작은 앱. 함께 제공되는 CRM은 처음부터 끝까지 읽어 들일 수 있습니다' },
    ],
    artifact: {
      eyebrow: 'README의 순서',
      title: '명령 세 개면 에이전트가 규칙을 압니다',
      body:
        '생성 도구는 AI 스킬 묶음을 설치하고 AGENTS.md를 씁니다. 그래서 에이전트는 막연히 ‘TypeScript 좀 써 줘’에서 시작하지 않고 프로토콜 규칙을 읽어 들인 상태로 시작합니다. Claude Code, Cursor, Copilot에서 요구 사항을 설명하면 에이전트는 코드 전체가 아니라 타입 있는 메타데이터를 쓰고, 실행 중에 조용히 실패할 것은 검증이 걸러 냅니다. 그다음 브라우저에서 실제 앱을 보고, 읽을 수 있는 변경 내용을 보면서 다음 변경을 요청하면 됩니다.',
      code: `# 1 · 프로젝트 만들기: AI 스킬을 설치하고 AGENTS.md를 작성
npm create objectstack@latest my-app && cd my-app

# 2 · Claude Code(또는 Cursor, Copilot 등)에서 열고 필요한 것을 설명:
#    "지원 데스크를 만들어 줘. 제목, 설명, 우선순위 선택, 상태 선택이
#     있는 ticket 객체를 추가해. 해결되지 않은 티켓에만 보이는
#     Resolve 액션을 추가해. Open tickets 목록 뷰와 Support 내비게이션
#     그룹도 추가해. 끝나면 npm run validate를 실행해."

# 3 · 브라우저에서 미리 보기
npx os dev --ui   # -> http://localhost:3000/_console/`,
    },
    sections: [
      {
        id: 'workflow',
        eyebrow: '작업 흐름',
        title: '에이전트가 쓰는 개발 과정',
        copy:
          '과정은 일부러 단순하게 만들었습니다. 현재 정의 전체와 업무 맥락을 에이전트에게 주고, 타입 있는 메타데이터를 편집하게 하고, 검증을 돌린 뒤, 배포 전에 권한을 검토합니다.',
        items: [
          {
            title: '1. 업무 맥락을 준다',
            body: '업무 과정, 객체 이름, 권한 범위, 워크플로 상태, 연동 제약, 그리고 현재 정의 전체를 에이전트에게 줍니다. 앱은 AI가 통째로 파악할 만큼 작아서(README의 CRM은 처음부터 끝까지 읽어 들일 수 있습니다) 조각에서 추측하지 않고 전체를 보고 작업합니다.',
            meta: '맥락',
          },
          {
            title: '2. 온톨로지를 쓴다',
            body: '에이전트는 온톨로지(객체와 필드, 관계, 액션, 권한, 흐름, 도구 정의)와 거기서 나오는 뷰, 대시보드, 번역을 Strict TypeScript로 편집합니다. 연결 코드는 생성하지 않습니다.',
            meta: '작성',
          },
          {
            title: '3. 검증을 통과한다',
            body: 'Strict TypeScript로 컴파일하고, 모든 정의를 Zod 스키마로 검증한 뒤, 권한, 필수 라벨, 예시 데이터, 쿼리, 상태 전이를 확인합니다.',
            meta: '확인',
          },
          {
            title: '4. 권한을 검토한다',
            body: '사람은 어떤 권한이 바뀌었는지 봅니다. 데이터 접근, 쓰기, 승인 우회, 내보내기, AI 도구 공개입니다.',
            meta: '승인',
          },
        ],
      },
      {
        id: 'patterns',
        eyebrow: '작성 방식',
        title: '에이전트가 만들어야 하는 것',
        copy:
          '좋은 변경은 업무 개념에 분명한 이름을 붙이고, 실행 시점의 권한을 드러냅니다.',
        items: [
          {
            title: '객체와 필드',
            body: '실제 업무에 맞는 이름, 관계, 검증 규칙, 인덱스, 수명 주기 규칙을 공개된 Zod 스키마에 맞게 씁니다.',
          },
          {
            title: '뷰와 액션',
            body: '목록, 폼, 칸반, 대시보드, 액션을 일회성 화면이 아니라 객체 모델에서 만듭니다.',
          },
          {
            title: '워크플로와 승인',
            body: '상태 전이와 승인을 분명히 정의해 런타임이 사람과 에이전트 모두에게 적용하게 합니다.',
          },
          {
            title: '에이전트 도구',
            body: 'MCP로는 범위가 정해진 쿼리와 액션만 공개하고, 권한 확인과 감사에서 알아보기 쉬운 이름을 붙입니다.',
          },
        ],
      },
    ],
    table: {
      columns: ['예전에 개발자가 쓰던 것', 'ObjectStack에서 에이전트가 쓰는 것', '검토자의 질문'],
      rows: [
        ['컨트롤러 코드', '객체 액션 메타데이터', '누가 이 액션을 실행할 수 있나?'],
        ['직접 만든 권한 검사', '객체, 행, 필드 권한', '데이터에 대한 어떤 권한이 바뀌었나?'],
        ['직접 만든 화면', '뷰와 폼 메타데이터', '이 화면은 어떤 업무를 지원하나?'],
        ['즉흥적인 AI 프롬프트', '규칙을 따르는 도구 계약', '모델이 무엇을 읽거나 바꿀 수 있나?'],
      ],
    },
    checklistTitle: '에이전트가 쓴 ObjectStack 변경 내용 검토 목록',
    checklist: [
      '에이전트가 조각에서 추측하지 않고 현재 애플리케이션 전체를 살펴봤는가?',
      '변경이 Strict TypeScript 컴파일, Zod 스키마 검증, 검증 관문을 통과하는가?',
      '이 변경이 업무 권한을 바꾸는가, 표시 방식만 바꾸는가?',
      '객체와 필드 이름이 안정적이고 업무에 맞는가?',
      '읽기, 쓰기, 내보내기, 도구의 기본값이 보수적인가?',
      '민감한 액션의 승인이 명시되어 있는가?',
      '테스트나 예시 데이터로 흐름을 보여 줄 수 있는가?',
      '다음 에이전트가 같은 방식을 찾아 다시 쓸 수 있는가?',
    ],
    faqs: [
      {
        question: '그래도 개발자가 ObjectStack을 이해해야 하나요?',
        answer:
          '네, 다만 주된 일이 달라집니다. 사람은 경계를 설계하고, 변경 내용을 검토하고, 테스트를 쓰고, 예시를 다듬습니다. 반복적인 메타데이터 작성은 에이전트가 더 많이 맡습니다.',
      },
      {
        question: '어떤 코딩 에이전트든 ObjectStack을 쓸 수 있나요?',
        answer:
          '분명한 문서, 예시, 규칙, 테스트가 있고 현재 정의 전체를 볼 수 있다면 유능한 코딩 에이전트는 모두 이 형식을 다룰 수 있습니다. Strict TypeScript, Zod 스키마, 검증이 일관된 피드백을 줍니다. 검증된 같은 앱을 ObjectStack에서 직접 호스팅하거나, 같은 개방형 런타임을 쓰는 ObjectOS로 운영할 수 있습니다.',
      },
    ],
  } satisfies MarketingPage;

export default page;
