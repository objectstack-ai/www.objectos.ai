import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'automation',
    navLabel: '業務プロセスの自動化',
    title: '業務プロセスの自動化：フロー、トリガー、ジョブ、Webhook',
    description:
      '途中で止めて続きから再開できる多段階フロー、16 種類以上のノードを並べるフローキャンバス、テスト実行と実行履歴、3 種類のトリガー、バックグラウンドジョブ、確実な Webhook 送信。',
    eyebrow: '業務プロセスの自動化',
    heroTitle: 'ひとりでに進み、必要なときは人を待つプロセス。',
    lead:
      '実際の業務をひとつ考えてみます。10 万ドルを超える受注があり、経理の承認が必要で、結果を ERP に渡し、担当者にも知らせたい。これは、分岐、人の判断待ち、外部への呼び出し、通知の組み合わせで、ObjectStack のフローが得意とする形です。途中で状態を失わない多段階の流れを、エージェントがメタデータとして書くことも、チームがキャンバスに描くこともできます。ObjectOS なら、アプリ内の AI Builder が普段の言葉から下書きを作ります。',
    primary: { label: 'フローのドキュメントを読む（英語）', href: 'https://docs.objectos.ai/docs/build/automation/flows' },
    secondary: { label: '承認を見る', href: '/ja/approvals/' },
    metrics: [
      { value: '16+', label: 'キャンバスで使える型付きノード。判断、待機、承認、スクリプト、サブフローなど' },
      { value: '止まっても安心', label: '人を待って止まり、状態を失わずに再開します' },
      { value: '送信箱', label: '消えずに再試行するキューで Webhook を送ります' },
    ],
    artifact: {
      eyebrow: '読んでわかるプロセス',
      title: 'エスカレーションの方針が、そのまま差分になります。',
      body:
        'これは、このまま動く完全なルールです。ケースが SLA を超えたら、優先度を上げ、担当者の受信箱に知らせます。エージェントは読める数行で書き、同じフローがデザイナーでは図として開きます。',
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
        eyebrow: 'プロセスを組み立てる',
        title: '10 万ドルの受注を、フローに沿って追う',
        copy:
          '次のステップは、どれも同じ定義の中の型付きノードです。いつもなら保守できないコードになりがちな部分が、宣言的で確認できる形に保たれます。',
        items: [
          {
            title: '業務の条件で分ける',
            body: '判断ノードが受注を振り分けます。10 万ドル未満はそのまま出荷へ、超えるものは承認へ進みます。条件は実際の項目に対する式で、コードには埋もれません。',
          },
          {
            title: '経理の判断を、状態を保って待つ',
            body: '承認ノードでフローは止まります。承認に 2 週間かかっても、その間の更新や再起動をまたいで状態が残り、ちょうどこのノードから再開します。',
          },
          {
            title: '更新し、知らせ、外部へ渡す',
            body: '承認されると、update_record ノードが状態を変え、notify ノードが担当者の受信箱に知らせ、http_request ノードが受注を ERP に送ります。',
          },
          {
            title: 'うまくいかない場合も決めておく',
            body: 'ERP が応答しない場合も定義の一部です。再試行とエラー時の経路をフローに描くので、失敗したときの動きもほかと同じように確認できます。',
          },
          {
            title: 'プロセスの途中で人が入力する',
            body: '画面フローのノードで、却下の理由や代わりの仕入先などを途中で入力してもらえます。待っているステップは、担当者の一覧に表示されます。',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: 'フローデザイナー',
        title: 'キャンバスに描き、キューで動かし、履歴で調べる',
        copy:
          'どのフローも、オープンソースの ObjectStack Console のデザイナーで開けます。エージェントが書いたものと同じ定義を、業務チームが図として管理できます。',
        items: [
          {
            title: '16 種類以上の型付きノード',
            body: '開始、判断、待機、承認、レコードの作成と更新、http_request、スクリプト、ループ、並列、サブフローのノードをキャンバスに置けます。線の上に落とせば、途中に挿入できます。',
          },
          {
            title: '名前を付けられる分岐',
            body: '線には条件と名前を付けられます（承認、却下、上限超えなど）。つながりのおかしい経路は、動かす前に検証がクリックできる印で知らせます。',
          },
          {
            title: '公開前に試す',
            body: 'キャンバスの上でフローを 1 歩ずつ進めます。通ったノードと線が光るので、データに触れずに、レコードがたどる道を確かめられます。',
          },
          {
            title: 'テスト実行と実行履歴',
            body: '型付きの入力でテストを動かし、実行一覧で状態、所要時間、出力を確認します。どの実行も開けば、各ステップが何をしたかがわかります。',
          },
          {
            title: '次の実行時刻がわかる予約',
            body: 'Cron 式を入力すると、次の 5 回の実行時刻が表示されます。「毎月最後の金曜日」が正しいか、ジョブが動く前に確かめられます。',
          },
        ],
      },
      {
        id: 'run',
        eyebrow: '始める、予約する、つなぐ',
        title: 'プロセスの始め方と、社外への渡し方',
        copy:
          'トリガー、予約、送信はランタイムのサービスです。プロセスごとに基盤を用意する必要はありません。',
        items: [
          {
            title: 'レコード変更トリガー',
            body: '作成、更新、削除に条件付きで反応します。値引きが 15% を超えたとき、ケースが再び開かれたとき、商談の段階が変わったときなど。',
          },
          {
            title: '予約実行',
            body: '繰り返しの仕事を、Cron や一定間隔で動かします。夜間の集計、更新時期のお知らせ、SLA の見回りなど。',
          },
          {
            title: 'API トリガー',
            body: '外部システムや AI のツール呼び出しからフローを始めます。入力は定義に照らして検証されます。',
          },
          {
            title: 'バックグラウンドジョブとキュー',
            body: '時間のかかる処理は、再試行付きの消えないキューに移します。画面の応答は速いまま、処理は確実に進みます。',
          },
          {
            title: 'Webhook の送信',
            body: '外部への呼び出しは、再試行と送信記録のある送信箱を通ります。連携先への通知が、気づかないうちに消えることはなくなります。',
          },
        ],
      },
    ],
    table: {
      columns: ['業務上のニーズ', 'AI が書くもの', 'ランタイムが用意するもの'],
      rows: [
        ['10 万ドルを超える受注は経理を待つ', '判断ノードと承認ノード', '状態を保つ待機、キュー、ロック、再開'],
        ['期限を過ぎたケースを毎晩上位者へ回す', '条件付きの予約フロー', '実行、再試行、実行履歴'],
        ['承認された受注を ERP に渡す', '承認の後の http_request ノード', '消えない送信箱、再試行、送信記録'],
        ['業務チームが、デプロイなしでフローを調整する', '不要。キャンバスが同じメタデータを編集します', 'デザイナー、検証、シミュレーション'],
      ],
    },
    checklistTitle: '自動化のレビューで確認すること',
    checklist: [
      'どのフローにも担当者がいて、目的が読んでわかる。',
      '承認ステップには SLA があり、超えたときに誰へ回し、何をするかが決まっている。',
      '時間待ちには、見回りの処理か承認の期限を組み合わせてある。待機ノードは、期限が来ても待ち時間の途中では再開しない。',
      '外部への呼び出しは、個別の処理ではなく Webhook の送信箱を通る。',
      '失敗したときの経路が、フローにはっきり描かれている。',
      'フローの変更は、承認の記録が付いた差分として届く。',
    ],
    faqs: [
      {
        question: 'デプロイや再起動のとき、実行中のフローはどうなりますか？',
        answer:
          'フローの状態は残ります。人や時刻を待っているプロセスは、止まったところから再開します。再起動やデプロイで、仕事が消えたり重複したりすることはありません。',
      },
      {
        question: 'どこまでがオープンソースで、ObjectOS は何を加えますか？',
        answer:
          'フロー、3 種類のトリガー、バックグラウンドのキュー、Webhook の送信、フローキャンバス（ノード、検証、シミュレーション、実行履歴、予約のプレビュー）は、Apache-2.0 のオープンソース ObjectStack Console に含まれます。ObjectOS は、普段の言葉からフローとアクションの下書きを作り、メタデータの変更をすべて人の承認待ちにするアプリ内の AI Builder を加えます。Enterprise ではさらに、操作の監査、ガードレール、権限の範囲設定といった AI ガバナンスが加わります。',
      },
    ],
  } satisfies MarketingPage;

export default page;
