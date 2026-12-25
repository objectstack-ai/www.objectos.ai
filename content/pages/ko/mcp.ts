import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.ko;

const page = {
    slug: 'mcp',
    navLabel: '도구와 MCP',
    title: 'ObjectStack MCP 서버: 업무 객체를 통제되는 AI 도구로',
    description:
      '@objectstack/mcp 서버는 객체, 쿼리, 액션을 Claude, Cursor 등 어떤 MCP 클라이언트에서나 쓸 수 있는, 권한을 확인하는 도구로 바꿉니다. 권한은 모든 호출에 적용됩니다.',
    eyebrow: '도구와 MCP',
    heroTitle: '업무 객체를, 어떤 AI든 쓸 수 있는 통제된 도구로.',
    lead:
      `대부분의 회사는 AI와 데이터를 직접 짠 코드로 연결하고, 그 코드는 기존의 모든 통제를 우회합니다. ObjectStack은 온톨로지에서 통제되는 도구를 만들어 냅니다. ‘${p.t3[2]}’은 네 가지 약속 가운데 하나입니다. 정의에서 선언한 객체와 공개한 액션이 MCP 도구가 되고, Claude든 Cursor든 완전히 로컬인 모델이든 로그인한 사용자 본인의 권한, 승인, 감사 아래에서 호출됩니다. MCP 서버는 개방형 프레임워크에 포함되어 있고 모든 에디션에서 기본으로 켜져 있습니다. ObjectOS의 세 에디션(${p.descriptor})에서도 같은 서버가 동작합니다.`,
    primary: { label: 'MCP 문서 읽기(영어)', href: 'https://docs.objectos.ai/docs/configure/mcp' },
    secondary: { label: '내 에이전트로 시작하기', href: '/ko/agent-developer/' },
    metrics: [
      { value: '자동 등록', label: '쿼리, 스키마, 액션 도구가 객체에서 저절로 등록됩니다' },
      { value: '모든 클라이언트', label: 'Claude, Cursor, 로컬 모델 또는 자체 에이전트 환경' },
      { value: '사용자 권한 그대로', label: '모든 도구 호출에 행과 필드 규칙이 적용됩니다' },
    ],
    artifact: {
      eyebrow: '몇 분이면 연결',
      title: '어떤 MCP 클라이언트든 런타임에 연결하세요.',
      body:
        '모든 ObjectStack 배포는 이미 /api/v1/mcp에서 MCP를 제공합니다. 기본으로 켜져 있어 설치할 것이 없습니다. 명령 하나 또는 클라이언트 설정 한 항목이면 모델이 통제되는 객체에 연결됩니다. 그다음부터 모든 쿼리와 액션은 로그인한 사용자의 권한으로 확인됩니다.',
      code: `# Claude Code: 첫 도구 호출 때 브라우저 로그인이 열림
claude mcp add --transport http my-app \\
  https://your-deployment.example.com/api/v1/mcp

# 모든 MCP 클라이언트(.mcp.json), API 키 사용
{
  "mcpServers": {
    "objectstack": {
      "type": "http",
      "url": "https://your-deployment.example.com/api/v1/mcp",
      "headers": { "x-api-key": "osk_..." }
    }
  }
}`,
    },
    sections: [
      {
        id: 'tools',
        eyebrow: 'AI가 얻는 것',
        title: '업무를 이미 알고 있는 도구',
        copy:
          '도구는 애플리케이션을 정의하는 온톨로지에서 나옵니다. 그래서 AI는 날것의 데이터베이스가 아니라 실제 객체, 실제 관계, 실제 액션을 봅니다.',
        items: [
          {
            title: '업무 객체 조회',
            body: '고객, 주문, 케이스 등 정의한 것은 무엇이든 스키마를 맥락으로 삼아 검색하고, 거르고, 관계를 따라갑니다.',
          },
          {
            title: '공개한 액션 실행',
            body: '메타데이터에서 명시적으로 공개한 액션만 호출할 수 있는 도구가 됩니다. 케이스 배정, 흐름 시작, 요약 생성 등이며, 암묵적으로 열리는 것은 없습니다.',
          },
          {
            title: '스키마 확인',
            body: '에이전트는 작업을 계획하기 위해 객체와 필드 정의를 읽을 수 있습니다. 로그인한 사용자가 볼 수 있는 범위로 제한됩니다.',
          },
        ],
      },
      {
        id: 'governance',
        eyebrow: '사람과 같은 규칙',
        title: '도구 호출도 통제되는 요청일 뿐입니다',
        copy:
          'MCP 서버는 런타임 옆이 아니라 안에 있습니다. 그래서 뒷문이 없습니다. 모든 호출은 화면에서 클릭할 때와 같은 확인을 거칩니다.',
        items: [
          {
            title: '로그인한 본인으로',
            body: '도구 호출에는 사용자의 신원이 담깁니다. 행과 필드 규칙은 화면이나 API 요청과 똑같이 적용됩니다.',
          },
          {
            title: '승인을 거치는 쓰기',
            body: '승인이 필요한 액션은 AI가 호출하든 사람이 호출하든 똑같이 승인을 기다립니다.',
          },
          {
            title: '모든 호출을 감사',
            body: '도구 호출은 누가, 무엇을, 언제 했는지와 함께 감사 로그에 남습니다. 감사 뷰어에서 사람의 활동과 나란히 보이고, 같은 필터와 같은 변경 전후 비교를 씁니다.',
          },
        ],
      },
    ],
    table: {
      columns: ['도구 호출', 'AI가 보내는 것', '런타임이 확인하는 것'],
      rows: [
        ['레코드 조회', '업무 객체에 대한 필터', '로그인한 사용자의 행과 필드 규칙'],
        ['액션 실행', '이름이 있는 액션과 매개변수', '권한, 승인 필요 여부, 매개변수 검증'],
        ['스키마 확인', '메타데이터 읽기', '사용자가 볼 수 있는 객체와 필드만'],
        ['레코드 수정', '레코드 하나의 필드 변경', '필드별 권한, 검증 규칙, 감사 기록'],
      ],
    },
    faqs: [
      {
        question: 'MCP 서버는 오픈소스 ObjectStack에 들어 있나요?',
        answer:
          '네, 오픈소스 ObjectStack에서 AI를 쓰는 핵심입니다. @objectstack/mcp는 ObjectStack에 함께 들어 있어서, 클라우드 구독 없이도 Claude, Cursor 또는 완전히 로컬인 모델을 통제되는 객체에 연결할 수 있습니다.',
      },
      {
        question: 'AI에 모든 것을 공개해야 하나요?',
        answer:
          '아니요. 업무 객체는 자동으로 연결되지만 시스템 객체는 기본적으로 제외됩니다. 액션은 메타데이터에서 공개한 것만 도구가 되고, 모든 호출은 호출한 사람의 행과 필드 권한으로 걸러집니다.',
      },
    ],
  } satisfies MarketingPage;

export default page;
