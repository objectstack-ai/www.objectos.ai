import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.de;

const page = {
    slug: 'product-tour',
    navLabel: 'Produkt-Tour',
    title: 'ObjectOS-Produkt-Tour: von der Anforderung zur kontrollierten App',
    description:
      'So bringen Teams mit ObjectOS eine ObjectStack-App von der Anforderung in den Produktivbetrieb: typisierte Metadaten, ein von Menschen geprüfter Diff und kontrollierter Betrieb.',
    eyebrow: 'Produkt-Tour',
    heroTitle: 'Von einer Anforderung zur kontrollierten Anwendung.',
    lead: `${p.t2} ${p.t4}`,
    primary: { label: 'Mit Ihrem Agenten starten', href: '/de/agent-developer/' },
    secondary: { label: 'Das Vertrauensmodell ansehen', href: '/de/trust-center/' },
    metrics: [
      { value: '4 Prüfstufen', label: 'Typisiert, validiert, geprüft, kontrolliert: zwischen dem Agenten und Ihren Nutzern' },
      { value: '1 Definition', label: 'Datenbank, REST-API, Client-SDK, Oberfläche und MCP-Tools folgen alle daraus' },
      { value: 'Ganz im Blick', label: 'Apps, klein genug, dass die KI sie ganz erfasst: Das mitgelieferte CRM lässt sich vollständig laden' },
    ],
    artifact: {
      eyebrow: 'Was geprüft wird',
      title: 'Der Diff ist die Grenze.',
      body:
        'Statt eine Person eine generierte Codebasis prüfen zu lassen, gibt ObjectStack dem Agenten eine offene, typisierte Definitionsschicht zum Ändern: Objekte, Felder, Ansichten, Berechtigungen, Workflows, Aktionen, APIs und Tools.',
      code: `import { ObjectSchema, Field } from '@objectstack/spec/data';

export const Case = ObjectSchema.create({
  name: 'support_case',
  label: 'Case',
  fields: {
    subject: Field.text({ label: 'Subject', required: true, searchable: true }),
    customer: Field.lookup('crm_account', { label: 'Customer' }),
    priority: Field.select({
      label: 'Priority',
      options: [
        { label: 'Low', value: 'low', default: true },
        { label: 'Normal', value: 'normal' },
        { label: 'Urgent', value: 'urgent', color: '#EF4444' },
      ],
    }),
    status: Field.select({
      label: 'Status',
      trackHistory: true,
      options: [
        { label: 'New', value: 'new', default: true },
        { label: 'Triage', value: 'triage' },
        { label: 'Waiting', value: 'waiting' },
        { label: 'Resolved', value: 'resolved' },
      ],
    }),
  },
});`,
    },
    sections: [
      {
        id: 'flow',
        eyebrow: 'So funktioniert es',
        title: 'Der kontrollierte Entwicklungsablauf',
        copy:
          'Der Ablauf ist für die zwei Leser gemacht, auf die es ankommt: die KI, die das System schreibt, und den Menschen, der es verstehen und freigeben muss.',
        items: [
          {
            title: '1. Die Änderung beschreiben',
            body: 'Beginnen Sie mit einem echten Bedarf: einer Fallliste, einer Freigabekette, einem Einkaufsablauf, einem Kundenportal oder einem Workflow, der schon Verantwortliche und Regeln hat.',
            meta: 'Absicht des Menschen',
          },
          {
            title: '2. Der Agent schreibt Metadaten',
            body: 'Der Coding-Agent bearbeitet ObjectStack-Definitionen in Strict TypeScript, die den veröffentlichten Zod-Schemas entsprechen müssen, statt Controller, Oberflächen, Migrationen, APIs und Berechtigungscode einzeln zu erzeugen.',
            meta: 'Die KI schreibt',
          },
          {
            title: '3. Ein Mensch gibt frei',
            body: 'Nach bestandener Validierung prüft jemand einen kompakten Diff: Feldnamen, Beziehungen, Berechtigungen, Statusübergänge, Workflow-Regeln und freigegebene Tools.',
            meta: 'Prüfung durch Menschen',
          },
          {
            title: '4. Die Runtime liefert die Oberflächen',
            body: 'Die ObjectStack Runtime leitet Tabellen, Ansichten, Formulare, ObjectQL, APIs, Audit-Trails, MCP-Tools und Verwaltungsoberflächen ab. ObjectOS betreibt die fertige App in Produktion.',
            meta: 'Runtime-Schicht',
          },
          {
            title: '5. Agenten arbeiten innerhalb der Regeln',
            body: 'Die KI fragt ab und handelt über kontrollierte Tools, die Identität, Datensatz- und Feldregeln, Freigaben und Audit-Log übernehmen.',
            meta: 'Kontrollierte KI',
          },
        ],
      },
      {
        id: 'connect',
        eyebrow: 'Bestehende Systeme',
        title: 'Eine Objektschicht neben den führenden Systemen, standardmäßig nur lesend',
        copy:
          `Der größte Teil des Werts von Unternehmenssoftware steckt schon in Datenbanken, ERP, CRM, Ticketsystemen, Dateien und Eigenentwicklungen. ObjectStack kann eine laufende Datenbank als externe Datenquelle anbinden und Agenten ein klares Objektmodell darüber geben: standardmäßig nur lesend und noch in einem frühen Stadium; das führende System schreibt weiterhin die Zeilen. Mit ${p.descriptor} betreiben Teams die Apps, die auf diesem Modell entstehen.`,
        items: [
          {
            title: 'Die laufende Datenbank anbinden',
            body: 'Binden Sie sie als Datenquelle an, zunächst nur lesend oder mit einem Datenbankbenutzer ohne Schreibrechte, und modellieren Sie die wichtigen Tabellen als Objekte, Beziehungen, berechnete Felder und Aktionen. Schreibzugriff schalten Sie bewusst je Objekt frei, sobald Sie dem Modell vertrauen.',
          },
          {
            title: 'Befugnisse klar benennen',
            body: 'Jedes Objekt sagt, wer lesen, schreiben, freigeben, exportieren, automatisieren oder es als Tool bereitstellen darf. Diese Befugnisse bleiben bei der Prüfung sichtbar.',
          },
          {
            title: 'Neue Oberflächen darauf aufbauen',
            body: 'Dieselbe Definition trägt interne Apps, Dashboards, Portale, Workflows, APIs, Berichte und Tools für KI-Agenten.',
          },
        ],
      },
    ],
    table: {
      columns: ['Schicht', 'Die KI schreibt', 'Die ObjectStack Runtime leitet ab'],
      rows: [
        ['Datenmodell', 'Objekte, Felder, Beziehungen, Validierungen', 'Tabellen, Migrationen, ObjectQL, generierte APIs'],
        ['Bedienung', 'Ansichten, Formulare, Dashboards, Aktionen', 'Fertige Oberfläche, Navigation, Statusanzeigen, Zugriffsprüfung'],
        ['Governance', 'Rollen, Zeilenregeln, Feldregeln, Freigaben', 'Durchsetzung zur Laufzeit, Audit-Log, Tools im Rahmen der Person'],
        ['KI-Schnittstelle', 'Agenten-Tools, Skills, Prompts, Aktionsverträge', 'Bereitstellung über MCP, Regelprüfung, Ausführungsprotokoll'],
      ],
    },
    checklistTitle: 'Was eine prüfende Person beantworten können muss',
    checklist: [
      'Welche Geschäftsobjekte haben sich geändert?',
      'Welche Personen, Rollen und Agenten haben Befugnisse hinzubekommen?',
      'Welche Aktionen brauchen vor der Ausführung eine Freigabe?',
      'Welche Daten dürfen die Runtime verlassen, falls überhaupt?',
      'Was steht nach der Änderung im Audit-Log?',
    ],
    faqs: [
      {
        question: 'Ist ObjectOS ein Low-Code-Baukasten?',
        answer: `Nein. Low-Code macht es Menschen meist leichter, Oberflächen zusammenzubauen. ObjectOS (${p.descriptor}) geht anders vor. ${p.t1} Ein Agent schreibt sie, ein Mensch prüft den Diff, und die ObjectStack Runtime hält die Metadaten prüfbar und setzt die Regeln bei jedem Aufruf durch.`,
      },
      {
        question: 'Worin unterscheiden sich ObjectStack und ObjectOS?',
        answer: `ObjectStack ist der quelloffene Unterbau: Er definiert die Anwendung als eine offene, versionierte Geschäftsontologie und führt sie aus, mit Objekten und Feldern, Beziehungen, Aktionen, Berechtigungen, Flows sowie Agenten- und Tool-Definitionen. ObjectOS (${p.descriptor}) ergänzt das Bauen und Fragen mit KI in der App, den Teambetrieb, die Wahl der Bereitstellung und den Enterprise-Support. ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
