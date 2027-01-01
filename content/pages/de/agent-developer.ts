import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.de;

const page = {
    slug: 'agent-developer',
    navLabel: 'Mit Agenten entwickeln',
    title: 'Leitfaden für Agenten: So schreibt KI ObjectStack-Metadaten',
    description:
      'Der Weg aus dem README: npm create objectstack@latest schreibt eine AGENTS.md, der Agent schreibt typisierte Metadaten, os validate weist ab, was zur Laufzeit scheitern würde, und npx os dev --ui zeigt die App.',
    eyebrow: 'Mit Agenten entwickeln',
    heroTitle: 'Bringen Sie nicht allen Entwicklern bei, Apps von Hand zu schreiben. Bringen Sie Ihrem Agenten bei, die Ontologie zu schreiben.',
    lead:
      `${p.t2} Die Ontologie schreibt der Agent („${p.t3[1]}“ ist eines der vier Versprechen im README), und Sie prüfen: Der Projektgenerator schreibt eine AGENTS.md, damit der Agent die Regeln des Protokolls von Anfang an kennt; Strict TypeScript, Zod-Schemas und os validate weisen Fehlerhaftes ab, bevor es die Runtime erreicht; und die ganze App bleibt klein genug, dass die KI sie vollständig erfasst.`,
    primary: { label: 'Dem README folgen (Englisch)', href: 'https://github.com/objectstack-ai/objectstack#try-it-in-five-minutes' },
    secondary: { label: 'Vorlagen ansehen', href: '/de/templates/' },
    metrics: [
      { value: 'AGENTS.md', label: 'Vom Projektgenerator geschrieben, damit der Agent die Regeln des Protokolls von Anfang an kennt' },
      { value: '4 Prüfstufen', label: 'Typisiert, validiert, geprüft, kontrolliert: zwischen dem Agenten und Ihren Nutzern' },
      { value: 'Ganz im Blick', label: 'Apps, klein genug, dass die KI sie ganz erfasst: Das mitgelieferte CRM lässt sich vollständig laden' },
    ],
    artifact: {
      eyebrow: 'Der Weg aus dem README',
      title: 'Drei Befehle, und Ihr Agent kennt die Regeln',
      body:
        'Der Projektgenerator installiert die KI-Skills und schreibt eine AGENTS.md. So beginnt der Agent mit den Regeln des Protokolls und nicht mit allgemeinen Annahmen nach dem Motto „schreib mir etwas TypeScript“. Beschreiben Sie die Anforderung in Claude Code, Cursor oder Copilot: Der Agent schreibt typisierte Metadaten statt einer Codebasis, und die Prüfung weist ab, was zur Laufzeit still scheitern würde. Danach sehen Sie die echte App im Browser und beauftragen die nächste Änderung anhand eines lesbaren Diffs.',
      code: `# 1 · Projekt anlegen: installiert die KI-Skills, schreibt AGENTS.md
npm create objectstack@latest my-app && cd my-app

# 2 · In Claude Code (oder Cursor, Copilot …) öffnen und beschreiben:
#    „Baue einen Helpdesk. Lege ein Objekt ticket an, mit Betreff,
#     Beschreibung, Auswahl für Priorität und Status. Füge eine Aktion
#     Resolve hinzu, die nur bei ungelösten Tickets erscheint. Dazu eine
#     Liste Open tickets und die Navigationsgruppe Support. Führe am Ende
#     npm run validate aus.“

# 3 · Im Browser ansehen
npx os dev --ui   # -> http://localhost:3000/_console/`,
    },
    sections: [
      {
        id: 'workflow',
        eyebrow: 'Ablauf',
        title: 'Der Entwicklungsablauf mit Agenten',
        copy:
          'Der Ablauf ist bewusst einfach: Geben Sie dem Agenten die vollständige aktuelle Definition und den fachlichen Zusammenhang, lassen Sie ihn typisierte Metadaten bearbeiten, führen Sie die Validierung aus und prüfen Sie vor der Bereitstellung die Befugnisse.',
        items: [
          {
            title: '1. Zusammenhang mitgeben',
            body: 'Geben Sie dem Agenten den Geschäftsablauf, Objektnamen, Berechtigungsgrenzen, Status, Integrationsvorgaben und die vollständige aktuelle Definition. Die App bleibt so klein, dass die KI sie ganz erfasst (das CRM aus dem README lässt sich vollständig laden), und lässt sich als Ganzes ansehen statt aus Bruchstücken zu erschließen.',
            meta: 'Zusammenhang',
          },
          {
            title: '2. Die Ontologie schreiben',
            body: 'Der Agent bearbeitet die Ontologie (Objekte und Felder, Beziehungen, Aktionen, Berechtigungen, Flows, Tool-Definitionen) und ihre Darstellungen (Ansichten, Dashboards, Übersetzungen) in Strict TypeScript, statt Verbindungscode zu erzeugen.',
            meta: 'Schreiben',
          },
          {
            title: '3. Validierung bestehen',
            body: 'In Strict TypeScript kompilieren, jede Definition gegen ihr Zod-Schema prüfen, dann Berechtigungen, Pflichtbezeichnungen, Beispieldaten, Abfragen und Statusübergänge kontrollieren.',
            meta: 'Prüfen',
          },
          {
            title: '4. Befugnisse prüfen',
            body: 'Menschen prüfen, welche Befugnisse sich geändert haben: Datenzugriff, Schreibrechte, umgangene Freigaben, Exporte und bereitgestellte KI-Tools.',
            meta: 'Freigeben',
          },
        ],
      },
      {
        id: 'patterns',
        eyebrow: 'Muster',
        title: 'Was der Agent erzeugen sollte',
        copy:
          'Eine gute Änderung benennt Fachbegriffe klar und macht sichtbar, was zur Laufzeit erlaubt ist.',
        items: [
          {
            title: 'Objekte und Felder',
            body: 'Fachliche Namen, Beziehungen, Validierungen, Indizes und Lebenszyklusregeln, die echten Abläufen entsprechen und zu den veröffentlichten Zod-Schemas passen.',
          },
          {
            title: 'Ansichten und Aktionen',
            body: 'Listen, Formulare, Kanban, Dashboards und Aktionen aus dem Objektmodell ableiten, keine Einzeloberflächen bauen.',
          },
          {
            title: 'Workflows und Freigaben',
            body: 'Übergänge und Freigaben ausdrücklich festlegen, damit die Runtime sie bei Menschen und Agenten durchsetzt.',
          },
          {
            title: 'Agenten-Tools',
            body: 'Über MCP nur begrenzte Abfragen und Aktionen bereitstellen, mit Regelprüfung und Namen, die im Audit verständlich sind.',
          },
        ],
      },
    ],
    table: {
      columns: ['Bisher von Entwicklern geschrieben', 'Mit ObjectStack vom Agenten geschrieben', 'Frage bei der Prüfung'],
      rows: [
        ['Controller-Code', 'Metadaten für Objektaktionen', 'Wer darf diese Aktion auslösen?'],
        ['Eigene Berechtigungsprüfungen', 'Objekt-, Zeilen- und Feldberechtigungen', 'Welche Datenbefugnis hat sich geändert?'],
        ['Handgebaute Oberflächen', 'Metadaten für Ansichten und Formulare', 'Welchen Ablauf unterstützt diese Oberfläche?'],
        ['Spontaner KI-Prompt', 'Tool-Vertrag mit Regelprüfung', 'Was darf das Modell lesen oder ändern?'],
      ],
    },
    checklistTitle: 'Prüfliste für Diffs, die ein Agent geschrieben hat',
    checklist: [
      'Hat der Agent die ganze aktuelle Anwendung geprüft, statt Fehlendes aus Bruchstücken abzuleiten?',
      'Besteht die Änderung die Kompilierung in Strict TypeScript, die Zod-Prüfung und die Validierung?',
      'Ändert der Diff Befugnisse oder nur die Darstellung?',
      'Sind Objekt- und Feldnamen stabil und fachlich passend?',
      'Sind die Voreinstellungen für Lesen, Schreiben, Export und Tools zurückhaltend?',
      'Sind Freigaben für heikle Aktionen ausdrücklich festgelegt?',
      'Lässt sich der Ablauf mit Tests oder Beispieldaten zeigen?',
      'Kann ein späterer Agent dasselbe Muster finden und wiederverwenden?',
    ],
    faqs: [
      {
        question: 'Müssen Entwickler ObjectStack trotzdem verstehen?',
        answer:
          'Ja, aber die Hauptaufgabe ändert sich. Menschen legen Grenzen fest, prüfen Diffs, schreiben Tests und pflegen Beispiele; Agenten übernehmen mehr vom wiederkehrenden Schreiben der Metadaten.',
      },
      {
        question: 'Kann jeder Coding-Agent ObjectStack schreiben?',
        answer:
          'Jeder leistungsfähige Coding-Agent kommt mit dem Format zurecht, wenn er klare Dokumentation, Beispiele, Regeln, Tests und die gesamte aktuelle Definition hat. Strict TypeScript, Zod-Schemas und die Validierung geben verlässliche Rückmeldung. Dieselbe geprüfte App hosten Sie dann selbst auf ObjectStack oder betreiben sie mit ObjectOS, das dieselbe offene Runtime nutzt.',
      },
    ],
  } satisfies MarketingPage;

export default page;
