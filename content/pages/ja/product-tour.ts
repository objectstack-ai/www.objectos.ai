import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.ja;

const page = {
    slug: 'product-tour',
    navLabel: 'プロダクトツアー',
    title: 'ObjectOS プロダクトツアー：要望から、統制の効いたアプリまで',
    description:
      'ObjectOS で、業務の要望から ObjectStack アプリを本番まで運ぶ流れをご覧ください。型付きのメタデータ、人による差分の確認、統制の効いた運用。',
    eyebrow: 'プロダクトツアー',
    heroTitle: 'ひとつの要望から、統制の効いたアプリケーションへ。',
    lead: `${p.t2} ${p.t4}`,
    primary: { label: 'エージェントから始める', href: '/ja/agent-developer/' },
    secondary: { label: '信頼のしくみを見る', href: '/ja/trust-center/' },
    metrics: [
      { value: '4 つの関門', label: '型付け、検証、レビュー、統制。エージェントと利用者の間に立ちます' },
      { value: '定義はひとつ', label: 'データベース、REST API、クライアント SDK、画面、MCP ツールは、すべてそこから生まれます' },
      { value: '全体を把握', label: 'AI が丸ごと把握できる小ささ。同梱の CRM は端から端まで読み込めます' },
    ],
    artifact: {
      eyebrow: 'レビューするもの',
      title: '確認するのは、この差分です。',
      body:
        '生成されたコード一式を人に点検させる代わりに、ObjectStack はエージェントに、変更してよいオープンな型付きの定義を渡します。オブジェクト、項目、ビュー、権限、ワークフロー、アクション、API、ツールです。',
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
        eyebrow: 'しくみ',
        title: '統制の効いた開発の流れ',
        copy:
          'この流れは、大事な 2 人の読み手のために設計しました。システムを書く AI と、それを理解して承認する人です。',
        items: [
          {
            title: '1. 業務の変更を伝える',
            body: '実際の業務の要望から始めます。ケースの受付、承認の流れ、購買、顧客ポータルなど、すでに担当者とルールがあるものです。',
            meta: '人の意図',
          },
          {
            title: '2. エージェントがメタデータを書く',
            body: 'コーディングエージェントは、公開された Zod スキーマに従う Strict TypeScript の ObjectStack 定義を編集します。コントローラー、画面、マイグレーション、API、権限のつなぎを手で生成することはありません。',
            meta: 'AI が書く',
          },
          {
            title: '3. 担当者が承認する',
            body: '検証を通ったら、担当者が小さな差分を確認します。項目名、リレーション、権限、状態の移り変わり、ワークフローのルール、ツールの公開範囲です。',
            meta: '人が確認',
          },
          {
            title: '4. ランタイムが画面や機能を用意する',
            body: 'ObjectStack ランタイムが、テーブル、ビュー、フォーム、ObjectQL、API、監査証跡、MCP ツール、管理画面を導き出します。できたアプリは ObjectOS が本番で動かします。',
            meta: 'ランタイム層',
          },
          {
            title: '5. エージェントはルールの中で動く',
            body: 'AI は、ID、レコードのルール、項目のルール、承認、監査ログをそのまま引き継ぐツールを通して、検索や操作を行います。',
            meta: '統制された AI',
          },
        ],
      },
      {
        id: 'connect',
        eyebrow: '既存システム',
        title: '基幹システムの横にオブジェクト層を加える。初期設定は読み取り専用',
        copy:
          `企業ソフトウェアの価値の多くは、すでにデータベース、ERP、CRM、チケット管理、ファイル、独自システムの中に閉じ込められています。ObjectStack は、いま動いているデータベースを外部データソースとしてつなぎ、エージェントに明確なオブジェクトモデルを渡せます。初期設定は読み取り専用で、まだ初期段階の機能です。行を書き込むのは、これまでどおり元のシステムです。そのモデルの上に作ったアプリを動かし、運用するのが ObjectOS（${p.descriptor}）です。`,
        items: [
          {
            title: 'いま動いているデータベースをつなぐ',
            body: 'まずは読み取り専用のデータソース、または読み取り専用のデータベースユーザーで接続します。必要なテーブルだけを、オブジェクト、リレーション、計算項目、アクションとして定義します。書き込みは、モデルを信頼できるようになってから、オブジェクトごとに意図して有効にします。',
          },
          {
            title: '権限をはっきりさせておく',
            body: '各オブジェクトに、誰が読み取り、書き込み、承認、出力、自動化、ツールとしての公開を行えるかを書きます。その権限はレビューでもはっきり見えます。',
          },
          {
            title: 'その上に新しい画面や機能を出す',
            body: '同じ定義から、社内アプリ、ダッシュボード、ポータル、ワークフロー、API、レポート、AI エージェント用ツールを動かせます。',
          },
        ],
      },
    ],
    table: {
      columns: ['層', 'AI が書くもの', 'ObjectStack ランタイムが導き出すもの'],
      rows: [
        ['データモデル', 'オブジェクト、項目、リレーション、検証ルール', 'テーブル、マイグレーション、ObjectQL、自動生成の API'],
        ['画面', 'ビュー、フォーム、ダッシュボード、アクション', '表示される画面、ナビゲーション、状態、アクセス確認'],
        ['ガバナンス', 'ロール、行のルール、項目のルール、承認', '実行時の適用、監査ログ、ユーザー範囲のツール'],
        ['AI が使う部分', 'エージェント用ツール、スキル、プロンプト、アクションの取り決め', 'MCP での公開、権限チェック、実行記録'],
      ],
    },
    checklistTitle: 'レビューする人が答えられるべきこと',
    checklist: [
      'どの業務オブジェクトが変わったか。',
      'どの人、ロール、エージェントの権限が増えたか。',
      '実行前に承認が必要なアクションはどれか。',
      'ランタイムの外に出るデータはあるか。あるならどれか。',
      '変更後、監査ログには何が残るか。',
    ],
    faqs: [
      {
        question: 'ObjectOS はローコード開発ツールですか？',
        answer: `いいえ。ローコードは、たいてい人が画面を組み立てやすくするためのものです。ObjectOS（${p.descriptor}）の考え方は違います。${p.t1}エージェントが定義を書き、人が差分を確認し、ObjectStack ランタイムがメタデータを確認できる形に保ち、すべての呼び出しでルールを守らせます。`,
      },
      {
        question: 'ObjectStack と ObjectOS はどう違いますか？',
        answer: `ObjectStack はオープンソースの基盤です。アプリケーションを、バージョン管理されたオープンな業務オントロジーひとつとして定義し、動かします。中身は、オブジェクトと項目、リレーション、アクション、権限、フロー、エージェントとツールの定義です。ObjectOS（${p.descriptor}）は、アプリ内での AI による作成と質問、チームでの運用、導入先の選択肢、企業向けサポートを加えます。${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
