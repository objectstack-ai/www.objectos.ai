import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored German copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'manufacturing-ai',
  title: 'KI für die Fertigung auf bestehenden Systemen',
  shortTitle: 'KI für die Fertigung',
  description:
    'Ein Praxisleitfaden für KI in der Fertigung: ERP, MES, Arbeitsaufträge, Berichte und Betriebsdaten verbinden, ohne die Systeme zu ersetzen, die die Produktion steuern.',
  eyebrow: 'Branchenleitfaden',
  lead:
    'KI in der Fertigung wird praktikabel, wenn sie an die Systeme anknüpft, die die Produktion bereits steuern. Die ersten Erfolge kommen meist aus Berichten, Arbeitsaufträgen, der Analyse von Abweichungen und kontrollierten Abläufen im Betrieb.',
  definition:
    'KI in der Fertigung verbindet Daten aus ERP, MES, WMS, Arbeitsaufträgen, Qualität und Anlagen über eine Schicht von Geschäftsobjekten. So kann KI Abweichungen analysieren, bei der Planung helfen und Workflows unterstützen, ohne jedes Altsystem zu ersetzen.',
  whyNow: [
    'Fertigungsdaten sind wertvoll, aber oft auf alte Systeme und Tabellen verteilt.',
    'Produktionsteams brauchen praktische Einstiege in KI, die den Kernbetrieb nicht stören.',
    'Arbeitsaufträge, Berichte und Abweichungen bringen klaren Nutzen, noch vor größeren Transformationsprogrammen.',
  ],
  capabilities: [
    'Daten zu Produktion, Bestand, Anlagen, Qualität und Arbeitsaufträgen als Geschäftsobjekte anbinden, standardmäßig nur lesend föderiert aus den Datenbanken, die die Produktion bereits steuern.',
    'Mit KI Veränderungen in Berichten erklären, Abweichungen erkennen und den Betriebskontext zusammenfassen.',
    'Fallartige Workflows für Instandhaltung, Qualitätsprobleme und Nachverfolgung in der Lieferkette bauen.',
    'Quellsysteme stabil halten und moderne Dashboards, Workflows und Agentenhilfe ergänzen.',
  ],
  useCases: [
    'Produktionsberichte analysieren und die Ursachen von Abweichungen erklären.',
    'Arbeitsaufträge, Wartungshistorie und Anlagenstillstände zusammenfassen.',
    'Abläufe bei Abweichungen über ERP, MES, Lager und Serviceaufzeichnungen hinweg koordinieren.',
  ],
  faq: [
    {
      question: 'Wo sollten Fertigungsteams mit KI anfangen?',
      answer:
        'Mit Berichten und Arbeitsaufträgen. Sie sind vertraut, wertvoll und mit echten betrieblichen Entscheidungen verbunden, ohne dass ERP oder MES sofort ersetzt werden müssen.',
    },
    {
      question: 'Muss man dafür ERP oder MES ersetzen?',
      answer:
        'Nein. Eine praktikable erste Architektur bindet die vorhandenen Datenbanken als nur lesende Datenquellen an (die Föderation ist standardmäßig nur lesend und noch früh) und modelliert die relevanten Datensätze als Geschäftsobjekte. So kann KI lesen und analysieren, ohne die Quellsysteme zu übernehmen.',
    },
    {
      question: 'Was macht KI in der Fertigung schwierig?',
      answer:
        'Die Daten sind meist auf ERP, MES, WMS, Qualitätssysteme, Anlagendaten und Tabellen verteilt. KI braucht eine kontrollierte Objektschicht, um über diese Grenzen hinweg zu verstehen und zu handeln.',
    },
  ],
};

export default page;
