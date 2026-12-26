import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.de;

const page = {
    slug: 'ontology',
    navLabel: 'Ontologie',
    title: 'Was ist eine ausführbare Geschäftsontologie? Die Definition von ObjectStack',
    description:
      `${p.t1} ${p.t2} Was das heißt: ein Kern aus sechs Arten, den die Runtime ausführt, vier Projektionen, vier Abgrenzungen und der Mechanismus hinter jedem der vier Versprechen.`,
    eyebrow: 'Ontologie',
    heroTitle: p.t1,
    lead:
      `${p.t2} Diese Seite erklärt, was das Wort hier bedeutet. Die Ontologie ist die Definition Ihres Geschäfts, die die Runtime ausführt: als typisierte Metadaten in Ihrem Repository geschrieben, zu einem Artefakt kompiliert und ausgeführt. Datenbank, API, Oberfläche und Agenten-Tools werden daraus abgeleitet, und die Definition gilt bei jedem Aufruf. Geschrieben für Menschen, die auswählen, und für den Agenten, der schreibt.`,
    primary: { label: 'Demo buchen', href: '/de/contact/' },
    secondary: { label: 'Mit Ihrem Agenten starten', href: '/de/agent-developer/' },
    metrics: [
      { value: '6 Arten', label: 'im Kern: Objekte und Felder, Beziehungen, Aktionen, Berechtigungen, Flows sowie Agenten- und Tool-Definitionen' },
      { value: '4 Projektionen', label: 'Ansichten, Dashboards, Apps und Übersetzungen: als Metadaten geschrieben und gleich geprüft, aber nicht Teil der Ontologie' },
      { value: '4 Prüfstufen', label: 'Typisiert, validiert, geprüft, kontrolliert: zwischen dem Agenten und Ihren Nutzern' },
    ],
    artifact: {
      eyebrow: 'Wie die Runtime sie ausführt',
      title: 'Eine Definition als Eingabe. Alles andere wird abgeleitet.',
      body:
        'Die Ontologie steht als typisierte Metadaten in objectstack.config.ts und wird zum Artefakt objectstack.json kompiliert. Daraus leitet die Runtime das Datenbankschema auf einem austauschbaren Treiber, eine REST- und Echtzeit-API, die servergesteuerte Oberfläche der Console und einen MCP-Server ab und setzt die Definition bei jedem Aufruf durch. Rollen-, Zeilen- und Feldsicherheit, Teilen und Audit gelten für eine REST-Anfrage, einen Klick in der Console und den Tool-Aufruf eines Agenten gleichermaßen. Zur Laufzeit wird nichts geschlussfolgert: Es läuft, was validiert wurde.',
      code: `objectstack.config.ts
  # die Ontologie als typisierte Metadaten
        │  kompiliert
        ▼
objectstack.json
  # das Artefakt, das die Runtime lädt
        │  leitet ab
        ▼
Datenbankschema · REST- und Echtzeit-API
servergesteuerte Oberfläche · MCP-Server
        │  setzt bei jedem Aufruf durch
        ▼
RBAC · Sicherheit auf Zeilen- und Feldebene
Teilen · Audit`,
    },
    sections: [
      {
        id: 'core',
        eyebrow: 'Der Kern',
        title: 'Sechs Arten, eine Definition',
        copy:
          'Die Ontologie ist eine offene, versionierte Definition. Sie liegt als gewöhnliches TypeScript in Ihrem Repository, lässt sich als Diff prüfen und ist unter Apache-2.0 spezifiziert und lizenziert. Sie ist kein Graph im System eines Anbieters, den nur dessen Konsole erreicht. Alles andere leitet die Runtime daraus ab.',
        items: [
          {
            title: 'Objekte und Felder',
            body: 'Die Dinge des Geschäfts und ihre typisierten Eigenschaften: Validierung, Formeln, Vorgabewerte, Dateien.',
            meta: 'Mehr dazu',
            href: '/de/data-modeling/',
          },
          {
            title: 'Beziehungen',
            body: 'Verweise und Haupt-Detail-Beziehungen zwischen Objekten.',
          },
          {
            title: 'Aktionen',
            body: 'Was Menschen oder Agenten mit einem Datensatz tun können und unter welchen Bedingungen es angeboten wird.',
          },
          {
            title: 'Berechtigungen',
            body: 'Wer was lesen, anlegen, ändern und löschen darf: Rollen-, Zeilen- und Feldsicherheit, Teilen.',
            meta: 'Mehr dazu',
            href: '/de/permissions/',
          },
          {
            title: 'Flows',
            body: 'Die Geschäftsabläufe: DAG-Flows, Datensatzauslöser, geplante Jobs, Freigaben, Workflows.',
            meta: 'Mehr dazu',
            href: '/de/automation/',
          },
          {
            title: 'Agenten- und Tool-Definitionen',
            body: 'Die KI-Agenten der App, die Tools, die sie aufrufen dürfen, und die Skills, die sie prägen.',
            meta: 'Mehr dazu',
            href: '/de/mcp/',
          },
        ],
      },
      {
        id: 'projections',
        eyebrow: 'Projektionen',
        title: 'Ansichten, Dashboards, Apps und Übersetzungen bilden sie ab',
        copy:
          'Auch Projektionen sind Metadaten und werden gleich geprüft, gehören aber nicht zur Ontologie. Ändert sich der Kern, folgen sie; entfernt man eine, bleibt das Geschäft dahinter unverändert. Die Unterscheidung begrenzt, was ein Agent kennen muss, um über das Geschäft nachzudenken: den Kern, nicht jede Oberfläche.',
        items: [
          {
            title: 'Eine Ansicht',
            body: 'Bildet Felder und Berechtigungen eines Objekts als Tabelle ab.',
            meta: 'Projektion',
          },
          {
            title: 'Ein Dashboard',
            body: 'Bildet Abfragen über Objekte als Diagramme ab.',
            meta: 'Projektion',
          },
          {
            title: 'Eine App',
            body: 'Fasst Objekte, Ansichten und Aktionen zu einem navigierbaren Produkt zusammen.',
            meta: 'Projektion',
          },
          {
            title: 'Eine Übersetzung',
            body: 'Bildet jede Beschriftung in einer Sprache ab.',
            meta: 'Projektion',
          },
        ],
      },
      {
        id: 'not',
        eyebrow: 'Was sie nicht ist',
        title: 'Vier Abgrenzungen',
        copy:
          'Das Wort Ontologie bezeichnet verschiedene Dinge, und zwei Denkgewohnheiten schwingen mit. Keine der vier trifft hier zu. Womit ObjectStack verglichen wird, steht auf der Vergleichsseite.',
        items: [
          {
            title: 'Keine Wissensontologie',
            body: 'OWL, RDF und Wissensgraphen beschreiben ein Fachgebiet mit Klassenvererbung und Axiomen, über die eine Inferenzmaschine schlussfolgert. ObjectStack kennt keine Objektvererbung, keine Axiome und keinen Reasoner: Die Definition wird durch Zod-Schemas und os validate geprüft und dann ausgeführt. Genau deshalb wurde der Schlüssel abstract aus der Spezifikation entfernt.',
          },
          {
            title: 'Keine semantische Schicht im üblichen Sinn',
            body: 'Eine semantische Schicht ist eine rein lesende Abbildung über bestehenden Systemen: Sie beschreibt das Geschäft, führt es aber nicht aus. Die Ontologie von ObjectStack ist das System; Datenbank, API, Oberfläche und Agenten-Tools werden daraus abgeleitet. Eine externe Datenquelle lässt sich föderieren, standardmäßig nur lesend und noch früh.',
          },
          {
            title: 'Keine formale Ontologie im philosophischen Sinn',
            body: 'Sie behauptet nichts darüber, was allgemein existiert. Sie ist die Anwendung eines Unternehmens, genau genug definiert, um zu laufen.',
          },
          {
            title: 'Der Code verschwindet nicht',
            body: 'Er wandert in die Runtime. Hooks, Aktionen und die CEL-Ausdrücke in Formeln, Bedingungen und Richtlinien laufen innerhalb von Berechtigungen und Audit der Runtime; eingeschränktes JSX in Seiten wird in einen servergesteuerten UI-Baum übersetzt und nie als Code ausgeführt. Nichts davon liegt verstreut in einer Codebasis, die die Ontologie dann beschreiben müsste.',
          },
        ],
      },
      {
        id: 'promises',
        eyebrow: 'Die vier Versprechen',
        title: 'Zu jedem Versprechen der Mechanismus, der es einlöst',
        copy:
          'Die vier Wörter sind keine Schmuckadjektive. Jedes wird durch etwas Bestimmtes in der Runtime, den Werkzeugen oder der Lizenz eingehalten, und das steht hier jeweils dabei.',
        items: [
          {
            title: p.t3[0],
            body: 'Die Definition ist das, was läuft. Aus dem Artefakt leitet die Runtime Datenbank, REST- und Echtzeit-API, Console und MCP-Server ab, setzt Berechtigungen bei jedem Aufruf durch (REST-Anfrage, Klick oder Tool-Aufruf eines Agenten) und auditiert die Lese- und Schreibzugriffe auf Datensätze.',
            meta: 'Mehr dazu',
            href: '/de/platform/',
          },
          {
            title: p.t3[1],
            body: 'Der Projektgenerator installiert die KI-Skills und schreibt eine AGENTS.md, damit ein Coding-Agent mit den Regeln des Protokolls beginnt. Strict TypeScript und Zod weisen Formfehler im Editor ab; os validate weist Metadaten ab, die zwar typkorrekt sind, zur Laufzeit aber still scheitern würden (tote Verweise, falsche CEL-Bedingungen, fehlende Sicherheitsvorgaben), mit Fundstelle und Hinweis zur Korrektur, den der Agent selbst umsetzt. Sie geben einen kleinen, lesbaren Diff frei.',
            meta: 'Mehr dazu',
            href: '/de/agent-developer/',
          },
          {
            title: p.t3[2],
            body: 'Die laufende App ist standardmäßig ein MCP-Server: Jedes Objekt und jede freigegebene Aktion ist ein Tool, Berechtigungen bestimmen, was ein Agent aufrufen darf, und das Audit hält fest, was er getan hat. Ein Agent bedient die App über dieselbe typisierte, berechtigungsgeprüfte Schnittstelle wie ein Mensch, nie über rohes SQL oder ausgelesene Oberflächen.',
            meta: 'Mehr dazu',
            href: '/de/mcp/',
          },
          {
            title: p.t3[3],
            body: 'Die Definition liegt als gewöhnliches TypeScript in Ihrem Repository, versioniert und als Diff prüfbar, nicht als Graph im System eines Anbieters. Alles im ObjectStack-Repository ist der offene Stack: Protokoll, Mikrokernel, SDK, CLI und Produktions-Runtime, Apache-2.0 ohne Open-Core-Sternchen, und das erzeugte Projekt ist bereit für Container und Self-Hosting.',
            meta: 'Quellcode',
            href: 'https://github.com/objectstack-ai/objectstack',
          },
        ],
      },
    ],
    table: {
      columns: ['Sie deklarieren', 'Die Runtime leitet ab', 'Die Runtime setzt durch'],
      rows: [
        ['Objekte, Felder, Beziehungen', 'Das Datenbankschema auf einem austauschbaren Treiber; eine generierte REST- und Echtzeit-API', 'Validierung, Formeln und Vorgabewerte, wie am Feld deklariert'],
        ['Aktionen', 'Berechtigungsgeprüfte Schaltflächen und Serveroperationen; jede freigegebene Aktion ist zugleich ein MCP-Tool', 'Wann eine Aktion erscheint und wer sie auslösen darf'],
        ['Berechtigungen', 'Nichts zu erzeugen, sie sind die Schranke selbst', 'Rollen-, Zeilen- und Feldsicherheit, Teilen und Audit der Lese- und Schreibzugriffe, bei REST-Anfrage, Klick und Agentenaufruf gleichermaßen; Tool-Aufrufe der KI in der App werden in Enterprise auditiert'],
        ['Flows', 'DAG-Flows, Datensatzauslöser, geplante Jobs, Freigaben mit Warteschlangen', 'Mehrstufige Freigabeketten mit vollständigem Audit-Trail'],
        ['Agenten- und Tool-Definitionen', 'Den MCP-Server der App, standardmäßig aktiv', 'Berechtigungen bestimmen, was ein Agent aufrufen darf; das Audit hält fest, was er getan hat'],
        ['Ansichten, Dashboards, Apps, Übersetzungen', 'Die servergesteuerte Oberfläche der Console', 'Eine Ansicht bildet Felder und Berechtigungen eines Objekts ab; entfernt man sie, bleibt das Geschäft unverändert'],
      ],
    },
    faqs: [
      {
        question: 'Ist das dasselbe wie eine Ontologie nach Art von Palantir?',
        answer:
          'Ähnliche Begriffe, anderer Ort. Eine operative Ontologie definiert Objekte, Verknüpfungen, Aktionen und Berechtigungen über Daten aus anderen Systemen und schreibt Änderungen zurück; Referenz ist die Palantir Ontology. Sie bleibt eine Schicht über Systemen, die anderswo liegen, und im Fall von Palantir eine proprietäre Plattform. ObjectStack leitet Datenbankschema, API, Oberfläche und MCP-Tools aus der Definition selbst ab und steht unter Apache-2.0.',
      },
      {
        question: 'Schreibt mit einer Ontologie niemand mehr Code?',
        answer:
          'Doch. Code verschwindet nicht, er wandert in die Runtime. Hooks, Aktionen und CEL-Ausdrücke in Formeln, Bedingungen und Richtlinien laufen innerhalb von Berechtigungen und Audit; eingeschränktes JSX in Seiten wird in einen servergesteuerten UI-Baum übersetzt statt ausgeführt. Neu ist, dass nichts davon in einer Codebasis verstreut liegt, die die Ontologie erst beschreiben müsste.',
      },
      {
        question: 'Warum ist die Größe so wichtig?',
        answer:
          'Weil beide Hälften des Kreislaufs davon abhängen. Der Agent, der die Definition schreibt, und der Agent, der die App bedient, müssen das Ganze kennen: Kleine Apps kann eine KI vollständig lesen, durchdenken und umbauen. Das mitgelieferte CRM (Objekte, Ansichten, ein Dashboard, ein Flow zur Lead-Umwandlung, Berechtigungssätze, Aktionen, Übersetzungen) ist klein genug, dass ein Agent es komplett lädt und beantwortet, was eine Änderung beschädigt.',
      },
      {
        question: 'Welche Rolle spielt ObjectOS?',
        answer: `${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
