import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.de;

const page = {
    slug: 'mcp',
    navLabel: 'Tools und MCP',
    title: 'ObjectStack-MCP-Server: Ihre Geschäftsobjekte als kontrollierte KI-Tools',
    description:
      'Der Server @objectstack/mcp macht aus Objekten, Abfragen und Aktionen regelgeprüfte Tools für Claude, Cursor oder jeden MCP-Client. Berechtigungen gelten bei jedem Aufruf.',
    eyebrow: 'Tools und MCP',
    heroTitle: 'Ihre Geschäftsobjekte als kontrollierte Tools für jede KI.',
    lead:
      `Die meisten Unternehmen verbinden KI und Daten mit handgeschriebenem Code, der an allen Kontrollen vorbeiführt. ObjectStack erzeugt kontrollierte Tools stattdessen aus der Ontologie. „${p.t3[2]}“ ist eines der vier Versprechen: Die Objekte Ihrer Definition und die Aktionen, die sie freigibt, werden zu MCP-Tools, aufgerufen mit den Berechtigungen, Freigaben und dem Audit der angemeldeten Person, egal mit welchem Modell: Claude, Cursor oder ganz lokal. Der MCP-Server gehört zum offenen Framework und ist in jeder Edition standardmäßig aktiv; auch ${p.descriptor} nutzen denselben Server.`,
    primary: { label: 'MCP-Dokumentation lesen (Englisch)', href: 'https://docs.objectos.ai/docs/configure/mcp' },
    secondary: { label: 'Mit Ihrem Agenten starten', href: '/de/agent-developer/' },
    metrics: [
      { value: 'Automatisch', label: 'Tools für Abfragen, Schema und Aktionen registrieren sich selbst aus Ihren Objekten' },
      { value: 'Jeder Client', label: 'Claude, Cursor, lokale Modelle oder Ihre eigene Agenten-Umgebung' },
      { value: 'Mit eigenen Rechten', label: 'Zeilen- und Feldregeln gelten bei jedem Tool-Aufruf' },
    ],
    artifact: {
      eyebrow: 'In Minuten verbunden',
      title: 'Verbinden Sie jeden MCP-Client mit Ihrer Runtime.',
      body:
        'Jede ObjectStack-Installation stellt MCP bereits unter /api/v1/mcp bereit: standardmäßig aktiv, ohne weitere Installation. Ein Befehl oder ein Eintrag in Ihrer Client-Konfiguration verbindet das Modell mit Ihren kontrollierten Objekten. Danach wird jede Abfrage und jede Aktion gegen die Berechtigungen der angemeldeten Person geprüft.',
      code: `# Claude Code: Der erste Tool-Aufruf öffnet die Anmeldung im Browser
claude mcp add --transport http my-app \\
  https://your-deployment.example.com/api/v1/mcp

# Beliebiger MCP-Client (.mcp.json), mit API-Schlüssel
{
  "mcpServers": {
    "objectstack": {
      "type": "http",
      "url": "https://your-deployment.example.com/api/v1/mcp",
      "headers": { "x-api-key": "osk_..." }
    }
  }
}`,
    },
    sections: [
      {
        id: 'tools',
        eyebrow: 'Was die KI bekommt',
        title: 'Tools, die Ihr Geschäft schon kennen',
        copy:
          'Weil die Tools aus der Ontologie entstehen, die die Anwendung definiert, sieht die KI echte Objekte, echte Beziehungen und echte Aktionen, keinen rohen Datenbankauszug.',
        items: [
          {
            title: 'Geschäftsobjekte abfragen',
            body: 'Kunden, Aufträge, Fälle, was immer Ihre Definitionen abbilden: suchen, filtern und Beziehungen folgen, mit dem Schema als Kontext.',
          },
          {
            title: 'Freigegebene Aktionen ausführen',
            body: 'Nur Aktionen, die die Metadaten ausdrücklich freigeben, werden zu aufrufbaren Tools: einen Fall zuweisen, einen Flow starten, eine Zusammenfassung erstellen. Nichts geschieht implizit.',
          },
          {
            title: 'Schema einsehen',
            body: 'Agenten können Objekt- und Felddefinitionen lesen, um ihre Arbeit zu planen, begrenzt auf das, was die angemeldete Person sehen darf.',
          },
        ],
      },
      {
        id: 'governance',
        eyebrow: 'Dieselben Regeln wie für Menschen',
        title: 'Ein Tool-Aufruf ist nur eine weitere kontrollierte Anfrage',
        copy:
          'Der MCP-Server sitzt in der Runtime, nicht daneben. Es gibt also keine Hintertür: Jeder Aufruf durchläuft dieselbe Prüfung wie ein Klick in der Oberfläche.',
        items: [
          {
            title: 'Angemeldete Identität',
            body: 'Tool-Aufrufe tragen die Identität der Person. Regeln auf Zeilen- und Feldebene gelten genauso wie in der Oberfläche oder bei einer API-Anfrage.',
          },
          {
            title: 'Schreiben mit Freigabe',
            body: 'Aktionen, die eine Freigabe brauchen, warten auf diese Freigabe, egal ob eine KI oder ein Mensch sie aufruft.',
          },
          {
            title: 'Jeder Aufruf im Audit',
            body: 'Tool-Aufrufe landen mit Wer, Was und Wann im Audit-Log. In der Audit-Ansicht stehen sie neben menschlichen Aktionen, mit denselben Filtern und demselben Vergleich von altem und neuem Wert.',
          },
        ],
      },
    ],
    table: {
      columns: ['Tool-Aufruf', 'Was die KI sendet', 'Was die Runtime prüft'],
      rows: [
        ['Datensätze abfragen', 'Filter über Geschäftsobjekte', 'Zeilen- und Feldregeln der angemeldeten Person'],
        ['Eine Aktion ausführen', 'Eine benannte Aktion mit Parametern', 'Berechtigung, Freigabepflicht, Prüfung der Parameter'],
        ['Schema einsehen', 'Ein Lesezugriff auf Metadaten', 'Nur Objekte und Felder, die die Person sehen darf'],
        ['Einen Datensatz ändern', 'Feldänderungen an einem Datensatz', 'Rechte auf Feldebene, Validierungen, Audit-Eintrag'],
      ],
    },
    faqs: [
      {
        question: 'Ist der MCP-Server im quelloffenen ObjectStack enthalten?',
        answer:
          'Ja, er ist der Kern der KI-Nutzung im quelloffenen ObjectStack. @objectstack/mcp wird mit ObjectStack ausgeliefert, Sie können also Claude, Cursor oder ein rein lokales Modell ohne Cloud-Abo mit Ihren kontrollierten Objekten verbinden.',
      },
      {
        question: 'Müssen wir der KI alles zugänglich machen?',
        answer:
          'Nein. Geschäftsobjekte werden automatisch angebunden, Systemobjekte bleiben standardmäßig außen vor. Aktionen werden nur dann zu Tools, wenn die Metadaten sie freigeben, und jeder Aufruf wird nach den Zeilen- und Feldrechten der aufrufenden Person gefiltert.',
      },
    ],
  } satisfies MarketingPage;

export default page;
