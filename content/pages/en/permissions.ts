import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'permissions',
  navLabel: 'Governance & security',
  title: 'Governance & security: one set of permissions for people and AI',
  description:
    'Decide once who can see what and who can change what. People and AI follow the same permissions, important decisions wait for approval, every change is logged, and deleted records can be restored.',
  heroTitle: 'People and AI follow the same rules',
  lead: 'You decide once who can see what and who can change what. Whether someone opens a page or asks AI to look it up, the same permissions apply, and what they do is on record.',
  question: 'Two people ask AI the same question: how are open deals split by stage?',
  hero: [
    {
      image: 'permissions-en/ask-manager',
      alt: 'AI answers the sales manager: open deals total 2,017,500 across 10 opportunities',
      captionTitle: '10 deals, 2,017,500',
      caption: 'Marta Quinn, sales manager, runs the whole team',
    },
    {
      image: 'permissions-en/ask-rep',
      alt: 'AI answers the sales rep: 226,500 across 3 open deals',
      captionTitle: '3 deals, 226,500',
      caption: 'Emil Roth, sales rep, covers Europe only',
    },
  ],
  concerns: {
    title: 'Before AI joins the company, three things to settle',
    items: [
      { title: 'Will it see what it shouldn’t?', body: 'Giving AI one account that can read everything is the easy way, and the dangerous one. Anyone who asks gets the whole company’s numbers.' },
      { title: 'Can you tell who did it?', body: 'A number changed. Was it a colleague, or AI acting for someone? When? You need a record, not a guess.' },
      { title: 'Who signs off?', body: 'A large discount or a contract change should not go through just because AI is quick.' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: 'Every request goes through the same gate',
    from: [
      { title: 'Your people', body: 'Open pages, read reports, export data' },
      { title: 'The built-in AI', body: 'Answers questions from your people' },
      { title: 'Your own AI and other systems', body: 'Connect as a named person' },
    ],
    gate: { title: 'One set of permissions', body: 'Which tables open, which records and fields show, and what can be changed' },
    to: [
      { title: 'Allowed', body: 'Returns only what this person may see' },
      { title: 'Needs approval', body: 'Goes to the person in charge and waits' },
      { title: 'Not allowed', body: 'Refused right away' },
    ],
    foot: 'What was done stays on record',
  },
  steps: [
    {
      id: 'admin',
      title: 'Each person sees only their own records',
      body: 'It is the same list of deals. The manager who runs the team sees 10, the rep who covers Europe sees 3. Even the totals count only what each person may see, so a total never reveals hidden records.',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'The manager’s list of deals: 10 records, 2,017,500 in total', caption: 'Opened by Marta Quinn, sales manager' },
        { image: 'permissions-en/list-rep', alt: 'The rep’s list of deals: 3 records, 226,500 in total', caption: 'Opened by Emil Roth, sales rep' },
      ],
    },
    {
      id: 'ai-safety',
      title: 'See every lookup AI made',
      body: 'Who asked, which table was read, and whether it was allowed or refused. The first row is Priya Raman from customer service, who has no access to deals. Asking through the connection that outside AI uses, she was refused too.',
      note: 'The AI audit log is part of ObjectOS Enterprise',
      shots: [{ image: 'permissions-en/ai-log', alt: 'AI audit log: the first row, a lookup for Priya Raman, is denied by policy; the others are allowed' }],
    },
    {
      title: 'Important decisions wait for a person',
      body: 'When a discount or an amount goes over the limit, the work stops until the person in charge decides. They see what changed, and the decision stays with the record.',
      shots: [{ image: 'permissions-en/awaiting', alt: 'A quote waiting for the sales manager: the discount goes from 0 to 35 percent, with buttons to approve or reject' }],
    },
    {
      title: 'Find out who changed it',
      body: 'Records created, updated, deleted and restored, searchable by person, date and table. No more asking around.',
      shots: [{ image: 'permissions-en/audit', alt: 'Audit log with filters for action, object, person and date' }],
    },
    {
      title: 'Deleted by mistake? Bring it back',
      body: 'Deleted records go to the recycle bin and stay there for 30 days by default, or 7 days on the free Cloud plan. You see who deleted them and when, and restoring one brings back the related records deleted with it.',
      shots: [{ image: 'permissions-en/bin', alt: 'Recycle bin: one deleted lead with a Restore button' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: 'Watch the one-minute video',
    title: 'See how Enterprise keeps AI in line, in just over a minute',
    body: 'A regional lead sees a rep’s deals only while that rep reports to them. Customer service has no access to deals, and a request through the connection that outside AI uses is refused too. Every screen comes from a running system.',
  },
  more: {
    title: 'Fits the way you already manage people',
    items: [
      { title: 'Sign in with company accounts', body: 'On your own servers, the open-source edition and Enterprise support single sign-on through OIDC and SAML, so there is no extra password. You can also require two-step verification for everyone.' },
      { title: 'New hires and departures stay in sync', body: 'Enterprise uses SCIM to sync people from your company directory. When someone leaves, their account is turned off.' },
      { title: 'You choose where it runs', body: 'Use ObjectOS Cloud, or keep the system and the data on your own servers.' },
    ],
  },
  faqs: [
    { question: 'Can AI reveal data a person is not allowed to see?', answer: 'No. AI looks things up with the permissions of the person asking. What they can’t open, it can’t read.' },
    { question: 'We want to use our own AI. Do the rules still apply?', answer: 'Yes. An outside AI connects as a named person, and has no more access than that person does.' },
    { question: 'Do we need developers to set up permissions?', answer: 'No. An administrator checks boxes for each role: which tables open, which fields show, and what can be changed.' },
    {
      question: 'Does it work with our identity provider?',
      answer: 'It supports the open standards OIDC, SAML and SCIM. Tell us which provider you use when you book a demo. We check first, then tell you how it connects.',
    },
    {
      question: 'Do we need Enterprise for this?',
      answer: 'Permissions, approvals, the audit log, the recycle bin and single sign-on are in the free open-source edition. The built-in AI is in ObjectOS Cloud and Enterprise. The AI audit log and SCIM are in Enterprise.',
    },
  ],
  closing: {
    title: 'Bring the permission question that worries you most',
    body: 'In the demo, two people ask the same thing in front of you, and you check what each one gets.',
    secondary: { label: 'For your security review', href: '/en/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
