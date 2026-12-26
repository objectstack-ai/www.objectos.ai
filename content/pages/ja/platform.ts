import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.ja;

const page = {
    slug: 'platform',
    navLabel: 'プラットフォーム',
    title: 'ObjectOS プラットフォーム：AI が書く業務アプリを支える機能',
    description: `${p.descriptor}。オープンで統制の効いた ObjectStack ランタイムの上に、アプリ内の AI 開発と質問、導入、チーム運用をそろえました。`,
    eyebrow: 'プラットフォーム',
    heroTitle: '業務システムに必要なものをすべて。そのまま本番で使えます。',
    lead: `エージェントは、業務を型付きの ObjectStack オントロジーひとつで記述します。オープンな ObjectStack ランタイムが、そこからデータベース、API、権限に応じた画面、自動化された業務プロセス、承認キュー、ダッシュボードを作り出し、すべての呼び出しでルールを守らせます。${p.t4}`,
    primary: { label: 'デモを予約', href: '/ja/contact/' },
    secondary: { label: 'エージェントから始める', href: '/ja/agent-developer/' },
    metrics: [
      { value: '12', label: 'オブジェクトや権限から AI ツール、データソースまで、ランタイムが理解する型付きの部品' },
      { value: '6', label: 'データモデリングから分析までの機能分野' },
      { value: '4 つの関門', label: '型付け、検証、レビュー、統制。エージェントと利用者の間に立ちます' },
    ],
    artifact: {
      eyebrow: 'エージェントが書く型付きメタデータ',
      title: '定義はひとつ。その後ろにアプリケーション全体。',
      body:
        'これは、統制の効いた受注オブジェクトの形です。権限セット、承認フロー、ビュー、AI ツールも、同じくレビューできる形式の ObjectStack 定義として並びます。テーブル、API、画面、キュー、監査は ObjectStack ランタイムが導き出します。',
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
        eyebrow: '機能マップ',
        title: '6 つの機能分野を、オープンで統制の効いたひとつのランタイムで',
        copy:
          '成熟した業務プラットフォームに期待される機能はそのまま。違いは、AI が ObjectStack の定義を書き、組み立てはランタイムが行うことです。',
        items: [
          {
            title: 'データモデリング',
            body: 'オブジェクト、リレーション、検証ルールが、テーブル、マイグレーション、クエリ言語、REST API になります。PostgreSQL、MySQL、SQLite、MongoDB などに対応します。',
            meta: '詳しく見る',
            href: '/ja/data-modeling/',
          },
          {
            title: 'アプリ画面',
            body: 'フォーム、ビュー、ダッシュボードはメタデータからそのまま表示されます。誰もが自分の権限で見られるものだけを見ます。フロントエンドを手作りする必要はありません。',
            meta: '詳しく見る',
            href: '/ja/app-ui/',
          },
          {
            title: '業務プロセスの自動化',
            body: '途中で止まっても続きから再開できるフロー、レコード変更・スケジュール・API による起動、バックグラウンドジョブ、確実な Webhook 送信。',
            meta: '詳しく見る',
            href: '/ja/automation/',
          },
          {
            title: '承認',
            body: 'ユーザー、ロール、チーム、上下関係で承認者を決める多段階承認。期限を過ぎれば上位者へ回り、判断を待つ間はレコードがロックされます。',
            meta: '詳しく見る',
            href: '/ja/approvals/',
          },
          {
            title: '権限とセキュリティ',
            body: 'ロール、行、項目の各レベルでの制御に、レコード共有、テナント分離、改ざんできない監査証跡を備えます。',
            meta: '詳しく見る',
            href: '/ja/permissions/',
          },
          {
            title: '分析とレポート',
            body: '同じオブジェクトの上で、集計、時系列、ファネル、ダッシュボードを使えます。別の BI ツールをつなぐ必要はありません。',
            meta: '詳しく見る',
            href: '/ja/analytics/',
          },
        ],
      },
      {
        id: 'ai-native',
        eyebrow: 'AI のための設計',
        title: '書くのはエージェント、確かめるのは人',
        copy:
          `上で挙げた ObjectStack の機能は、すべてメタデータとして定義されます。だから書き手が AI でも、メタデータ駆動開発が成り立ちます。定義全体を一度に把握でき、差分は読みやすく、ルールは実行時に守られます。ObjectOS には 3 つのエディションがあります（${p.descriptor}）。Cloud には AI への質問機能が最初から入り、AI でのアプリ作成は Team プランから使えます。Enterprise は自社サーバーで動き、質問機能と AI ガバナンスを備え、AI でのアプリ作成はプレビューです。`,
        items: [
          {
            title: 'AI での作成と質問',
            body: '変更したいことを言葉で伝えて差分を確認する。いまの業務データについて質問する。どちらも、サインインしたユーザーの権限の範囲で動きます。質問機能は ObjectOS Cloud と Enterprise で使えます。アプリ作成は Cloud の Team プランに含まれ、Enterprise ではプレビューです。',
            meta: '詳しく見る',
            href: '/ja/ai/',
          },
          {
            title: 'ツールと MCP',
            body: 'オブジェクト、クエリ、アクションが、Claude や Cursor など任意の MCP クライアントから使える、権限チェック付きのツールになります。メタデータで宣言するだけで、つなぎのコードは書きません。',
            meta: '詳しく見る',
            href: '/ja/mcp/',
          },
          {
            title: 'デザイナーとコンソール',
            body: 'オープンソースの Console が実際のアプリを表示し、Studio は同じメタデータを画面上で編集します。オブジェクトデザイナー、フローキャンバス、承認の受信箱、権限マトリクス、監査ビューアーがそろい、AI の下書きを人が仕上げられます。',
          },
          {
            title: 'レビューの流れ',
            body: 'エージェントによる構造の変更は、小さなメタデータの差分になり、人が確認してからマージします。ObjectOS Cloud では、すでにレコードのある稼働中のアプリに AI Builder が変更を加えると下書きのまま待ち、人が公開します。',
            meta: '詳しく見る',
            href: '/ja/product-tour/',
          },
        ],
      },
    ],
    table: {
      columns: ['業務上のニーズ', 'AI が書くもの', 'ObjectStack ランタイムが導き出すもの'],
      rows: [
        ['API 付きの顧客データベース', 'オブジェクト、項目、リレーション', 'テーブル、マイグレーション、クエリ言語、REST エンドポイント'],
        ['チームごとの画面', 'ビュー、フォーム、ダッシュボード', '各ユーザーの権限に従って表示される画面'],
        ['値引きを出す前の承認', '承認ステップを持つフローのルール', '承認キュー、上位者への回付、レコードロック、監査'],
        ['いまのデータから答える AI', 'ツールとアクションの取り決め', 'サインインしたユーザーの範囲に限られ、権限チェックを通る MCP ツール'],
      ],
    },
    faqs: [
      {
        question: 'オープンソースの ObjectStack にはどの機能が含まれますか？',
        answer:
          'このページのランタイム機能（データ、画面、自動化、承認、権限、分析）は、Apache-2.0 のオープンソース ObjectStack に含まれます。プロトコル、カーネル、CLI、本番用ランタイム、Console、MCP サーバーがそろい、開発環境と本番環境で機能の差はありません。AI は自分のものを使います。コーディングエージェントがメタデータをソースファイルとして書き、どの MCP クライアントからもオブジェクトを照会できます。アプリ内の AI Builder と質問機能は、ObjectOS が Cloud と Enterprise で加えるものです。',
      },
      {
        question: '自社のインフラで動かせますか？',
        answer:
          'はい。ObjectOS Community は無料でセルフホストでき、AI は MCP 経由で自分のものをつなぎます。ObjectOS Enterprise はライセンス制のエディションで、アプリ内の AI、AI ガバナンス、企業向けの管理機能を加え、自社のモデルやキーで動き、企業向けサポートが付きます。どちらも VPC、社内サーバー、外部と切り離されたネットワーク（Enterprise ではオフライン用ライセンスが必要）で動き、ローカルモデルと自社の秘密情報管理を使えます。現在は 1 ノードでの構成で、バックアップと復元に対応します。複数レプリカによる高可用性は開発中で、まだ提供していません。',
      },
    ],
  } satisfies MarketingPage;

export default page;
