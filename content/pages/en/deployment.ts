import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'deployment',
  navLabel: 'Deployment & operations',
  title: 'Deployment: in our cloud, or in your own data center',
  description:
    'Use ObjectOS Cloud and skip the servers, or install the whole system on your own servers, even with no internet access, and choose the AI model. Every upgrade starts with a backup you can go back to.',
  heroTitle: 'In our cloud, or in your own data center',
  lead: 'Don’t want to run servers? Use ObjectOS Cloud. Data can’t leave the company? Install the whole system on your own servers, and choose the AI model it uses.',
  hero: [{ image: 'deployment-en/home', alt: 'The ObjectOS home page after a sales manager signs in: apps, items awaiting approval and notifications', caption: 'The same home page, in ObjectOS Cloud or on your own servers' }],
  concerns: {
    title: 'Three things IT hates to hear',
    items: [
      { title: '“Your data has to live with us”', body: 'With contracts, customers and prices on someone else’s server, legal will not approve it.' },
      { title: '“Once you upgrade, you can’t go back”', body: 'You find the problem on upgrade night. The business is down, and there is no way back.' },
      { title: '“It needs internet access”', body: 'Production is cut off from the internet for a reason. No one wants to approve an exception.' },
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
    gate: { title: 'ObjectOS', body: 'The same apps, permissions and way of working, wherever it runs' },
    to: [
      { title: 'ObjectOS Cloud', body: 'We run and upgrade it. Sign up and start' },
      { title: 'Your servers or private cloud', body: 'Data, files and keys stay with you' },
      { title: 'A site with no internet', body: 'Install, upgrade and check the license offline' },
    ],
  },
  steps: [
    {
      title: 'Data, files and keys stay with you',
      body: 'A private deployment moves everything, not just part of it. Everything the system needs to run is on your own servers. You can inspect it, back it up or destroy it.',
      points: {
        items: [
          { title: 'Business data', body: 'In your PostgreSQL: the one we include, or one you already run' },
          { title: 'Uploaded files', body: 'On your server’s disk' },
          { title: 'Encryption keys', body: 'They protect the passwords and credentials stored in the system. Created on your server during setup. We never see them' },
          { title: 'What AI receives', body: 'Goes only to the model you choose. If the model is on your network, so is the content' },
        ],
      },
    },
    {
      title: 'You choose the AI model',
      body: 'Use a public model service, or enter the address of a model you run inside the company, as long as it offers an OpenAI-compatible API. To change models, you change this one page. Apps and permissions stay as they are.',
      note: 'Choosing the model is part of ObjectOS Enterprise on your own servers. In ObjectOS Cloud, we provide the model',
      shots: [
        { image: 'deployment-en/providers', phone: 'whole', alt: 'AI model settings: a list of model providers with a switch for each', caption: 'Public model services: switch one on' },
        { image: 'deployment-en/own-model', phone: 'whole', alt: 'AI model settings: the name and internal address of a self-hosted model', caption: 'Your own model: enter its name and address' },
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
          { title: 'Carry it in', body: 'Move it in by the method your rules allow' },
          { title: 'Verify', body: 'Every file is checked first. If one is missing or altered, setup stops' },
          { title: 'Install', body: 'One command. The license file is checked locally, with no connection to us' },
        ],
      },
    },
    {
      title: 'Every upgrade starts with a backup',
      body: 'Check first, back up automatically, then compare the row count of every table after the upgrade. If something is wrong, use that backup to return to the version you had.',
      note: 'Done by the ObjectOS Enterprise setup tool, for Docker installs. On Kubernetes, and for major versions, follow the upgrade guide step by step',
      points: {
        ordered: true,
        items: [
          { title: 'Check, change nothing', body: 'It compares the two versions, and warns you early about missing settings or a license that does not match' },
          { title: 'Back up', body: 'Database, files and keys are saved together. The system pauses briefly while this runs' },
          { title: 'Upgrade and compare', body: 'It compares every table with the backup and tells you how many changed' },
          { title: 'Go back if you need to', body: 'Return to the earlier version and its data. Anything entered since the upgrade is lost, so decide early' },
        ],
      },
    },
    {
      title: 'See how the system is being used',
      body: 'Activity by person, the split between new records, updates and sign-ins, and how often settings changed, all on one page. No need to log in to a server and read log files.',
      shots: [{ image: 'deployment-en/overview', phone: 'whole', alt: 'System overview: configuration changes, activity by user, and activity by type of action' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: 'Watch the Enterprise video',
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
      answer: 'Enterprise runs on one node today and recovers from backup if it fails. If you need high availability across several nodes, tell us when you book a demo, and we will tell you what is possible now.',
    },
    {
      question: 'On a private deployment, do you see what we ask AI?',
      answer: 'No. Your question, and the data AI looks up to answer it, go only to the model you set. With a public model service, that provider receives them. With a model on your network, they stay on your network.',
    },
    {
      question: 'Can the open-source edition run on our own servers too?',
      answer: 'Yes, and it is free. The built-in AI, the AI audit log and the offline setup tool are in Enterprise.',
    },
  ],
  closing: {
    title: 'Send us your data center requirements',
    body: 'Whether it can be installed, how, and which points we can’t meet: we answer them one by one in the demo.',
    secondary: { label: 'For your security review', href: '/en/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
