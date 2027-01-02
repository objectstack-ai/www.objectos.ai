import type { CapabilityPage } from '../../../src/content-pages/types';
import { SUPPORT_CONTACT } from '../../../src/lib/contact';

// The plans and prices were read on each product's public pricing page on
// 2027-01-02. Before changing a cell, open that page again and update the day
// under the table, in every language. Where to look: zh-Hans/free-enterprise-features.ts.
const page = {
  kind: 'capability',
  slug: 'free-enterprise-features',
  navLabel: '無料版でできること',
  title: 'SSO と監査ログは有料？ObjectOS 無料版と 6 製品を比較',
  description:
    'シングルサインオン、監査ログ、自社サーバーでの運用。各製品がどのプランから提供し、いくらかかるかを比べました。ObjectOS の無料オープンソース版は三つとも含み、人数の制限もありません。価格はすべて出典付きです。',
  heroTitle: '会社に必要な基本機能は、Enterprise を買わなくても',
  lead: '会社のアカウントでサインインし、誰が何を変えたかを確かめ、自社のサーバーで動かす。多くの製品は、このうちのいくつかを有料プランに入れています。ObjectOS の無料オープンソース版には三つともあり、人数の制限もありません。',
  hero: [],
  diagram: {
    kind: 'table',
    title: 'どのプランから使えるか',
    columns: ['製品', '会社のアカウントでサインイン', '監査ログ', '自社サーバーで運用'],
    rows: [
      { name: 'ObjectOS', ours: true, cells: [{ free: true, text: '無料オープンソース版' }, { free: true, text: '無料オープンソース版' }, { free: true, text: '無料オープンソース版' }] },
      {
        name: 'NocoBase 3',
        href: 'https://www.nocobase.com/pricing/',
        cells: [
          { free: true, text: '無料コミュニティ版' },
          { text: 'Enterprise、価格は要問い合わせ' },
          { free: true, text: '無料コミュニティ版' },
        ],
      },
      {
        name: 'Budibase',
        href: 'https://budibase.com/pricing/',
        cells: [
          { free: true, text: '無料コミュニティ版' },
          { text: 'Enterprise、価格は要問い合わせ' },
          { free: true, text: '無料コミュニティ版' },
        ],
      },
      {
        name: 'Twenty',
        href: 'https://twenty.com/pricing',
        cells: [
          { text: '自社運用：1 人あたり月額 19 ドル、50 人まで。クラウド：1 人あたり月額 39 ドル' },
          { text: '自社運用：1 人あたり月額 19 ドル、50 人まで。クラウド：1 人あたり月額 39 ドル' },
          { free: true, text: '無料版' },
        ],
      },
      {
        name: 'Appsmith',
        href: 'https://www.appsmith.com/pricing',
        cells: [
          { text: 'Enterprise、100 人で月額 2,500 ドル' },
          { text: 'Business、1 人あたり月額 15 ドル' },
          { free: true, text: '無料コミュニティ版' },
        ],
      },
      {
        name: 'ToolJet',
        href: 'https://www.tooljet.com/pricing',
        cells: [
          { text: 'Team、作成者 1 人あたり月額 199 ドル（クラウドも自社運用も同額）' },
          { text: 'Team、同額、保存は 14 日間' },
          { free: true, text: '無料版' },
        ],
      },
      {
        name: 'Retool',
        href: 'https://retool.com/pricing',
        cells: [
          { text: 'Enterprise、価格は要問い合わせ' },
          { text: 'Business、月額で作成者 1 人あたり 50 ドル、利用者 1 人あたり 15 ドル' },
          { text: 'Enterprise、価格は要問い合わせ' },
        ],
      },
    ],
    foot:
      '各製品が公開している価格ページをもとに、2027 年 1 月 2 日に確認しました。製品名から元のページを開けます。Retool、ToolJet、Twenty は年払いの場合の月額です。「会社のアカウントでサインイン」はシングルサインオン（SSO）のことで、自社の ID 基盤にオープンな標準の OIDC か SAML でつなぐことを指します。Google や GitHub のアカウントでしかサインインできないものは含みません。',
  },
  steps: [
    {
      title: '社員は会社のアカウントでサインイン',
      body: '管理者が設定画面で自社の ID 基盤を登録すれば、覚えるパスワードは増えません。',
      points: {
        items: [
          { title: 'オープンな標準', body: 'OIDC と SAML 2.0 に対応' },
          { title: '2 段階認証', body: '全員に必須にできます' },
          { title: 'パスワードとサインインのルール', body: 'パスワードの強さ、連続で失敗したときのロック、操作がないときの自動サインアウト' },
        ],
      },
    },
    {
      title: '誰が何を変えたかがわかる',
      body: '作成、更新、削除、復元の記録を、人、日付、テーブルで検索できます。変更前と変更後の値も残ります。',
      shots: [{ image: 'permissions-en/audit', alt: '監査ログ：操作、オブジェクト、人、日付で絞り込める（画面は英語）' }],
    },
    {
      title: '大事な判断は、人を待つ',
      body: '値引きや金額が上限を超えると、責任者が判断するまで仕事は止まります。誰がいつ判断したかは、レコードに残ります。',
      shots: [{ image: 'permissions-en/awaiting', alt: '営業マネージャーの判断を待つ見積：値引きが 0 から 35 パーセントに。承認と却下のボタン付き（画面は英語）' }],
    },
    {
      title: '同じ一覧でも、見えるのは自分の分だけ',
      body: '権限は、役割ごと、レコードごと、項目ごとに決められます。同じ商談一覧で、マネージャーには 10 件、担当者には自分の 3 件だけが見えます。',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'マネージャーの商談一覧：10 件、合計 2,017,500（画面は英語）', caption: '営業マネージャーが開いた画面' },
        { image: 'permissions-en/list-rep', alt: '営業担当の商談一覧：3 件、合計 226,500（画面は英語）', caption: '営業担当が開いた画面' },
      ],
    },
  ],
  more: {
    title: 'Enterprise が必要になるのは',
    items: [
      { title: '組み込みの AI を使いたい', body: '社員がシステムの中で AI に質問し、仕事を任せられます。AI が調べた内容はすべて記録されます。無料版には自社の AI をつなげられ、その AI も一人ひとりの権限に従います。' },
      { title: '管理する人数が多い', body: '会社のディレクトリから社員情報を自動で同期し、監査ログを Splunk や Datadog に送れます。' },
      { title: '頼れる窓口がほしい', body: 'Enterprise には公式サポートがあり、応答時間を契約に入れられます。無料版のサポートはコミュニティです。' },
    ],
  },
  faqs: [
    {
      question: '無料版は本当に無料ですか？',
      answer: 'はい。料金も人数の制限もなく、ライセンスキーも要りません。Apache-2.0 ライセンスのオープンソースです。かかるのは自社のサーバーの費用と、導入やアップグレードの手間です。',
    },
    {
      question: 'クラウドの無料プランにも三つともありますか？',
      answer: 'いいえ。クラウドの無料プランは 3 人までで、当社が運用します。今のところ、自社の ID 基盤にはつなげません。このページで紹介しているのは、自社サーバーで動かす無料オープンソース版です。',
    },
    {
      question: 'ほかの製品の無料版はよくないのですか？',
      answer: 'そんなことはありません。NocoBase と Budibase の無料版も人数の制限がなく、会社のアカウントでサインインできます。NocoBase の無料版には、承認と、行や項目ごとの権限もあります。監査ログは両方とも Enterprise です。まず必要なものを書き出してから、各社の価格ページをご覧ください。',
    },
    {
      question: '自社の ID 基盤とつながりますか？',
      answer: 'OIDC か SAML 2.0 に対応していれば、試せます。デモの予約時に、お使いのサービスをお知らせください。確認したうえで、接続の方法をお伝えします。',
    },
    {
      question: '表の内容が変わっていたら？',
      answer: `プランと価格は変わることがあり、正しいのは各社の価格ページです。誤りを見つけたら ${SUPPORT_CONTACT} までお知らせください。確認して直します。`,
    },
  ],
  closing: {
    title: 'まず無料版から',
    body: '先に動くところを見たい方は、デモをご予約ください。ここで紹介した機能を、動いているシステムで一つずつお見せします。',
    secondary: { label: '二つのエディションを詳しく比べる', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
