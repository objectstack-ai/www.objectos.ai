import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.de;

const page = {
    slug: 'connect-existing-systems',
    navLabel: 'Bestehende Systeme anbinden',
    title: 'Bestehende Systeme anbinden: föderieren, übernehmen, zurückschreiben',
    description:
      'Drei Wege, mit einem laufenden System zu arbeiten: föderieren und live lesen, einseitig in ein schreibgeschütztes Objekt übernehmen oder über eine deklarierte Aktion ändern. So wählen Sie.',
    eyebrow: 'Bestehende Systeme anbinden',
    heroTitle: 'Das laufende System bleibt. Lesen Sie es live, übernehmen Sie es oder handeln Sie darin.',
    lead:
      'Der größte Teil des Geschäfts steckt bereits in einer Datenbank, einem ERP oder einem Ticketsystem, das niemand neu schreiben wird. Drei Wege bringen es unter eine Definition: föderieren, dann bleiben die Zeilen, wo sie sind, und jeder Lesezugriff ist live; übernehmen, dann kopiert ein Job die Zeilen einseitig in ein gewöhnliches Objekt, das Mitglieder lesen, aber nicht bearbeiten können; oder über eine deklarierte Aktion ändern, dann geht der Schreibzugriff an die Quelle und der nächste Abruf holt die Änderung zurück. Diese Seite hilft bei der Wahl, für die Person, die entscheidet, und für den Agenten, der die Anbindung schreibt.',
    primary: { label: 'Mit Ihrem Agenten starten', href: '/de/agent-developer/' },
    secondary: { label: '„Pulling a mapping“ lesen (Englisch)', href: 'https://objectstack.ai/docs/automation/jobs#pulling-a-mapping' },
    metrics: [
      { value: '3 Wege', label: 'Föderieren und live lesen, einseitig übernehmen oder die Quelle über eine deklarierte Aktion ändern' },
      { value: '403', label: 'Die Antwort auf jedes Ändern, Anlegen oder Löschen einer übernommenen Zeile über die Daten-API. Nur der Abruf schreibt' },
      { value: '1 Laufprotokoll', label: 'pro Abruf in sys_sync_run: gelesene, angelegte, geänderte und abgelehnte Zeilen sowie die erreichte Position' },
    ],
    artifact: {
      eyebrow: 'Die ganze Anbindung',
      title: 'Eine Zuordnung sagt, was wohin kommt. Ein Job sagt, wann.',
      body:
        'Das ist die Übernahme, so gelaufen in einem frisch erzeugten Projekt des aktuellen Release: eine föderierte Tabelle in einer vorhandenen SQLite-Datenbank, alle 20 Sekunden in ein lokales Objekt mit der Kennzeichnung synced kopiert. Der erste Lauf kopierte 25 Zeilen; nachdem in der Quelle eine Zeile geändert und eine ergänzt worden war, las der nächste ab der zuletzt bestätigten Position 4 Zeilen, änderte 3 und legte 1 an. Der Quellschlüssel wird auf id abgebildet, und als Marke dient ein Feld, das nur wächst.',
      code: `// Die Kopie: ein gewöhnliches Objekt, für Mitglieder nur lesbar.
export const OrderCopy = ObjectSchema.create({
  name: 'app_order_copy',
  managedBy: 'synced',
  sharingModel: 'public_read',  // eine übernommene Zeile gehört keiner Person
  fields: { order_no: Field.text(), status: Field.text(), /* … */ },
});

// Was wohin kommt: aus dem föderierten Objekt, in Zeitfenstern.
export const OrdersPull = defineMapping({
  name: 'orders_pull',
  targetObject: 'app_order_copy',
  mode: 'upsert',
  upsertKey: ['order_no'],
  fieldMapping: [{ source: 'id', target: 'order_no' }, /* … */],
  datasourceSource: {
    object: 'app_legacy_order',  // external.columnMap: { order_no: 'id' }
    watermark: { field: 'updated_at', start: '2020-01-01T00:00:00.000Z' },
  },
});

// Wann: Jeder Lauf liest ab der zuletzt bestätigten Position weiter.
export const OrdersPullJob = defineJob({
  name: 'orders_pull_job',
  schedule: { type: 'interval', intervalMs: 20000 },
  pull: { mapping: 'orders_pull' },
});`,
    },
    sections: [
      {
        id: 'three-ways',
        eyebrow: 'Die drei Wege',
        title: 'Live, kopiert oder als Aktion',
        copy:
          'Die Frage ist nicht, welchen Konnektor man kauft, sondern ob eine Kopie falsch wäre. Föderieren Sie, wenn sie falsch wäre: weil die Daten auf Anfrage berechnet werden, nicht gespeichert werden dürfen oder sich schneller ändern, als ein Abgleich folgen kann. Übernehmen Sie, wenn eine Kopie einfach praktisch ist: Berichte, Verknüpfungen mit eigenen Objekten, Fragen an die Daten, eine langsame oder empfindliche Quelle. Nutzen Sie eine Aktion, wenn sich im Quellsystem etwas ändern muss.',
        items: [
          {
            title: 'Föderation',
            body: 'Die Quelldatenbank oder der OData-Dienst wird als externe Datenquelle deklariert, die Tabellen werden als Objekte gebunden. Die Daten bleiben in der Quelle, jeder Lesezugriff geht live dorthin. Standardmäßig nur lesend.',
            meta: 'Daten bleiben',
          },
          {
            title: 'Einseitige Übernahme',
            body: 'Ein Job holt die Quelle einer Zuordnung (einen REST- oder OpenAPI-Konnektor oder ein föderiertes Objekt) in ein gewöhnliches Objekt mit managedBy: \'synced\'. Mitglieder lesen es wie jedes andere, können es aber nicht bearbeiten. Jeder Lauf hinterlässt ein Protokoll.',
            meta: 'Daten kopiert',
          },
          {
            title: 'Über eine Aktion zurückschreiben',
            body: 'Eine deklarierte Aktion ruft das Quellsystem über einen Konnektor mit dessen eigenen Zugangsdaten auf. Die lokale Kopie wird nicht bearbeitet; der nächste Abruf holt die Änderung. Einen beidseitigen Abgleich gibt es nicht.',
            meta: 'Quelle ändert sich',
          },
          {
            title: 'Altsysteme modernisieren, Bereich für Bereich',
            body: 'Der Leitfaden dazu, wie das führende System bleibt, während neue Abläufe, Oberflächen und Agenten darum herum wachsen.',
            meta: 'Mehr dazu',
            href: '/de/legacy-system-modernization/',
          },
        ],
      },
      {
        id: 'federation',
        eyebrow: 'Föderation',
        title: 'Die Zeilen bleiben, wo sie sind, und werden live gelesen',
        copy:
          'Die Föderation liest eine gewachsene Datenbank, die der Plattform nicht gehört, über dieselbe Abfrage-Engine, dieselbe REST-Schnittstelle und dieselben Berechtigungsprüfungen wie ein eigenes Objekt. ObjectStack führt dort nie DDL aus.',
        items: [
          {
            title: 'Was erreichbar ist',
            body: 'Postgres, MySQL und SQLite über den eingebauten SQL-Treiber, Oracle und SQL Server nur zur Föderation, dazu OData-v4- und -v2-Dienste wie SAP S/4HANA und Dynamics 365 über den mitgelieferten OData-Treiber.',
          },
          {
            title: 'Standardmäßig nur lesend',
            body: 'Schreiben muss doppelt erlaubt werden: allowWrites an der Datenquelle und writable am Objekt. Fehlt eines davon, wird jedes Anlegen, Ändern oder Löschen mit 403 EXTERNAL_WRITE_FORBIDDEN abgelehnt.',
          },
          {
            title: 'Berichte über die entfernte Tabelle',
            body: 'Dashboards und Berichte über ein föderiertes Objekt aggregieren über die richtige entfernte Tabelle und Spalten; die Zuordnung übernimmt der Treiber.',
          },
          {
            title: 'Bewusste Grenzen',
            body: 'Keine Verknüpfungen über Datenquellen hinweg. Über einen Plugin-Treiber, OData eingeschlossen, wird ein Lesezugriff mit mehr Treffern als der Obergrenze (standardmäßig 1.000, höchstens 10.000) abgelehnt statt nur teilweise beantwortet; ebenso einer, dessen Umfang vom Zugriff auf einen übergeordneten Datensatz abhängt. Ein Ausfall ergibt 503, nie eine leere Liste.',
          },
          {
            title: 'Die vorhandene Datenbank live lesen, ohne Schreibzugriff',
            body: 'Schritt für Schritt: die vorhandene Datenbank als schreibgeschützte Quelle anbinden. Lesezugriffe gehen live dorthin, Schreibzugriffe bleiben abgelehnt, bis zwei Schalter offen sind.',
            meta: 'Weiterlesen',
            href: '/de/blog/ai-business-layer-over-an-existing-database/',
          },
        ],
      },
      {
        id: 'sync-in',
        eyebrow: 'Einseitige Übernahme',
        title: 'Die Zeilen in ein Objekt kopieren, das Mitglieder lesen, aber nicht bearbeiten',
        copy:
          'Die Übernahme wird am Ziel deklariert. Eine Zuordnung im Modus upsert sagt, woher die Zeilen kommen und wie eine geholte Zeile zu einer gespeicherten passt; ein Job, dessen pull die Zuordnung nennt, sagt, wann. Danach sind die Zeilen ein gewöhnliches Objekt: Alle Abfragen, Berichte und Berechtigungsregeln gelten, und ein Lesezugriff berührt die Quelle nicht.',
        items: [
          {
            title: 'Zwei Arten von Quellen',
            body: 'Eine connectorSource liest einen REST- oder OpenAPI-Konnektor, eine Antwort pro Lauf. Eine datasourceSource liest ein föderiertes Objekt in Abschnitten entlang des Markenfelds, und jeder Lauf setzt an der zuletzt bestätigten Position fort.',
          },
          {
            title: 'Nur der Abruf darf schreiben',
            body: 'Ein übernommenes Objekt bietet kein Anlegen, Importieren, Bearbeiten oder Löschen. Über die Daten-API wird jedes Ändern, Anlegen oder Löschen mit 403 abgelehnt, auch für Administratoren, und userActions kann kein Schreiben öffnen. Der CSV-Export bleibt offen.',
          },
          {
            title: 'Jeder Lauf ist protokolliert',
            body: 'Jeder Abruf hinterlässt eine Zeile in sys_sync_run: die Zuordnung, den auslösenden Joblauf, die gelesenen, angelegten, geänderten und abgelehnten Zeilen, Start- und bestätigte Position sowie das Ergebnis. Die Zeilen bleiben 30 Tage erhalten, die mit der Position einer Zuordnung länger.',
          },
          {
            title: 'Berechtigungen beginnen bei null',
            body: 'Die Berechtigungen des Quellsystems kommen nicht mit den Zeilen. Eine geholte Zeile gehört keiner Person, also legen Sie Sharing-Modell und Rechte lokal fest; os validate empfiehlt public_read oder private mit einer Regel, die Lesen erlaubt.',
          },
          {
            title: 'Live lesen oder übernehmen: was passt?',
            body: 'Müssen Daten sekundengenau sein, lesen Sie live. Müssen Menschen, Berichte und KI sie verknüpfen, übernehmen Sie sie mit genau einem Schreiber pro Zeile.',
            meta: 'Weiterlesen',
            href: '/de/blog/should-you-federate-external-data-or-copy-it-in/',
          },
        ],
      },
      {
        id: 'write-back',
        eyebrow: 'Zurückschreiben',
        title: 'Die Quelle über eine deklarierte Aktion ändern; der nächste Abruf holt die Änderung zurück',
        copy:
          'Quelldaten werden in der Quelle geändert. Die Aktion dafür sind deklarierte Metadaten: Im Quellcode sieht ein Mensch sie als Diff, und in ObjectOS Cloud wartet eine Änderung an einer laufenden App mit Daten als Entwurf darauf, dass ein Mensch sie veröffentlicht. Sie läuft über denselben Weg wie jede andere Aktion und ruft die Quelle mit den Zugangsdaten des Konnektors auf; der Agent erhält nie ein Datenbankkonto.',
        items: [
          {
            title: 'Eine deklarierte Aktion ruft die Quelle auf',
            body: 'Eine Aktion vom Typ flow startet einen Flow, dessen Knoten connector_action die Änderung an das Quellsystem sendet. Gemessen: Die Aktion sendete PATCH /tickets/T-2 an die Quelle, die lokale Zeile stand noch auf open.',
          },
          {
            title: 'Der nächste Abruf gleicht ab',
            body: 'Beim nächsten geplanten Abruf las der Job die Quelle erneut, und die lokale Zeile stand auf closed. Die Kopie ändert sich nur, wenn der Abruf sie schreibt; führend bleibt die Quelle.',
          },
          {
            title: 'Kein beidseitiger Abgleich',
            body: 'Kein automatisches Zurückschreiben, kein Zusammenführen von Konflikten, keine Änderungsebene über der Kopie. Eine abgelehnte Bearbeitung sagt dem Nutzer genau das: die Quelle stattdessen über eine deklarierte Aktion ändern.',
          },
          {
            title: 'Ein Schreiber pro Zeile, eine Aktion zurück',
            body: 'Der gemessene Kreislauf: Nur ein geplanter Abruf schreibt die Kopie, und eine Änderung geht über genau eine deklarierte Aktion an die Quelle.',
            meta: 'Weiterlesen',
            href: '/de/blog/should-you-federate-external-data-or-copy-it-in/',
          },
          {
            title: 'Wenn das alte System nur eine API hat',
            body: 'Kein Datenbankzugriff: Deklarieren Sie die API des Anbieters aus ihrer OpenAPI-Datei, übernehmen Sie Lesedaten nach Zeitplan und senden Sie Schreibzugriffe über eine Aktion, deren Ablauf die Berechtigung trägt. Der Anbieter sieht einen gemeinsamen Schlüssel; wer gehandelt hat, wird bei Ihnen festgehalten.',
            meta: 'Weiterlesen',
            href: '/de/blog/connect-an-old-system-that-only-has-an-api/',
          },
        ],
      },
      {
        id: 'in-development',
        status: 'in-development',
        eyebrow: 'In Entwicklung und geplant',
        title: 'Nicht im aktuellen Release',
        copy:
          'Auf demselben Übernahmekern in Arbeit; die beiden Enterprise-Punkte sind geplant. Grundlage der Beschreibungen ist das öffentliche Entwurfsdokument ADR-0153, für die beiden Enterprise-Punkte die Editionsaufteilung in objectstack#31763.',
        items: [
          {
            title: 'Löschungen in der Quelle markieren',
            body: 'Eine Zeile, die es in der Quelle nicht mehr gibt, wird als dort gelöscht markiert; kehrt sie zurück, verschwindet die Markierung. Ein Abruf löscht nie physisch. Die Schlüssel deletePolicy und deletedField lassen sich deklarieren, bewirken aber noch nichts.',
            meta: 'In Entwicklung',
          },
          {
            title: 'Herkunft an jeder Zeile',
            body: 'Plattformspalten an jeder übernommenen Zeile: die Zuordnung, die sie schrieb, ihr Schlüssel in der Quelle, der letzte Schreibzeitpunkt und der Lauf. Das Präfix _sync_ ist dafür bereits reserviert.',
            meta: 'In Entwicklung',
          },
          {
            title: 'Seitenweises Lesen bei Konnektoren',
            body: 'Eine deklarierte Blätterkonvention (page, cursor oder offset), damit ein Abruf über einen Konnektor alle Seiten liest statt nur einer Antwort.',
            meta: 'In Entwicklung',
          },
          {
            title: 'Der Übernahme-Assistent in Studio',
            body: 'Zielobjekt, Zuordnung und Abrufjob direkt auf der Seite der Datenquelle anlegen, mit Sharing-Modell, Takt und Laufhistorie; heute wird ein Abrufjob im Code deklariert.',
            meta: 'In Entwicklung',
          },
          {
            title: 'Warehouse-Treiber',
            body: 'Snowflake und BigQuery als Plugin-Treiberpakete, sodass eine Warehouse-Tabelle über ihren eigenen Dialekt zur Abrufquelle wird.',
            meta: 'In Entwicklung',
          },
          {
            title: 'Der Leitfaden zur Übernahme',
            body: 'Ein Leitfaden und Agenten-Skills, die die Drei-Wege-Regel, das Zurückschreiben und den Aufbau von Zuordnung und Job vermitteln.',
            meta: 'In Entwicklung',
          },
          {
            title: 'Herkunft auf Datensatzebene',
            body: 'Woher jeder Datensatz kam und wohin er weiterfloss, Datensatz für Datensatz.',
            meta: 'Geplant · Enterprise',
          },
          {
            title: 'Zugriffskontrolle nach Labels',
            body: 'Zugriff nach den Labels an den Daten, mit Zweckbindung für die Nutzung.',
            meta: 'Geplant · Enterprise',
          },
        ],
      },
    ],
    table: {
      eyebrow: 'Entscheidungstabelle',
      title: 'Föderieren oder übernehmen, Frage für Frage',
      columns: ['Die Frage', 'Föderation', 'Einseitige Übernahme'],
      rows: [
        ['Live oder kopiert?', 'Live: Jeder Lesezugriff geht an das Quellsystem', 'Nach Zeitplan kopiert; jeder Lauf setzt an der zuletzt bestätigten Position fort'],
        ['Verknüpfungen und Berichte', 'Berichte aggregieren über die entfernte Tabelle; keine Verknüpfung über Datenquellen hinweg', 'Die Zeilen liegen in der Datenbank der Plattform; Filter, Summen und Berichte laufen lokal'],
        ['Große Lesezugriffe', 'Über einen Plugin-Treiber, OData eingeschlossen, wird ein Zugriff über der Zeilengrenze (standardmäßig 1.000, höchstens 10.000) abgelehnt', 'Eine eingebaute SQL-Quelle wird abschnittsweise ohne Zeilengrenze gelesen'],
        ['Fragen eines Agenten', 'Jede Frage ist eine Live-Abfrage, im Tempo der Quelle und innerhalb der Grenze', 'Fragen gehen an die lokale Kopie; die Quelle bleibt unberührt'],
        ['Berechtigungen', 'Am Objekt in ObjectStack festgelegt, wie bei jedem Objekt', 'Lokal von null an festgelegt; die Rechte der Quelle kommen nicht mit den Zeilen'],
        ['Zurückschreiben', 'Standardmäßig aus; ein mit zwei Schaltern, an Datenquelle und Objekt', 'Die Kopie ist nicht bearbeitbar; eine deklarierte Aktion ändert die Quelle, der nächste Abruf holt die Änderung zurück'],
        ['Wenn die Quelle ausfällt', 'Lesezugriffe ergeben 503, nie eine leere Liste', 'Die Kopie bleibt verfügbar; der nächste Lauf holt auf'],
      ],
    },
    checklistTitle: 'Vor dem Schreiben der Anbindung zu entscheiden',
    checklist: [
      'Ob eine Kopie falsch wäre: Berechnetes, nicht Speicherbares oder Echtzeit heißt föderieren.',
      'Wer die Kopie lesen darf: Sharing-Modell und Rechte selbst festlegen, denn aus der Quelle kommt nichts mit.',
      'Welche Quellspalte auf id abgebildet wird und welches Feld als Marke nur wächst.',
      'Welche Aktionen die Quelle ändern dürfen und wer sie ausführen darf.',
      'Welche Installation den Abrufjob ausführt, mit eingeschalteten geplanten Jobs aus Paketen.',
    ],
    faqs: [
      {
        question: 'Ist das ein beidseitiger Abgleich?',
        answer:
          'Nein. Die Übernahme ist einseitig: Nur der Abruf schreibt ein übernommenes Objekt. Eine Änderung an der Quelle läuft über eine deklarierte Aktion, die das Quellsystem aufruft, und der nächste Abruf holt sie zurück. Konflikte werden nicht zusammengeführt, und es gibt keine Änderungsebene.',
      },
      {
        question: 'Kommen die Berechtigungen des Quellsystems mit?',
        answer:
          'Nein. Die Berechtigungen eines übernommenen Objekts werden lokal von null an festgelegt. Die Zeilen gehören keiner Person, ein auf Eigentümer bezogenes Modell würde sie also vor allen verbergen: Wählen Sie public_read oder private mit einer Regel, die Lesen erlaubt, und geben Sie den passenden Rollen Zugriff auf das Objekt.',
      },
      {
        question: 'Kann jemand einen falschen Wert in der Kopie korrigieren?',
        answer:
          'Nicht über die Daten-API: Ändern, Anlegen oder Löschen einer übernommenen Zeile wird mit 403 PERMISSION_DENIED abgelehnt, auch für Administratoren, mit dem Hinweis, die Quelle über eine deklarierte Aktion zu ändern. Eine lokale Änderung würde sonst unbemerkt bestehen bleiben oder vom nächsten Abruf überschrieben; genau deshalb wird sie abgelehnt.',
      },
      {
        question: 'Transformiert oder verknüpft ObjectStack Daten vor der Übernahme?',
        answer:
          'Nein. Pipelines und Transformationen baut ObjectStack nicht: Verknüpfen, Bereinigen und Aggregieren über Quellen hinweg ist Aufgabe des Warehouse oder des ETL-Anbieters. Sie sind Partner, und ObjectStack übernimmt das Ergebnis. Die Umwandlung je Feld in einer Zuordnung ändert einen Wert nach dem anderen und wird nicht zur Pipeline.',
      },
      {
        question: 'Was braucht ein Abrufjob, um zu laufen?',
        answer:
          'Eine Zuordnung mit genau einer Quelle im Modus upsert mit upsertKey, ein Zielobjekt mit managedBy: \'synced\' und ein im Code deklarierter Job, dessen pull sie nennt. os validate lehnt ein pull ab, das eine fehlende Zuordnung oder eine ohne Quelle nennt. Jobs aus Paketen laufen nur, wenn OS_AUTOMATION_SCHEDULED_WORK_ENABLED=true gesetzt ist; standardmäßig ist das aus.',
      },
      {
        question: 'Welche Rolle spielt ObjectOS?',
        answer: `Föderation, Übernahme und Konnektor-Aktionen sind Teil der quelloffenen Runtime von ObjectStack, Apache-2.0. ${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
