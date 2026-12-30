import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored French copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'manufacturing-ai',
  title: 'IA industrielle sur les systèmes existants',
  shortTitle: 'IA industrielle',
  description:
    'Un guide pratique de l’IA dans l’industrie : connecter ERP, MES, ordres de travail, rapports et données d’exploitation sans remplacer les systèmes qui font tourner la production.',
  eyebrow: 'Guide sectoriel',
  lead:
    'L’IA industrielle devient concrète quand elle se connecte aux systèmes qui font déjà tourner la production. Les premiers gains viennent en général des rapports, des ordres de travail, de l’analyse des anomalies et de processus gouvernés.',
  definition:
    'L’IA industrielle relie les données d’ERP, MES, WMS, ordres de travail, qualité et équipements par une couche d’objets métier. L’IA peut alors analyser les anomalies, aider à planifier et soutenir les processus sans remplacer chaque ancien système.',
  whyNow: [
    'Les données industrielles ont de la valeur, mais sont souvent éclatées entre anciens systèmes et tableurs.',
    'Les équipes de production ont besoin de points d’entrée concrets vers l’IA, sans interrompre l’exploitation.',
    'Ordres de travail, rapports et anomalies apportent une valeur claire avant de plus grands programmes de transformation.',
  ],
  capabilities: [
    'Connectez production, stocks, équipements, qualité et ordres de travail en objets métier, fédérés en lecture seule par défaut depuis les bases qui font déjà tourner la production.',
    'Utilisez l’IA pour expliquer les variations des rapports, repérer les anomalies et résumer le contexte d’exploitation.',
    'Créez des flux de type dossier pour la maintenance, les problèmes de qualité et le suivi de la chaîne d’approvisionnement.',
    'Gardez les systèmes sources stables tout en ajoutant tableaux de bord, flux et assistance d’agents.',
  ],
  useCases: [
    'Analyser les rapports de production et expliquer les causes des écarts.',
    'Résumer ordres de travail, historique de maintenance et arrêts d’équipements.',
    'Coordonner le traitement des anomalies entre ERP, MES, entrepôt et service.',
  ],
  faq: [
    {
      question: 'Par où une équipe industrielle doit-elle commencer avec l’IA ?',
      answer:
        'Par les rapports et les ordres de travail. Ils sont familiers, utiles et liés à de vraies décisions d’exploitation, sans remplacer tout de suite l’ERP ou le MES.',
    },
    {
      question: 'Faut-il remplacer l’ERP ou le MES ?',
      answer:
        'Non. Une première architecture réaliste connecte les bases existantes comme sources en lecture seule (la fédération est en lecture seule par défaut et encore récente) et modélise les enregistrements utiles en objets métier : l’IA lit et analyse sans prendre la main sur les systèmes sources.',
    },
    {
      question: 'Qu’est-ce qui rend l’IA industrielle difficile ?',
      answer:
        'Les données sont en général éclatées entre ERP, MES, WMS, systèmes qualité, équipements et tableurs. L’IA a besoin d’une couche d’objets gouvernée pour comprendre et agir par-delà ces frontières.',
    },
  ],
};

export default page;
