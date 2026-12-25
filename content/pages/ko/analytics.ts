import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'analytics',
    navLabel: '분석과 보고서',
    title: '분석과 보고서: 통제되는 객체 위의 대시보드와 보고서',
    description:
      '앱이 쓰는 것과 같은 객체 위에서 집계, 시계열, 퍼널, 대시보드를 만듭니다. 위젯형 대시보드 디자이너와 띠 구조의 보고서 디자이너가 있고, 권한은 항상 적용됩니다.',
    eyebrow: '분석과 보고서',
    heroTitle: '답은 업무 시스템에서 바로. 두 번째 데이터 스택은 필요 없습니다.',
    lead:
      '재무팀은 요금제별 MRR을 월별로 보고 싶어 합니다. 운영팀은 SLA 대시보드를 원합니다. 흔한 방법은 BI 도구로 내보내는 것이지만, 거기서 권한과 정의와 최신성이 조용히 어긋납니다. ObjectStack 런타임은 같은 질문을 통제되는 객체 위에서 직접 계산합니다. 데이터셋으로 한 번 정의하고, 대시보드로 보여 주고, 디자이너에서 조립합니다. ObjectOS에서는 데이터에 질문하는 어시스턴트가 같은 권한 안에서 채팅으로 답합니다.',
    primary: { label: '대시보드 문서 읽기(영어)', href: 'https://docs.objectos.ai/docs/build/interface/dashboards' },
    secondary: { label: '데이터 모델링 보기', href: '/ko/data-modeling/' },
    metrics: [
      { value: '3', label: '조회 방식: 네이티브 SQL, ObjectQL, 메모리 내' },
      { value: '같은 규칙', label: '모든 보고서에 행과 필드 권한이 적용됩니다' },
      { value: 'ETL 없음', label: '보고서는 내보낸 복사본이 아니라 실시간 객체를 읽습니다' },
    ],
    artifact: {
      eyebrow: '지표도 메타데이터',
      title: '지표는 한 번 정의하고 어디서나 씁니다.',
      body:
        '데이터셋은 업무에 중요한 지표와 차원에 이름을 붙입니다. 대시보드, 보고서, AI 질문이 모두 같은 정의를 쓰므로 ‘월간 반복 매출’의 뜻은 하나입니다.',
      code: `import { defineDataset, defineReport } from '@objectstack/spec/ui';

export const RevenueDataset = defineDataset({
  name: 'billing_revenue',
  label: 'Revenue',
  object: 'billing_subscription',
  dimensions: [
    { name: 'plan', label: 'Plan', field: 'plan', type: 'string' },
    { name: 'month', label: 'Month', field: 'renews_at', type: 'date', dateGranularity: 'month' },
  ],
  measures: [
    { name: 'mrr', label: 'MRR', aggregate: 'sum', field: 'mrr', format: '0.0' },
    { name: 'active_subs', label: 'Active Subscriptions', aggregate: 'count' },
  ],
});

export const MrrByPlan = defineReport({
  name: 'billing_mrr_by_plan',
  label: 'MRR by Plan',
  type: 'summary',
  drilldown: true,
  dataset: 'billing_revenue',
  rows: ['plan'],
  values: ['mrr'],
});`,
    },
    sections: [
      {
        id: 'primitives',
        eyebrow: '보고서 구성 요소',
        title: '재무의 질문에 답하고, 그 너머로',
        copy:
          '분석 서비스는 질문마다 알맞은 방식을 고릅니다. 가능하면 SQL로 데이터베이스에서, 필요하면 런타임에서 계산합니다.',
        items: [
          {
            title: '집계와 그룹화',
            body: '‘요금제별 MRR’은 데이터셋의 합계를 한 차원으로 나눈 것입니다. 합계, 개수, 평균, 세부 구분은 쿼리 엔진이 관계를 따라 계산합니다.',
          },
          {
            title: '시계열',
            body: '월별 갱신 추이, 주별 티켓 수. 어떤 날짜 필드든 시간대를 고려해 일, 주, 월로 묶습니다.',
          },
          {
            title: '퍼널',
            body: '체험에서 유료로, 요청에서 승인, 이행으로. 상태 필드와 프로세스를 따라 단계별 전환율을 봅니다.',
          },
          {
            title: '대시보드',
            body: 'MRR 차트, 활성 구독 수, 해지 표를 원본 레코드 바로 옆의 공유 가능한 대시보드 하나로 묶습니다.',
          },
          {
            title: '의미가 정해진 데이터셋',
            body: '이름이 있는 지표와 차원 덕분에 모든 팀과 모든 AI 답변이 같은 숫자를 계산합니다.',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: '대시보드와 보고서 디자이너',
        title: '클릭으로 만들고 메타데이터로 저장',
        copy:
          '대시보드와 보고서는 오픈소스 ObjectStack Console의 디자이너에서 열립니다. 클릭으로 만든 것도 에이전트가 쓰는 것과 같은 검토 가능한 정의로 저장됩니다.',
        items: [
          {
            title: '대시보드 디자이너',
            body: '격자 캔버스에서 위젯을 클릭하면 제목, 차트 종류, 데이터 연결을 설정하는 창이 열립니다. 10종이 넘는 위젯에서 골라 추가하고, 디자인하는 동안에도 차트에 실제 데이터가 보입니다.',
          },
          {
            title: '보고서 디자이너',
            body: '머리글, 본문, 그룹과 페이지 바닥글로 된 띠 구조입니다. 텍스트, 필드, 차트, 표를 배치하고 미리 보기로 결과를 확인합니다.',
          },
          {
            title: '원본 레코드까지 내려가기',
            body: '드릴다운을 켠 보고서에서는 MRR 숫자를 클릭하면 그 뒤에 있는 구독이 바로 열립니다. 내려가는 동안에도 권한이 적용됩니다.',
          },
          {
            title: '하나의 데이터셋이 모두를 채웁니다',
            body: '디자이너는 위젯을 원시 테이블이 아니라 데이터셋에 연결합니다. 그래서 대시보드, 보고서, AI 답변이 같은 ‘매출’ 정의를 씁니다.',
          },
        ],
      },
      {
        id: 'governed',
        eyebrow: '설계부터 통제',
        title: '보고서도 앱과 같은 권한을 따릅니다',
        copy:
          '분석이 런타임 안에서 실행되므로 권한은 나중에 덧붙인 것이 아니라 실행 경로 자체입니다.',
        items: [
          {
            title: '권한에 맞는 결과',
            body: '지역 관리자의 대시보드는 자기 지역의 행만 집계합니다. 가려진 필드는 차트나 내보내기로 새지 않습니다.',
          },
          {
            title: 'AI와 사람에게 같은 규칙',
            body: 'AI의 답변도 모든 대시보드와 같은 권한 안에서 나옵니다. 채팅 답변이 화면보다 더 많은 것을 보여 주지 않습니다.',
          },
          {
            title: '내보내기로 인한 어긋남 없음',
            body: '보고서는 오래된 복사본이 아니라 실시간 객체를 읽습니다. 회의에서 보는 숫자가 곧 시스템의 숫자입니다.',
          },
        ],
      },
    ],
    table: {
      columns: ['업무상 필요', 'AI가 쓰는 것', '런타임이 제공하는 것'],
      rows: [
        ['요금제별, 월별 MRR', '지표와 차원이 있는 데이터셋', '컴파일된 쿼리, 차트, 캐시'],
        ['운영 대시보드에 새 KPI 카드', '없음. 디자이너에서 클릭으로 만듭니다', '위젯 설정, 실제 데이터, 메타데이터로 저장'],
        ['단계별 영업 전환율', '단계 필드에 대한 요약 보고서', '단계 간 계산과 추세'],
        ['AI에게 “3분기 마감은 어땠어?”라고 묻기', '새로 쓸 것 없음. 데이터셋으로 충분합니다', '같은 기준의 숫자를 채팅으로'],
      ],
    },
    checklistTitle: '분석 검토에서 확인할 것',
    checklist: [
      '핵심 지표는 차트마다가 아니라 데이터셋에서 한 번 정의한다.',
      '대시보드는 행과 필드 권한을 물려받는다.',
      '시계열은 일관된 시간대와 달력을 쓴다.',
      'AI 답변은 보고서와 같은 정의에 근거한다.',
      '통제가 느슨한 복사본으로 데이터를 내보내는 과정이 없다.',
    ],
    faqs: [
      {
        question: '지금 쓰는 BI 도구를 대신하나요?',
        answer:
          '업무 객체의 운영 보고서라면 별도 스택이 필요 없습니다. 대시보드, 퍼널, 시계열이 플랫폼 안에서 돌아갑니다. 여러 시스템을 아우르는 데이터 웨어하우스와는 함께 쓸 수 있으며, 페더레이션과 API로 객체를 쉽게 가져다 쓸 수 있습니다.',
      },
      {
        question: '어디까지 오픈소스이고, ObjectOS는 무엇을 더하나요?',
        answer:
          '집계, 시계열, 퍼널, 데이터셋, 드릴다운, 대시보드와 보고서 디자이너는 Apache-2.0 오픈소스 ObjectStack 런타임에 포함되며, 플랫폼의 다른 부분과 똑같이 권한이 적용됩니다. ObjectOS는 데이터에 질문하는 어시스턴트를 더합니다. 채팅 질문에 같은 데이터셋으로, 질문한 사람의 권한 안에서 답하며, Enterprise에서는 질의 감사와 가드레일이 추가됩니다. 개방형 런타임에서는 자체 모델과 아무 MCP 클라이언트로 같은 질문을 할 수 있습니다.',
      },
    ],
  } satisfies MarketingPage;

export default page;
