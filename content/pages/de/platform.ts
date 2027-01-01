import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.de;

const page = {
    slug: 'platform',
    navLabel: 'Plattform',
    title: 'ObjectOS-Plattform: Was KI-geschriebene Geschäfts-Apps trägt',
    description: `${p.descriptor}: KI-Entwicklung und Fragen in der App, Bereitstellung und Teambetrieb auf der offenen, kontrollierten ObjectStack Runtime.`,
    eyebrow: 'Plattform',
    heroTitle: 'Alles, was ein Geschäftssystem braucht. Bereit für den Produktivbetrieb.',
    lead: `Ihr Agent beschreibt das Geschäft als eine typisierte ObjectStack-Ontologie. Die offene ObjectStack Runtime leitet daraus Datenbank, APIs, Oberflächen nach Berechtigung, automatisierte Abläufe, Freigabelisten und Dashboards ab und setzt die Regeln bei jedem Aufruf durch. ${p.t4}`,
    primary: { label: 'Demo buchen', href: '/de/contact/' },
    secondary: { label: 'Mit Ihrem Agenten starten', href: '/de/agent-developer/' },
    metrics: [
      { value: '12', label: 'Typisierte Bausteine der Runtime, von Objekten und Berechtigungen bis zu KI-Tools und Datenquellen' },
      { value: '6', label: 'Funktionsbereiche, von der Datenmodellierung bis zur Analyse' },
      { value: '4 Prüfstufen', label: 'Typisiert, validiert, geprüft, kontrolliert: zwischen dem Agenten und Ihren Nutzern' },
    ],
    artifact: {
      eyebrow: 'Typisierte Metadaten, die Ihr Agent schreibt',
      title: 'Eine Definition. Dahinter eine ganze Anwendung.',
      body:
        'So sieht ein kontrolliertes Auftragsobjekt aus. Berechtigungssätze, Freigabe-Flows, Ansichten und KI-Tools sind weitere ObjectStack-Definitionen im selben prüfbaren Format. Tabellen, APIs, Oberflächen, Warteschlangen und Audit leitet die ObjectStack Runtime ab.',
      code: `import { ObjectSchema, Field } from '@objectstack/spec/data';

export const Order = ObjectSchema.create({
  name: 'sales_order',
  label: 'Order',
  fields: {
    customer: Field.lookup('crm_account', { label: 'Customer', required: true }),
    total: Field.currency({ label: 'Total', min: 0 }),
    discount: Field.percent({ label: 'Discount', max: 30 }),
    status: Field.select({
      label: 'Status',
      trackHistory: true,
      options: [
        { label: 'Draft', value: 'draft', default: true },
        { label: 'Submitted', value: 'submitted' },
        { label: 'Approved', value: 'approved' },
        { label: 'Fulfilled', value: 'fulfilled' },
      ],
    }),
  },
});`,
    },
    sections: [
      {
        id: 'capabilities',
        eyebrow: 'Funktionsübersicht',
        title: 'Sechs Funktionsbereiche, eine offene, kontrollierte Runtime',
        copy:
          'Dieselben Funktionen, die Sie von einer ausgereiften Geschäftsplattform erwarten. Nur schreibt hier Ihre KI die ObjectStack-Definition, und die Runtime setzt alles zusammen.',
        items: [
          {
            title: 'Datenmodellierung',
            body: 'Aus Objekten, Beziehungen und Validierungen werden Tabellen, Migrationen, eine Abfragesprache und REST-APIs, auf PostgreSQL, MySQL, SQLite, MongoDB und weiteren.',
            meta: 'Mehr dazu',
            href: '/de/data-modeling/',
          },
          {
            title: 'App-Oberflächen',
            body: 'Formulare, Ansichten und Dashboards entstehen direkt aus den Metadaten, und alle sehen genau das, was ihre Berechtigungen erlauben. Ein eigenes Frontend ist nicht nötig.',
            meta: 'Mehr dazu',
            href: '/de/app-ui/',
          },
          {
            title: 'Prozessautomatisierung',
            body: 'Flows, die dauerhaft pausieren und weiterlaufen, Auslöser per Datensatzänderung, Zeitplan und API, Hintergrundjobs und zuverlässige Webhook-Zustellung.',
            meta: 'Mehr dazu',
            href: '/de/automation/',
          },
          {
            title: 'Freigaben',
            body: 'Mehrstufige Freigaben nach Person, Rolle, Team und Hierarchie, mit Eskalation und Sperre des Datensatzes, solange die Entscheidung aussteht.',
            meta: 'Mehr dazu',
            href: '/de/approvals/',
          },
          {
            title: 'Berechtigungen und Sicherheit',
            body: 'Steuerung nach Rolle, Zeile und Feld, mit Teilen von Datensätzen, Mandantentrennung und unveränderlichem Audit-Trail.',
            meta: 'Mehr dazu',
            href: '/de/permissions/',
          },
          {
            title: 'Analysen und Berichte',
            body: 'Aggregationen, Zeitreihen, Trichter und Dashboards auf denselben kontrollierten Objekten, ohne ein separates BI-System anzubinden.',
            meta: 'Mehr dazu',
            href: '/de/analytics/',
          },
        ],
      },
      {
        id: 'ai-native',
        eyebrow: 'Für KI gebaut',
        title: 'Von Agenten geschrieben, von Menschen geprüft',
        copy:
          `Jede der genannten ObjectStack-Funktionen ist als Metadaten definiert. Deshalb funktioniert metadatengetriebene Entwicklung auch, wenn eine KI schreibt: Die Definition passt vollständig in den Kontext, die Diffs sind lesbar, und die Runtime setzt die Regeln durch. ObjectOS gibt es in drei Editionen, ${p.descriptor}. In Cloud ist das Fragen an die Daten eingebaut, Apps bauen mit KI ab dem Team-Tarif. Enterprise läuft auf Ihren eigenen Servern, mit Fragen und KI-Governance; das Bauen von Apps mit KI ist dort eine Vorschau.`,
        items: [
          {
            title: 'Mit KI bauen und fragen',
            body: 'Beschreiben Sie eine Änderung in eigenen Worten und prüfen Sie den Diff, oder stellen Sie Fragen zu aktuellen Geschäftsdaten, immer innerhalb der Berechtigungen der angemeldeten Person. Fragen gibt es in ObjectOS Cloud und Enterprise; das Bauen von Apps gehört zum Team-Tarif von Cloud und ist in Enterprise eine Vorschau.',
            meta: 'Mehr dazu',
            href: '/de/ai/',
          },
          {
            title: 'Tools und MCP',
            body: 'Objekte, Abfragen und Aktionen werden zu regelgeprüften Tools für Claude, Cursor oder jeden anderen MCP-Client: als Metadaten deklariert, ohne handgeschriebenen Verbindungscode.',
            meta: 'Mehr dazu',
            href: '/de/mcp/',
          },
          {
            title: 'Designer und Konsole',
            body: 'Die quelloffene Console zeigt die echte App, und Studio bearbeitet dieselben Metadaten visuell: Objektdesigner, Flow-Editor, Freigabe-Eingang, Berechtigungsmatrix und Audit-Ansicht. So geben Menschen allem, was die KI entwirft, den letzten Schliff.',
          },
          {
            title: 'Der Prüfablauf',
            body: 'Die Strukturänderung Ihres Agenten ist ein kompakter Metadaten-Diff, den ein Mensch vor dem Zusammenführen prüft. In ObjectOS Cloud wartet eine Änderung des AI Builder an einer laufenden App mit Datensätzen als Entwurf, bis ein Mensch sie veröffentlicht.',
            meta: 'Mehr dazu',
            href: '/de/product-tour/',
          },
        ],
      },
    ],
    table: {
      columns: ['Geschäftsbedarf', 'Die KI schreibt', 'Die ObjectStack Runtime leitet ab'],
      rows: [
        ['Eine Kundendatenbank mit API', 'Objekte, Felder, Beziehungen', 'Tabellen, Migrationen, Abfragesprache, REST-Endpunkte'],
        ['Oberflächen für jedes Team', 'Ansichten, Formulare, Dashboards', 'Eine fertige Oberfläche, die die Berechtigungen jeder Person beachtet'],
        ['Eine Freigabe, bevor Rabatte gewährt werden', 'Eine Flow-Regel mit Freigabeschritt', 'Freigabelisten, Eskalation, Datensatzsperre, Audit'],
        ['KI, die aus aktuellen Daten antwortet', 'Verträge für Tools und Aktionen', 'Regelgeprüfte MCP-Tools im Rahmen der angemeldeten Person'],
      ],
    },
    faqs: [
      {
        question: 'Welche Funktionen stecken im quelloffenen ObjectStack?',
        answer:
          'Die Runtime-Funktionen auf dieser Seite (Daten, Oberfläche, Automatisierung, Freigaben, Berechtigungen, Analyse) gehören zum quelloffenen ObjectStack unter Apache-2.0: Protokoll, Kernel, CLI, Produktions-Runtime, Console und MCP-Server, ohne Funktionsunterschied zwischen Entwicklung und Produktion. Die KI bringen Sie selbst mit: Ein Coding-Agent schreibt Metadaten als Quelldateien, und jeder MCP-Client kann Ihre Objekte abfragen. Den AI Builder und das Fragen in der App fügt ObjectOS hinzu, in Cloud und in Enterprise.',
      },
      {
        question: 'Läuft das auf unserer eigenen Infrastruktur?',
        answer:
          'Ja. ObjectOS Community hosten Sie kostenlos selbst, mit eigener KI über MCP. ObjectOS Enterprise ist die lizenzierte Edition mit KI in der App, KI-Governance und Steuerungsfunktionen für Unternehmen, auf Ihrem eigenen Modell oder Schlüssel und mit Enterprise-Support. Beide laufen in einer VPC, auf lokalen Servern oder in einem abgeschotteten Netz (Enterprise mit Offline-Lizenz), mit lokalen Modellen und Ihrer eigenen Secret-Verwaltung. Eine Installation läuft heute auf einem Knoten, mit Backup und Wiederherstellung; Hochverfügbarkeit über mehrere Replikate ist in Entwicklung und wird noch nicht angeboten.',
      },
    ],
  } satisfies MarketingPage;

export default page;
