import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'templates',
    navLabel: 'Modèles',
    title: 'Modèles ObjectStack pour des applications d’IA gouvernées',
    description:
      'Partez de l’un des huit modèles ObjectStack (tâches, contrats, achats, conformité, support, contenus, RH, projets) au lieu de demander à l’IA tout le code d’une application.',
    eyebrow: 'Modèles',
    heroTitle: 'Partez d’un modèle d’organisation, pas d’une appli vide.',
    lead:
      'Les modèles donnent aux agents de code une cible concrète : modèles d’objets, vues, droits, workflows, actions et outils d’IA à copier, relire, adapter et exécuter dans ObjectOS.',
    primary: { label: 'Ouvrir le code des modèles', href: 'https://github.com/objectstack-ai/templates' },
    secondary: { label: 'Voir la visite du produit', href: '/fr/product-tour/' },
    metrics: [
      { value: '8 modèles', label: 'Tâches, contrats, achats, conformité, support, contenus, RH, projets' },
      { value: 'Une seule couche', label: 'Objets, interface, workflows, API et outils d’IA issus de la même définition' },
      { value: 'Relisible', label: 'Chaque modèle évolue par différences de métadonnées' },
    ],
    artifact: {
      eyebrow: 'Anatomie d’un modèle',
      title: 'Un modèle doit se lire comme un système métier',
      body:
        'Un modèle utile ne se limite pas aux écrans. Il nomme les objets, les autorités, les transitions, les validations, les rapports et les outils d’agent qui rendent le processus gouvernable.',
      steps: [
        'Modèle d’objets : enregistrements, relations, états et règles de validité.',
        'Modèle d’autorité : qui peut lire, écrire, valider, exporter ou déléguer.',
        'Modèle de workflow : transitions, délais de SLA, règles d’escalade et validations.',
        'Outils d’agent : les lectures et actions sûres exposées par MCP ou à l’IA de l’application.',
      ],
    },
    sections: [
      {
        id: 'catalog',
        eyebrow: 'Catalogue',
        title: 'Ce que contient le catalogue par défaut',
        copy:
          'Huit points de départ, chacun une vraie application aboutie : installez-la depuis la Marketplace en un clic, ou clonez-la avec la CLI pour obtenir une base TypeScript à étendre. Apache-2.0 : forkez sans demander. Votre agent peut forker un modèle, modifier les métadonnées et proposer un diff à relire.',
        items: [
          {
            id: 'template-todo',
            title: 'todo',
            body: 'Point de départ pour tout outil de « choses à faire, regroupées d’une façon ou d’une autre ».',
            meta: 'Tâches et projets',
          },
          {
            id: 'template-contracts',
            title: 'contracts',
            body: 'Point de départ pour les validations et la lecture de documents par l’IA.',
            meta: 'Gestion de contrats avec extraction de clauses par l’IA',
          },
          {
            id: 'template-procurement',
            title: 'procurement',
            body: 'Point de départ pour les chaînes de validation et la réception.',
            meta: 'Fournisseurs, bons de commande, rapprochement à trois',
          },
          {
            id: 'template-compliance',
            title: 'compliance',
            body: 'Point de départ pour la collecte de preuves.',
            meta: 'Contrôles SOC 2 / ISO 27001',
          },
          {
            id: 'template-helpdesk',
            title: 'helpdesk',
            body: 'Point de départ pour les tickets, les SLA et l’assistance par l’IA.',
            meta: 'Support client avec l’IA en première ligne',
          },
          {
            id: 'template-content',
            title: 'content',
            body: 'Point de départ pour le cycle de vie et les indicateurs.',
            meta: 'Calendrier éditorial et ROI par canal',
          },
          {
            id: 'template-hr',
            title: 'hr',
            body: 'Point de départ pour les applis centrées sur les personnes.',
            meta: 'Annuaire, organigramme, congés',
          },
          {
            id: 'template-project',
            title: 'project',
            body: 'Point de départ pour les outils de gestion de projet.',
            meta: 'Suivi des projets, tâches et jalons',
          },
        ],
      },
      {
        id: 'why',
        eyebrow: 'Pourquoi les modèles comptent',
        title: 'Les modèles réduisent le temps de création et le risque à la relecture',
        copy:
          'La voie la plus sûre pour un logiciel écrit par l’IA n’est pas une consigne vide, mais un modèle connu dont le relecteur reconnaît les objets et les règles.',
        items: [
          {
            title: 'Les agents reprennent les conventions de nommage',
            body: 'Les noms d’objets, de champs, de workflows et de droits restent cohérents, ce qui facilite les modifications suivantes pour les personnes comme pour les modèles.',
          },
          {
            title: 'Les relecteurs ont une base familière',
            body: 'Un modèle donne à l’informatique et aux métiers une référence connue à comparer, au lieu d’un code inédit.',
          },
          {
            title: 'Les équipes restent propriétaires',
            body: 'Les modèles vivent en métadonnées sources dans votre dépôt et s’adaptent sans attendre la feuille de route d’un éditeur.',
          },
        ],
      },
    ],
    table: {
      columns: ['Voie', 'Ce que vous faites', 'Ce que vous obtenez'],
      rows: [
        ['Installer depuis la Marketplace', 'Ouvrez la Marketplace, cherchez le modèle, cliquez sur installer, rechargez', 'L’appli dans votre menu : enregistrements, vues, flux, droits, tout fonctionne'],
        ['Forker sous forme de code', 'pnpm dlx @objectstack/cli create my-app --template todo', 'Un paquet pnpm autonome : des fichiers *.object.ts, *.view.ts, *.flow.ts à modifier, vérifier, tester et committer'],
        ['Publier votre fork', 'pnpm build, puis os package publish', 'Votre marketplace : les clients qui installent votre fork reçoivent votre marque et vos modifications'],
      ],
    },
    checklistTitle: 'Liste de relecture d’un modèle',
    checklist: [
      'Comprend-on le modèle d’objets en cinq minutes ?',
      'Les actions à risque sont-elles séparées des suggestions ?',
      'Les droits par défaut sont-ils prudents ?',
      'Les événements d’audit sont-ils nommés clairement ?',
      'Le modèle tourne-t-il sur des données d’exemple avant de toucher la production ?',
    ],
    faqs: [
      {
        question: 'Les modèles sont-ils des systèmes de production ?',
        answer:
          'Ce sont des points de départ. Avant la production, il faut revoir noms d’objets, droits, workflows, routage des modèles, données d’exemple, périmètre des intégrations et politique d’audit.',
      },
      {
        question: 'Mon agent peut-il modifier un modèle ?',
        answer:
          'Oui, c’est le but : l’agent dispose d’un format cible solide et le relecteur, d’un petit diff de métadonnées.',
      },
    ],
  } satisfies MarketingPage;

export default page;
