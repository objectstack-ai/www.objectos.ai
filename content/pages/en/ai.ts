import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'ai',
  navLabel: 'AI Build & Ask',
  title: 'Build apps with AI: describe it, review the draft, publish',
  description:
    'Describe what you need and AI drafts the tables, pages and menu. Nothing goes live until you review it and publish. Your team can then ask AI for a number or a record update, each within their own permissions.',
  heroTitle: 'Say what you need. AI builds it. You publish it.',
  lead: 'Equipment loans, sample tracking, shift schedules: small systems like these no longer wait in line for a developer. Tell AI what you need. It drafts the tables, pages and menu, and you review them, then publish.',
  hero: [
    {
      image: 'ai-en/said',
      alt: 'AI lists what it drafted for equipment loans: two tables, a board and a menu, and notes that nothing is live yet',
      captionTitle: 'AI drafts this',
      caption: 'From one plain paragraph, in under a minute',
    },
    {
      image: 'ai-en/board',
      alt: 'The published equipment loans app: a board with one column for items on loan and one for items returned',
      captionTitle: 'You get this',
      caption: 'The app after publishing: who has what, and when it is due back',
    },
  ],
  concerns: {
    title: 'Why small requests never get done',
    items: [
      { title: 'Developers are busy', body: 'The request is too small, so it always sits behind the big project. By the time its turn comes, people have found a workaround.' },
      { title: 'Spreadsheets get messy', body: 'Everyone keeps a copy. Nobody knows who changed what, or which items never came back.' },
      { title: 'AI-written code is hard to trust', body: 'It writes a program, but who may see the data, who looks after it, and what happens when it breaks? No one can say.' },
    ],
  },
  diagram: {
    kind: 'path',
    title: 'From one paragraph to a working app',
    stops: [
      { title: 'You describe it', body: 'In plain words: what to track, how to see it' },
      { title: 'AI drafts it', body: 'Tables, pages and menu, saved as drafts' },
      { title: 'You review it', body: 'Go through what is new, item by item' },
      { title: 'You publish it', body: 'Publish together: all of it goes live, or none of it' },
      { title: 'Everyone uses it', body: 'Each person sees only what they should' },
    ],
    foot: 'Until a person publishes, nothing goes live',
  },
  steps: [
    {
      title: 'Describe it in plain words',
      body: 'What equipment you have, who borrowed it, when it is due back, how you want to see it. Forgot something? Add a sentence, and AI keeps working on the same draft.',
      shots: [{ image: 'ai-en/need', phone: 'whole', alt: 'The request for equipment loans, typed into the Ask AI box' }],
    },
    {
      title: 'What AI hands over is a draft',
      body: 'It lists every table and page it drafted, and marks whether each one is ready to publish. In the product, a table is called an object. Your team sees none of it yet.',
      shots: [{ image: 'ai-en/drafts', phone: 'whole', alt: 'Drafts saved in this turn: two objects, two views and an app, each marked Will publish' }],
    },
    {
      title: 'Check every change before it goes live',
      body: 'Open the list to see which tables are new, which fields they have, and which parts AI drafted. If something is wrong, ask AI to change it, or change it yourself.',
      shots: [{ image: 'ai-en/review', phone: 'whole', alt: 'Pending changes: the Equipment table is open, showing four new fields and a note that the AI assistant drafted them' }],
    },
    {
      title: 'Publish, and it is ready to use',
      body: 'There is nothing to deploy and no separate accounts to create. The new app sits next to the ones you have, with the same sign-in, permission system and audit log. You decide who gets access.',
      shots: [{ image: 'ai-en/devices', alt: 'Equipment list: five items with asset number, category and whether they can be borrowed' }],
    },
    {
      title: 'AI writes the code, you review and edit on screen',
      body: 'Developers write an app with a tool like Claude Code and send it to a test system. You open it and look. A column has the wrong name, or a field is missing? Change it on screen. The edits are pulled into the code, only the edited lines change, and AI carries on from there.',
      note: 'Tables, lists, reports, dashboards, pages, flows, menus, permissions and translations sync both ways. Scheduled jobs and connections to other systems are kept separately. From platform version 19.1.',
      shots: [
        { image: 'ai-en/edit', phone: 'right', caption: 'On screen: “Issue” is now “Symptom”, and there is a new column, “Engineer”', alt: 'Editing the ticket list in Studio: the first column is now headed Symptom, and an Engineer column was added at the end' },
        { image: 'ai-en/code', phone: 'whole', caption: 'In the code: only the edited lines changed', alt: 'A code diff: the line for Symptom was changed, the line for Engineer was added, and the rest is untouched' },
      ],
    },
    {
      title: 'Need a number? Just ask',
      body: 'No waiting for a report. AI works it out from your system, and tells you the period, the scope and where the number comes from.',
      shots: [{ image: 'ai-en/ask', phone: 'whole', alt: 'AI answers how many deals each rep won over the last 12 months, with the date range and the source' }],
    },
    {
      title: 'AI asks before it changes a record',
      body: 'It shows each field with the old value and the new one. Nothing is saved until you confirm. The built-in AI changes one record at a time, and it never deletes for you.',
      shots: [{ image: 'ai-en/confirm', phone: 'whole', alt: 'A confirmation card for a deal: old and new values for the close date and next steps, with a Confirm button' }],
    },
  ],
  film: {
    slug: 'ai-build-app',
    heroLabel: 'Watch the one-minute video',
    title: 'Watch an app go from nothing to working',
    body: 'It starts with an empty app and ends with a loans board in use. Every screen comes from a running system. Only the waiting is cut.',
  },
  more: {
    title: 'Prefer no AI, or your own AI? Both work',
    items: [
      { title: 'Change it by hand', body: 'Add fields, edit pages and draw flows with a few clicks. No code.' },
      { title: 'Developers keep their own tools', body: 'With the open-source edition you can build with tools like Claude Code. Changes go into your repository and through your usual review.' },
      { title: 'Connect the assistant you already use', body: 'Connect it through MCP, an open standard. It can see and change only what you can.' },
    ],
  },
  faqs: [
    {
      question: 'Can AI break the system we are using?',
      answer: 'It can’t change the live system directly. What it builds is saved as a draft that your team can’t see. It takes effect only after an administrator reviews and publishes it.',
    },
    {
      question: 'Who can build apps with AI?',
      answer:
        'Administrators. On ObjectOS Cloud it is available from the Team plan up. On a private ObjectOS Enterprise deployment, building with AI is a preview for now: it is off by default, and an administrator turns it on.',
    },
    { question: 'Do I need technical skills?', answer: 'You don’t need to code. If you can say what to track and how to see it, that is enough. For links to other systems or very complex rules, bring in a developer.' },
    { question: 'Can I still change what AI built?', answer: 'Yes. Its tables, pages and menus are the same as the ones you make by hand, so you can change them at any time.' },
    {
      question: 'Could AI show someone data they should not see?',
      answer: 'No. AI looks things up with the permissions of the person asking. A record they can’t open is a record it can’t read.',
    },
  ],
  closing: {
    title: 'Bring a small request nobody has time for',
    body: 'We describe it to AI in the demo and watch it draft. Whether to publish is up to you.',
    secondary: { label: 'See pricing', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
