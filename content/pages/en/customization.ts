import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'customization',
  navLabel: 'Customization & upgrades',
  title: 'Customization that survives upgrades',
  description:
    'Add fields, change lists and edit approvals without code. Your changes are kept apart from the app, so they are still there after an upgrade. See what was changed, and restore the original at any time.',
  heroTitle: 'Make it yours, and keep it through upgrades',
  lead: 'An app you buy never fits perfectly. Add a field, change a list, edit an approval, right in the product. Your changes are kept separately, so they are still there when the app is upgraded.',
  hero: [
    {
      image: 'customization-en/list',
      phone: 'right',
      alt: 'Account list: the last column, Delivery zone, was added by the company',
      caption: 'The account list came with the app. The last column, Delivery zone, was added by the company',
    },
  ],
  concerns: {
    title: 'You bought an app. Do you change it?',
    items: [
      { title: 'Leave it, and people avoid it', body: 'One field missing, one approval too many, and everyone goes back to spreadsheets.' },
      { title: 'Change it, and you fear upgrades', body: 'Your changes are mixed into the original code, and an upgrade wipes them out. So you stay on an old version for years.' },
      { title: 'Nobody knows what was changed', body: 'After a few handovers, no one can say what came with the app and what was added. So no one dares touch it.' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: 'The app is one thing, your changes another',
    from: [
      { title: 'The app you bought', body: 'Updated by its vendor, kept as shipped' },
      { title: 'Your changes', body: 'Stored separately, and yours' },
    ],
    gate: { title: 'Combined when the app runs', body: 'Your team sees the app with your changes applied' },
    to: [
      { title: 'The app is upgraded', body: 'The app is replaced, your changes stay' },
      { title: 'You want the original', body: 'Remove a change and the original is there' },
      { title: 'You move to another ObjectOS system', body: 'Export your changes and take them along' },
    ],
  },
  steps: [
    {
      title: 'Missing a field? Add it',
      body: 'Give it a name, pick a type, click Create. The new field works in lists, filters and exports, the same as the ones that came with the app.',
      shots: [{ image: 'customization-en/field', alt: 'Adding a field to accounts: the label is Delivery zone and the type is Text' }],
    },
    {
      title: 'Decide who approves',
      body: 'An approval is a diagram you can see. Change the approver, add a step or change the route, right on the diagram. Save, and the new version applies.',
      shots: [{ image: 'customization-en/flow', alt: 'The large deal approval as a diagram, with the approver of the Sales Manager Review step open on the right' }],
    },
    {
      title: 'See what was changed at a glance',
      body: 'The list marks what came with the app, what was modified and when. Someone new can take over without guessing.',
      shots: [{ image: 'customization-en/changed', phone: 'right', alt: 'Dashboard list: one marked Modified with a date, the others marked System-shipped' }],
    },
    {
      title: 'Changed your mind? Restore the original',
      body: 'Each change remembers which version it was made on. One click brings back the original, and your other changes stay as they are.',
      shots: [{ image: 'customization-en/restore', phone: 'whole', alt: 'The large deal approval is marked Overrides HotCRM, taken from HotCRM 7.1.0, with a button to restore the package original', caption: 'The Large Deal Approval after a change: open the mark to restore it' }],
    },
    {
      title: 'For apps you build: you and AI can both make changes',
      body: 'Developers keep AI working on the code while the business team changes lists and reports on screen. Nobody waits. Changes in different places are merged. If both changed the same place, both versions are kept and a person decides.',
      note: 'Tables, lists, reports, dashboards, pages, flows, menus, permissions and translations sync both ways. Scheduled jobs and connections to other systems are kept separately. From platform version 19.1.',
      shots: [
        { image: 'customization-en/rename', phone: 'right', caption: 'On screen: “Equipment” is renamed “Machine”', alt: 'Editing a field of the repair ticket in Studio: its label changes from Equipment to Machine' },
        { image: 'customization-en/merged', phone: 'whole', caption: 'Merged in the code: the name changed on screen, and the “Cost” field added in code', alt: 'The merged code: the lines for Machine and Cost are both highlighted in green' },
      ],
    },
    {
      title: 'See what an upgrade will touch',
      body: 'When a new version is out, you can list what it changes before you install it. If it changes the type of a field, or seems to rename one, it goes ahead only after you confirm. Fields the new version drops are listed, and their data is not deleted.',
      points: {
        items: [
          { title: 'Version', body: 'The one you have, and the one you would move to' },
          { title: 'Existing data', body: 'Which fields change, and how many records that affects' },
          { title: 'Your changes', body: 'Which of your changes would cover something new, so you can review them' },
          { title: 'Data that came with the app', body: 'How many of those records you have edited, and would be set back' },
        ],
      },
    },
  ],
  film: {
    slug: 'add-field',
    heroLabel: 'Watch a field being added',
    title: 'One new field, in about half a minute',
    body: 'Your boss wants competitor prices recorded on every deal. Watch an administrator add the field, without a line of code.',
  },
  more: {
    title: 'Many changes, still under control',
    items: [
      { title: 'Try it in a test system first', body: 'Export changes from one system and install them in another. Get them right in test, then move them to production.' },
      { title: 'Developers can take over', body: 'What you change by clicking and what developers write use the same format, so developers can continue from where you stopped.' },
      { title: 'You are not locked in', body: 'The core of the platform is open source, and you can export your apps and changes in full.' },
    ],
  },
  faqs: [
    {
      question: 'Are my changes really still there after an upgrade?',
      answer: 'Yes. An upgrade replaces the app itself. Your changes are stored elsewhere and are not overwritten. If the new version changed the same thing, yours stays in use, and the list you see before upgrading points it out.',
    },
    { question: 'Could a wrong change bring the system down?', answer: 'The system checks before it saves, so a mistake such as a reference to a field that does not exist is not accepted. If you don’t like a change, restore the original.' },
    { question: 'Who can make changes?', answer: 'Administrators, or people you authorize. Everyone else can adjust their own list views, but not the app.' },
    { question: 'Do we need developers?', answer: 'Not for fields, lists, approvals or reports. Bring one in to connect another system or for special calculations.' },
    { question: 'Does this apply to apps we build ourselves?', answer: 'An app you build is already yours, so you change it directly.' },
  ],
  closing: {
    title: 'Bring the one thing you most want changed',
    body: 'We change it in front of you in the demo, and explain what happens to that change when the app is upgraded.',
    secondary: { label: 'Browse app templates', href: '/en/templates/' },
  },
} satisfies CapabilityPage;

export default page;
