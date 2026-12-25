import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'automation',
    navLabel: 'Prozessautomatisierung',
    title: 'Prozessautomatisierung: Flows, Auslöser, Jobs und Webhooks für Geschäftsabläufe',
    description:
      'Mehrstufige Flows, die dauerhaft pausieren und weiterlaufen, ein visueller Editor mit über 16 Knotentypen, Ausführungsverlauf mit Testläufen, drei Auslöserarten, Hintergrundjobs und verlässliche Webhooks.',
    eyebrow: 'Prozessautomatisierung',
    heroTitle: 'Abläufe, die von selbst laufen und auf Menschen warten, wenn es nötig ist.',
    lead:
      'Ein echter Ablauf: Ein Auftrag geht mit über 100.000 $ ein, die Finanzabteilung muss freigeben, das ERP braucht das Ergebnis, und die zuständige Person will Bescheid wissen. Das ist eine Verzweigung, eine Wartezeit auf einen Menschen, ein Aufruf nach außen und eine Benachrichtigung, also genau das, wofür ObjectStack-Flows gemacht sind: dauerhaft, mehrstufig, von Ihrem Agenten als Metadaten geschrieben oder von Ihrem Team gezeichnet. In ObjectOS entwirft sie auch der AI Builder in der App aus einer Beschreibung in normaler Sprache.',
    primary: { label: 'Dokumentation zu Flows lesen (Englisch)', href: 'https://docs.objectos.ai/docs/build/automation/flows' },
    secondary: { label: 'Freigaben ansehen', href: '/de/approvals/' },
    metrics: [
      { value: '16+', label: 'Typisierte Knoten im Editor: Entscheidung, Warten, Freigabe, Skript, Unter-Flow' },
      { value: 'Dauerhaft', label: 'Flows warten auf Menschen und laufen ohne Verlust des Standes weiter' },
      { value: 'Outbox', label: 'Webhook-Zustellung über eine dauerhafte Warteschlange mit Wiederholung' },
    ],
    artifact: {
      eyebrow: 'Ein Ablauf, den man lesen kann',
      title: 'Die Eskalationsregel ist der Diff.',
      body:
        'Das ist eine vollständige, lauffähige Regel: Überschreitet ein Fall sein SLA, steigt die Priorität und die zuständige Person erhält eine Nachricht im Posteingang. Ihr Agent schreibt sie in wenigen lesbaren Zeilen, und derselbe Flow öffnet sich im visuellen Designer als Diagramm.',
      code: `import { defineFlow } from '@objectstack/spec';

export const EscalateBreachedCases = defineFlow({
  name: 'support_escalate_breached',
  label: 'Escalate SLA Breaches',
  type: 'autolaunched',
  nodes: [
    {
      id: 'start',
      type: 'start',
      label: 'On SLA Breach',
      config: {
        objectName: 'support_case',
        triggerType: 'record-after-update',
        condition: 'sla_breached == true && previous.sla_breached != true',
      },
    },
    {
      id: 'raise',
      type: 'update_record',
      label: 'Raise Priority',
      config: {
        objectName: 'support_case',
        filter: { id: '{record.id}' },
        fields: { priority: 'urgent' },
      },
    },
    {
      id: 'notify',
      type: 'notify',
      label: 'Notify Case Owner',
      config: {
        topic: 'case.sla_breach',
        recipients: ['{record.owner}'],
        channels: ['inbox'],
        severity: 'warning',
        title: 'SLA breached: {record.subject}',
        actionUrl: '/support_case/{record.id}',
      },
    },
    { id: 'end', type: 'end', label: 'End' },
  ],
  edges: [
    { id: 'e1', source: 'start', target: 'raise' },
    { id: 'e2', source: 'raise', target: 'notify' },
    { id: 'e3', source: 'notify', target: 'end' },
  ],
});`,
    },
    sections: [
      {
        id: 'flows',
        eyebrow: 'Den Ablauf bauen',
        title: 'Der 100.000-$-Auftrag auf seinem Weg durch den Flow',
        copy:
          'Jeder Schritt ist ein typisierter Knoten in derselben Definition. Was sonst oft zu schwer wartbarem Code wird, bleibt deklarativ und prüfbar.',
        items: [
          {
            title: 'Nach Geschäftsregeln verzweigen',
            body: 'Ein Entscheidungsknoten leitet den Auftrag: Unter 100.000 $ geht er direkt in die Abwicklung, darüber in die Freigabe. Bedingungen sind Ausdrücke auf echten Feldern, kein versteckter Code.',
          },
          {
            title: 'Zuverlässig auf die Finanzabteilung warten',
            body: 'Der Freigabeknoten hält den Flow an. Dauert die Freigabe zwei Wochen, übersteht der Stand jede Bereitstellung und jeden Neustart, und es geht genau an diesem Knoten weiter.',
          },
          {
            title: 'Aktualisieren, benachrichtigen, weitergeben',
            body: 'Nach der Freigabe setzt ein update_record-Knoten den Status, ein notify-Knoten informiert die zuständige Person, und ein http_request-Knoten sendet den Auftrag an das ERP.',
          },
          {
            title: 'Den Fehlerfall mitdenken',
            body: 'Dass das ERP nicht antwortet, gehört zur Definition. Wiederholungen und Fehlerpfade sind im Flow eingezeichnet und werden wie alles andere geprüft.',
          },
          {
            title: 'Menschen mitten im Ablauf einbinden',
            body: 'Bildschirmknoten fragen unterwegs etwas ab, etwa einen Ablehnungsgrund oder einen Ersatzlieferanten. Der offene Schritt steht in der Liste der zuständigen Person.',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: 'Der Flow-Designer',
        title: 'Gezeichnet im Editor, ausgeführt aus der Warteschlange, nachvollzogen im Verlauf',
        copy:
          'Jeder Flow öffnet sich im visuellen Designer der quelloffenen ObjectStack Console: dieselbe Definition, die Ihr Agent schreibt, als Diagramm, das Ihr Team selbst pflegt.',
        items: [
          {
            title: 'Über 16 typisierte Knoten',
            body: 'Start, Entscheidung, Warten, Freigabe, Datensatz anlegen oder ändern, http_request, Skript, Schleife, Parallel und Unter-Flow auf die Fläche ziehen; auf eine Verbindung gelegt, wird der Knoten dort eingefügt.',
          },
          {
            title: 'Zweige mit Beschriftung',
            body: 'Verbindungen tragen Bedingungen und Beschriftungen wie Freigabe, Ablehnung oder Grenze überschritten. Die Validierung markiert defekte Pfade als anklickbare Hinweise, bevor etwas läuft.',
          },
          {
            title: 'Vor dem Einsatz simulieren',
            body: 'Gehen Sie den Flow Schritt für Schritt durch: Besuchte Knoten und Verbindungen leuchten auf. So sehen Sie den Weg eines Datensatzes, ohne Daten zu berühren.',
          },
          {
            title: 'Testläufe und Verlauf',
            body: 'Starten Sie einen Test mit typisierten Eingaben, lesen Sie die Übersicht mit Status, Dauer und Ausgabe, und öffnen Sie jeden Lauf, um zu sehen, was jeder Schritt getan hat.',
          },
          {
            title: 'Zeitpläne mit Vorschau',
            body: 'Cron-Ausdrücke zeigen beim Tippen die nächsten fünf Ausführungszeiten. So ist „jeden letzten Freitag“ geprüft, bevor der Job je läuft.',
          },
        ],
      },
      {
        id: 'run',
        eyebrow: 'Starten, planen, verbinden',
        title: 'Alle Wege, wie ein Ablauf beginnt und das Haus verlässt',
        copy:
          'Auslöser, Zeitpläne und Zustellung sind Dienste der Runtime. Kein Ablauf braucht dafür eigene Infrastruktur.',
        items: [
          {
            title: 'Auslöser bei Datensatzänderung',
            body: 'Reagieren mit Bedingungen auf Anlegen, Ändern und Löschen: wenn ein Rabatt 15 % übersteigt, ein Fall wieder geöffnet wird oder eine Phase wechselt.',
          },
          {
            title: 'Geplante Läufe',
            body: 'Cron- und Intervallpläne für Wiederkehrendes: nächtliche Zusammenfassungen, Erinnerungen an Verlängerungen, SLA-Kontrollen.',
          },
          {
            title: 'API-Auslöser',
            body: 'Einen Flow aus einem externen System oder durch einen KI-Tool-Aufruf starten; Eingaben werden gegen die Definition geprüft.',
          },
          {
            title: 'Hintergrundjobs und Warteschlangen',
            body: 'Langlaufende Arbeit wandert in eine dauerhafte Warteschlange mit Wiederholung. Anfragen bleiben schnell, der Ablauf bleibt verlässlich.',
          },
          {
            title: 'Webhook-Zustellung',
            body: 'Aufrufe nach außen laufen über eine dauerhafte Outbox mit Wiederholung und Zustellprotokoll. Integrationen verlieren keine Ereignisse mehr unbemerkt.',
          },
        ],
      },
    ],
    table: {
      columns: ['Geschäftsbedarf', 'Die KI schreibt', 'Die Runtime liefert'],
      rows: [
        ['Aufträge über 100.000 $ warten auf die Finanzabteilung', 'Einen Entscheidungs- und einen Freigabeknoten', 'Dauerhaftes Warten, Warteschlangen, Sperren, Fortsetzen'],
        ['Überfällige Fälle jede Nacht eskalieren', 'Einen geplanten Flow mit Bedingungen', 'Ausführung, Wiederholung und Verlauf'],
        ['Freigegebene Aufträge an das ERP übergeben', 'Einen http_request-Knoten hinter der Freigabe', 'Dauerhafte Outbox, Wiederholung, Zustellprotokoll'],
        ['Das Team passt den Flow ohne Bereitstellung an', 'Nichts, der Editor bearbeitet dieselben Metadaten', 'Visueller Designer, Validierung, Simulation'],
      ],
    },
    checklistTitle: 'Was eine Prüfung der Automatisierung bestätigen sollte',
    checklist: [
      'Jeder Flow hat eine zuständige Person und einen verständlichen Zweck.',
      'Freigabeschritte nennen ein SLA: an wen eskaliert wird und was bei Überschreitung geschieht.',
      'Zeitliche Wartepunkte sind mit einem Kontrolllauf oder einer Freigabe gekoppelt; ein Warteknoten wacht wegen einer Frist nicht früher auf.',
      'Aufrufe nach außen gehen über die Webhook-Outbox, nicht über Einzellösungen.',
      'Fehlerpfade sind im Flow eingezeichnet, nicht nur gedacht.',
      'Änderungen an Flows kommen als Diffs mit Freigabespur.',
    ],
    faqs: [
      {
        question: 'Was passiert mit laufenden Flows bei Bereitstellung oder Neustart?',
        answer:
          'Der Stand eines Flows bleibt erhalten. Ein Ablauf, der auf eine Person oder eine Uhrzeit wartet, macht genau dort weiter, wo er angehalten hat. Neustarts und Bereitstellungen verlieren oder verdoppeln keine Arbeit.',
      },
      {
        question: 'Was ist hier Open Source, und was ergänzt ObjectOS?',
        answer:
          'Flows, alle drei Auslöserarten, Hintergrundwarteschlangen, Webhook-Zustellung und der Flow-Editor mit Knotenpalette, Validierung, Simulation, Verlauf und Zeitplanvorschau gehören zur quelloffenen ObjectStack Console unter Apache-2.0. ObjectOS ergänzt den AI Builder in der App, der Flows und Aktionen aus einer Beschreibung in normaler Sprache entwirft und jede Metadatenänderung einem Menschen zur Freigabe vorlegt, und in Enterprise zusätzlich KI-Governance: Audit der Aktionen, Leitplanken, begrenzte Berechtigungen.',
      },
    ],
  } satisfies MarketingPage;

export default page;
