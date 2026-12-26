import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'automation',
    navLabel: '프로세스 자동화',
    title: '업무 프로세스 자동화: 흐름, 트리거, 작업, 웹훅',
    description:
      '멈췄다 이어지는 다단계 흐름, 16종 이상의 노드를 갖춘 흐름 캔버스, 테스트 실행과 실행 이력, 세 가지 트리거, 백그라운드 작업, 안정적인 웹훅 전송.',
    eyebrow: '프로세스 자동화',
    heroTitle: '스스로 진행되고, 필요할 때는 사람을 기다리는 프로세스.',
    lead:
      '실제 업무 하나를 떠올려 보세요. 10만 달러가 넘는 주문이 들어오고, 재무팀이 승인해야 하고, ERP가 결과를 받아야 하고, 담당자도 알고 싶어 합니다. 분기, 사람을 기다리는 단계, 외부 호출, 알림의 조합이며, ObjectStack 흐름이 바로 이런 형태를 위해 만들어졌습니다. 상태를 잃지 않는 다단계 흐름을 에이전트가 메타데이터로 쓰거나 팀이 캔버스에 그립니다. ObjectOS에서는 앱 안의 AI Builder가 평소 말로 적은 요청에서 초안을 만들어 줍니다.',
    primary: { label: '흐름 문서 읽기(영어)', href: 'https://docs.objectos.ai/docs/build/automation/flows' },
    secondary: { label: '승인 보기', href: '/ko/approvals/' },
    metrics: [
      { value: '16+', label: '캔버스의 타입 있는 노드. 판단, 대기, 승인, 스크립트, 하위 흐름 등' },
      { value: '지속성', label: '사람을 기다리며 멈추고 상태를 잃지 않고 이어집니다' },
      { value: '발신함', label: '사라지지 않고 재시도하는 대기열로 웹훅을 보냅니다' },
    ],
    artifact: {
      eyebrow: '읽을 수 있는 프로세스',
      title: '에스컬레이션 정책이 곧 검토할 변경 내용입니다.',
      body:
        '이것은 그대로 실행되는 완전한 정책입니다. 케이스가 SLA를 넘기면 우선순위를 올리고 담당자의 수신함에 알립니다. 에이전트는 읽기 쉬운 몇 줄로 쓰고, 같은 흐름이 시각적 디자이너에서는 다이어그램으로 열립니다.',
      code: `import { defineFlow } from '@objectstack/spec';

export const EscalateBreachedCases = defineFlow({
  name: 'support_escalate_breached',
  label: 'Escalate SLA Breaches',
  type: 'autolaunched',
  nodes: [
    {
      id: 'start',
      type: 'start',
      label: 'On SLA Breach',
      config: {
        objectName: 'support_case',
        triggerType: 'record-after-update',
        condition: 'sla_breached == true && previous.sla_breached != true',
      },
    },
    {
      id: 'raise',
      type: 'update_record',
      label: 'Raise Priority',
      config: {
        objectName: 'support_case',
        filter: { id: '{record.id}' },
        fields: { priority: 'urgent' },
      },
    },
    {
      id: 'notify',
      type: 'notify',
      label: 'Notify Case Owner',
      config: {
        topic: 'case.sla_breach',
        recipients: ['{record.owner}'],
        channels: ['inbox'],
        severity: 'warning',
        title: 'SLA breached: {record.subject}',
        actionUrl: '/support_case/{record.id}',
      },
    },
    { id: 'end', type: 'end', label: 'End' },
  ],
  edges: [
    { id: 'e1', source: 'start', target: 'raise' },
    { id: 'e2', source: 'raise', target: 'notify' },
    { id: 'e3', source: 'notify', target: 'end' },
  ],
});`,
    },
    sections: [
      {
        id: 'flows',
        eyebrow: '프로세스 만들기',
        title: '10만 달러 주문을 흐름을 따라 살펴보기',
        copy:
          '아래의 각 단계는 같은 정의 안의 타입 있는 노드입니다. 보통은 유지하기 어려운 코드가 되는 부분이 선언적이고 검토 가능한 상태로 남습니다.',
        items: [
          {
            title: '업무 조건에 따라 분기',
            body: '판단 노드가 주문을 나눕니다. 10만 달러 미만은 바로 출고로, 넘으면 승인으로 갑니다. 조건은 숨은 코드가 아니라 실제 필드에 대한 식입니다.',
          },
          {
            title: '재무 승인을 상태를 유지하며 기다리기',
            body: '승인 노드에서 흐름이 멈춥니다. 승인에 2주가 걸려도 배포와 재시작을 거치며 상태가 남아 있고, 정확히 이 노드에서 다시 시작합니다.',
          },
          {
            title: '갱신하고, 알리고, 외부로 보내기',
            body: '승인되면 update_record 노드가 상태를 바꾸고, notify 노드가 담당자에게 알리고, http_request 노드가 주문을 ERP로 보냅니다.',
          },
          {
            title: '실패하는 경우도 정해 두기',
            body: 'ERP가 응답하지 않는 상황도 정의의 일부입니다. 재시도와 오류 경로를 흐름에 그려 두므로, 실패 경로도 다른 부분처럼 검토됩니다.',
          },
          {
            title: '과정 안에 사람을 넣기',
            body: '화면 흐름 노드로 반려 사유나 대체 공급업체 같은 입력을 중간에 받습니다. 기다리는 단계는 담당자의 목록에 보입니다.',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: '흐름 디자이너',
        title: '캔버스에 그리고, 대기열에서 실행하고, 이력으로 살펴보기',
        copy:
          '모든 흐름은 오픈소스 ObjectStack Console의 디자이너에서 열립니다. 에이전트가 쓴 것과 같은 정의를 운영팀이 직접 관리할 수 있는 다이어그램으로 봅니다.',
        items: [
          {
            title: '16종 이상의 타입 있는 노드',
            body: '시작, 판단, 대기, 승인, 레코드 생성·수정, http_request, 스크립트, 반복, 병렬, 하위 흐름 노드를 캔버스에 끌어다 놓습니다. 연결선 위에 놓으면 중간에 끼워 넣어집니다.',
          },
          {
            title: '이름을 붙일 수 있는 분기',
            body: '연결선에는 조건과 이름(승인, 반려, 한도 초과 등)이 붙습니다. 잘못된 경로는 실행하기 전에 검증이 클릭할 수 있는 표시로 알려 줍니다.',
          },
          {
            title: '배포하기 전에 시뮬레이션',
            body: '캔버스에서 흐름을 한 단계씩 밟아 봅니다. 지나간 노드와 연결선이 강조되어, 데이터를 건드리지 않고 레코드가 갈 길을 볼 수 있습니다.',
          },
          {
            title: '테스트 실행과 이력',
            body: '타입 있는 입력으로 테스트를 실행하고, 실행 표에서 상태, 소요 시간, 결과를 봅니다. 어느 실행이든 열면 각 단계가 무엇을 했는지 나옵니다.',
          },
          {
            title: '미리 볼 수 있는 일정',
            body: 'Cron 식을 입력하면 다음 다섯 번의 실행 시각이 보입니다. ‘매월 마지막 금요일’이 맞는지 작업이 돌기 전에 확인합니다.',
          },
        ],
      },
      {
        id: 'run',
        eyebrow: '시작하고, 예약하고, 연결하기',
        title: '프로세스가 시작되고 밖으로 나가는 모든 방법',
        copy:
          '트리거, 일정, 전송은 런타임 서비스입니다. 프로세스마다 인프라를 마련할 필요가 없습니다.',
        items: [
          {
            title: '레코드 변경 트리거',
            body: '생성, 수정, 삭제에 조건을 걸어 반응합니다. 할인이 15%를 넘을 때, 케이스가 다시 열릴 때, 단계가 바뀔 때 등입니다.',
          },
          {
            title: '예약 실행',
            body: '반복 업무를 Cron이나 일정 간격으로 실행합니다. 야간 집계, 갱신 알림, SLA 점검 등입니다.',
          },
          {
            title: 'API 트리거',
            body: '외부 시스템이나 AI 도구 호출로 흐름을 시작합니다. 입력은 정의에 맞는지 검증됩니다.',
          },
          {
            title: '백그라운드 작업과 대기열',
            body: '오래 걸리는 작업은 재시도가 되는 지속 대기열로 옮깁니다. 요청은 빠르고 프로세스는 안정적입니다.',
          },
          {
            title: '웹훅 전송',
            body: '외부 호출은 재시도와 전송 기록이 있는 발신함을 거칩니다. 연동 이벤트가 조용히 사라지는 일이 없어집니다.',
          },
        ],
      },
    ],
    table: {
      columns: ['업무상 필요', 'AI가 쓰는 것', '런타임이 제공하는 것'],
      rows: [
        ['10만 달러가 넘는 주문은 재무 승인을 기다린다', '판단 노드와 승인 노드', '지속되는 대기, 대기열, 잠금, 재개'],
        ['기한이 지난 케이스를 매일 밤 상위자에게 올린다', '조건이 있는 예약 흐름', '실행, 재시도, 실행 이력'],
        ['승인된 주문을 ERP로 보낸다', '승인 뒤의 http_request 노드', '지속되는 발신함, 재시도, 전송 기록'],
        ['운영팀이 배포 없이 흐름을 조정한다', '없음. 캔버스가 같은 메타데이터를 편집합니다', '시각적 디자이너, 검증, 시뮬레이션'],
      ],
    },
    checklistTitle: '자동화 검토에서 확인할 것',
    checklist: [
      '모든 흐름에 담당자가 있고 목적을 읽을 수 있다.',
      '승인 단계에 SLA가 있어, 누구에게 올리고 넘기면 어떻게 되는지 정해져 있다.',
      '시간 대기에는 점검 작업이나 승인 단계를 함께 둔다. 대기 노드는 기한 때문에 일찍 깨어나지 않는다.',
      '외부 호출은 개별 요청이 아니라 웹훅 발신함을 거친다.',
      '실패 경로가 흐름에 분명히 그려져 있다.',
      '흐름 변경은 승인 기록이 남는 변경 내용(diff)으로 들어온다.',
    ],
    faqs: [
      {
        question: '배포하거나 재시작하면 실행 중인 흐름은 어떻게 되나요?',
        answer:
          '흐름의 상태는 유지됩니다. 사람이나 시간을 기다리던 프로세스는 멈춘 바로 그 자리에서 이어집니다. 재시작과 배포로 작업이 사라지거나 중복되지 않습니다.',
      },
      {
        question: '어디까지 오픈소스이고, ObjectOS는 무엇을 더하나요?',
        answer:
          '흐름, 세 가지 트리거, 백그라운드 대기열, 웹훅 전송, 그리고 노드 목록·검증·시뮬레이션·실행 이력·일정 미리 보기를 갖춘 흐름 캔버스는 Apache-2.0 오픈소스 ObjectStack Console에 들어 있습니다. ObjectOS는 평소 말로 적은 요청에서 흐름과 액션 초안을 만들고 모든 메타데이터 변경을 사람의 승인 대기로 두는 앱 안의 AI Builder를 더합니다. Enterprise에는 액션 감사, 가드레일, 권한 범위 지정 등의 AI 거버넌스가 추가됩니다.',
      },
    ],
  } satisfies MarketingPage;

export default page;
