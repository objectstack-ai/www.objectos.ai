import type { CapabilityPage } from '../../../src/content-pages/types';
import { SUPPORT_CONTACT } from '../../../src/lib/contact';

// The plans and prices were read on each product's public pricing page on
// 2027-01-02. Before changing a cell, open that page again and update the day
// under the table, in every language. Where to look: zh-Hans/free-enterprise-features.ts.
const page = {
  kind: 'capability',
  slug: 'free-enterprise-features',
  navLabel: 'Was kostenlos ist',
  title: 'SSO und Audit-Log kostenlos? ObjectOS und 6 andere Produkte im Vergleich',
  description:
    'Single Sign-on, Audit-Log und eigener Server: ab welchem Tarif jedes Produkt sie bietet und was das kostet. Die kostenlose Open-Source-Edition von ObjectOS enthält alle drei, ohne Nutzerlimit. Jeder Preis mit Quelle.',
  heroTitle: 'Die Grundlagen für Unternehmen, auch ohne Enterprise',
  lead: 'Mit Firmenkonten anmelden, sehen, wer was geändert hat, alles auf eigenen Servern betreiben. Viele Produkte heben sich einen Teil davon für bezahlte Tarife auf. Die kostenlose Open-Source-Edition von ObjectOS enthält alle drei, ohne Nutzerlimit.',
  hero: [],
  diagram: {
    kind: 'table',
    title: 'Ab welchem Tarif enthalten',
    columns: ['Produkt', 'Anmeldung mit Firmenkonto (SSO)', 'Audit-Log', 'Auf eigenen Servern'],
    rows: [
      { name: 'ObjectOS', ours: true, cells: [{ free: true, text: 'Kostenlose Open-Source-Edition' }, { free: true, text: 'Kostenlose Open-Source-Edition' }, { free: true, text: 'Kostenlose Open-Source-Edition' }] },
      {
        name: 'NocoBase 3',
        href: 'https://www.nocobase.com/pricing/',
        cells: [
          { free: true, text: 'Kostenlose Community-Edition' },
          { text: 'Enterprise, Preis auf Anfrage' },
          { free: true, text: 'Kostenlose Community-Edition' },
        ],
      },
      {
        name: 'Budibase',
        href: 'https://budibase.com/pricing/',
        cells: [
          { free: true, text: 'Kostenlose Community-Edition' },
          { text: 'Enterprise, Preis auf Anfrage' },
          { free: true, text: 'Kostenlose Community-Edition' },
        ],
      },
      {
        name: 'Twenty',
        href: 'https://twenty.com/pricing',
        cells: [
          { text: 'Selbst betrieben: 19 $ pro Nutzer und Monat, bis 50 Nutzer. Cloud: 39 $ pro Nutzer und Monat' },
          { text: 'Selbst betrieben: 19 $ pro Nutzer und Monat, bis 50 Nutzer. Cloud: 39 $ pro Nutzer und Monat' },
          { free: true, text: 'Kostenlose Version' },
        ],
      },
      {
        name: 'Appsmith',
        href: 'https://www.appsmith.com/pricing',
        cells: [
          { text: 'Enterprise, 2.500 $ im Monat für 100 Nutzer' },
          { text: 'Business, 15 $ pro Nutzer und Monat' },
          { free: true, text: 'Kostenlose Community-Edition' },
        ],
      },
      {
        name: 'ToolJet',
        href: 'https://www.tooljet.com/pricing',
        cells: [
          { text: 'Team, 199 $ pro Ersteller und Monat, in der Cloud und selbst betrieben' },
          { text: 'Team, gleicher Preis, 14 Tage aufbewahrt' },
          { free: true, text: 'Kostenlose Version' },
        ],
      },
      {
        name: 'Retool',
        href: 'https://retool.com/pricing',
        cells: [
          { text: 'Enterprise, Preis auf Anfrage' },
          { text: 'Business, 50 $ pro Ersteller und 15 $ pro Nutzer im Monat' },
          { text: 'Enterprise, Preis auf Anfrage' },
        ],
      },
    ],
    foot:
      'Zusammengestellt aus den öffentlichen Preisseiten, geprüft am 2. Januar 2027. Jeder Produktname führt zur Quelle. Die Preise von Retool, ToolJet und Twenty gelten pro Monat bei jährlicher Zahlung. Anmeldung mit Firmenkonto heißt: Anbindung Ihres eigenen Identitätsanbieters über die offenen Standards OIDC oder SAML. Eine Anmeldung nur mit Google- oder GitHub-Konto zählt nicht.',
  },
  steps: [
    {
      title: 'Anmelden mit dem Firmenkonto',
      body: 'Die Administration trägt Ihren Identitätsanbieter in den Einstellungen ein, und niemand muss sich ein weiteres Passwort merken.',
      points: {
        items: [
          { title: 'Offene Standards', body: 'OIDC und SAML 2.0' },
          { title: 'Bestätigung in zwei Schritten', body: 'Lässt sich für alle vorschreiben' },
          { title: 'Regeln für Passwort und Sitzung', body: 'Passwortstärke, Sperre nach Fehlversuchen, Abmeldung bei Inaktivität' },
        ],
      },
    },
    {
      title: 'Herausfinden, wer was geändert hat',
      body: 'Angelegt, geändert, gelöscht, wiederhergestellt: durchsuchbar nach Person, Datum und Tabelle. Jeder Eintrag hält den Wert davor und danach fest.',
      shots: [{ image: 'permissions-en/audit', alt: 'Audit-Log mit Filtern nach Aktion, Objekt, Person und Datum (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Wichtige Entscheidungen warten auf einen Menschen',
      body: 'Überschreitet ein Rabatt oder ein Betrag die Grenze, ruht der Vorgang, bis die verantwortliche Person entscheidet. Wer wann entschieden hat, bleibt am Datensatz.',
      shots: [{ image: 'permissions-en/awaiting', alt: 'Ein Angebot wartet auf die Vertriebsleitung: Der Rabatt steigt von 0 auf 35 Prozent, mit Schaltflächen zum Freigeben oder Ablehnen (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Eine Liste, und jeder sieht seinen Teil',
      body: 'Berechtigungen gelten je Rolle, je Datensatz und je Feld. In derselben Liste sieht die Vertriebsleitung 10 Geschäfte, der Vertriebsmitarbeiter nur seine 3.',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'Geschäfteliste der Leitung: 10 Datensätze, insgesamt 2.017.500 (Oberfläche auf Englisch)', caption: 'Geöffnet von der Vertriebsleitung' },
        { image: 'permissions-en/list-rep', alt: 'Geschäfteliste des Vertriebsmitarbeiters: 3 Datensätze, insgesamt 226.500 (Oberfläche auf Englisch)', caption: 'Geöffnet vom Vertriebsmitarbeiter' },
      ],
    },
  ],
  more: {
    title: 'Wann sich Enterprise lohnt',
    items: [
      { title: 'Sie möchten eingebaute KI', body: 'Ihr Team stellt der KI direkt im System Fragen und lässt sie Aufgaben erledigen, und jede Abfrage wird protokolliert. In der kostenlosen Edition binden Sie Ihre eigene KI an, und auch sie hält sich an die Berechtigungen jeder Person.' },
      { title: 'Sie verwalten viele Personen', body: 'Enterprise gleicht Personen mit Ihrem Firmenverzeichnis ab und überträgt das Audit-Log an Splunk oder Datadog.' },
      { title: 'Sie brauchen einen festen Ansprechpartner', body: 'Zu Enterprise gehört offizieller Support, Reaktionszeiten lassen sich vertraglich festlegen. Bei der kostenlosen Edition hilft die Community.' },
    ],
  },
  faqs: [
    {
      question: 'Ist die kostenlose Edition wirklich kostenlos?',
      answer: 'Ja. Sie kostet nichts, hat kein Nutzerlimit und braucht keinen Lizenzschlüssel. Sie ist Open Source unter Apache-2.0. Sie zahlen Ihren eigenen Server, und jemand bei Ihnen übernimmt Installation und Updates.',
    },
    {
      question: 'Enthält auch der kostenlose Cloud-Tarif alle drei?',
      answer: 'Nein. Der kostenlose Cloud-Tarif ist für bis zu 3 Personen und wird von uns betrieben. Ihren eigenen Identitätsanbieter können Sie dort derzeit nicht anbinden. Hier geht es um die kostenlose Open-Source-Edition auf Ihren eigenen Servern.',
    },
    {
      question: 'Taugen die kostenlosen Editionen der anderen nichts?',
      answer: 'Doch. Auch die kostenlosen Editionen von NocoBase und Budibase haben kein Nutzerlimit und erlauben die Anmeldung mit Firmenkonto, und die von NocoBase enthält Freigaben sowie Berechtigungen je Zeile und Feld. Das Audit-Log gibt es bei beiden in Enterprise. Notieren Sie zuerst, was Sie unbedingt brauchen, und lesen Sie dann die Preisseiten.',
    },
    {
      question: 'Funktioniert das mit unserem Identitätsanbieter?',
      answer: 'Wenn er OIDC oder SAML 2.0 unterstützt, können Sie es ausprobieren. Nennen Sie uns bei der Demo-Buchung Ihren Anbieter. Wir prüfen es zuerst und sagen Ihnen dann, wie die Anbindung läuft.',
    },
    {
      question: 'Was, wenn sich etwas in der Tabelle geändert hat?',
      answer: `Tarife und Preise ändern sich, maßgeblich ist die Preisseite des Anbieters. Stimmt eine Angabe nicht, schreiben Sie an ${SUPPORT_CONTACT}. Wir prüfen und korrigieren sie.`,
    },
  ],
  closing: {
    title: 'Starten Sie mit der kostenlosen Edition',
    body: 'Möchten Sie es erst sehen? Buchen Sie eine Demo, und wir zeigen Ihnen jeden dieser Punkte in einem laufenden System.',
    secondary: { label: 'Beide Editionen vollständig vergleichen', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
