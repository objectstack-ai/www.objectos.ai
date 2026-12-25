import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'analytics',
    navLabel: 'Analysen und Berichte',
    title: 'Analysen und Berichte: Dashboards und Reports auf Ihren Geschäftsobjekten',
    description:
      'Aggregationen, Zeitreihen, Trichter und Dashboards auf denselben Objekten, mit denen die App läuft, mit Dashboard- und Berichtsdesigner und immer nach Berechtigung.',
    eyebrow: 'Analysen und Berichte',
    heroTitle: 'Antworten aus dem führenden System, nicht aus einem zweiten Datenbestand.',
    lead:
      'Die Finanzabteilung will den MRR je Tarif im Monatsverlauf. Der Betrieb will ein SLA-Dashboard. Üblich ist der Export in ein BI-Tool, in dem Berechtigungen, Definitionen und Aktualität unbemerkt abweichen. Die ObjectStack Runtime beantwortet dieselben Fragen auf den kontrollierten Objekten selbst: einmal als Dataset definiert, in Dashboards gezeigt und im Designer zusammengestellt. In ObjectOS antwortet zusätzlich der Assistent im Chat, innerhalb derselben Berechtigungen.',
    primary: { label: 'Dokumentation zu Dashboards lesen (Englisch)', href: 'https://docs.objectos.ai/docs/build/interface/dashboards' },
    secondary: { label: 'Datenmodellierung ansehen', href: '/de/data-modeling/' },
    metrics: [
      { value: '3', label: 'Abfragewege: natives SQL, ObjectQL, im Arbeitsspeicher' },
      { value: 'Gleiche Regeln', label: 'Zeilen- und Feldrechte gelten für jeden Bericht' },
      { value: 'Kein ETL', label: 'Berichte lesen aktuelle Objekte, keine exportierten Kopien' },
    ],
    artifact: {
      eyebrow: 'Kennzahlen als Metadaten',
      title: 'Kennzahl einmal definieren, überall verwenden.',
      body:
        'Ein Dataset benennt die Kennzahlen und Dimensionen, auf die es ankommt. Dashboards, Berichte und Fragen an die KI nutzen dieselbe Definition, „monatlich wiederkehrender Umsatz“ bedeutet also überall dasselbe.',
      code: `import { defineDataset, defineReport } from '@objectstack/spec/ui';

export const RevenueDataset = defineDataset({
  name: 'billing_revenue',
  label: 'Revenue',
  object: 'billing_subscription',
  dimensions: [
    { name: 'plan', label: 'Plan', field: 'plan', type: 'string' },
    { name: 'month', label: 'Month', field: 'renews_at', type: 'date', dateGranularity: 'month' },
  ],
  measures: [
    { name: 'mrr', label: 'MRR', aggregate: 'sum', field: 'mrr', format: '0.0' },
    { name: 'active_subs', label: 'Active Subscriptions', aggregate: 'count' },
  ],
});

export const MrrByPlan = defineReport({
  name: 'billing_mrr_by_plan',
  label: 'MRR by Plan',
  type: 'summary',
  drilldown: true,
  dataset: 'billing_revenue',
  rows: ['plan'],
  values: ['mrr'],
});`,
    },
    sections: [
      {
        id: 'primitives',
        eyebrow: 'Bausteine für Berichte',
        title: 'Die Frage der Finanzabteilung beantworten, und weiter',
        copy:
          'Der Analysedienst wählt für jede Frage den passenden Weg: per SQL in der Datenbank, wo es geht, in der Runtime, wo es sein muss.',
        items: [
          {
            title: 'Aggregation und Gruppierung',
            body: '„MRR je Tarif“ ist die Summe des Datasets über eine Dimension. Summen, Anzahlen, Durchschnitte und Aufschlüsselungen folgen den Beziehungen zwischen Objekten.',
          },
          {
            title: 'Zeitreihen',
            body: 'Die Verlängerungen je Monat, das Ticketaufkommen je Woche: Gruppierung nach Tag, Woche oder Monat auf jedem Datum, mit richtiger Zeitzone.',
          },
          {
            title: 'Trichter',
            body: 'Von Test zu Bezahlung, von Antrag über Freigabe bis Erledigung: Übergangsquoten von Stufe zu Stufe über Statusfelder und Abläufe.',
          },
          {
            title: 'Dashboards',
            body: 'MRR-Diagramm, Zahl der aktiven Abos und Kündigungstabelle ergeben ein gemeinsames Dashboard, direkt neben den zugrunde liegenden Datensätzen.',
          },
          {
            title: 'Semantische Datasets',
            body: 'Benannte Kennzahlen und Dimensionen sorgen dafür, dass jedes Team und jede KI-Antwort dieselben Zahlen berechnet.',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: 'Die Designer für Dashboards und Berichte',
        title: 'Per Klick zusammengestellt, als Metadaten gespeichert',
        copy:
          'Dashboards und Berichte öffnen sich in Designern der quelloffenen ObjectStack Console. Was Sie zusammenklicken, wird als dieselbe prüfbare Definition gespeichert, die ein Agent schreibt.',
        items: [
          {
            title: 'Der Dashboard-Designer',
            body: 'Ein Klick auf ein Widget öffnet Titel, Diagrammtyp und Datenbindung. Neue Widgets wählen Sie aus über zehn Typen, und die Diagramme zeigen schon beim Gestalten echte Daten.',
          },
          {
            title: 'Der Berichtsdesigner',
            body: 'Aufbau in Bändern: Berichtskopf, Detail, Gruppen- und Seitenfuß. Text, Felder, Diagramme und Tabellen platzieren Sie auf der Fläche, die Vorschau zeigt das Ergebnis.',
          },
          {
            title: 'Bis zum Datensatz nachgehen',
            body: 'In Berichten mit Drilldown führt ein Klick auf die MRR-Zahl genau zu den Abos dahinter. Berechtigungen gelten auch auf diesem Weg.',
          },
          {
            title: 'Ein Dataset speist alles',
            body: 'Der Designer verbindet Widgets mit Datasets, nicht mit Rohtabellen. So nutzen Dashboard, Bericht und KI-Antwort dieselbe Definition von „Umsatz“.',
          },
        ],
      },
      {
        id: 'governed',
        eyebrow: 'Von Grund auf kontrolliert',
        title: 'Berichte beachten dieselben Befugnisse wie die App',
        copy:
          'Weil die Analyse in der Runtime läuft, ist das Berechtigungsmodell kein Nachtrag, sondern der Ausführungsweg.',
        items: [
          {
            title: 'Ergebnisse nach Berechtigung',
            body: 'Das Dashboard einer Regionalleitung summiert nur die Zeilen der eigenen Region. Maskierte Felder gelangen weder in Diagramme noch in Exporte.',
          },
          {
            title: 'Gleiche Regeln für KI und Menschen',
            body: 'Die KI antwortet innerhalb derselben Berechtigungen wie jedes Dashboard. Eine Antwort im Chat zeigt nie mehr als die Oberfläche.',
          },
          {
            title: 'Keine Abweichung durch Exporte',
            body: 'Berichte lesen aktuelle Objekte statt veralteter Kopien. Die Zahl in der Besprechung ist die Zahl im System.',
          },
        ],
      },
    ],
    table: {
      columns: ['Geschäftsbedarf', 'Die KI schreibt', 'Die Runtime liefert'],
      rows: [
        ['MRR je Tarif und Monat', 'Ein Dataset mit Kennzahlen und Dimensionen', 'Fertige Abfragen, Diagramme und Zwischenspeicher'],
        ['Eine neue KPI-Karte im Betriebs-Dashboard', 'Nichts, im Designer zusammenklicken', 'Widget-Einstellungen, echte Daten, als Metadaten gespeichert'],
        ['Übergangsquote der Pipeline je Phase', 'Einen Summenbericht über das Phasenfeld', 'Berechnung von Phase zu Phase und Trends'],
        ['Die KI fragen: „Wie lief das dritte Quartal?“', 'Nichts Neues, das Dataset genügt', 'Dieselben kontrollierten Zahlen, im Chat'],
      ],
    },
    checklistTitle: 'Was eine Prüfung der Analysen bestätigen sollte',
    checklist: [
      'Wichtige Kennzahlen sind einmal in Datasets definiert, nicht je Diagramm.',
      'Dashboards übernehmen Zeilen- und Feldrechte.',
      'Zeitreihen verwenden einheitliche Zeitzonen und Kalender.',
      'KI-Antworten beruhen auf denselben Definitionen wie Berichte.',
      'Kein Prozess exportiert Daten in eine schlechter kontrollierte Kopie.',
    ],
    faqs: [
      {
        question: 'Ersetzt das unser BI-Tool?',
        answer:
          'Für laufende Berichte über Geschäftsobjekte brauchen Sie kein zusätzliches System: Dashboards, Trichter und Zeitreihen laufen in der Plattform. Neben einem systemübergreifenden Data Warehouse funktioniert ObjectOS ebenso, denn Föderation und APIs machen die Objekte leicht nutzbar.',
      },
      {
        question: 'Was ist hier Open Source, und was ergänzt ObjectOS?',
        answer:
          'Aggregationen, Zeitreihen, Trichter, semantische Datasets, Drilldown und die Designer für Dashboards und Berichte gehören zur quelloffenen ObjectStack Runtime unter Apache-2.0, mit derselben Durchsetzung der Berechtigungen wie der Rest der Plattform. ObjectOS ergänzt den Assistenten für Fragen an Ihre Daten: Er antwortet im Chat aus denselben Datasets, innerhalb der Berechtigungen der fragenden Person, in Enterprise mit Audit und Leitplanken. Auf der offenen Runtime stellen Sie dieselben Fragen über einen beliebigen MCP-Client mit Ihrem eigenen Modell.',
      },
    ],
  } satisfies MarketingPage;

export default page;
