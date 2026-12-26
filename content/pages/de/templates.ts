import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'templates',
    navLabel: 'Vorlagen',
    title: 'ObjectStack-Vorlagen für kontrollierte KI-Anwendungen',
    description:
      'Beginnen Sie mit einer der acht ObjectStack-Vorlagen (Aufgaben, Verträge, Einkauf, Compliance, Helpdesk, Content, HR, Projekte), statt eine KI eine ganze Codebasis erzeugen zu lassen.',
    eyebrow: 'Vorlagen',
    heroTitle: 'Beginnen Sie mit einem Betriebsmodell, nicht mit einer leeren App.',
    lead:
      'Vorlagen geben Coding-Agenten ein konkretes Ziel: Objektmodelle, Ansichten, Berechtigungen, Workflows, Aktionen und KI-Tools, die sich kopieren, prüfen, anpassen und in ObjectOS ausführen lassen.',
    primary: { label: 'Quellcode der Vorlagen öffnen', href: 'https://github.com/objectstack-ai/templates' },
    secondary: { label: 'Produkt-Tour ansehen', href: '/de/product-tour/' },
    metrics: [
      { value: '8 Vorlagen', label: 'Aufgaben, Verträge, Einkauf, Compliance, Helpdesk, Content, HR, Projekte' },
      { value: 'Eine Schicht', label: 'Objekte, Oberfläche, Workflows, APIs und KI-Tools aus derselben Definition' },
      { value: 'Prüfbar', label: 'Änderungen an jeder Vorlage sind Metadaten-Diffs' },
    ],
    artifact: {
      eyebrow: 'Aufbau einer Vorlage',
      title: 'Jede Vorlage sollte sich wie ein Geschäftssystem lesen lassen',
      body:
        'Eine brauchbare Vorlage besteht aus mehr als Oberflächen. Sie benennt die Objekte, Befugnisse, Statusübergänge, Freigaben, Berichte und Agenten-Tools, die einen Geschäftsablauf steuerbar machen.',
      steps: [
        'Objektmodell: Datensätze, Beziehungen, Status und Validierungen.',
        'Berechtigungsmodell: wer lesen, schreiben, freigeben, exportieren oder delegieren darf.',
        'Workflow-Modell: Übergänge, SLA-Fristen, Eskalationsregeln und Freigaben.',
        'Agenten-Tools: die sicheren Lesezugriffe und Aktionen, die über MCP oder die KI in der App bereitstehen.',
      ],
    },
    sections: [
      {
        id: 'catalog',
        eyebrow: 'Katalog',
        title: 'Was der Standardkatalog enthält',
        copy:
          'Acht Startvorlagen, jede eine echte, ausgearbeitete App: Installieren Sie sie mit einem Klick aus dem Marketplace, oder klonen Sie sie mit der CLI als TypeScript-Codebasis zum Erweitern. Apache-2.0, Forken ohne Nachfrage. Ihr Agent kann eine Vorlage forken, die Metadaten ändern und einen Diff zur Prüfung vorlegen.',
        items: [
          {
            id: 'template-todo',
            title: 'todo',
            body: 'Startpunkt für jedes Werkzeug, das Aufgaben irgendwie gruppiert.',
            meta: 'Aufgaben und Projekte',
          },
          {
            id: 'template-contracts',
            title: 'contracts',
            body: 'Startpunkt für Freigaben und KI-Dokumentenauswertung.',
            meta: 'Vertragsverwaltung mit KI-Klauselerkennung',
          },
          {
            id: 'template-procurement',
            title: 'procurement',
            body: 'Startpunkt für Freigabeketten und Wareneingang.',
            meta: 'Lieferanten, Bestellungen, Dreifachabgleich',
          },
          {
            id: 'template-compliance',
            title: 'compliance',
            body: 'Startpunkt für das Sammeln von Nachweisen.',
            meta: 'Kontrollen nach SOC 2 / ISO 27001',
          },
          {
            id: 'template-helpdesk',
            title: 'helpdesk',
            body: 'Startpunkt für Tickets, SLAs und KI-Assistenz.',
            meta: 'Kundensupport, bei dem die KI zuerst liest',
          },
          {
            id: 'template-content',
            title: 'content',
            body: 'Startpunkt für Lebenszyklus und Kennzahlen.',
            meta: 'Redaktionskalender und ROI je Kanal',
          },
          {
            id: 'template-hr',
            title: 'hr',
            body: 'Startpunkt für Apps rund um Menschen.',
            meta: 'Verzeichnis, Organigramm, Abwesenheiten',
          },
          {
            id: 'template-project',
            title: 'project',
            body: 'Startpunkt für Projektmanagement.',
            meta: 'Projekte, Aufgaben und Meilensteine verfolgen',
          },
        ],
      },
      {
        id: 'why',
        eyebrow: 'Warum Vorlagen zählen',
        title: 'Vorlagen senken Erstellungszeit und Prüfrisiko',
        copy:
          'Der sicherste Weg zu KI-gebauter Software ist keine leere Eingabe, sondern ein bekanntes Betriebsmodell, dessen Objekte und Regeln die prüfende Person wiedererkennt.',
        items: [
          {
            title: 'Agenten übernehmen Namensmuster',
            body: 'Namen von Objekten, Feldern, Workflows und Berechtigungen bleiben einheitlich. Das erleichtert spätere Änderungen für Menschen und Modelle.',
          },
          {
            title: 'Prüfende haben eine vertraute Ausgangsbasis',
            body: 'Eine Vorlage gibt IT und Fachbereich einen bekannten Vergleichsstand statt einer völlig neuen Codebasis.',
          },
          {
            title: 'Teams bleiben Eigentümer',
            body: 'Vorlagen liegen als Metadaten-Quelltext in Ihrem Repository und lassen sich anpassen, ohne auf die Roadmap eines Anbieters zu warten.',
          },
        ],
      },
    ],
    table: {
      columns: ['Weg', 'Was Sie tun', 'Was Sie bekommen'],
      rows: [
        ['Aus dem Marketplace installieren', 'Marketplace öffnen, Vorlage suchen, auf Installieren klicken, neu laden', 'Die App in Ihrer Navigation, mit Datensätzen, Ansichten, Flows und Berechtigungen, alles einsatzbereit'],
        ['Als Codebasis forken', 'pnpm dlx @objectstack/cli create my-app --template todo', 'Ein eigenständiges pnpm-Paket: Dateien *.object.ts, *.view.ts, *.flow.ts, die Sie bearbeiten, prüfen, testen und committen können'],
        ['Ihren Fork veröffentlichen', 'pnpm build, danach os package publish', 'Ihr Marketplace: Kunden, die Ihren Fork installieren, erhalten Ihre Marke und Ihre Änderungen'],
      ],
    },
    checklistTitle: 'Prüfliste für Vorlagen',
    checklist: [
      'Lässt sich das Objektmodell in fünf Minuten verstehen?',
      'Sind riskante Aktionen von Vorschlägen getrennt?',
      'Sind die Standardberechtigungen zurückhaltend?',
      'Sind Audit-Ereignisse klar benannt?',
      'Läuft die Vorlage mit Beispieldaten, bevor sie die Produktion berührt?',
    ],
    faqs: [
      {
        question: 'Sind Vorlagen fertige Produktivsysteme?',
        answer:
          'Sie sind ein Ausgangspunkt. Vor dem Produktiveinsatz sollten Sie Objektnamen, Berechtigungen, Workflows, Modellauswahl, Beispieldaten, Integrationsgrenzen und Audit-Vorgaben prüfen.',
      },
      {
        question: 'Kann mein Agent eine Vorlage ändern?',
        answer:
          'Ja, genau dafür ist sie da: Der Agent bekommt ein klares Zielformat, die prüfende Person einen kleinen Metadaten-Diff.',
      },
    ],
  } satisfies MarketingPage;

export default page;
