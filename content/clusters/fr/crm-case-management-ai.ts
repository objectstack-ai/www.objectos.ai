import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored French copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'crm-case-management-ai',
  title: 'IA pour le CRM et la gestion de dossiers',
  shortTitle: 'CRM et gestion de dossiers',
  description:
    'Comment l’IA comprend clients, opportunités, dossiers et processus de service quand les données de CRM et de dossiers sont modélisées en objets métier gouvernés.',
  eyebrow: 'Guide de solution',
  lead:
    'Le CRM et la gestion de dossiers sont un point de départ naturel pour l’IA d’entreprise, car ils touchent au chiffre d’affaires, à la qualité de service et à la confiance des clients. La première étape utile n’est pas la vente autonome, mais une compréhension gouvernée.',
  definition:
    'L’IA pour le CRM et la gestion de dossiers fonctionne au mieux quand comptes, contacts, opportunités, activités, dossiers, tâches et validations sont représentés en objets métier. Les agents peuvent alors répondre aux questions, proposer des actions et faire avancer les flux dans les droits de l’utilisateur.',
  whyNow: [
    'Les données de clients et de dossiers sont souvent dispersées entre CRM, support, contrats, notes et tableurs.',
    'Les responsables ont besoin d’une meilleure visibilité sans exporter les données dans des rapports ponctuels.',
    'Les équipes veulent l’aide de l’IA sans que l’automatisation contacte des clients ou modifie des dossiers hors des limites approuvées.',
  ],
  capabilities: [
    'Modélisez clients, opportunités, dossiers, activités, responsables et changements de statut.',
    'Laissez l’IA répondre aux questions métier en respectant l’attribution des comptes et les droits sur les enregistrements.',
    'Faites passer par une validation les actions à risque : changements de statut, remboursements, escalades.',
    'Construisez tableaux de bord et flux sur le même modèle d’objets que celui des agents.',
  ],
  useCases: [
    'Résumer l’historique d’un compte et repérer les opportunités à l’arrêt.',
    'Trouver les dossiers à risque ou anciens et recommander la suite à l’équipe de service.',
    'Générer des applications internes de CRM ou de gestion de dossiers à partir d’un besoin structuré.',
  ],
  faq: [
    {
      question: 'Pourquoi commencer l’IA d’entreprise par le CRM ?',
      answer:
        'Le CRM est proche du chiffre d’affaires et contient déjà clients, opportunités, contacts et historique d’activité. L’IA crée vite de la valeur en aidant les équipes à comprendre ce qui s’est passé et ce qui demande de l’attention.',
    },
    {
      question: 'L’IA doit-elle contacter les clients automatiquement ?',
      answer:
        'En général, pas en premier. Mieux vaut commencer par la compréhension interne, les résumés, la détection des risques et la relecture par un responsable, avant d’automatiser les messages sortants.',
    },
    {
      question: 'Que change l’IA dans la gestion de dossiers ?',
      answer:
        'L’IA aide à classer, résumer, prioriser et recommander des actions, mais le cycle de vie d’un dossier exige toujours droits, règles d’escalade, validations et journaux d’audit.',
    },
  ],
};

export default page;
