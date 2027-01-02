import type { CapabilityPage } from '../../../src/content-pages/types';
import { SUPPORT_CONTACT } from '../../../src/lib/contact';

// The plans and prices were read on each product's public pricing page on
// 2027-01-02. Before changing a cell, open that page again and update the day
// under the table, in every language. Where to look: zh-Hans/free-enterprise-features.ts.
const page = {
  kind: 'capability',
  slug: 'free-enterprise-features',
  navLabel: 'What’s free',
  title: 'SSO and audit logs for free? ObjectOS and 6 other tools compared',
  description:
    'Single sign-on, audit logs and self-hosting: which plan of each tool first includes them, and what it costs. The free open-source edition of ObjectOS has all three, with no user limit. Every price links its source.',
  heroTitle: 'The company basics, without buying Enterprise',
  lead: 'Sign in with company accounts, see who changed what, run it on your own servers. Many products keep some of these for paid plans. The free open-source edition of ObjectOS has all three, with no user limit.',
  hero: [],
  diagram: {
    kind: 'table',
    title: 'The first plan that includes each',
    columns: ['Product', 'Company sign-in (SSO)', 'Audit log', 'On your own servers'],
    rows: [
      { name: 'ObjectOS', ours: true, cells: [{ free: true, text: 'Free open-source edition' }, { free: true, text: 'Free open-source edition' }, { free: true, text: 'Free open-source edition' }] },
      {
        name: 'NocoBase 3',
        href: 'https://www.nocobase.com/pricing/',
        cells: [
          { free: true, text: 'Free community edition' },
          { text: 'Enterprise, price on request' },
          { free: true, text: 'Free community edition' },
        ],
      },
      {
        name: 'Budibase',
        href: 'https://budibase.com/pricing/',
        cells: [
          { free: true, text: 'Free community edition' },
          { text: 'Enterprise, price on request' },
          { free: true, text: 'Free community edition' },
        ],
      },
      {
        name: 'Twenty',
        href: 'https://twenty.com/pricing',
        cells: [
          { text: 'Self-hosted: $19 per user per month, up to 50 users. Cloud: $39 per user per month' },
          { text: 'Self-hosted: $19 per user per month, up to 50 users. Cloud: $39 per user per month' },
          { free: true, text: 'Free plan' },
        ],
      },
      {
        name: 'Appsmith',
        href: 'https://www.appsmith.com/pricing',
        cells: [
          { text: 'Enterprise, $2,500 per month for 100 users' },
          { text: 'Business, $15 per user per month' },
          { free: true, text: 'Free community edition' },
        ],
      },
      {
        name: 'ToolJet',
        href: 'https://www.tooljet.com/pricing',
        cells: [
          { text: 'Team, $199 per builder per month, cloud or self-hosted' },
          { text: 'Team, same price, entries kept 14 days' },
          { free: true, text: 'Free plan' },
        ],
      },
      {
        name: 'Retool',
        href: 'https://retool.com/pricing',
        cells: [
          { text: 'Enterprise, price on request' },
          { text: 'Business, $50 per builder and $15 per user per month' },
          { text: 'Enterprise, price on request' },
        ],
      },
    ],
    foot:
      'Taken from each product’s public pricing page and checked on January 2, 2027. Each name links to that page. Retool, ToolJet and Twenty prices are per month with annual billing. Company sign-in means connecting your own identity provider through the open standards OIDC or SAML. Sign-in with only Google or GitHub accounts does not count.',
  },
  steps: [
    {
      title: 'People sign in with their company account',
      body: 'An administrator adds your identity provider in Setup, and nobody has one more password to remember.',
      points: {
        items: [
          { title: 'Open standards', body: 'OIDC and SAML 2.0' },
          { title: 'Two-step verification', body: 'You can require it for everyone' },
          { title: 'Password and session rules', body: 'Password strength, lockout after failed attempts, and sign-out when idle' },
        ],
      },
    },
    {
      title: 'Find out who changed what',
      body: 'Records created, updated, deleted and restored, searchable by person, date and table. Each entry keeps the value before and after.',
      shots: [{ image: 'permissions-en/audit', alt: 'Audit log with filters for action, object, person and date' }],
    },
    {
      title: 'Important decisions wait for a person',
      body: 'When a discount or an amount goes over the limit, the work stops until the person in charge decides. Who decided, and when, stays with the record.',
      shots: [{ image: 'permissions-en/awaiting', alt: 'A quote waiting for the sales manager: the discount goes from 0 to 35 percent, with buttons to approve or reject' }],
    },
    {
      title: 'One list, and each person sees their part',
      body: 'Set permissions by role, by record and by field. In the same list of deals, the manager sees 10 and the rep sees only their own 3.',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'The manager’s list of deals: 10 records, 2,017,500 in total', caption: 'Opened by the sales manager' },
        { image: 'permissions-en/list-rep', alt: 'The rep’s list of deals: 3 records, 226,500 in total', caption: 'Opened by the sales rep' },
      ],
    },
  ],
  more: {
    title: 'When Enterprise is worth buying',
    items: [
      { title: 'You want AI built in', body: 'People ask questions and get work done by AI inside the product, and every lookup is logged. With the free edition you connect your own AI, and it follows each person’s permissions too.' },
      { title: 'You have many people to manage', body: 'Enterprise syncs people from your company directory and streams the audit log to Splunk or Datadog.' },
      { title: 'You need someone to call', body: 'Enterprise comes with official support, and response times can be written into the contract. The free edition relies on the community.' },
    ],
  },
  faqs: [
    {
      question: 'Is the free edition really free?',
      answer: 'Yes. The software costs nothing, with no user limit and no license key. It is open source under Apache-2.0. You pay for your own server, and someone on your side installs and upgrades it.',
    },
    {
      question: 'Does the free Cloud plan have all three?',
      answer: 'No. The free Cloud plan is for up to 3 people and we run it. It can’t connect to your own identity provider yet. This page is about the free open-source edition on your own servers.',
    },
    {
      question: 'Are the other free editions no good?',
      answer: 'Not at all. The free editions of NocoBase and Budibase also have no user limit and include company sign-in, and NocoBase’s has approvals and permissions by row and field. Both keep the audit log for Enterprise. List what you must have first, then read each pricing page.',
    },
    {
      question: 'Does it work with our identity provider?',
      answer: 'If it supports OIDC or SAML 2.0, you can try it. Tell us which provider you use when you book a demo. We check first, then tell you how it connects.',
    },
    {
      question: 'What if something in the table has changed?',
      answer: `Products change their plans and prices, and their own pricing page is what counts. If a cell is wrong, write to ${SUPPORT_CONTACT} and we will check it and fix it.`,
    },
  ],
  closing: {
    title: 'Start with the free edition',
    body: 'Want to see it first? Book a demo, and we will show you each of these on a running system.',
    secondary: { label: 'Compare the two editions in full', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
