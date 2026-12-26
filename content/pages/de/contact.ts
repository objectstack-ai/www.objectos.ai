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
  navLabel: 'Kontakt',
  title: 'Kontakt zu ObjectOS: Vertrieb, Support und Sicherheit',
  description:
    'Wen Sie bei ObjectStack AI, dem Unternehmen hinter ObjectOS, anschreiben: Vertrieb und Demos, Support und Abrechnung, Sicherheitsmeldungen, Datenschutzanfragen und rechtliche Mitteilungen.',
  eyebrow: 'Kontakt',
  heroTitle: 'Schreiben Sie direkt dem Team, das Ihr Anliegen bearbeitet.',
  lead: 'Jede Adresse geht an die Menschen, die solche Anliegen bearbeiten. Wählen Sie die passende.',
  groups: [
    {
      id: 'sales',
      title: 'Vertrieb und Demos',
      body: 'Fragen zu Lizenzen für ObjectOS Enterprise, Mengenpreisen oder einer Demo für Ihr Team.',
      email: SALES_CONTACT,
    },
    {
      id: 'support',
      title: 'Support',
      body: 'Fragen zu Konto, Abrechnung, Erstattung oder Kündigung. Geben Sie Ihre Bestellnummer an, falls vorhanden.',
      email: SUPPORT_CONTACT,
    },
    {
      id: 'security',
      title: 'Sicherheitsmeldungen',
      body: 'Melden Sie eine mutmaßliche Schwachstelle in ObjectOS oder auf dieser Website gemäß der Offenlegungsrichtlinie.',
      email: SECURITY_CONTACT,
      links: [
        { label: 'Offenlegungsrichtlinie', href: '/de/security/#disclosure' },
        { label: 'security.txt', href: '/.well-known/security.txt' },
      ],
    },
    {
      id: 'privacy',
      title: 'Datenschutz',
      body: 'Fragen zum Datenschutz, Anfragen zu Ihren personenbezogenen Daten oder ein Auftragsverarbeitungsvertrag.',
      email: PRIVACY_CONTACT,
    },
    {
      id: 'legal',
      title: 'Rechtliches',
      body: 'Rechtliche Mitteilungen und Fragen zu den Nutzungsbedingungen.',
      email: LEGAL_CONTACT,
    },
  ],
  company: {
    title: 'Unternehmen und Postanschrift',
    nameLabel: 'Unternehmen',
    addressLabel: 'Postanschrift',
  },
} satisfies ContactPage;

export default page;
