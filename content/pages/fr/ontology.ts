import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.fr;

const page = {
    slug: 'ontology',
    navLabel: 'Ontologie',
    title: 'Qu’est-ce qu’une ontologie métier exécutable ? La définition d’ObjectStack',
    description:
      `${p.t1} ${p.t2} Ce que cela veut dire : un noyau de six types exécuté par le runtime, quatre projections, quatre mises au point et le mécanisme derrière chaque promesse.`,
    eyebrow: 'Ontologie',
    heroTitle: p.t1,
    lead:
      `${p.t2} Cette page explique le sens du mot ici. L’ontologie est la définition de votre activité que le runtime exécute : écrite en métadonnées typées dans votre dépôt, compilée en un seul artefact, puis exécutée. Base de données, API, interface et outils d’agent en sont dérivés, et la définition s’applique à chaque appel. Cette page s’adresse à la personne qui choisit comme à l’agent qui écrit.`,
    primary: { label: 'Réserver une démo', href: '/fr/contact/' },
    secondary: { label: 'Commencez avec votre agent', href: '/fr/agent-developer/' },
    metrics: [
      { value: '6 types', label: 'dans le noyau : objets et champs, relations, actions, droits, flux, définitions d’agents et d’outils' },
      { value: '4 projections', label: 'Vues, tableaux de bord, applis et traductions : écrits en métadonnées et contrôlés de même, mais hors de l’ontologie' },
      { value: '4 contrôles', label: 'Typé, validé, relu, gouverné : entre l’agent et vos utilisateurs' },
    ],
    artifact: {
      eyebrow: 'Comment le runtime l’exécute',
      title: 'Une définition en entrée. Tout le reste en découle.',
      body:
        'L’ontologie s’écrit en métadonnées typées dans objectstack.config.ts et se compile en un artefact objectstack.json. Le runtime en dérive le schéma de base de données sur un pilote interchangeable, une API REST et temps réel, l’interface de la Console et un serveur MCP, et applique la définition à chaque appel. Sécurité par rôle, par ligne et par champ, partage et audit valent autant pour une requête REST, un clic dans la Console ou l’appel d’outil d’un agent. Rien n’est déduit à l’exécution : ce qui tourne est ce qui a été validé.',
      code: `objectstack.config.ts
  # l’ontologie, en métadonnées typées
        │  compilé
        ▼
objectstack.json
  # l’artefact que charge le runtime
        │  dérive
        ▼
schéma de base de données · API REST et temps réel
interface pilotée par le serveur · serveur MCP
        │  applique, à chaque appel
        ▼
RBAC · sécurité par ligne et par champ
partage · audit`,
    },
    sections: [
      {
        id: 'core',
        eyebrow: 'Le noyau',
        title: 'Six types de choses, une définition',
        copy:
          'L’ontologie est une seule définition, ouverte et versionnée. Elle vit dans votre dépôt sous forme de TypeScript ordinaire, se relit en diff, et elle est spécifiée et publiée sous Apache-2.0. Ce n’est pas un graphe enfermé chez un éditeur et accessible seulement par sa console. Le runtime en dérive tout le reste.',
        items: [
          {
            title: 'Objets et champs',
            body: 'Les entités de l’activité et leurs attributs typés : règles de validité, formules, valeurs par défaut, fichiers.',
            meta: 'Voir le guide',
            href: '/fr/data-modeling/',
          },
          {
            title: 'Relations',
            body: 'Références et liens maître-détail entre objets.',
          },
          {
            title: 'Actions',
            body: 'Les opérations qu’une personne ou un agent peut lancer sur un enregistrement, et leurs conditions d’affichage.',
          },
          {
            title: 'Droits',
            body: 'Qui peut lire, créer, modifier et supprimer quoi : sécurité par rôle, ligne et champ, partage.',
            meta: 'Voir le guide',
            href: '/fr/permissions/',
          },
          {
            title: 'Flux',
            body: 'Les processus : flux DAG, déclencheurs d’enregistrement, tâches planifiées, validations, workflows.',
            meta: 'Voir le guide',
            href: '/fr/automation/',
          },
          {
            title: 'Définitions d’agents et d’outils',
            body: 'Les agents d’IA livrés avec l’appli, les outils qu’ils peuvent appeler et les skills qui les guident.',
            meta: 'Voir le guide',
            href: '/fr/mcp/',
          },
        ],
      },
      {
        id: 'projections',
        eyebrow: 'Projections',
        title: 'Vues, tableaux de bord, applis et traductions la projettent',
        copy:
          'Les projections s’écrivent aussi en métadonnées, avec le même contrôle, mais ne font pas partie de l’ontologie. Modifiez le noyau, elles suivent ; retirez-en une, l’activité qu’elle montrait ne change pas. Cette distinction borne ce qu’un agent doit avoir en tête pour raisonner : le noyau, pas chaque écran.',
        items: [
          {
            title: 'Une vue',
            body: 'Projette les champs et les droits d’un objet dans une grille.',
            meta: 'Projection',
          },
          {
            title: 'Un tableau de bord',
            body: 'Projette des requêtes sur les objets en graphiques.',
            meta: 'Projection',
          },
          {
            title: 'Une appli',
            body: 'Regroupe objets, vues et actions en un produit navigable.',
            meta: 'Projection',
          },
          {
            title: 'Une traduction',
            body: 'Projette chaque libellé dans une langue.',
            meta: 'Projection',
          },
        ],
      },
      {
        id: 'not',
        eyebrow: 'Ce qu’elle n’est pas',
        title: 'Quatre mises au point sur le mot',
        copy:
          'Le mot ontologie recouvre plusieurs choses différentes et traîne deux habitudes de pensée. Aucun des quatre cas ne s’applique ici ; la page de comparaison met ObjectStack en regard des autres.',
        items: [
          {
            title: 'Pas une ontologie de connaissances',
            body: 'OWL, RDF et les graphes de connaissances décrivent un domaine, avec héritage de classes et axiomes, sur lesquels raisonne un moteur d’inférence. ObjectStack n’a ni héritage d’objets, ni axiomes, ni raisonneur : la définition est validée par des schémas Zod et os validate, puis exécutée. C’est pour cela que la clé abstract a été retirée de la spécification.',
          },
          {
            title: 'Pas la couche sémantique du marché',
            body: 'Une couche sémantique est une correspondance en lecture seule posée sur des systèmes existants : elle décrit l’activité, sans la faire tourner. L’ontologie d’ObjectStack est le système : base, API, interface et outils d’agent en sont dérivés. Fédérer une source externe est possible, en lecture seule par défaut et encore récent.',
          },
          {
            title: 'Pas une ontologie formelle au sens philosophique',
            body: 'Elle ne dit rien de ce qui existe en général. C’est l’application d’une entreprise, définie avec assez de précision pour tourner.',
          },
          {
            title: 'Le code ne disparaît pas',
            body: 'Il passe dans le runtime. Hooks, corps d’actions et expressions CEL des formules, conditions et politiques s’exécutent dans l’enceinte de droits et d’audit du runtime ; le JSX restreint des pages est traduit en arbre d’interface piloté par le serveur, jamais exécuté comme du code. Rien n’est éparpillé dans une base de code que l’ontologie devrait ensuite décrire.',
          },
        ],
      },
      {
        id: 'promises',
        eyebrow: 'Les quatre promesses',
        title: 'Chaque promesse nomme le mécanisme qui la tient',
        copy:
          'Ces quatre mots ne sont pas des adjectifs. Chacun est tenu par quelque chose de précis dans le runtime, l’outillage ou la licence, indiqué ici à côté.',
        items: [
          {
            title: p.t3[0],
            body: 'C’est la définition qui tourne. De l’artefact compilé, le runtime dérive la base de données, l’API REST et temps réel, la Console et le serveur MCP ; il applique les droits à chaque appel (requête REST, clic ou outil appelé par un agent) et audite les lectures et écritures d’enregistrements.',
            meta: 'Voir le guide',
            href: '/fr/platform/',
          },
          {
            title: p.t3[1],
            body: 'Le générateur installe les skills d’IA et écrit un AGENTS.md : l’agent de code démarre avec les règles du protocole. TypeScript strict et Zod rejettent les erreurs de forme dans l’éditeur ; os validate rejette les métadonnées bien typées mais vouées à échouer en silence (liaisons orphelines, conditions CEL fausses, sécurité manquante), avec l’emplacement et la correction, que l’agent lit et applique seul. Vous approuvez un petit diff lisible.',
            meta: 'Voir le guide',
            href: '/fr/agent-developer/',
          },
          {
            title: p.t3[2],
            body: 'L’appli en service est un serveur MCP, actif par défaut : chaque objet est un outil, chaque action exposée aussi ; les droits décident de ce qu’un agent peut appeler, et l’audit enregistre ce qu’il a fait. Un agent opère l’appli par la même interface typée et soumise aux droits qu’une personne, jamais en SQL brut ni en lisant l’écran.',
            meta: 'Voir le guide',
            href: '/fr/mcp/',
          },
          {
            title: p.t3[3],
            body: 'La définition vit dans votre dépôt en TypeScript ordinaire, versionnée et relisible en diff, pas dans un graphe chez un éditeur. Tout le dépôt ObjectStack est le socle ouvert (protocole, micronoyau, SDK, CLI et runtime de production), sous Apache-2.0 sans astérisque open core, et le projet généré est prêt pour les conteneurs et l’auto-hébergement.',
            meta: 'Code source',
            href: 'https://github.com/objectstack-ai/objectstack',
          },
        ],
      },
    ],
    table: {
      columns: ['Vous déclarez', 'Le runtime dérive', 'Le runtime impose'],
      rows: [
        ['Objets, champs, relations', 'Le schéma de base sur un pilote interchangeable ; une API REST et temps réel générée', 'Règles de validité, formules et valeurs par défaut, telles que déclarées sur le champ'],
        ['Actions', 'Boutons et opérations serveur soumis aux droits ; chaque action exposée est aussi un outil MCP', 'Quand une action s’affiche et qui peut la lancer'],
        ['Droits', 'Rien à générer : c’est la barrière elle-même', 'Sécurité par rôle, ligne et champ, partage et audit des lectures et écritures, pour une requête REST, un clic ou l’appel d’un agent ; les appels d’outils de l’IA intégrée sont audités dans Enterprise'],
        ['Flux', 'Flux DAG, déclencheurs, tâches planifiées, validations avec files', 'Des chaînes de validation à plusieurs étapes avec piste d’audit complète'],
        ['Définitions d’agents et d’outils', 'Le serveur MCP de l’appli, actif par défaut', 'Les droits décident de ce qu’un agent peut appeler ; l’audit enregistre ce qu’il a fait'],
        ['Vues, tableaux de bord, applis, traductions', 'L’interface de la Console, pilotée par le serveur', 'Une vue projette les champs et les droits d’un objet ; retirez-la, l’activité ne change pas'],
      ],
    },
    faqs: [
      {
        question: 'Est-ce la même chose qu’une ontologie à la Palantir ?',
        answer:
          'Le vocabulaire est proche, l’emplacement différent. Une ontologie opérationnelle définit objets, liens, actions et droits sur des données intégrées depuis d’autres systèmes et y réécrit les modifications ; la référence est Palantir Ontology. Elle reste une couche au-dessus de systèmes situés ailleurs et, chez Palantir, une plateforme propriétaire. ObjectStack dérive le schéma de base, l’API, l’interface et les outils MCP de la définition elle-même, sous Apache-2.0.',
      },
      {
        question: 'Avec une ontologie, plus personne n’écrit de code ?',
        answer:
          'Si. Le code ne disparaît pas, il passe dans le runtime. Hooks, corps d’actions et expressions CEL s’exécutent dans l’enceinte de droits et d’audit ; le JSX restreint des pages est traduit en arbre d’interface au lieu d’être exécuté. Ce qui change : rien n’est éparpillé dans une base de code que l’ontologie devrait ensuite décrire.',
      },
      {
        question: 'Pourquoi la taille compte-t-elle autant ?',
        answer:
          'Parce que les deux moitiés du cycle en dépendent. L’agent qui écrit la définition et celui qui opère l’appli doivent tous deux tout avoir en tête : une appli assez petite se lit, se comprend et se remanie en entier. Le CRM d’exemple (objets, vues, un tableau de bord, un flux de conversion de prospects, jeux de droits, actions, traductions) est assez petit pour qu’un agent le charge de bout en bout et dise ce qu’une modification casserait.',
      },
      {
        question: 'Où intervient ObjectOS ?',
        answer: `${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
