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
  navLabel: '문의하기',
  title: 'ObjectOS 문의: 영업, 지원, 보안',
  description:
    'ObjectOS를 만드는 ObjectStack AI의 연락처입니다. 영업과 데모, 지원과 결제, 보안 신고, 개인정보 요청, 법적 통지.',
  eyebrow: '문의하기',
  heroTitle: '요청을 처리하는 팀에 바로 보내세요.',
  lead: '아래 주소는 각각 해당 요청을 맡은 담당자에게 전달됩니다. 용건에 맞는 주소를 고르세요.',
  groups: [
    {
      id: 'sales',
      title: '영업과 데모',
      body: 'ObjectOS Enterprise 라이선스, 대량 구매 가격, 팀을 위한 데모에 대해 문의하세요.',
      email: SALES_CONTACT,
    },
    {
      id: 'support',
      title: '지원',
      body: '계정, 결제, 환불, 해지에 관한 질문. 주문 번호가 있으면 함께 적어 주세요.',
      email: SUPPORT_CONTACT,
    },
    {
      id: 'security',
      title: '보안 신고',
      body: 'ObjectOS나 이 사이트에서 의심되는 취약점을 공개 정책에 따라 알려 주세요.',
      email: SECURITY_CONTACT,
      links: [
        { label: '공개 정책', href: '/ko/security/#disclosure' },
        { label: 'security.txt', href: '/.well-known/security.txt' },
      ],
    },
    {
      id: 'privacy',
      title: '개인정보',
      body: '개인정보 관련 질문, 개인 데이터에 관한 요청, 데이터 처리 부속 계약.',
      email: PRIVACY_CONTACT,
    },
    {
      id: 'legal',
      title: '법무',
      body: '법적 통지와 이용 약관에 관한 질문.',
      email: LEGAL_CONTACT,
    },
  ],
  company: {
    title: '회사와 우편 주소',
    nameLabel: '회사',
    addressLabel: '우편 주소',
  },
} satisfies ContactPage;

export default page;
