import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'permissions',
  navLabel: 'Governance und Sicherheit',
  title: 'Governance und Sicherheit: dieselben Rechte für Menschen und KI',
  description:
    'Legen Sie einmal fest, wer was sehen und ändern darf. Für Menschen und KI gelten dieselben Rechte, Wichtiges wartet auf Freigabe, jede Änderung wird protokolliert, Gelöschtes lässt sich wiederherstellen.',
  heroTitle: 'Für Menschen und KI gelten dieselben Regeln',
  lead: 'Sie legen einmal fest, wer was sehen und wer was ändern darf. Ob jemand eine Seite öffnet oder die KI nachsehen lässt: Es gelten dieselben Rechte, und was geschieht, wird protokolliert.',
  question: 'Zwei Personen stellen der KI dieselbe Frage: Wie verteilen sich die offenen Geschäfte auf die Phasen?',
  hero: [
    {
      image: 'permissions-en/ask-manager',
      alt: 'Antwort der KI an die Vertriebsleitung: offene Geschäfte über insgesamt 2.017.500 in 10 Verkaufschancen (Oberfläche auf Englisch)',
      captionTitle: '10 Geschäfte, 2.017.500',
      caption: 'Marta Quinn, Vertriebsleitung, verantwortet das ganze Team',
    },
    {
      image: 'permissions-en/ask-rep',
      alt: 'Antwort der KI an den Vertriebsmitarbeiter: 226.500 in 3 offenen Geschäften (Oberfläche auf Englisch)',
      captionTitle: '3 Geschäfte, 226.500',
      caption: 'Emil Roth, Vertrieb, betreut nur Europa',
    },
  ],
  concerns: {
    title: 'Drei Fragen, die vor dem Einsatz von KI geklärt sein sollten',
    items: [
      { title: 'Sieht sie, was sie nicht sehen soll?', body: 'Der KI ein Konto zu geben, das alles lesen kann, ist der einfache und der gefährliche Weg. Wer fragt, bekommt die Zahlen des ganzen Unternehmens.' },
      { title: 'Lässt sich feststellen, wer es war?', body: 'Eine Zahl hat sich geändert. War es jemand aus dem Team oder die KI im Auftrag von jemandem? Wann? Sie brauchen einen Nachweis, keine Vermutung.' },
      { title: 'Wer gibt frei?', body: 'Ein hoher Rabatt oder eine Vertragsänderung sollte nicht durchgehen, nur weil die KI schnell ist.' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: 'Jede Anfrage passiert dieselbe Schranke',
    from: [
      { title: 'Ihre Mitarbeitenden', body: 'Seiten öffnen, Berichte lesen, Daten exportieren' },
      { title: 'Die eingebaute KI', body: 'Beantwortet Fragen Ihrer Mitarbeitenden' },
      { title: 'Ihre eigene KI und andere Systeme', body: 'Verbinden sich als benannte Person' },
    ],
    gate: { title: 'Ein Satz Berechtigungen', body: 'Welche Tabellen sich öffnen, welche Datensätze und Felder erscheinen, was änderbar ist' },
    to: [
      { title: 'Erlaubt', body: 'Liefert nur, was diese Person sehen darf' },
      { title: 'Freigabe nötig', body: 'Geht an die verantwortliche Person und wartet' },
      { title: 'Nicht erlaubt', body: 'Wird sofort abgelehnt' },
    ],
    foot: 'Was geschehen ist, bleibt protokolliert',
  },
  steps: [
    {
      id: 'admin',
      title: 'Jeder sieht nur die eigenen Datensätze',
      body: 'Es ist dieselbe Liste. Die Leitung des Teams sieht 10 Geschäfte, der Kollege für Europa 3. Auch Summen zählen nur, was die Person sehen darf, und verraten nie verborgene Datensätze.',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'Geschäfteliste der Leitung: 10 Datensätze, insgesamt 2.017.500 (Oberfläche auf Englisch)', caption: 'Geöffnet von Marta Quinn, Vertriebsleitung' },
        { image: 'permissions-en/list-rep', alt: 'Geschäfteliste des Vertriebsmitarbeiters: 3 Datensätze, insgesamt 226.500 (Oberfläche auf Englisch)', caption: 'Geöffnet von Emil Roth, Vertrieb' },
      ],
    },
    {
      id: 'ai-safety',
      title: 'Jede Abfrage der KI einsehen',
      body: 'Wer gefragt hat, welche Tabelle gelesen wurde, ob es erlaubt oder abgelehnt wurde. Die erste Zeile zeigt Priya Raman aus dem Kundenservice, die keinen Zugriff auf Geschäfte hat. Auch über die Verbindung für externe KI wurde sie abgewiesen.',
      note: 'Das KI-Audit-Log gehört zu ObjectOS Enterprise',
      shots: [{ image: 'permissions-en/ai-log', alt: 'KI-Audit-Log: Die erste Zeile, eine Abfrage für Priya Raman, ist durch eine Regel abgelehnt; die übrigen sind erlaubt (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Wichtige Entscheidungen warten auf einen Menschen',
      body: 'Überschreitet ein Rabatt oder ein Betrag die Grenze, ruht der Vorgang, bis die verantwortliche Person entscheidet. Sie sieht, was sich geändert hat, und die Entscheidung bleibt am Datensatz.',
      shots: [{ image: 'permissions-en/awaiting', alt: 'Ein Angebot wartet auf die Vertriebsleitung: Der Rabatt steigt von 0 auf 35 Prozent, mit Schaltflächen zum Freigeben oder Ablehnen (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Herausfinden, wer es geändert hat',
      body: 'Angelegt, geändert, gelöscht, wiederhergestellt: durchsuchbar nach Person, Datum und Tabelle. Kein Herumfragen mehr.',
      shots: [{ image: 'permissions-en/audit', alt: 'Audit-Log mit Filtern nach Aktion, Objekt, Person und Datum (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Versehentlich gelöscht? Zurückholen',
      body: 'Gelöschte Datensätze kommen in den Papierkorb und bleiben dort standardmäßig 30 Tage, im kostenlosen Cloud-Tarif 7 Tage. Sie sehen, wer wann gelöscht hat, und beim Wiederherstellen kommen die mitgelöschten verknüpften Datensätze zurück.',
      shots: [{ image: 'permissions-en/bin', alt: 'Papierkorb: ein gelöschter Lead mit Schaltfläche zum Wiederherstellen (Oberfläche auf Englisch)' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: 'Video ansehen (1 Minute, Englisch)',
    title: 'So hält Enterprise die KI in ihren Grenzen, in gut einer Minute',
    body: 'Eine Regionalleitung sieht die Verkaufschancen eines Vertriebsmitarbeiters nur, solange er ihr unterstellt ist. Der Kundendienst hat keinen Zugriff auf Verkaufschancen, und auch eine Anfrage über die Verbindung, die externe KI nutzt, wird abgelehnt. Alle Bilder stammen aus einem laufenden System.',
  },
  more: {
    title: 'Passt dazu, wie Sie Personen heute verwalten',
    items: [
      { title: 'Mit Firmenkonten anmelden', body: 'Auf Ihren eigenen Servern unterstützen die Open-Source-Edition und Enterprise Single Sign-on über OIDC und SAML, ein weiteres Passwort entfällt. Die Bestätigung in zwei Schritten lässt sich für alle vorschreiben.' },
      { title: 'Ein- und Austritte bleiben abgeglichen', body: 'Enterprise gleicht Personen per SCIM mit Ihrem Firmenverzeichnis ab. Verlässt jemand das Unternehmen, wird das Konto abgeschaltet.' },
      { title: 'Sie entscheiden, wo es läuft', body: 'Nutzen Sie ObjectOS Cloud oder behalten Sie System und Daten auf Ihren eigenen Servern.' },
    ],
  },
  faqs: [
    { question: 'Kann die KI Daten preisgeben, die jemand nicht sehen darf?', answer: 'Nein. Die KI sucht mit den Berechtigungen der fragenden Person. Was diese nicht öffnen kann, kann sie nicht lesen.' },
    { question: 'Wir möchten unsere eigene KI nutzen. Gelten die Regeln trotzdem?', answer: 'Ja. Eine externe KI verbindet sich als benannte Person und hat nicht mehr Zugriff als diese.' },
    { question: 'Brauchen wir Entwickler, um Berechtigungen einzurichten?', answer: 'Nein. Eine Administratorin oder ein Administrator setzt je Rolle Häkchen: welche Tabellen sich öffnen, welche Felder erscheinen, was änderbar ist.' },
    {
      question: 'Funktioniert das mit unserem Identitätsanbieter?',
      answer: 'Unterstützt werden die offenen Standards OIDC, SAML und SCIM. Nennen Sie uns bei der Demo-Buchung Ihren Anbieter. Wir prüfen es zuerst und sagen Ihnen dann, wie die Anbindung läuft.',
    },
    {
      question: 'Brauchen wir dafür Enterprise?',
      answer: 'Berechtigungen, Freigaben, Audit-Log, Papierkorb und Single Sign-on sind in der kostenlosen Open-Source-Edition enthalten. Die eingebaute KI gibt es in ObjectOS Cloud und Enterprise, KI-Audit-Log und SCIM in Enterprise.',
    },
  ],
  closing: {
    title: 'Bringen Sie die Berechtigungsfrage mit, die Ihnen am meisten Sorgen macht',
    body: 'In der Demo stellen zwei Personen vor Ihren Augen dieselbe Frage, und Sie prüfen, was jede bekommt.',
    secondary: { label: 'Für Ihre Sicherheitsprüfung', href: '/de/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
