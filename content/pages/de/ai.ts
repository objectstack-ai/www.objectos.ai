import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'ai',
  navLabel: 'Apps mit KI bauen',
  title: 'Apps mit KI bauen: beschreiben, Entwurf prüfen, veröffentlichen',
  description:
    'Sagen Sie, was Sie brauchen, und die KI entwirft Tabellen, Seiten und Menü. Live geht erst, was Sie prüfen und veröffentlichen. Danach kann Ihr Team die KI nach Zahlen fragen oder Datensätze ändern lassen, jeder mit den eigenen Rechten.',
  heroTitle: 'Sie sagen, was Sie brauchen. Die KI baut es. Sie veröffentlichen es.',
  lead: 'Geräteverleih, Musterverwaltung, Schichtpläne: Solche kleinen Systeme müssen nicht mehr auf einen Entwickler warten. Sagen Sie der KI, was Sie brauchen. Sie entwirft Tabellen, Seiten und Menü, Sie prüfen und veröffentlichen.',
  hero: [
    {
      image: 'ai-en/said',
      alt: 'Die KI listet ihren Entwurf für den Geräteverleih auf: zwei Tabellen, ein Board und ein Menü, mit dem Hinweis, dass noch nichts live ist (Oberfläche auf Englisch)',
      captionTitle: 'Der Entwurf der KI',
      caption: 'Aus einem einfachen Absatz, in weniger als einer Minute',
    },
    {
      image: 'ai-en/board',
      alt: 'Die veröffentlichte App für den Geräteverleih: ein Board mit einer Spalte für Verliehenes und einer für Zurückgegebenes (Oberfläche auf Englisch)',
      captionTitle: 'Das Ergebnis',
      caption: 'Die App nach dem Veröffentlichen: wer was hat und wann es zurückkommt',
    },
  ],
  concerns: {
    title: 'Warum kleine Wünsche liegen bleiben',
    items: [
      { title: 'Entwickler sind ausgelastet', body: 'Der Wunsch ist zu klein und steht immer hinter dem großen Projekt. Bis er an der Reihe ist, haben sich alle anders beholfen.' },
      { title: 'Tabellen werden unübersichtlich', body: 'Jeder hat eine eigene Kopie. Niemand weiß, wer was geändert hat oder welche Geräte nie zurückkamen.' },
      { title: 'KI-geschriebenem Code ist schwer zu trauen', body: 'Ein Programm ist da, aber wer darf die Daten sehen, wer kümmert sich darum, und was passiert bei einem Fehler? Das kann niemand sagen.' },
    ],
  },
  diagram: {
    kind: 'path',
    title: 'Vom Absatz zur fertigen App',
    stops: [
      { title: 'Sie beschreiben', body: 'In normalen Worten: was erfasst wird, wie es aussehen soll' },
      { title: 'Die KI entwirft', body: 'Tabellen, Seiten und Menü, als Entwurf gespeichert' },
      { title: 'Sie prüfen', body: 'Punkt für Punkt durchgehen, was neu ist' },
      { title: 'Sie veröffentlichen', body: 'Alles zusammen: Entweder geht alles live oder nichts' },
      { title: 'Alle nutzen es', body: 'Jeder sieht nur, was er sehen soll' },
    ],
    foot: 'Bis ein Mensch veröffentlicht, geht nichts live',
  },
  steps: [
    {
      title: 'In normalen Worten beschreiben',
      body: 'Welche Geräte es gibt, wer sie geliehen hat, wann sie zurückmüssen und wie Sie das sehen möchten. Etwas vergessen? Ein Satz genügt, und die KI arbeitet am selben Entwurf weiter.',
      shots: [{ image: 'ai-en/need', phone: 'whole', alt: 'Die Beschreibung des Geräteverleihs im Feld „Ask AI“ (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Die KI liefert einen Entwurf',
      body: 'Aufgelistet sind alle entworfenen Tabellen und Seiten, jeweils mit dem Hinweis, ob sie bereit zur Veröffentlichung sind. Im Produkt heißt eine Tabelle „Objekt“. Ihr Team sieht davon noch nichts.',
      shots: [{ image: 'ai-en/drafts', phone: 'whole', alt: 'In diesem Schritt gespeicherte Entwürfe: zwei Objekte, zwei Ansichten und eine App, alle als „wird veröffentlicht“ markiert (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Jede Änderung prüfen, bevor sie live geht',
      body: 'In der Liste sehen Sie, welche Tabellen neu sind, welche Felder sie haben und was die KI entworfen hat. Stimmt etwas nicht, lassen Sie es die KI ändern oder ändern es selbst.',
      shots: [{ image: 'ai-en/review', phone: 'whole', alt: 'Ausstehende Änderungen: Die Tabelle Equipment ist geöffnet, mit vier neuen Feldern und dem Hinweis, dass der KI-Assistent sie entworfen hat (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Veröffentlichen, und es ist einsatzbereit',
      body: 'Nichts muss bereitgestellt und kein zusätzliches Konto angelegt werden. Die neue App steht neben den vorhandenen, mit derselben Anmeldung, demselben Berechtigungssystem und demselben Audit-Log. Wer Zugriff bekommt, entscheiden Sie.',
      shots: [{ image: 'ai-en/devices', alt: 'Geräteliste: fünf Einträge mit Inventarnummer, Kategorie und Verfügbarkeit (Oberfläche auf Englisch)' }],
    },
    {
      title: 'KI schreibt den Code, Sie prüfen und ändern am Bildschirm',
      body: 'Entwickler schreiben eine App mit einem Werkzeug wie Claude Code und spielen sie auf ein Testsystem. Sie öffnen sie und sehen sie sich an. Eine Spalte heißt falsch, ein Feld fehlt? Ändern Sie es am Bildschirm. Die Änderungen werden in den Code geholt, dabei ändern sich nur die betroffenen Zeilen, und die KI schreibt dort weiter.',
      note: 'Tabellen, Listen, Berichte, Dashboards, Seiten, Flows, Menüs, Berechtigungen und Übersetzungen lassen sich in beide Richtungen abgleichen. Geplante Aufgaben und Verbindungen zu anderen Systemen liegen getrennt. Ab Plattformversion 19.1.',
      shots: [
        { image: 'ai-en/edit', phone: 'right', caption: 'Am Bildschirm: „Issue“ heißt jetzt „Symptom“, dazu kommt die Spalte „Engineer“', alt: 'Die Ticketliste in Studio: Die erste Spalte heißt jetzt Symptom, am Ende steht neu die Spalte Engineer (Oberfläche auf Englisch)' },
        { image: 'ai-en/code', phone: 'whole', caption: 'Im Code: Nur die betroffenen Zeilen ändern sich', alt: 'Ein Code-Vergleich: Die Zeile für Symptom ist geändert, die Zeile für Engineer ist neu, der Rest bleibt gleich' },
      ],
    },
    {
      title: 'Sie brauchen eine Zahl? Einfach fragen',
      body: 'Kein Warten auf einen Bericht. Die KI berechnet die Zahl aus Ihrem System und nennt Zeitraum, Umfang und Herkunft.',
      shots: [{ image: 'ai-en/ask', phone: 'whole', alt: 'Die KI beantwortet, wie viele Abschlüsse jede Person im Vertrieb in den letzten 12 Monaten erzielt hat, mit Zeitraum und Quelle (Oberfläche auf Englisch)' }],
    },
    {
      title: 'Die KI fragt, bevor sie einen Datensatz ändert',
      body: 'Sie zeigt für jedes Feld den alten und den neuen Wert. Gespeichert wird erst, wenn Sie bestätigen. Die eingebaute KI ändert immer nur einen Datensatz auf einmal und löscht nie etwas.',
      shots: [{ image: 'ai-en/confirm', phone: 'whole', alt: 'Bestätigungskarte zu einem Geschäft: alte und neue Werte für Abschlussdatum und nächste Schritte, mit Bestätigen-Schaltfläche (Oberfläche auf Englisch)' }],
    },
  ],
  film: {
    slug: 'ai-build-app',
    heroLabel: 'Video ansehen (1 Minute, Englisch)',
    title: 'Sehen Sie, wie eine App von null an entsteht',
    body: 'Es beginnt mit einer leeren App und endet mit einem Ausleihboard im Einsatz. Alle Bilder stammen aus einem laufenden System, nur die Wartezeiten sind herausgeschnitten.',
  },
  more: {
    title: 'Lieber ohne KI oder mit eigener KI? Beides geht',
    items: [
      { title: 'Von Hand ändern', body: 'Felder ergänzen, Seiten bearbeiten, Flows zeichnen, mit wenigen Klicks und ohne Code.' },
      { title: 'Entwickler behalten ihre Werkzeuge', body: 'Mit der Open-Source-Edition bauen Sie mit Werkzeugen wie Claude Code. Änderungen landen in Ihrem Repository und durchlaufen Ihre übliche Prüfung.' },
      { title: 'Den gewohnten Assistenten anbinden', body: 'Über MCP, einen offenen Standard. Er sieht und ändert nur, was Sie selbst dürfen.' },
    ],
  },
  faqs: [
    {
      question: 'Kann die KI unser laufendes System beschädigen?',
      answer: 'Sie kann das laufende System nicht direkt ändern. Was sie baut, wird als Entwurf gespeichert, den Ihr Team nicht sieht. Wirksam wird es erst, wenn eine Administratorin oder ein Administrator prüft und veröffentlicht.',
    },
    {
      question: 'Wer kann mit KI Apps bauen?',
      answer:
        'Administratoren. In ObjectOS Cloud ab dem Team-Tarif. In einer eigenen Installation von ObjectOS Enterprise ist das Bauen mit KI vorerst eine Vorschau: standardmäßig aus, Administratoren schalten es ein.',
    },
    { question: 'Brauche ich technische Kenntnisse?', answer: 'Programmieren müssen Sie nicht. Es genügt, wenn Sie sagen können, was erfasst werden soll und wie Sie es sehen möchten. Für Verbindungen zu anderen Systemen oder sehr komplexe Regeln holen Sie eine Entwicklerin oder einen Entwickler dazu.' },
    { question: 'Kann ich später ändern, was die KI gebaut hat?', answer: 'Ja. Tabellen, Seiten und Menüs sind dieselben wie von Hand erstellte, Sie können sie jederzeit ändern.' },
    {
      question: 'Könnte die KI jemandem Daten zeigen, die er nicht sehen darf?',
      answer: 'Nein. Die KI sucht mit den Berechtigungen der fragenden Person. Einen Datensatz, den diese nicht öffnen kann, kann auch die KI nicht lesen.',
    },
  ],
  closing: {
    title: 'Bringen Sie einen kleinen Wunsch mit, für den niemand Zeit hat',
    body: 'In der Demo beschreiben wir ihn der KI, und Sie sehen beim Entwerfen zu. Ob veröffentlicht wird, entscheiden Sie.',
    secondary: { label: 'Preise ansehen', href: '/de/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
