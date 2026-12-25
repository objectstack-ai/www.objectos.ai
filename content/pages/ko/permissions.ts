import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'permissions',
  navLabel: '거버넌스와 보안',
  title: '거버넌스와 보안: 사람과 AI에 같은 권한을',
  description:
    '누가 무엇을 보고 바꿀 수 있는지 한 번만 정하세요. 사람과 AI가 같은 권한을 따르고, 중요한 결정은 승인을 기다리며, 모든 변경은 기록되고, 삭제한 레코드는 복원할 수 있습니다.',
  heroTitle: '사람과 AI가 같은 규칙을 따릅니다',
  lead: '누가 무엇을 볼 수 있고 누가 무엇을 바꿀 수 있는지 한 번만 정합니다. 화면을 열든 AI에게 찾아 달라고 하든 같은 권한이 적용되고, 한 일은 기록에 남습니다.',
  question: '두 사람이 AI에게 같은 질문을 합니다. “진행 중인 거래는 단계별로 어떻게 나뉘나요?”',
  hero: [
    {
      image: 'permissions-en/ask-manager',
      alt: '영업 관리자에게 한 AI의 답: 진행 중인 거래 10건, 합계 2,017,500(영어 화면)',
      captionTitle: '10건, 2,017,500',
      caption: 'Marta Quinn, 영업 관리자, 팀 전체 담당',
    },
    {
      image: 'permissions-en/ask-rep',
      alt: '영업 담당자에게 한 AI의 답: 진행 중인 거래 3건, 합계 226,500(영어 화면)',
      captionTitle: '3건, 226,500',
      caption: 'Emil Roth, 영업 담당자, 유럽만 담당',
    },
  ],
  concerns: {
    title: 'AI를 회사에 들이기 전에 정해야 할 세 가지',
    items: [
      { title: '보면 안 되는 것까지 보게 되지 않을까?', body: '모든 것을 읽을 수 있는 계정 하나를 AI에게 주는 것은 쉽지만 위험합니다. 묻기만 하면 누구나 회사 전체의 숫자를 얻습니다.' },
      { title: '누가 했는지 알 수 있을까?', body: '숫자가 바뀌었습니다. 동료일까요, 아니면 누군가를 대신한 AI일까요? 언제일까요? 필요한 것은 추측이 아니라 기록입니다.' },
      { title: '누가 승인할까?', body: '큰 할인이나 계약 변경이 단지 AI가 빠르다는 이유로 통과되어서는 안 됩니다.' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: '모든 요청은 같은 관문을 통과합니다',
    from: [
      { title: '직원', body: '화면 열기, 보고서 읽기, 데이터 내보내기' },
      { title: '내장 AI', body: '직원의 질문에 답변' },
      { title: '자체 AI와 다른 시스템', body: '지정된 사람으로 연결' },
    ],
    gate: { title: '하나의 권한', body: '어떤 테이블이 열리고, 어떤 레코드와 필드가 보이고, 무엇을 바꿀 수 있는지' },
    to: [
      { title: '허용', body: '그 사람이 볼 수 있는 것만 돌려줌' },
      { title: '승인 필요', body: '책임자에게 보내고 기다림' },
      { title: '허용 안 됨', body: '즉시 거부' },
    ],
    foot: '한 일은 기록에 남습니다',
  },
  steps: [
    {
      id: 'admin',
      title: '각자 자기 레코드만 봅니다',
      body: '같은 거래 목록입니다. 팀을 이끄는 관리자에게는 10건, 유럽 담당자에게는 3건이 보입니다. 합계도 각자 볼 수 있는 것만 계산하므로, 합계로 숨겨진 레코드가 드러나는 일이 없습니다.',
      shots: [
        { image: 'permissions-en/list-manager', alt: '관리자의 거래 목록: 10건, 합계 2,017,500(영어 화면)', caption: '영업 관리자 Marta Quinn이 연 화면' },
        { image: 'permissions-en/list-rep', alt: '영업 담당자의 거래 목록: 3건, 합계 226,500(영어 화면)', caption: '영업 담당자 Emil Roth가 연 화면' },
      ],
    },
    {
      id: 'ai-safety',
      title: 'AI가 조회한 내용을 모두 확인하기',
      body: '누가 물었고, 어떤 테이블을 읽었고, 허용되었는지 거부되었는지 나옵니다. 첫 줄은 고객 서비스팀의 Priya Raman으로, 거래를 볼 권한이 없습니다. 외부 AI가 쓰는 연결로 물었을 때도 거부되었습니다.',
      note: 'AI 감사 로그는 ObjectOS Enterprise에 포함됩니다',
      shots: [{ image: 'permissions-en/ai-log', alt: 'AI 감사 로그: 첫 줄 Priya Raman의 조회는 정책에 따라 거부, 나머지는 허용(영어 화면)' }],
    },
    {
      title: '중요한 결정은 사람을 기다립니다',
      body: '할인이나 금액이 한도를 넘으면 책임자가 결정할 때까지 일이 멈춥니다. 책임자는 무엇이 바뀌었는지 보고, 결정은 레코드에 남습니다.',
      shots: [{ image: 'permissions-en/awaiting', alt: '영업 관리자를 기다리는 견적: 할인이 0에서 35퍼센트로 바뀌고 승인과 반려 버튼이 있음(영어 화면)' }],
    },
    {
      title: '누가 바꿨는지 찾기',
      body: '생성, 수정, 삭제, 복원 기록을 사람, 날짜, 테이블로 찾을 수 있습니다. 더는 물어보고 다닐 필요가 없습니다.',
      shots: [{ image: 'permissions-en/audit', alt: '작업, 객체, 사람, 날짜로 거를 수 있는 감사 로그(영어 화면)' }],
    },
    {
      title: '실수로 지웠나요? 되돌리세요',
      body: '삭제한 레코드는 휴지통에 들어가 기본 30일, 무료 Cloud 요금제에서는 7일 동안 남습니다. 누가 언제 지웠는지 보이고, 하나를 복원하면 함께 지워진 관련 레코드도 돌아옵니다.',
      shots: [{ image: 'permissions-en/bin', alt: '휴지통: 삭제된 리드 한 건과 복원 버튼(영어 화면)' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: '1분 영상 보기(영어)',
    title: 'Enterprise가 AI를 권한 안에 두는 방법, 1분 남짓한 영상으로',
    body: '지역 책임자는 담당자가 자기 소속인 동안에만 그 담당자의 영업 기회를 볼 수 있습니다. 고객 서비스는 영업 기회를 볼 수 없고, 외부 AI가 쓰는 연결로 들어온 요청도 거부됩니다. 모든 화면은 실행 중인 시스템에서 나온 것입니다.',
  },
  more: {
    title: '지금의 직원 관리 방식에 맞춥니다',
    items: [
      { title: '회사 계정으로 로그인', body: '자체 서버에서는 오픈소스 에디션과 Enterprise가 OIDC와 SAML 싱글 사인온을 지원하므로 비밀번호를 더 만들 필요가 없습니다. 모두에게 2단계 인증을 요구할 수도 있습니다.' },
      { title: '입사와 퇴사를 자동 반영', body: 'Enterprise는 SCIM으로 회사 디렉터리의 직원 정보를 동기화합니다. 퇴사하면 계정이 꺼집니다.' },
      { title: '어디서 운영할지 선택', body: 'ObjectOS Cloud를 쓰거나, 시스템과 데이터를 자체 서버에 둘 수 있습니다.' },
    ],
  },
  faqs: [
    { question: '볼 권한이 없는 데이터를 AI가 드러낼 수 있나요?', answer: '아니요. AI는 질문한 사람의 권한으로 조회합니다. 그 사람이 열 수 없는 것은 AI도 읽지 못합니다.' },
    { question: '자체 AI를 쓰고 싶은데 규칙이 그대로 적용되나요?', answer: '네. 외부 AI는 지정된 사람으로 연결되며 그 사람보다 더 많은 권한을 갖지 않습니다.' },
    { question: '권한을 설정하는 데 개발자가 필요한가요?', answer: '아니요. 관리자가 역할마다 체크만 하면 됩니다. 어떤 테이블이 열리고, 어떤 필드가 보이고, 무엇을 바꿀 수 있는지입니다.' },
    {
      question: '우리 회사의 ID 공급자와 연동되나요?',
      answer: '개방형 표준인 OIDC, SAML, SCIM을 지원합니다. 데모를 예약할 때 사용하는 공급자를 알려 주세요. 먼저 확인한 뒤 연결 방법을 알려 드립니다.',
    },
    {
      question: '이 기능을 쓰려면 Enterprise가 필요한가요?',
      answer: '권한, 승인, 감사 로그, 휴지통, 싱글 사인온은 무료 오픈소스 에디션에 있습니다. 내장 AI는 ObjectOS Cloud와 Enterprise에 있고, AI 감사 로그와 SCIM은 Enterprise에 있습니다.',
    },
  ],
  closing: {
    title: '가장 걱정되는 권한 문제를 가져오세요',
    body: '데모에서 두 사람이 눈앞에서 같은 것을 묻습니다. 각각 무엇을 받는지 직접 확인하세요.',
    secondary: { label: '보안 검토 자료', href: '/ko/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
