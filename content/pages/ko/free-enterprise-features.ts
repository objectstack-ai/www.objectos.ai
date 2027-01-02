import type { CapabilityPage } from '../../../src/content-pages/types';
import { SUPPORT_CONTACT } from '../../../src/lib/contact';

// The plans and prices were read on each product's public pricing page on
// 2027-01-02. Before changing a cell, open that page again and update the day
// under the table, in every language. Where to look: zh-Hans/free-enterprise-features.ts.
const page = {
  kind: 'capability',
  slug: 'free-enterprise-features',
  navLabel: '무료 에디션 기능',
  title: 'SSO와 감사 로그, 무료로 쓸 수 있나요? ObjectOS와 6개 제품 비교',
  description:
    '싱글 사인온, 감사 로그, 자체 서버 운영을 제품마다 어느 요금제부터 제공하고 얼마를 받는지 비교했습니다. ObjectOS 무료 오픈소스 에디션에는 세 가지가 모두 있고 사용자 수 제한도 없습니다. 가격마다 출처가 있습니다.',
  heroTitle: '회사에 꼭 필요한 기능, Enterprise를 사지 않아도',
  lead: '회사 계정으로 로그인하고, 누가 무엇을 바꿨는지 확인하고, 자체 서버에서 운영합니다. 많은 제품이 이 가운데 일부를 유료 요금제에 넣어 둡니다. ObjectOS 무료 오픈소스 에디션에는 세 가지가 모두 있고, 사용자 수 제한도 없습니다.',
  hero: [],
  diagram: {
    kind: 'table',
    title: '어느 요금제부터 쓸 수 있나',
    columns: ['제품', '회사 계정으로 로그인', '감사 로그', '자체 서버에서 운영'],
    rows: [
      { name: 'ObjectOS', ours: true, cells: [{ free: true, text: '무료 오픈소스 에디션' }, { free: true, text: '무료 오픈소스 에디션' }, { free: true, text: '무료 오픈소스 에디션' }] },
      {
        name: 'NocoBase 3',
        href: 'https://www.nocobase.com/pricing/',
        cells: [
          { free: true, text: '무료 커뮤니티 에디션' },
          { text: 'Enterprise, 가격 문의' },
          { free: true, text: '무료 커뮤니티 에디션' },
        ],
      },
      {
        name: 'Budibase',
        href: 'https://budibase.com/pricing/',
        cells: [
          { free: true, text: '무료 커뮤니티 에디션' },
          { text: 'Enterprise, 가격 문의' },
          { free: true, text: '무료 커뮤니티 에디션' },
        ],
      },
      {
        name: 'Twenty',
        href: 'https://twenty.com/pricing',
        cells: [
          { text: '자체 서버: 사용자당 월 19달러, 50명까지. 클라우드: 사용자당 월 39달러' },
          { text: '자체 서버: 사용자당 월 19달러, 50명까지. 클라우드: 사용자당 월 39달러' },
          { free: true, text: '무료 버전' },
        ],
      },
      {
        name: 'Appsmith',
        href: 'https://www.appsmith.com/pricing',
        cells: [
          { text: 'Enterprise, 100명 기준 월 2,500달러' },
          { text: 'Business, 사용자당 월 15달러' },
          { free: true, text: '무료 커뮤니티 에디션' },
        ],
      },
      {
        name: 'ToolJet',
        href: 'https://www.tooljet.com/pricing',
        cells: [
          { text: 'Team, 제작자당 월 199달러(클라우드와 자체 서버 같은 가격)' },
          { text: 'Team, 같은 가격, 14일 보관' },
          { free: true, text: '무료 버전' },
        ],
      },
      {
        name: 'Retool',
        href: 'https://retool.com/pricing',
        cells: [
          { text: 'Enterprise, 가격 문의' },
          { text: 'Business, 제작자당 월 50달러, 사용자당 월 15달러' },
          { text: 'Enterprise, 가격 문의' },
        ],
      },
    ],
    foot:
      '각 제품의 공개 가격 페이지를 바탕으로 2027년 1월 2일에 확인했습니다. 제품 이름을 누르면 해당 페이지가 열립니다. Retool, ToolJet, Twenty는 연간 결제 기준 월 가격입니다. ‘회사 계정으로 로그인’은 싱글 사인온(SSO)으로, 개방형 표준인 OIDC나 SAML로 회사의 ID 공급자를 연결하는 것을 말합니다. Google이나 GitHub 계정으로만 로그인할 수 있는 경우는 제외했습니다.',
  },
  steps: [
    {
      title: '직원은 회사 계정으로 로그인합니다',
      body: '관리자가 설정 화면에서 회사의 ID 공급자를 등록하면, 외울 비밀번호가 늘지 않습니다.',
      points: {
        items: [
          { title: '개방형 표준', body: 'OIDC와 SAML 2.0 지원' },
          { title: '2단계 인증', body: '모두에게 요구할 수 있습니다' },
          { title: '비밀번호와 로그인 규칙', body: '비밀번호 강도, 연속 실패 시 잠금, 사용하지 않을 때 자동 로그아웃' },
        ],
      },
    },
    {
      title: '누가 무엇을 바꿨는지 찾습니다',
      body: '생성, 수정, 삭제, 복원 기록을 사람, 날짜, 테이블로 찾을 수 있습니다. 바꾸기 전 값과 바꾼 뒤 값도 남습니다.',
      shots: [{ image: 'permissions-en/audit', alt: '작업, 객체, 사람, 날짜로 거를 수 있는 감사 로그(영어 화면)' }],
    },
    {
      title: '중요한 결정은 사람을 기다립니다',
      body: '할인이나 금액이 한도를 넘으면 책임자가 결정할 때까지 일이 멈춥니다. 누가 언제 결정했는지는 레코드에 남습니다.',
      shots: [{ image: 'permissions-en/awaiting', alt: '영업 관리자를 기다리는 견적: 할인이 0에서 35퍼센트로 바뀌고 승인과 반려 버튼이 있음(영어 화면)' }],
    },
    {
      title: '같은 목록, 각자 자기 것만 봅니다',
      body: '권한은 역할별, 레코드별, 필드별로 정합니다. 같은 거래 목록에서 관리자에게는 10건, 담당자에게는 자기 거래 3건만 보입니다.',
      shots: [
        { image: 'permissions-en/list-manager', alt: '관리자의 거래 목록: 10건, 합계 2,017,500(영어 화면)', caption: '영업 관리자가 연 화면' },
        { image: 'permissions-en/list-rep', alt: '영업 담당자의 거래 목록: 3건, 합계 226,500(영어 화면)', caption: '영업 담당자가 연 화면' },
      ],
    },
  ],
  more: {
    title: 'Enterprise가 필요한 때',
    items: [
      { title: '내장 AI를 쓰고 싶을 때', body: '직원이 시스템 안에서 AI에게 묻고 일을 맡길 수 있고, AI가 조회한 내용은 모두 기록됩니다. 무료 에디션에는 회사에서 쓰는 AI를 연결할 수 있으며, 그 AI도 각자의 권한을 따릅니다.' },
      { title: '관리할 사람이 많을 때', body: '회사 디렉터리에서 직원 정보를 자동으로 동기화하고, 감사 로그를 Splunk나 Datadog으로 보냅니다.' },
      { title: '책임지고 도와줄 곳이 필요할 때', body: 'Enterprise에는 공식 지원이 포함되고, 응답 시간을 계약에 넣을 수 있습니다. 무료 에디션은 커뮤니티의 도움을 받습니다.' },
    ],
  },
  faqs: [
    {
      question: '무료 에디션은 정말 무료인가요?',
      answer: '네. 비용도, 사용자 수 제한도, 라이선스 키도 없습니다. Apache-2.0 라이선스의 오픈소스입니다. 자체 서버 비용이 들고, 설치와 업그레이드를 맡을 사람이 필요합니다.',
    },
    {
      question: '클라우드 무료 요금제에도 세 가지가 모두 있나요?',
      answer: '아니요. 클라우드 무료 요금제는 3명까지이고 저희가 운영합니다. 지금은 회사의 ID 공급자를 연결할 수 없습니다. 이 페이지에서 말하는 것은 자체 서버에서 운영하는 무료 오픈소스 에디션입니다.',
    },
    {
      question: '다른 제품의 무료 에디션은 좋지 않은가요?',
      answer: '그렇지 않습니다. NocoBase와 Budibase의 무료 에디션도 사용자 수 제한이 없고 회사 계정으로 로그인할 수 있습니다. NocoBase 무료 에디션에는 승인과 행별, 필드별 권한도 있습니다. 감사 로그는 두 제품 모두 Enterprise에 있습니다. 꼭 필요한 것을 먼저 적어 본 다음 각 가격 페이지를 확인하세요.',
    },
    {
      question: '우리 회사의 ID 공급자와 연동되나요?',
      answer: 'OIDC나 SAML 2.0을 지원한다면 시도해 볼 수 있습니다. 데모를 예약할 때 사용하는 공급자를 알려 주세요. 먼저 확인한 뒤 연결 방법을 알려 드립니다.',
    },
    {
      question: '표의 내용이 바뀌었다면요?',
      answer: `요금제와 가격은 바뀔 수 있으며, 각 제품의 가격 페이지가 기준입니다. 틀린 내용을 발견하면 ${SUPPORT_CONTACT}로 알려 주세요. 확인하고 고치겠습니다.`,
    },
  ],
  closing: {
    title: '무료 에디션부터 시작하세요',
    body: '먼저 보고 싶다면 데모를 예약하세요. 실제로 운영되는 시스템에서 이 기능들을 하나씩 보여 드립니다.',
    secondary: { label: '두 에디션 전체 비교', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
