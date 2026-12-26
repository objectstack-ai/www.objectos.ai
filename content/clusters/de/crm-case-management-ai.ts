import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored German copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'crm-case-management-ai',
  title: 'KI für CRM und Fallmanagement',
  shortTitle: 'CRM und Fallmanagement',
  description:
    'Wie KI Kunden, Verkaufschancen, Fälle und Serviceabläufe versteht, wenn CRM- und Falldaten als kontrollierte Geschäftsobjekte modelliert sind.',
  eyebrow: 'Lösungsleitfaden',
  lead:
    'CRM und Fallmanagement sind ein naheliegender Einstieg für KI im Unternehmen, denn sie liegen nah an Umsatz, Servicequalität und Kundenvertrauen. Der nützliche erste Schritt ist nicht autonomes Verkaufen, sondern kontrolliertes Verstehen.',
  definition:
    'KI für CRM und Fallmanagement funktioniert am besten, wenn Kunden, Kontakte, Verkaufschancen, Aktivitäten, Fälle, Aufgaben und Freigaben als Geschäftsobjekte vorliegen. Agenten können dann innerhalb der Berechtigungen des Nutzers Fragen beantworten, Schritte vorschlagen und Workflows bedienen.',
  whyNow: [
    'Kunden- und Falldaten liegen oft verstreut in CRM, Support, Verträgen, Notizen und Tabellen.',
    'Führungskräfte brauchen besseren Überblick, ohne Daten in Einmalberichte zu exportieren.',
    'Teams wollen Unterstützung durch KI, ohne dass Automatisierung außerhalb freigegebener Grenzen Kunden kontaktiert oder Fälle ändert.',
  ],
  capabilities: [
    'Kunden, Verkaufschancen, Fälle, Aktivitäten, Zuständigkeiten und Statuswechsel modellieren.',
    'KI Geschäftsfragen beantworten lassen und dabei Zuständigkeiten und Datensatzberechtigungen achten.',
    'Riskante Aktionen wie Statuswechsel, Erstattungen oder Eskalationen über Freigaben leiten.',
    'Dashboards und Workflows aus demselben Objektmodell bauen, das auch die Agenten nutzen.',
  ],
  useCases: [
    'Kundenhistorie zusammenfassen und stockende Verkaufschancen erkennen.',
    'Riskante oder lange offene Fälle finden und dem Serviceteam nächste Schritte empfehlen.',
    'Interne CRM- oder Fallmanagement-Anwendungen aus einer strukturierten Anforderung erzeugen.',
  ],
  faq: [
    {
      question: 'Warum KI im Unternehmen mit dem CRM beginnen?',
      answer:
        'Das CRM liegt nah am Umsatz und enthält bereits Kunden, Verkaufschancen, Kontakte und Aktivitäten. KI schafft schnell Nutzen, wenn sie Teams zeigt, was geschehen ist und was Aufmerksamkeit braucht.',
    },
    {
      question: 'Soll KI Kunden automatisch kontaktieren?',
      answer:
        'Als erster Schritt meist nicht. Besser beginnt man mit internem Verständnis, Zusammenfassungen, Risikoerkennung und Prüfung durch Führungskräfte, bevor man ausgehende Kommunikation automatisiert.',
    },
    {
      question: 'Wie verändert KI das Fallmanagement?',
      answer:
        'KI hilft beim Einordnen, Zusammenfassen, Priorisieren und Vorschlagen von Schritten. Der Ablauf eines Falls braucht aber weiterhin Berechtigungen, Eskalationsregeln, Freigaben und Audit-Logs.',
    },
  ],
};

export default page;
