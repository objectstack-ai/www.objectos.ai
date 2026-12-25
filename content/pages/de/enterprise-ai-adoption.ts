import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.de;

const page = {
    slug: 'enterprise-ai-adoption',
    navLabel: 'KI im Unternehmen',
    title: 'KI im Unternehmen einführen: wie sie ankommt und womit man beginnt',
    description:
      'Für Führungskräfte, die diesen Link bekommen haben: warum KI-Piloten an ungeschriebenen Regeln, unerreichbaren Systemen und fehlenden Nachweisen scheitern, eine Spesenregel in drei Zuständen und ein Pilot in drei Schritten.',
    eyebrow: 'KI im Unternehmen einführen',
    heroTitle: 'Wie KI im Unternehmen wirklich ankommt: Schreiben Sie zuerst die Regeln auf.',
    lead:
      'Wenn ein KI-Pilot im Unternehmen stockt, liegt es oft nicht am Modell, sondern am Umfeld: Die Regeln stecken in den Köpfen, die Systeme mit den Daten sind für die KI nicht erreichbar, und wenn sie handelt, gibt es keine prüfbare Spur. Schließen Sie diese drei Lücken in einem Ablauf, kann die KI dort echte Arbeit übernehmen, innerhalb der Befugnisse, die Sie ihr geben. Hier sehen Sie eine gewöhnliche Spesenregel in drei Fassungen, einen Piloten in drei Schritten und was dieser Ansatz nicht löst.',
    primary: { label: 'Eine Regel in drei Zuständen ansehen', href: '#three-states' },
    secondary: { label: 'Anwendungsfälle nach Team', href: '/de/use-cases/' },
    metrics: [
      { value: 'Regeln im Kopf', label: 'Die Richtlinie besteht aus Erfahrung und Ausnahmen, nicht aus etwas Geschriebenem, das ein System prüfen kann.' },
      { value: 'Nicht erreichbar', label: 'Die nötigen Datensätze liegen in ERP, CRM und Tabellen, die die KI nicht sicher lesen kann.' },
      { value: 'Keine Spur', label: 'Handelt die KI, kann niemand zeigen, wer es erlaubt hat, was sie geändert hat und mit wessen Befugnis.' },
    ],
    artifact: {
      eyebrow: 'Die Idee',
      title: 'Je klarer die Regeln geschrieben sind, desto mehr kann man der KI zutrauen.',
      body:
        'Eine KI kann nur Regeln einhalten, die sie lesen und die eine Runtime prüfen kann. Nehmen wir eine gewöhnliche Reisekostenregel. Als Absatz in einem Dokument kann ein Assistent sie zitieren, aber niemand kann ihn darauf festlegen. In der Ontologie, also als Objekt mit Feldern, einer Validierung und einem Freigabeschritt, gilt dieselbe Regel bei jedem Schreibvorgang für Menschen und Agenten, und jeder Antrag und jede Entscheidung wird festgehalten. Die Regel ist ein allgemeines Beispiel, nicht die eines Kunden.',
      code: `// (a) Die Regel, wie sie heute dasteht: Reiserichtlinie, Abschnitt 4
//   4.1 Jeder Reisekostenantrag enthält einen Beleg.
//   4.2 Ein Antrag darf das genehmigte Reisebudget nicht übersteigen.
//   4.3 Anträge über 5.000 muss die Abteilungsleitung freigeben.
//   4.4 Prüfer lesen Anträge, ändern sie aber nicht.

// (b) Dieselbe Regel, in die Ontologie geschrieben
export const TravelClaim = ObjectSchema.create({
  name: 'travel_claim',
  label: 'Reisekostenantrag',
  fields: {
    amount: Field.currency({ label: 'Betrag', required: true }),
    trip_budget: Field.currency({ label: 'Reisebudget' }),
    receipt: Field.file({ label: 'Beleg', required: true }), // 4.1
  },
  validations: [{                                            // 4.2
    name: 'within_trip_budget',
    type: 'script',
    condition: 'record.amount > record.trip_budget',
    message: 'Regel 4.2: Der Antrag übersteigt das Reisebudget.',
  }],
});

// 4.3: ein Freigabeschritt im Flow des Antrags (siehe /approvals/),
//      startet bei 'amount > 5000'
{ id: 'head_review', type: 'approval', config: {
    approvers: [{ type: 'role', value: 'department_head' }],
    lockRecord: true,
} }

// 4.4: der Berechtigungssatz der Prüfer (siehe /permissions/)
travel_claim: { allowRead: true, allowCreate: false,
                allowEdit: false, allowDelete: false }

// (c) Die Runtime setzt sie durch
// Antrag 6.200, Budget 5.000 → abgelehnt: Regel 4.2
// Antrag 6.200, Budget 8.000 → gespeichert; Datensatz gesperrt,
//                              bis die Abteilungsleitung entscheidet
// Prüfer ändert einen Antrag → abgelehnt: nur Lesen (4.4)
// Audit-Log: Antrag vom KI-Assistenten im Namen der
//            angemeldeten Person erstellt; head_review von
//            der Abteilungsleitung freigegeben`,
    },
    sections: [
      {
        id: 'three-states',
        eyebrow: 'Eine Regel, drei Zustände',
        title: 'Dieselbe Spesenregel als Absatz, als Ontologie und als laufendes System',
        copy:
          'Jeder Zustand hat eine eigene Aufgabe. Der Absatz sagt den Menschen, was gilt. Die Ontologie sagt es dem System. Die Runtime hält alle daran, Menschen wie Agenten, und führt Protokoll.',
        items: [
          {
            meta: '(a) Der Richtlinientext',
            title: 'Vier Sätze in einem Dokument',
            body: 'Belege, Reisebudget, Freigabe ab einem Schwellenwert, Prüfer nur mit Leserecht. Ein KI-Assistent kann das zitieren, aber nichts hindert ihn oder andere daran, einen Antrag einzureichen, der dagegen verstößt.',
          },
          {
            meta: '(b) Die Ontologie',
            title: 'Ein Objekt, das man lesen kann',
            href: '/de/data-modeling/',
            body: 'Dieselben vier Sätze als Antragsobjekt mit typisierten Feldern, einer Validierung direkt neben dem geschützten Feld, einem Freigabeschritt und einem Nur-Lese-Berechtigungssatz: eine kleine Definition statt über Oberflächen verstreuter Logik.',
          },
          {
            meta: '(c) Die Runtime',
            title: 'Abgelehnt, weitergeleitet, protokolliert',
            href: '/de/approvals/',
            body: 'Ein Antrag über dem Budget wird auf jedem Weg abgelehnt: Formular, API, Import oder KI-Tool-Aufruf. Ein Antrag über dem Schwellenwert wartet mit gesperrtem Datensatz auf die Abteilungsleitung. Jeder Antrag und jede Entscheidung wird auditiert.',
          },
          {
            meta: 'Die KI unter derselben Regel',
            title: 'Der Assistent handelt als die Person, nicht als Superuser',
            href: '/de/permissions/',
            body: 'Der Assistent, der den Antrag eingereicht hat, handelte als angemeldete Person und innerhalb ihrer Berechtigungen. Eine Änderung durch die Prüfung wird genauso abgelehnt. Was der Assistent liest und ändert, steht im selben Audit-Log wie die Aktionen von Menschen; in Enterprise auditiert die KI-Governance zusätzlich jeden Tool-Aufruf der KI in der App.',
          },
        ],
      },
      {
        id: 'systems',
        eyebrow: 'Wo die KI ansetzt',
        title: 'Beginnen Sie mit den Systemen, die Sie schon betreiben',
        copy:
          'Eine KI ist nur so nützlich wie die Datensätze, die sie erreicht. Der risikoärmere Weg beginnt meist damit, zu lesen, was die vorhandenen Systeme bereits enthalten, nicht damit, sie zu ersetzen.',
        items: [
          {
            title: 'Erst anbinden, dann migrieren',
            href: '/de/legacy-system-modernization/',
            body: 'Eine bestehende ERP- oder CRM-Datenbank lässt sich als kontrollierte Objekte einbinden, ohne einen Datensatz zu verschieben. Die KI liest sie dann mit denselben Berechtigungen wie alles andere. Der Leitfaden zur Modernisierung von Altsystemen zeigt den Ablauf.',
          },
          {
            title: 'Standardmäßig nur lesend, und noch früh',
            href: '/de/data-modeling/',
            body: 'Die Föderation liest standardmäßig nur; Rückschreiben in das Quellsystem wird bewusst je Objekt freigeschaltet. Sie ist zudem noch jung: Ausgereift ist der Lesezugriff, planen Sie den ersten Piloten also rund um das Lesen.',
          },
          {
            title: 'Agenten nutzen kontrollierte Tools',
            href: '/de/trust-center/',
            body: 'Ob Ihr eigener Agent über MCP oder die KI in ObjectOS: Er handelt über kontrollierte Tools als angemeldete Person, nicht über direkten Datenbankzugriff. Das Trust Center zeigt, was jede KI-Aktion durchläuft.',
          },
        ],
      },
      {
        id: 'pilot',
        eyebrow: 'Ein Pilot in drei Schritten',
        title: 'Einen Ablauf wählen, aufschreiben, drei Zahlen messen',
        copy:
          'Ein erster Pilot sollte klein genug sein, um fertig zu werden, und konkret genug, um ihn zu beurteilen. Nichts davon hängt von Ihrer Branche ab.',
        items: [
          {
            meta: 'Schritt 1',
            title: 'Einen Ablauf mit geschriebenen Regeln wählen',
            body: 'Wählen Sie einen Ablauf, dessen Regeln bereits geschrieben sind und für den jemand im Fachbereich verantwortlich ist: Spesen, Bestellanträge, Servicetickets. Kann niemand die Regel aufschreiben, ist er noch nicht reif für einen Piloten.',
          },
          {
            meta: 'Schritt 2',
            title: 'In die Ontologie schreiben',
            href: '/de/agent-developer/',
            body: 'Übertragen Sie die Richtlinie in Objekte, Felder, Validierungen, Freigabeschritte und Berechtigungen. Ihr Coding-Agent kann die Definition entwerfen; die verantwortliche Person prüft sie als kleinen Diff, Punkt für Punkt gegen die Richtlinie.',
          },
          {
            meta: 'Schritt 3',
            title: 'Drei Zahlen messen',
            href: '/de/customer-stories/#evidence',
            body: 'Eingesparte Stunden, Durchlaufzeit vom Antrag bis zur Entscheidung und Fehlerquote, jeweils gegen einen Ausgangswert von vor dem Start. Was ein Pilot sonst noch messen sollte, steht auf der Seite mit den Referenzszenarien.',
          },
        ],
      },
      {
        id: 'limits',
        eyebrow: 'Was das nicht löst',
        title: 'Drei Dinge, die aufgeschriebene Regeln nicht beheben',
        copy:
          'Dieser Ansatz überträgt geschriebene Regeln in ein System, das sie durchsetzt. Für den ungeschriebenen Teil der Arbeit tut er nichts, und das sagt man besser vor einem Piloten als danach.',
        items: [
          {
            title: 'Regeln, die niemand aufgeschrieben hat',
            body: 'Steckt die Regel nur im Urteil einer Führungskraft, gibt es noch nichts zu modellieren. Sie aufzuschreiben ist Aufgabe der Organisation und dauert oft länger als der Bau.',
          },
          {
            title: 'Urteile, die niemand in Worte fassen kann',
            body: 'Manche Entscheidungen beruhen auf Erfahrung, die niemand formuliert hat: eine Lieferantenbeziehung, die Geschichte mit einem Kunden. Die KI kann solche Fälle vorbereiten, entscheiden sollte ein Mensch.',
          },
          {
            title: 'Anbindungen, die es noch nicht gibt',
            body: 'Ein System ohne erreichbare Datenbank oder API bleibt unerreichbar. Die Föderation ist noch jung, und das Rückschreiben in ein Quellsystem ist ein bewusster Schritt, nicht die Voreinstellung.',
          },
        ],
      },
    ],
    checklistTitle: 'Vor dem Start klären',
    checklist: [
      'Der Ablauf hat eine geschriebene Regel und eine benannte verantwortliche Person.',
      'Die nötigen Datensätze sind lesbar, aus einem laufenden System oder per Import.',
      'Alle erlaubten KI-Aktionen sind aufgelistet, freigabepflichtige markiert.',
      'Es gibt Ausgangswerte für Stunden, Durchlaufzeit und Fehlerquote.',
      'Alle sind sich einig, was der Pilot nicht abdeckt.',
    ],
    faqs: [
      {
        question: 'Was ist ObjectStack in einem Satz?',
        answer: p.t2,
      },
      {
        question: 'Handelt die KI eigenständig?',
        answer:
          'Nur innerhalb der Befugnisse, die Sie ihr geben. Ein Agent handelt als angemeldete Person mit deren Berechtigungen; freigabepflichtige Entscheidungen warten an einem Freigabeschritt auf einen Menschen; gelesene und geänderte Datensätze landen im selben Audit-Log wie die Aktionen von Menschen. Das Audit einzelner Tool-Aufrufe der KI in der App gehört zur KI-Governance in Enterprise.',
      },
      {
        question: 'Können wir die Ontologie mitnehmen?',
        answer: p.e1,
      },
    ],
  } satisfies MarketingPage;

export default page;
