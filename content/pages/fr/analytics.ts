import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'analytics',
    navLabel: 'Analyses et rapports',
    title: 'Analyses et rapports : tableaux de bord et rapports sur des objets gouvernés',
    description:
      'Agrégations, séries temporelles, entonnoirs et tableaux de bord sur les objets mêmes de l’application, avec un concepteur de tableaux de bord et un concepteur de rapports, toujours selon les droits.',
    eyebrow: 'Analyses et rapports',
    heroTitle: 'Des réponses tirées du système de référence, pas d’un second système de données.',
    lead:
      'La finance veut le MRR par offre, mois par mois. L’exploitation veut un tableau de bord des SLA. On exporte d’habitude vers un outil de BI, où droits, définitions et fraîcheur dérivent sans bruit. Le runtime ObjectStack répond aux mêmes questions sur les objets gouvernés eux-mêmes : définies une fois comme dataset, affichées en tableaux de bord, assemblées dans un concepteur. Dans ObjectOS, l’assistant y répond aussi dans le chat, avec les mêmes droits.',
    primary: { label: 'Lire la documentation des tableaux de bord (en anglais)', href: 'https://docs.objectos.ai/docs/build/interface/dashboards' },
    secondary: { label: 'Voir la modélisation des données', href: '/fr/data-modeling/' },
    metrics: [
      { value: '3', label: 'Stratégies de requête : SQL natif, ObjectQL, en mémoire' },
      { value: 'Mêmes règles', label: 'Les droits de ligne et de champ s’appliquent à chaque rapport' },
      { value: 'Sans ETL', label: 'Les rapports lisent les objets en direct, pas des copies exportées' },
    ],
    artifact: {
      eyebrow: 'Des indicateurs en métadonnées',
      title: 'Définissez l’indicateur une fois. Réutilisez-le partout.',
      body:
        'Un dataset nomme les mesures et les dimensions qui comptent. Tableaux de bord, rapports et questions à l’IA s’appuient sur la même définition : « revenu mensuel récurrent » n’a qu’un seul sens.',
      code: `import { defineDataset, defineReport } from '@objectstack/spec/ui';

export const RevenueDataset = defineDataset({
  name: 'billing_revenue',
  label: 'Revenue',
  object: 'billing_subscription',
  dimensions: [
    { name: 'plan', label: 'Plan', field: 'plan', type: 'string' },
    { name: 'month', label: 'Month', field: 'renews_at', type: 'date', dateGranularity: 'month' },
  ],
  measures: [
    { name: 'mrr', label: 'MRR', aggregate: 'sum', field: 'mrr', format: '0.0' },
    { name: 'active_subs', label: 'Active Subscriptions', aggregate: 'count' },
  ],
});

export const MrrByPlan = defineReport({
  name: 'billing_mrr_by_plan',
  label: 'MRR by Plan',
  type: 'summary',
  drilldown: true,
  dataset: 'billing_revenue',
  rows: ['plan'],
  values: ['mrr'],
});`,
    },
    sections: [
      {
        id: 'primitives',
        eyebrow: 'Briques de reporting',
        title: 'Répondre à la finance, puis aller plus loin',
        copy:
          'Le service d’analyse choisit la bonne stratégie : en SQL dans la base quand c’est possible, dans le runtime quand il le faut.',
        items: [
          {
            title: 'Agrégations et regroupements',
            body: '« MRR par offre », c’est la somme du dataset sur une dimension. Sommes, comptages, moyennes et ventilations suivent les relations entre objets.',
          },
          {
            title: 'Séries temporelles',
            body: 'Les renouvellements par mois, le volume de tickets par semaine : regroupement par jour, semaine ou mois sur toute date, en tenant compte du fuseau horaire.',
          },
          {
            title: 'Entonnoirs',
            body: 'De l’essai au payant, de la demande à l’accord puis à l’exécution : taux de passage d’étape en étape sur les champs de statut et les processus.',
          },
          {
            title: 'Tableaux de bord',
            body: 'Le graphique du MRR, le nombre d’abonnements actifs et le tableau des résiliations forment un seul tableau de bord partageable, à côté des enregistrements qu’il résume.',
          },
          {
            title: 'Datasets sémantiques',
            body: 'Des mesures et dimensions nommées : chaque équipe et chaque réponse de l’IA calculent les mêmes chiffres.',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: 'Les concepteurs de tableaux de bord et de rapports',
        title: 'Assemblés en quelques clics, enregistrés en métadonnées',
        copy:
          'Tableaux de bord et rapports s’ouvrent dans les concepteurs de la Console ObjectStack open source. Ce que vous assemblez en cliquant est enregistré sous la même forme relisible que ce qu’écrit un agent.',
        items: [
          {
            title: 'Le concepteur de tableaux de bord',
            body: 'Un clic sur un widget ouvre son titre, son type de graphique et sa source de données. Ajoutez-en parmi plus de dix types : les graphiques affichent les données réelles pendant la conception.',
          },
          {
            title: 'Le concepteur de rapports',
            body: 'Une mise en page par bandes : en-tête, détail, pieds de groupe et de page. Placez textes, champs, graphiques et tableaux, puis passez à l’aperçu pour vérifier le rendu.',
          },
          {
            title: 'Remonter jusqu’aux enregistrements',
            body: 'Dans un rapport avec exploration activée, un clic sur le chiffre du MRR mène aux abonnements exacts qui le composent, droits appliqués à chaque pas.',
          },
          {
            title: 'Un seul dataset les alimente tous',
            body: 'Le concepteur relie les widgets à des datasets, pas à des tables brutes : tableau de bord, rapport et réponse de l’IA partagent la même définition du « chiffre d’affaires ».',
          },
        ],
      },
      {
        id: 'governed',
        eyebrow: 'Gouverné par conception',
        title: 'Le rapport respecte les mêmes droits que l’application',
        copy:
          'L’analyse s’exécute dans le runtime : les droits ne sont pas un ajout, ils sont sur le chemin d’exécution.',
        items: [
          {
            title: 'Des résultats selon les droits',
            body: 'Le tableau de bord d’un responsable régional n’agrège que les lignes de sa région ; un champ masqué ne fuit ni dans un graphique ni dans un export.',
          },
          {
            title: 'Mêmes règles pour l’IA et les personnes',
            body: 'L’IA répond avec les mêmes droits que tout tableau de bord : une réponse dans le chat n’en montre jamais plus que l’écran.',
          },
          {
            title: 'Pas de dérive due aux exports',
            body: 'Les rapports lisent les objets en direct, pas des copies périmées : le chiffre de la réunion est celui du système.',
          },
        ],
      },
    ],
    table: {
      columns: ['Besoin métier', 'L’IA écrit', 'Le runtime fournit'],
      rows: [
        ['MRR par offre et par mois', 'Un dataset avec mesures et dimensions', 'Requêtes compilées, graphiques et cache'],
        ['Une nouvelle carte KPI sur le tableau de bord', 'Rien : quelques clics dans le concepteur', 'Réglages du widget, données réelles, enregistrement en métadonnées'],
        ['Conversion du pipeline par étape', 'Un rapport de synthèse sur le champ d’étape', 'Calcul d’étape en étape et tendances'],
        ['Demander à l’IA « comment s’est terminé le troisième trimestre ? »', 'Rien de plus : le dataset suffit', 'Les mêmes chiffres gouvernés, dans le chat'],
      ],
    },
    checklistTitle: 'Ce qu’une relecture des analyses doit confirmer',
    checklist: [
      'Les mesures clés sont définies une fois, dans les datasets, pas dans chaque graphique.',
      'Les tableaux de bord héritent des droits de ligne et de champ.',
      'Les séries temporelles utilisent des fuseaux et calendriers cohérents.',
      'Les réponses de l’IA reposent sur les mêmes définitions que les rapports.',
      'Aucun traitement n’exporte de données vers une copie moins contrôlée.',
    ],
    faqs: [
      {
        question: 'Cela remplace-t-il notre outil de BI ?',
        answer:
          'Pour le reporting opérationnel sur vos objets métier, pas besoin d’un autre outil : tableaux de bord, entonnoirs et séries temporelles tournent dans la plateforme. ObjectOS cohabite avec un entrepôt de données inter-systèmes : la fédération et les API rendent les objets faciles à consommer.',
      },
      {
        question: 'Qu’est-ce qui est open source, et qu’ajoute ObjectOS ?',
        answer:
          'Agrégations, séries temporelles, entonnoirs, datasets sémantiques, exploration et concepteurs de tableaux de bord et de rapports font partie du runtime ObjectStack open source, sous Apache-2.0, avec la même application des droits que le reste de la plateforme. ObjectOS ajoute l’assistant de questions sur vos données : il répond dans le chat à partir des mêmes datasets, dans les limites des droits de la personne, avec audit et garde-fous dans Enterprise. Sur le runtime ouvert, vous posez les mêmes questions depuis tout client MCP, avec votre propre modèle.',
      },
    ],
  } satisfies MarketingPage;

export default page;
