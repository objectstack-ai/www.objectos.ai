import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'deployment',
  navLabel: 'Deployment & operations',
  title: 'Deployment: in our cloud, or in your own data center',
  description:
    'Use ObjectOS Cloud and skip the servers, or install the whole system on your own, even with no internet. You choose the AI model, and every upgrade starts with a backup you can go back to.',
  heroTitle: 'In our cloud, or in your own data center',
  lead: 'Don’t want to run servers? Use ObjectOS Cloud. Data can’t leave the company? Install the whole system on your own servers, and choose the AI model it uses.',
  hero: [{ image: 'deployment-en/home', alt: 'The ObjectOS home page after a sales manager signs in: apps, items awaiting approval and notifications' }],
  concerns: {
    title: 'Three things IT hates to hear',
    items: [
      { title: '“Your data has to live with us”', body: 'With contracts, customers and prices on someone else’s server, you never get past legal.' },
      { title: '“Once you upgrade, you can’t go back”', body: 'You find the problem on upgrade night. The business is down, and there is no way back.' },
      { title: '“You need to open up the internet”', body: 'Production is cut off from the internet for a reason. No one wants to sign for a hole in it.' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: 'The same system, wherever you put it',
    from: [
      { title: 'Your apps', body: 'Bought or built, they work the same' },
      { title: 'Permissions and approvals', body: 'Set the rules once, and they apply anywhere' },
      { title: 'AI', body: 'Answers and edits within permissions' },
    ],
    gate: { title: 'ObjectOS', body: 'Works the same way, so there is nothing to relearn when you move' },
    to: [
      { title: 'ObjectOS Cloud', body: 'We run and upgrade it. Sign up and start' },
      { title: 'Your servers or private cloud', body: 'Data, files and keys stay with you' },
      { title: 'A site with no internet', body: 'Install, upgrade and check the license offline' },
    ],
  },
  steps: [
    {
      title: 'Data, files and keys stay with you',
      body: 'A private deployment is not half a move. Everything the system needs to run is on your own servers. You can inspect it, back it up or destroy it.',
      points: {
        items: [
          { title: 'Business data', body: 'In your PostgreSQL: the one we include, or one you already run' },
          { title: 'Uploaded files', body: 'On your server’s disk' },
          { title: 'Encryption keys', body: 'Created on your server during setup. We never see them' },
          { title: 'What AI receives', body: 'Goes only to the model you choose. If the model is on your network, so is the content' },
        ],
      },
    },
    {
      title: 'You choose the AI model',
      body: 'Use a public model service, or enter the address of a model you run inside the company. Changing models means changing this one page. Apps and permissions stay as they are.',
      shots: [
        { image: 'deployment-en/providers', phone: 'whole', alt: 'AI model settings: a list of model providers with a switch for each', caption: 'Public model services: switch one on' },
        { image: 'deployment-en/own-model', phone: 'whole', alt: 'AI model settings: the name and internal address of a self-hosted model', caption: 'Your own model: enter its address' },
      ],
    },
    {
      title: 'Install and upgrade with no internet',
      body: 'Prepare one offline package on a computer that is online, and carry it in. After that, upgrades, backups, restores and license checks need no connection.',
      note: 'Part of ObjectOS Enterprise. Offline licenses are arranged by contract',
      points: {
        ordered: true,
        items: [
          { title: 'Pack', body: 'The system, the database and your apps go into one package' },
          { title: 'Carry it in', body: 'Copy it across the way your rules require' },
          { title: 'Verify', body: 'Every file is checked first. If one is missing or altered, setup stops' },
          { title: 'Install', body: 'One command. The license is checked on the spot, with no call home' },
        ],
      },
    },
    {
      title: 'Every upgrade starts with a backup',
      body: 'Check first, back up automatically, then compare every table after the upgrade. If something is wrong, use that backup to return to the version you had.',
      note: 'Done by the ObjectOS Enterprise setup tool',
      points: {
        ordered: true,
        items: [
          { title: 'Check, change nothing', body: 'It compares the two versions, and warns you early about missing settings or a license that does not match' },
          { title: 'Back up', body: 'Database, files and keys are saved together' },
          { title: 'Upgrade and compare', body: 'It compares row counts for every table and lists any that changed' },
          { title: 'Go back if you need to', body: 'Return to the earlier version and its data. Anything entered since the upgrade is lost, so decide early' },
        ],
      },
    },
    {
      title: 'See how the system is doing',
      body: 'Who is using it, who signed in, which settings changed and how much data was touched, all on one page. No logging in to a server to read log files.',
      shots: [{ image: 'deployment-en/overview', alt: 'System overview: configuration changes, activity by user, and activity by type of action' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: 'Watch the Enterprise film',
    title: 'If data can’t leave the building, can you still use AI?',
    body: 'In just over a minute, see Enterprise installed on a company’s own server while people ask AI as usual. Every screen comes from a running system.',
  },
  more: {
    title: 'Fits the rules of your data center',
    items: [
      { title: 'Two ways to install', body: 'Docker on a single Linux server, or Helm if you already run Kubernetes.' },
      { title: 'Sign in with company accounts', body: 'Single sign-on through OIDC and SAML. You can require two-step verification for everyone.' },
      { title: 'If the license ends, your data stays', body: 'Enterprise goes back to the open-source features. The system still opens and your data is still there to use.' },
    ],
  },
  faqs: [
    {
      question: 'Should we start in the cloud or on our own servers?',
      answer: 'To try it without running servers, start in the cloud. If data can’t leave the company or the site has no internet, choose a private deployment. Not sure? Try the cloud first, then decide.',
    },
    {
      question: 'What server does a private deployment need?',
      answer: 'One x86-64 Linux server with Docker is enough to begin. The size depends on how many people use it and how many files you store. We work that out with you in the demo.',
    },
    {
      question: 'Can it run on several servers for high availability?',
      answer: 'Enterprise runs on one node today and relies on backup and restore. If you need high availability across several nodes, tell us first, and we will tell you plainly how far we can go.',
    },
    {
      question: 'On a private deployment, do you see what we ask AI?',
      answer: 'No. Questions go only to the model you set. With a public model service, that provider receives them. With a model on your network, they stay on your network.',
    },
    {
      question: 'Can the open-source edition run on our own servers too?',
      answer: 'Yes, and it is free. The built-in AI, the AI activity log and the offline setup tool are in Enterprise.',
    },
  ],
  closing: {
    title: 'Send us your data center requirements',
    body: 'Whether it can be installed, how, and which points we can’t meet: we answer them one by one in the demo.',
    secondary: { label: 'For your security review', href: '/en/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
