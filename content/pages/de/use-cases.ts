import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'use-cases',
    navLabel: 'Anwendungsfälle',
    title: 'ObjectOS nach Team: Vertrieb, Service, Finanzen, HR, Recht, Projekte',
    description:
      'KI-Szenarien nach Team: wie die Arbeit heute läuft, was die KI in einer ObjectOS-App übernimmt und welche Aktionen weiter auf die Freigabe eines Menschen warten.',
    eyebrow: 'Anwendungsfälle',
    heroTitle: 'Was KI für Ihr Team tut und was ein Mensch weiter freigibt.',
    lead:
      'Suchen Sie unten Ihr Team. Jede Karte fasst in drei Zeilen ein Szenario zusammen, das im Blog ausführlich beschrieben ist: wie die Arbeit heute läuft, was die KI übernimmt, sobald Geschäftsobjekte, Regeln und Tools definiert sind, und was beim Menschen bleibt. Berechtigungen und Audit setzt die Runtime durch, nicht der Prompt.',
    primary: { label: 'Vorlagen ansehen', href: '/de/templates/' },
    secondary: { label: 'So funktionieren Freigaben', href: '/de/approvals/' },
    metrics: [
      { value: '6 Teams', label: 'Vertrieb, Service, Finanzen und Einkauf, HR, Recht und Compliance, Projekte' },
      { value: '10 Szenarien', label: 'Jedes ausführlich im Blog beschrieben, in acht Sprachen' },
      { value: '7 Vorlagen', label: 'Startvorlagen zu sieben der Szenarien' },
    ],
    artifact: {
      eyebrow: 'So lesen Sie eine Karte',
      title: 'Drei Zeilen, in jedem Szenario gleich',
      body:
        'Die Karten sind bewusst kurz. Der ausführliche Text dahinter zeigt Objekte, Regeln und den ersten Aufbau; die Vorlage ist, wo vorhanden, die App zum Installieren oder Forken.',
      steps: [
        'Heute: wo die Arbeit stockt und warum ein Formular oder eine Warteliste nicht genügt.',
        'Mit KI: was die App tut, sobald die Arbeit modelliert ist: lesen, einordnen, entwerfen, prüfen, vorschlagen.',
        'Ein Mensch gibt frei: was menschliche Entscheidung bleibt und was die Runtime dabei durchsetzt.',
        'Agenten handeln als angemeldete Person, innerhalb ihrer Berechtigungen. Gelesene und geänderte Datensätze werden auditiert, in Enterprise auch jeder Tool-Aufruf der KI in der App.',
      ],
    },
    sections: [
      {
        id: 'sales',
        eyebrow: 'Vertrieb',
        title: 'Das CRM aus dem Gespräch heraus aktuell halten',
        copy: 'Verkauft wird in Besprechungen, E-Mails und Notizen. Der Datensatz sollte daraus entstehen und nicht darauf warten, dass ihn jemand eintippt.',
        items: [
          {
            title: 'KI-Vertriebsassistent',
            body: 'CRM-Felder werden nach dem Verkaufen ausgefüllt, während der echte Zusammenhang in Besprechungen, E-Mails, Notizen und Zusagen steckt.',
            scenario: {
              post: 'ai-sales-assistant',
              readiness: 'integration',
              guide: 'crm-case-management-ai',
              withAi: 'Aktualisiert wird per Sprache oder Text. Die KI fasst Besprechungen zusammen, erkennt nächste Schritte, zeigt Risiken, schlägt Phasenwechsel vor und bereitet den nächsten Termin vor.',
              approves: 'Jede vorgeschlagene CRM-Änderung wird bestätigt, Zusagen an Kunden ebenso. Risikoregeln und Freigabegrenzen legt die Leitung fest.',
            },
          },
        ],
      },
      {
        id: 'service',
        eyebrow: 'Kundenservice',
        title: 'Das Anliegen lesen, bevor es in der Warteschlange liegt',
        copy: 'Support besteht aus Sprache, Urteil und wiederkehrenden Entscheidungen. Das passt gut zu einer KI, die entwirft, und einem Menschen, der entscheidet, was gesendet wird.',
        items: [
          {
            title: 'KI-Ticket-Zentrale',
            body: 'Eine lange E-Mail oder ein verärgerter Chat wird zu einem Datensatz, der darauf wartet, dass jemand liest, einordnet, sucht, antwortet und eskaliert.',
            scenario: {
              post: 'ai-ticket-hub',
              readiness: 'integration',
              template: 'helpdesk',
              withAi: 'Die KI ordnet jedes Anliegen ein, erkennt Dringlichkeit und Stimmung, findet passende Wissensartikel, entwirft Antworten mit Quellen und sortiert nach SLA.',
              approves: 'Entwürfe, Zuweisung und Änderungen bestätigt das Team. Antworten zu Erstattung, Entschädigung und Vertragszusagen können auf die Freigabe der Leitung warten; Eskalationen entstehen erst nach einer Berechtigungsprüfung.',
            },
          },
        ],
      },
      {
        id: 'finance-procurement',
        eyebrow: 'Finanzen und Einkauf',
        title: 'Ausgaben mit den Belegen vor Augen beurteilen',
        copy: 'Eine Rechnung zu erkennen ist der leichte Teil. Die Entscheidung braucht Richtlinie, Budget, Vorgeschichte und eine Freigabekette, die sich erklären kann.',
        items: [
          {
            title: 'KI-Spesenprüfung',
            body: 'Die Texterkennung füllt Felder aus, doch ob ein Antrag der Richtlinie entspricht, im Budget liegt, zum Projekt gehört und kein Duplikat ist, prüft die Finanzabteilung von Hand.',
            scenario: {
              post: 'ai-expense-audit',
              readiness: 'integration',
              withAi: 'Die KI liest Belege aus, prüft Richtlinie, Budget, Projekt und Duplikate, ordnet die Anträge nach Prüfbedarf und nennt zu jedem Befund die passende Regel.',
              approves: 'Die KI empfiehlt nur. Zahlungsfreigaben folgen einer klaren Zuständigkeit, riskante Anträge gehen in die Prüfung, und Korrekturen werden festgehalten.',
            },
          },
          {
            title: 'KI-Risikoprüfung im Einkauf',
            body: 'Lieferantenrisiken verteilen sich über Systeme: ablaufende Zertifikate, Lieferverzug, ungewöhnliche Preise, Vertragslücken, Qualitätsreklamationen.',
            scenario: {
              post: 'ai-procurement-risk',
              readiness: 'integration',
              template: 'procurement',
              withAi: 'Vor der Bestellung prüft die KI Qualifikation und Liefertreue, vergleicht das Angebot mit früheren, zeigt Qualitäts- und Vertragsprobleme und schlägt Alternativen vor.',
              approves: 'Die Kaufentscheidung trifft nicht die KI: Der Einkauf gibt mit der Risikobegründung vor Augen frei, und die Ergebnisse fließen in das Lieferantenmanagement zurück.',
            },
          },
        ],
      },
      {
        id: 'hr',
        eyebrow: 'HR und interne Services',
        title: 'Mitarbeitende fragen, der richtige Ablauf startet',
        copy: 'Mitarbeitende denken nicht in Systemkategorien. Die Servicestelle sollte zuerst das Anliegen verstehen und es dann sicher weiterleiten.',
        items: [
          {
            title: 'KI-Servicestelle für Mitarbeitende',
            body: 'Gebraucht werden VPN, Laptop, Urlaub oder eine Auskunft, doch das Portal verlangt zuerst das richtige Formular von HR, IT, Verwaltung oder Finanzen.',
            scenario: {
              post: 'ai-employee-service-center',
              readiness: 'rule',
              template: 'hr',
              withAi: 'Die KI teilt eine Nachricht in die richtigen Anträge auf, füllt bekannte Angaben vor, beantwortet Regelfragen aus der Wissensbasis und verteilt die Aufgaben.',
              approves: 'Anträge entstehen nur über einen geregelten Servicekatalog. Zugänge, Geräte und Erstattungen bleiben hinter Berechtigungen und Freigaben, nachverfolgt in derselben Unterhaltung.',
            },
          },
        ],
      },
      {
        id: 'legal-compliance',
        eyebrow: 'Recht und Compliance',
        title: 'Erst das Risiko markieren, dann unterschreibt die verantwortliche Person',
        copy: 'Verträge und Richtlinien sind dichter Text. Die KI kann zuerst lesen und Befunde entwerfen; die Verantwortung bleibt bei der Rechtsabteilung und den Kontrollverantwortlichen.',
        items: [
          {
            title: 'KI-Vertragsprüfung',
            body: 'Das Vertragsregister wird gepflegt, die Prüfung nicht: Risiken bleiben in Anhängen und Kommentaren, und wer freigibt, sieht zu wenig.',
            scenario: {
              post: 'ai-contract-risk',
              readiness: 'rule',
              template: 'contracts',
              withAi: 'Die KI erfasst Parteien, Beträge, Konditionen und abweichende Klauseln, vergleicht sie mit der Standardvorlage und legt Abweichungen als Risiken an.',
              approves: 'Jeden Befund bestätigt oder ändert die Rechtsabteilung, sie verantwortet das Ergebnis. Riskante Befunde gehen in die Freigabe, vereinbarte Pflichten werden zu Folgeaufgaben.',
            },
          },
          {
            title: 'KI für Compliance und interne Kontrollen',
            body: 'Compliance-Teams gleichen Richtlinientexte von Hand mit Nachweisen ab, die über IAM, Verträge, Einkauf, Logs, Workflows und Tabellen verstreut sind.',
            scenario: {
              post: 'ai-compliance-control',
              readiness: 'integration',
              template: 'compliance',
              withAi: 'Die KI zerlegt Richtlinien in Kontrollen, ordnet Nachweise zu, erklärt, warum eine Lücke schwer wiegt, und schlägt Maßnahmen vor.',
              approves: 'Verantwortliche bestätigen schwerwiegende Befunde und die nötigen Nachweise; Maßnahmen und ihre Bestätigung bleiben in der Audit-Historie.',
            },
          },
        ],
      },
      {
        id: 'projects',
        eyebrow: 'Projekte',
        title: 'Die Verzögerung in der Statusmeldung sehen, nicht erst am verpassten Termin',
        copy: 'Projektrisiken kündigen sich selten an. Sie zeigen sich als kleine Bemerkungen, lange bevor ein Meilenstein kippt.',
        items: [
          {
            title: 'KI-Projektassistent',
            body: 'Risiken verstecken sich in Protokollen, Aufgabenupdates, Wochenberichten, Änderungsanträgen und Ressourcengesprächen, bis ein Meilenstein kippt.',
            scenario: {
              post: 'ai-project-risk-assistant',
              readiness: 'rule',
              template: 'project',
              withAi: 'Die KI verknüpft Notizen mit Aufgaben und Meilensteinen, erkennt Blockaden sowie Abhängigkeits- und Ressourcenkonflikte, legt Risiken mit Vorschlägen an und beantwortet Fragen zum Projektstand.',
              approves: 'Die KI erkennt und erklärt, Zusagen bleiben menschliche Entscheidungen. Die Leitung macht aus akzeptierten Risiken Maßnahmenpläne; eine Regel kann Änderungen am Umfang anhalten, bis die Folgen bewertet sind.',
            },
          },
        ],
      },
      {
        id: 'across-teams',
        eyebrow: 'Teamübergreifend',
        title: 'Zwei Muster für jedes Team',
        copy: 'Keinem Team fest zugeordnet: ein Content-Ablauf und ein allgemeiner Arbeitsplatz für Agenten, beide mit derselben Grenze zwischen Vorschlagen und Ausführen.',
        items: [
          {
            title: 'KI-Content-Werkbank',
            body: 'KI beschleunigt vielleicht einen Entwurf, aber Ideen, Quellen, Kommentare, Redaktionsplan und Rückblicke bleiben verstreut.',
            scenario: {
              post: 'ai-content-workbench',
              readiness: 'integration',
              template: 'content',
              withAi: 'Die KI bündelt Material zu Themen, schreibt Briefings mit Zielgruppe und Belegen, markiert unbelegte Aussagen und fasst nach der Veröffentlichung die Ergebnisse zusammen.',
              approves: 'Entwürfe gehen vor der Veröffentlichung an Marke, Produkt, Recht oder Customer Success; Kommentare und Freigaben sind strukturierte Datensätze.',
            },
          },
          {
            title: 'KI-Agenten-Werkbank',
            body: 'Der Assistent beantwortet die Frage, danach öffnet die Person doch wieder das System, um Aufgaben anzulegen, Freigaben zu starten, Datensätze zu ändern und eine Spur zu hinterlassen.',
            scenario: {
              post: 'ai-agent-workbench',
              readiness: 'rule',
              withAi: 'Der Agent macht aus einem Ziel einen sichtbaren Plan und nutzt kontrollierte Tools: Er fragt Datensätze ab, legt Aufgaben an, startet Freigaben und erstellt Berichte.',
              approves: 'Er prüft vor jeder Abfrage die Zugriffsrechte, fragt vor dem Anlegen von Aufgaben nach und hält riskante Aktionen an einem Freigabeschritt an; gelesene und geänderte Datensätze werden auditiert.',
            },
          },
        ],
      },
    ],
    table: {
      eyebrow: 'Die gemeinsame Grenze',
      title: 'Was die KI allein tun darf und was auf einen Menschen wartet',
      columns: ['Art der Aktion', 'Beispiele aus den Szenarien', 'Was geschieht'],
      rows: [
        ['Läuft selbstständig', 'Zusammenfassen, Einordnen, Entwerfen, interne Erinnerungen, Risikohinweise, Berichte', 'Die KI erledigt es, das Ergebnis ist sichtbar und protokolliert'],
        ['Fragt nach Bestätigung', 'Aufgaben anlegen, Status ändern, zuweisen, laufende Datensatzänderungen', 'Die Person in der App bestätigt, bevor etwas geschrieben wird'],
        ['Braucht Freigabe', 'Zusagen an Kunden, Zahlungen, Vertragskonditionen, Zugriffsänderungen, Datenexport, Abschluss von Audits', 'Eine berechtigte Person entscheidet; ohne sie führt die Runtime nichts aus'],
      ],
    },
    faqs: [
      {
        question: 'Sind das Kundenreferenzen?',
        answer:
          'Nein. Jede Karte fasst ein Szenario aus dem Blog zusammen: wie sich die Arbeit eines Teams in einer ObjectOS-App modellieren und steuern lässt. Keine berichtet über einen namentlich genannten Kunden.',
      },
      {
        question: 'Müssen wir mit einer Vorlage beginnen?',
        answer:
          'Nein. Zu sieben Szenarien gibt es eine Vorlage zum Installieren oder Forken, die übrigen beginnen mit einer Beschreibung der Arbeit. In beiden Fällen entsteht dieselbe Art von App: Objekte, Berechtigungen, Workflows und Agenten-Tools, die ein Mensch prüfen kann.',
      },
      {
        question: 'Wer entscheidet, was die KI selbst tun darf?',
        answer:
          'Ihr Team, in der Definition der App: welche Aktionen selbstständig laufen, welche eine Bestätigung und welche eine Freigabe brauchen. Die Runtime setzt diese Grenze für Menschen und Agenten gleichermaßen durch, und Agenten handeln als angemeldete Person, nie als KI mit Sonderrechten.',
      },
    ],
  } satisfies MarketingPage;

export default page;
