import type { ContactPage } from '../../../src/content-pages/types';
import {
  LEGAL_CONTACT,
  PRIVACY_CONTACT,
  SALES_CONTACT,
  SECURITY_CONTACT,
  SUPPORT_CONTACT,
} from '../../../src/lib/contact';

const page = {
  kind: 'contact',
  slug: 'contact',
  navLabel: 'お問い合わせ',
  title: 'ObjectOS へのお問い合わせ：営業、サポート、セキュリティ',
  description:
    'ObjectOS を提供する ObjectStack AI の連絡先です。営業とデモ、サポートと請求、脆弱性の報告、プライバシーに関する依頼、法的な通知。',
  eyebrow: 'お問い合わせ',
  heroTitle: 'ご用件に合った担当へ、直接お送りください。',
  lead: '下のアドレスは、それぞれの用件の担当者に届きます。ご用件に合うものをお選びください。',
  groups: [
    {
      id: 'sales',
      title: '営業とデモ',
      body: 'ObjectOS Enterprise のライセンス、数量割引、チーム向けのデモについて。',
      email: SALES_CONTACT,
    },
    {
      id: 'support',
      title: 'サポート',
      body: 'アカウント、請求、返金、解約について。注文番号があればお書き添えください。',
      email: SUPPORT_CONTACT,
    },
    {
      id: 'security',
      title: '脆弱性の報告',
      body: 'ObjectOS またはこのサイトの脆弱性と思われるものを、開示方針に沿ってお知らせください。',
      email: SECURITY_CONTACT,
      links: [
        { label: '開示方針', href: '/ja/security/#disclosure' },
        { label: 'security.txt', href: '/.well-known/security.txt' },
      ],
    },
    {
      id: 'privacy',
      title: 'プライバシー',
      body: 'プライバシーに関する質問、個人データに関する依頼、データ処理契約について。',
      email: PRIVACY_CONTACT,
    },
    {
      id: 'legal',
      title: '法務',
      body: '法的な通知と、利用規約に関する質問。',
      email: LEGAL_CONTACT,
    },
  ],
  company: {
    title: '会社と郵送先',
    nameLabel: '会社名',
    addressLabel: '郵送先',
  },
} satisfies ContactPage;

export default page;
