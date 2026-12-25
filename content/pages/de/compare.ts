import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.de;

const page = {
    slug: 'compare',
    navLabel: 'Im Vergleich',
    title: 'ObjectStack im Vergleich, und wann es nicht passt',
    description:
      'ObjectStack neben Wissensontologien, semantischen Schichten, operativen Ontologien, metadatengetriebenen Plattformen und KI-Codegenerierung: Stärken, der entscheidende Unterschied und was heute nicht passt.',
    eyebrow: 'Im Vergleich',
    heroTitle: 'Fünf Dinge, mit denen es verglichen wird. Es ist keines davon.',
    lead:
      `Das Wort Ontologie bezeichnet 2026 mehrere verschiedene Dinge, und die Produkte dahinter lösen verschiedene Probleme. Diese Seite stellt ObjectStack neben die fünf, mit denen es am ehesten verglichen wird: drei, die das Wort verwenden, und zwei, die dieselbe Frage ohne das Wort beantworten. Dann sagt sie, wo die anderen stärker sind und wo ObjectStack heute nicht passt. Was es stattdessen ist: ${p.t2}`,
    primary: { label: 'Demo buchen', href: '/de/contact/' },
    secondary: { label: 'Mit Ihrem Agenten starten', href: '/de/agent-developer/' },
    metrics: [
      { value: '5 Arten', label: 'zum Vergleich: drei verwenden das Wort Ontologie, zwei beantworten dieselbe Frage ohne es' },
      { value: '4 Fälle', label: 'in denen eine andere Kategorie stärker ist: vorhandene Datenbestände, Schlussfolgern, algorithmenlastige Arbeit, Reife des Ökosystems' },
      { value: '5 Aufgaben', label: 'die heute nicht passen, vom Kern-ERP eines Konzerns bis zu allem, was eine zertifizierte Plattform verlangt' },
    ],
    artifact: {
      eyebrow: 'Gut geeignet',
      title: 'Wofür es heute passt',
      body:
        'ObjectStack ist für Geschäftsanwendungen gedacht, deren Definition Ihnen gehören soll, die KI schreibt und Agenten bedienen. Fünf Arten von Arbeit passen heute dazu. Was nicht passt, folgt nach dem Vergleich, und die fünf Fragen vor dem Start stehen am Ende.',
      steps: [
        'Neue Geschäftsanwendungen: CRM, Tickets, Freigaben, Betrieb und interne Werkzeuge. Sie bestehen großteils aus Objekten, Beziehungen, Aktionen, Berechtigungen und Flows, also genau dem, was die Ontologie deklariert.',
        'Teams, in denen eine Person oder wenige das Geschäft definieren können. Der Agent schreibt, aber jemand muss wissen, was da stehen soll. Je weniger Menschen sich einig sein müssen, desto schneller läuft es.',
        'Softwareanbieter mit vielen Branchen-Apps. Jede Branche ist eine Definition auf derselben Runtime; verschieden ist die Definition, nicht der Unterbau.',
        'Die vielen Abteilungs-Apps rund um ein Kern-ERP: Lieferantenaufnahme, Prüfungen, interne Anträge. Aus Dateien, die per E-Mail kursieren, werden typisierte Definitionen in einem Repository.',
        'Backoffices, die von Anfang an von Agenten bedient werden sollen. Jede Installation ist standardmäßig ein MCP-Server: Objekte und freigegebene Aktionen sind Tools, und Berechtigungen bestimmen, was ein Agent aufrufen darf.',
      ],
    },
    sections: [
      {
        id: 'categories',
        eyebrow: 'Fünf Kategorien',
        title: 'Was es ist, was es gut kann, der eine Unterschied',
        copy:
          'Jeder Eintrag betrachtet eine Kategorie als Ganzes; einzelne Produkte weichen ab. Genannt ist jeweils der Unterschied, der entscheidet, ob sie Ihre Frage beantwortet.',
        items: [
          {
            title: 'Wissensontologien',
            body: 'RDF und OWL, die W3C-Standards, um ein Fachgebiet als Aussagen, Klassen, Eigenschaften und Axiome zu beschreiben, samt Werkzeugen wie dem Editor Protégé; ein Reasoner leitet nicht gespeicherte Fakten ab und prüft die Widerspruchsfreiheit. Stark bei gemeinsamen Vokabularen über Organisationen hinweg, beim Zusammenführen von Daten, die nie füreinander entworfen wurden, und bei Antworten durch Schlussfolgerung. Der Unterschied: Eine Wissensontologie beschreibt ein Gebiet, niemand führt sie als Anwendung aus. Die Ontologie von ObjectStack hat keine Axiome und keinen Reasoner, sie wird validiert und dann ausgeführt.',
            meta: 'Verwendet das Wort',
          },
          {
            title: 'Semantische und Kontextschichten über vorhandenen Daten',
            body: 'Eine Schicht, die Daten an anderen Orten für Agenten und Analysten verständlich macht: Fachbegriffe, Kennzahlen, Beziehungen und Kontext über Warehouses, Lakehouses und operativen Datenbanken. Ende 2026 gehören dazu das Ontologie-Element in Microsoft Fabric IQ (Vorschau), Databricks Genie mit Metric Views im Unity Catalog, semantische Sichten in Snowflake, AWS Context und Google Cloud Knowledge Catalog; in Open Source semantische Kennzahlenschichten und Gedächtnisgraphen für Agenten. Stark bei einheitlicher Bedeutung über große Bestände, ohne Daten zu bewegen; überwiegend lesend, manche ergänzen Regeln und Aktionen. Der Unterschied: Das führende System bleibt, wo es war. Die Ontologie von ObjectStack ist das System; Datenbank, API, Oberfläche und Agenten-Tools werden daraus abgeleitet.',
            meta: 'Verwendet das Wort',
          },
          {
            title: 'Operative Ontologien über bestehenden Systemen',
            body: 'Objekte, Verknüpfungen, Aktionen und Berechtigungen über Daten aus anderen Systemen, mit Rückschreiben der Änderungen. Referenz ist die Palantir Ontology: Ein Aktionstyp bündelt Änderungen an Objekten und Verknüpfungen mit Prüfung und Nebenwirkungen, und das Rückschreiben hält sie mit den Quelldaten synchron. Stark als ein kontrolliertes Modell über viele große Systeme, die bleiben, wo sie sind. Der Unterschied: Es bleibt eine Schicht über Systemen an anderen Orten und im Fall von Palantir eine proprietäre Plattform. ObjectStack leitet Datenbankschema, API, Oberfläche und MCP-Tools aus der Definition ab und steht unter Apache-2.0.',
            meta: 'Verwendet das Wort',
          },
          {
            title: 'Metadatengetriebene Anwendungsplattformen',
            body: 'Plattformen, die aus Metadaten Tabellen, APIs und Oberflächen erzeugen, die nächsten Verwandten. Die Metadaten von Salesforce sind der Vorfahr; zu den Open-Source-Verwandten zählen Frappe Framework mit ERPNext, Odoo, NocoBase, Payload und Twenty, mehrere bieten inzwischen MCP-Server. Stark darin, schnell Geschäftsanwendungen auf erprobter Basis zu bauen, mit fertigen Apps, Modulen und Anbindungen. Der Unterschied: wo die Definition liegt und für wen sie geschrieben ist. Meist sind Metadaten dort Konfiguration in der Datenbank der Plattform, bearbeitet über deren Oberfläche; wo sie Code sind, ist es Framework-Code. Die Definition von ObjectStack ist typisiertes, deklaratives TypeScript in Ihrem Repository: versioniert, als Diff geprüft, vor dem Start von os validate kontrolliert und so geformt, dass KI sie schreiben kann.',
            meta: 'Dieselbe Frage',
          },
          {
            title: 'KI-Codegenerierung',
            body: 'Ein Agent schreibt aus einem Prompt eine herkömmliche Codebasis: Schema, Handler, Komponenten und den Kitt dazwischen. Stark ist: Es gibt keine Grenze durch eine Runtime, alles, was Code kann, ist möglich. Der Unterschied: Das Ergebnis ist weiterhin Code. Er wächst, seine Schichten driften auseinander, und ab einer gewissen Größe kann ihn kein Agent mehr als Ganzes erfassen. Tests und Typprüfung messen den Code an sich selbst; eine Definition des Geschäfts, an der man ihn messen könnte, gibt es nicht. ObjectStack behält die Definition und verlagert den Code in die Runtime; eine falsche Definition wird beim Schreiben abgewiesen, nicht erst beim Ausfall in Produktion.',
            meta: 'Dieselbe Frage',
          },
        ],
      },
      {
        id: 'stronger',
        eyebrow: 'Wo die anderen stärker sind',
        title: 'Vier Fälle für eine andere Wahl',
        copy:
          'Ein Vergleich, der nur Siege aufzählt, ist Werbung. In diesen vier Fällen liegt eine andere Kategorie von Anfang an vorn.',
        items: [
          {
            title: 'Vorhandene Daten und Altsysteme',
            body: 'Semantische und Kontextschichten, operative Ontologien. Liegen die Daten bereits in Warehouse, Lakehouse und einem Dutzend Systemen, setzen diese genau dort an. Die Föderation von ObjectStack ist jung und standardmäßig nur lesend; sie ist kein Weg, ein Modell über einen ganzen Bestand zu legen.',
          },
          {
            title: 'Schlussfolgern über heterogene Daten',
            body: 'Wissensontologien. Nicht gespeicherte Fakten ableiten, nach Axiomen einordnen, Widersprüche prüfen, Vokabulare angleichen: Das leistet ein Reasoner, und ObjectStack hat keinen.',
          },
          {
            title: 'Algorithmenlastige Arbeit und ungewöhnliche Oberflächen',
            body: 'Code. Ein Optimierer, eine Simulation, ein Zeicheneditor, ein Spiel: Schreiben Sie Code. ObjectStack kann einen Algorithmus als Aktion einbinden, aber die Oberfläche entsteht servergesteuert aus Metadaten; was keiner Geschäfts-App ähnelt, baut man leichter direkt.',
          },
          {
            title: 'Reife des Ökosystems und Anbindungen',
            body: 'Die Metadaten-Plattformen. Salesforce, Odoo und ERPNext bringen Jahre im Produktiveinsatz, fertige Anwendungen, Marktplätze und Implementierungspartner mit. ObjectStack ist jünger; rechnen Sie damit, mehr selbst zu bauen.',
          },
        ],
      },
      {
        id: 'not-a-fit',
        eyebrow: 'Wann Sie es nicht nutzen sollten',
        title: 'Heute nicht geeignet',
        copy:
          'ObjectStack ist quelloffene Software, die Sie selbst betreiben, für Geschäftsanwendungen, deren Definition Ihnen gehören soll. Diese fünf Aufgaben liegen heute außerhalb; ehrlich gesagt sollten Sie darum herum bauen oder etwas anderes wählen.',
        items: [
          {
            title: 'Kern-ERP oder Finanzsystem eines Großunternehmens ersetzen',
            body: 'Hauptbuch, Konsolidierung, Steuern und Gehalt bringen Vorschriften und Sonderfälle mit, die Standardsysteme bereits abbilden. Bauen Sie um diesen Kern herum, statt ihn zu ersetzen.',
          },
          {
            title: 'Aufgaben, deren Wert in der Integration vieler Systeme liegt',
            body: 'ObjectStack kann eine externe Datenbank als Datenquelle föderieren, aber das ist jung und standardmäßig nur lesend; Schreiben muss an Datenquelle und Objekt ausdrücklich erlaubt werden. Geht es vor allem darum, bestehende Systeme für Agenten lesbar zu machen, passt eine Schicht darüber besser.',
          },
          {
            title: 'Analysen über Data Lakes',
            body: 'Die Analyse definiert Kennzahlen über die eigenen Objekte der App für deren Berichte und Dashboards. Einen Data Lake abzufragen ist nicht ihre Aufgabe.',
          },
          {
            title: 'Algorithmenlastige Bereiche wie Preisbildung oder Planung',
            body: 'Es sei denn, der Algorithmus wird als Aktion eingebunden. Die Ontologie deklariert, was getan werden kann, sie drückt keinen Optimierer aus. Schreiben Sie ihn als Code hinter einer Aktion, dann gelten Berechtigungen, Audit und Agentenzugriff wie bei jeder anderen.',
          },
          {
            title: 'Aufgaben, die eine zertifizierte Plattform verlangen',
            body: 'ObjectStack selbst trägt keine Compliance-Zertifizierung. Muss etwas auf einer zertifizierten Plattform laufen, liegt die Zertifizierung Ihrer Installation bei Ihnen.',
          },
        ],
      },
      {
        id: 'in-depth',
        eyebrow: 'Im Detail',
        title: 'Die Vergleiche, Produkt für Produkt',
        copy:
          'Oben nach Kategorie, hier nach Produkt. Jeder Beitrag nennt zuerst die Stärken der anderen Seite, dann den einen Punkt, auf den es ankommt. Das Etikett zeigt die Kategorie auf dieser Seite.',
        items: [
          {
            title: 'Ontologie, semantische Schicht und Wissensgraph',
            body: 'Eine semantische Schicht definiert, was eine Zahl bedeutet; ein Wissensgraph speichert, was womit verbunden ist; nur eine Ontologie trägt Aktionen und Berechtigungen. Mit Entscheidungstabelle.',
            meta: 'Wissensontologien',
            href: '/en/blog/ontology-vs-semantic-layer-vs-knowledge-graph/',
          },
          {
            title: 'Fabric IQ, Palantir, Unity Catalog, Snowflake und Looker',
            body: 'Fünf Anbieter haben zwischen November 2025 und August 2026 eine Unternehmensontologie oder semantische Schicht veröffentlicht, Punkt für Punkt verglichen: Objekte, Beziehungen, Aktionen, Berechtigungen, Agentenschnittstellen.',
            meta: 'Semantische Schichten · Operative Ontologien',
            href: '/en/blog/enterprise-ontology-platform-comparison/',
          },
          {
            title: 'Offene und geschlossene Unternehmensontologien',
            body: 'Das Protokoll ist offen, die Definition bleibt in der Plattform: Wem gehört nach den fünf Starts die Geschäftssemantik?',
            meta: 'Semantische Schichten',
            href: '/de/blog/enterprise-ontology-race-open-vs-closed/',
          },
          {
            title: 'Airtable Omni und kontrollierte KI-App-Plattformen',
            body: 'Natürliche Sprache über Tabellen ist stark. Für ein führendes System zählt, ob eine KI-Änderung an Berechtigungen, Feldern und Flows vor der Auslieferung ein prüfbarer Diff wird.',
            meta: 'Metadatengetriebene Plattformen',
            href: '/de/blog/airtable-omni-vs-governed-ai-app-platform/',
          },
          {
            title: 'Retool und kontrollierte KI-App-Plattformen',
            body: 'RBAC, Audit-Log, SSO und Self-Hosting von Retool sind stark. Zu vergleichen ist die fachliche Befugnis: Erstattungen, Freigaben und Schreibzugriffe, verteilt über JavaScript-Bindungen, lassen sich nicht als Diff prüfen.',
            meta: 'Metadatengetriebene Plattformen',
            href: '/de/blog/retool-vs-ai-native-app-platform/',
          },
          {
            title: 'Bindung an Power Platform: Dataverse, Azure und die Abwägung zum Self-Hosting',
            body: 'Identität, Teams, Dynamics und Abrechnung in einem Mandanten sind ein echter Vorteil. Datenhoheit, Kosten bei Wachstum und die Prüfung von KI-Änderungen sollten Sie vorher einrechnen.',
            meta: 'Metadatengetriebene Plattformen',
            href: '/de/blog/power-platform-lock-in-dataverse-self-host/',
          },
          {
            title: 'Agentforce und eine offene, selbst gehostete Runtime',
            body: 'Agentforce, Copilot Studio und ServiceNow-Agenten sind in ihren Ökosystemen stark. Die Frage ist, ob Ihre Daten, Abläufe und Berechtigungen in demselben liegen.',
            meta: 'Metadatengetriebene Plattformen',
            href: '/de/blog/beyond-agentforce-copilot-open-runtime/',
          },
          {
            title: 'Ist Lovable sicher für den Produktivbetrieb?',
            body: 'Für Prototypen gut. Im Produktivbetrieb zählt, wer die Zugriffskontrolle prüfen kann: Die Grenze muss sichtbar sein, durchgesetzt und auf dem Server freigegeben.',
            meta: 'KI-Codegenerierung',
            href: '/de/blog/is-lovable-safe-for-production/',
          },
          {
            title: 'Technische Schulden durch Vibe Coding',
            body: 'KI-Code liefert schnell einen Prototyp. Das Problem kommt Monate später, wenn niemand die Umsetzung ganz gelesen hat und niemand die fachlichen Abwägungen darin erklären kann.',
            meta: 'KI-Codegenerierung',
            href: '/de/blog/vibe-coding-technical-debt-2026/',
          },
        ],
      },
    ],
    table: {
      eyebrow: 'Nebeneinander',
      title: 'Jede Kategorie als Ganzes, gemessen an den vier Versprechen',
      columns: ['Kategorie', `${p.t3[0]} · ${p.t3[1]} · ${p.t3[2]}`, `${p.t3[3]} · Ist selbst das System`],
      rows: [
        ['Wissensontologien', 'Nein, wird schlussfolgernd ausgewertet · Möglich · Nur Abfragen', 'Ja, offene Standards · Nein'],
        ['Semantische und Kontextschichten', 'Nein, wird abgefragt · Möglich · Überwiegend lesend', 'Unterschiedlich · Nein, eine Schicht'],
        ['Operative Ontologien', 'Nur Aktionen · Möglich · Ja', 'Meist beim Anbieter · Nein, eine Schicht'],
        ['Metadatengetriebene Plattformen', 'Ja · Unterschiedlich · Oft, über MCP', 'Unterschiedlich · Ja'],
        ['KI-Codegenerierung', 'Ja · Ja · Wenn Sie es bauen', 'Ja · Ja'],
        ['ObjectStack', 'Ja · Ja, mit Prüfung · Ja, standardmäßig', 'Ja, Apache-2.0 · Ja'],
      ],
    },
    checklistTitle: 'Fünf Fragen vor dem Start',
    checklist: [
      'Was wir haben: die Objekte und ihre Felder.',
      'Wie es zusammenhängt: Verweise und Haupt-Detail-Beziehungen.',
      'Was getan werden kann: die Aktionen, die Menschen oder Agenten an einem Datensatz ausführen dürfen.',
      'Wer es darf: Berechtigungssätze, Zeilen- und Feldsicherheit, Teilen.',
      'Was wann geschieht: Datensatzauslöser, geplante Jobs, Freigaben, Workflows.',
    ],
    faqs: [
      {
        question: 'Ist ObjectStack eine semantische Schicht?',
        answer:
          'Nein. Eine semantische Schicht ist eine rein lesende Abbildung über bestehenden Systemen: Sie beschreibt das Geschäft, führt es aber nicht aus. Die Ontologie von ObjectStack ist das System; Datenbank, API, Oberfläche und Agenten-Tools werden daraus abgeleitet. Eine externe Datenquelle lässt sich föderieren, standardmäßig nur lesend und noch früh. ObjectStack ersetzt auch keine semantische Schicht über einem Warehouse; wer ernsthaft BI betreibt, wird sie weiterhin wollen.',
      },
      {
        question: 'Ist es eine Low-Code-Plattform?',
        answer:
          'Die metadatengetriebenen Plattformen sind die nächsten Verwandten, die Ähnlichkeit ist also echt. Der Unterschied liegt darin, wo die Definition liegt und für wen sie geschrieben ist: Dort sind Metadaten meist Konfiguration in der Datenbank der Plattform, bearbeitet über deren Oberfläche. Die Definition von ObjectStack ist typisiertes, deklaratives TypeScript in Ihrem Repository: versioniert, als Diff geprüft, vor dem Start von os validate kontrolliert und so geformt, dass KI sie schreiben kann.',
      },
      {
        question: 'Warum lässt man den Agenten nicht einfach den Code schreiben?',
        answer:
          'Manchmal sollten Sie das: Code hat keine Grenze durch eine Runtime, und ein Optimierer, eine Simulation, ein Zeicheneditor oder ein Spiel ist direkt einfacher gebaut. Bei einer Geschäftsanwendung bleibt das Ergebnis aber Code: Er wächst, die Schichten driften auseinander, ab einer gewissen Größe erfasst ihn kein Agent mehr ganz, und es fehlt die Definition des Geschäfts, an der man ihn prüfen könnte. ObjectStack behält die Definition, verlagert den Code in die Runtime und weist eine falsche Definition schon beim Schreiben ab.',
      },
      {
        question: 'Wie lange dauert die erste Ontologie?',
        answer:
          'Kann das Team die fünf Fragen oben beantworten, ist es die Arbeit eines Tages, weil ein Agent schreibt. Kann es das nicht, hilft noch kein Werkzeug, auch dieses nicht. Die erste Investition sind Antworten auf diese fünf Fragen, nicht eine Installation.',
      },
      {
        question: 'Wo steht ObjectOS in diesem Vergleich?',
        answer: `Es ist keine sechste Kategorie. ${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
