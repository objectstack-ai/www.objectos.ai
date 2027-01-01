import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.fr;

const page = {
    slug: 'compare',
    navLabel: 'Comparaison',
    title: 'ObjectStack comparé aux autres, et quand ne pas l’utiliser',
    description:
      'ObjectStack face aux ontologies de connaissances, couches sémantiques, ontologies opérationnelles, plateformes à métadonnées et génération de code par l’IA : forces, différence décisive et cas à éviter.',
    eyebrow: 'Comparaison',
    heroTitle: 'Cinq choses auxquelles on le compare. Il n’est aucune d’elles.',
    lead:
      `En 2026, le mot ontologie recouvre plusieurs choses différentes, et les produits qui l’emploient résolvent des problèmes différents. Cette page place ObjectStack à côté des cinq auxquelles on le compare le plus : trois qui utilisent le mot, deux qui répondent à la même question sans lui. Elle dit ensuite où chacune est plus forte et où ObjectStack ne convient pas aujourd’hui. Ce qu’il est : ${p.t2}`,
    primary: { label: 'Réserver une démo', href: '/fr/contact/' },
    secondary: { label: 'Commencez avec votre agent', href: '/fr/agent-developer/' },
    metrics: [
      { value: '5 types', label: 'de choses comparées : trois emploient le mot ontologie, deux répondent à la même question sans lui' },
      { value: '4 cas', label: 'où une autre catégorie est plus forte : patrimoine de données existant, raisonnement, algorithmes, maturité de l’écosystème' },
      { value: '5 usages', label: 'qui ne conviennent pas aujourd’hui, de l’ERP central d’un grand groupe à tout ce qui exige une plateforme certifiée' },
    ],
    artifact: {
      eyebrow: 'Bien adapté',
      title: 'Où il convient aujourd’hui',
      body:
        'ObjectStack vise les applications métier dont vous voulez posséder la définition, écrites par l’IA et opérées par des agents. Cinq formes de travail s’y prêtent aujourd’hui. Ce qui ne convient pas vient après la comparaison, et les cinq questions préalables sont à la fin.',
      steps: [
        'De nouvelles applications métier : CRM, tickets, validations, exploitation, outils internes. Elles se composent surtout d’objets, relations, actions, droits et flux, exactement ce que déclare l’ontologie.',
        'Des équipes assez petites pour qu’une personne, ou quelques-unes, définissent l’activité. L’agent écrit, mais quelqu’un doit savoir quoi. Moins il y a de personnes à mettre d’accord, plus cela va vite.',
        'Les éditeurs qui livrent de nombreuses applis verticales. Chacune est une définition sur le même runtime ; la définition change, pas le socle.',
        'La longue traîne des applis de service autour d’un ERP : référencement de fournisseurs, inspections, demandes internes. Chacune devient une définition typée dans un dépôt au lieu d’un fichier envoyé par e-mail.',
        'Des back-offices pensés pour être opérés par des agents dès le premier jour. Chaque déploiement est par défaut un serveur MCP : objets et actions exposées sont des outils, et les droits décident de ce qu’un agent peut appeler.',
      ],
    },
    sections: [
      {
        id: 'categories',
        eyebrow: 'Cinq catégories',
        title: 'Ce que c’est, ses points forts, la différence',
        copy:
          'Chaque entrée considère une catégorie dans son ensemble ; les produits varient. La différence citée est celle qui décide si elle répond à votre question.',
        items: [
          {
            title: 'Ontologies de connaissances',
            body: 'RDF et OWL, les standards du W3C pour décrire un domaine en énoncés, classes, propriétés et axiomes, et les outils qui s’appuient dessus, comme l’éditeur Protégé ; un raisonneur déduit des faits que personne n’a stockés et vérifie la cohérence. Points forts : vocabulaires partagés entre organisations, intégration de données jamais pensées pour aller ensemble, réponses par inférence. La différence : une ontologie de connaissances décrit un domaine ; rien ne l’exécute comme application. Celle d’ObjectStack n’a ni axiomes ni raisonneur : elle est validée, puis exécutée.',
            meta: 'Emploie le mot',
          },
          {
            title: 'Couches sémantiques et de contexte sur des données existantes',
            body: 'Une couche qui rend lisibles, pour des agents et des analystes, des données situées ailleurs : noms métier, indicateurs, relations et contexte au-dessus d’entrepôts, de lakehouses et de bases opérationnelles. Fin 2026, la catégorie comprend l’élément ontologie de Microsoft Fabric IQ (en préversion), Databricks Genie avec les vues de métriques d’Unity Catalog, les vues sémantiques de Snowflake, AWS Context et Google Cloud Knowledge Catalog ; en open source, des couches sémantiques d’indicateurs et des graphes de mémoire pour agents. Point fort : un sens cohérent sur un vaste patrimoine sans déplacer les données ; surtout en lecture, certaines ajoutent règles et actions. La différence : le système de référence reste où il était. L’ontologie d’ObjectStack est le système : base, API, interface et outils d’agent en sont dérivés.',
            meta: 'Emploie le mot',
          },
          {
            title: 'Ontologies opérationnelles sur des systèmes existants',
            body: 'Objets, liens, actions et droits définis sur des données intégrées depuis d’autres systèmes, avec réécriture des modifications. La référence est Palantir Ontology : un type d’action regroupe les modifications avec leurs contrôles et effets, et la réécriture les garde synchronisées avec les données d’origine. Point fort : un seul modèle gouverné sur de nombreux grands systèmes qui restent en place. La différence : cela reste une couche au-dessus de systèmes situés ailleurs et, chez Palantir, une plateforme propriétaire. ObjectStack dérive le schéma de base, l’API, l’interface et les outils MCP de la définition, sous Apache-2.0.',
            meta: 'Emploie le mot',
          },
          {
            title: 'Plateformes d’applications pilotées par les métadonnées',
            body: 'Des plateformes où les métadonnées génèrent tables, API et interface : les plus proches parentes. Les métadonnées de Salesforce en sont l’ancêtre ; côté open source, Frappe Framework avec ERPNext, Odoo, NocoBase, Payload et Twenty, dont plusieurs offrent désormais un serveur MCP. Point fort : créer vite des applications métier sur un runtime éprouvé, avec applis, modules et intégrations prêts à l’emploi. La différence : où vit la définition, et pour qui elle est écrite. Le plus souvent, les métadonnées sont une configuration stockée dans la base de la plateforme et modifiée par son interface ; quand c’est du code, c’est celui du framework. La définition d’ObjectStack est du TypeScript typé et déclaratif dans votre dépôt : versionnée, relue en diff, contrôlée par os validate avant de tourner, et conçue pour être écrite par une IA.',
            meta: 'Même question',
          },
          {
            title: 'Génération de code par l’IA',
            body: 'Un agent écrit, à partir d’un prompt, une base de code classique : schéma, traitements, composants et le code qui les relie. Point fort : aucun plafond imposé par un runtime ; tout ce que le code permet, il peut le produire. La différence : le résultat reste du code. Il grossit, ses couches divergent et, passé une certaine taille, aucun agent ne peut le saisir en entier. Tests et typage comparent le code à lui-même ; rien ne le compare à une définition de l’activité, puisqu’il n’y en a pas. ObjectStack garde la définition et déplace le code dans le runtime ; une définition fausse est rejetée à l’écriture, pas lors d’une panne en production.',
            meta: 'Même question',
          },
        ],
      },
      {
        id: 'stronger',
        eyebrow: 'Où les autres sont plus forts',
        title: 'Quatre cas où choisir autre chose',
        copy:
          'Une comparaison qui n’énumère que des victoires est une publicité. Dans ces quatre cas, une autre catégorie part avec de l’avance.',
        items: [
          {
            title: 'Données existantes et systèmes anciens',
            body: 'Couches sémantiques et de contexte, ontologies opérationnelles. Quand les données sont déjà dans un entrepôt, un lakehouse et une dizaine de systèmes, elles partent de là où vous êtes. La fédération d’ObjectStack est récente et en lecture seule par défaut ; elle ne sert pas à poser un modèle unique sur tout un patrimoine.',
          },
          {
            title: 'Raisonner sur des données hétérogènes',
            body: 'Ontologies de connaissances. Déduire des faits non stockés, classer par axiomes, vérifier la cohérence, aligner des vocabulaires : c’est le travail d’un raisonneur, et ObjectStack n’en a pas.',
          },
          {
            title: 'Travail algorithmique et interfaces atypiques',
            body: 'Du code. Un optimiseur, une simulation, un éditeur graphique, un jeu : écrivez du code. ObjectStack peut envelopper un algorithme dans une action, mais son interface est pilotée par les métadonnées ; une interface sans rapport avec une appli métier se construit plus facilement directement en code.',
          },
          {
            title: 'Maturité de l’écosystème et intégrations',
            body: 'Les plateformes à métadonnées. Salesforce, Odoo et ERPNext apportent des années de production, des applications prêtes, des places de marché et des intégrateurs. ObjectStack est plus jeune ; attendez-vous à construire davantage vous-même.',
          },
        ],
      },
      {
        id: 'not-a-fit',
        eyebrow: 'Quand ne pas l’utiliser',
        title: 'Pas adapté aujourd’hui',
        copy:
          'ObjectStack est un logiciel open source que vous déployez et exploitez pour des applications métier dont vous voulez posséder la définition. Ces cinq usages en sortent aujourd’hui ; la réponse honnête est de construire autour ou de choisir autre chose.',
        items: [
          {
            title: 'Remplacer l’ERP central ou le système financier d’un grand groupe',
            body: 'Grand livre, consolidation, fiscalité et paie portent des règles et des cas particuliers que les progiciels gèrent déjà. Construisez autour de ce cœur, pas à sa place.',
          },
          {
            title: 'Les besoins dont la valeur est d’intégrer de nombreux systèmes',
            body: 'ObjectStack peut fédérer une base externe, mais c’est récent et en lecture seule par défaut ; écrire exige une activation explicite sur la source et sur l’objet. S’il s’agit surtout de rendre des systèmes lisibles pour des agents, une couche par-dessus convient mieux.',
          },
          {
            title: 'Analyse sur des lacs de données',
            body: 'L’analyse définit des indicateurs sur les objets de l’application, pour ses rapports et tableaux de bord. Elle n’est pas faite pour interroger un lac de données.',
          },
          {
            title: 'Les domaines très algorithmiques, comme la tarification ou la planification',
            body: 'Sauf si l’algorithme est enveloppé dans une action. L’ontologie déclare ce qui peut être fait ; elle n’exprime pas un optimiseur. Écrivez-le en code derrière une action : droits, audit et accès des agents s’y appliquent comme à toute autre.',
          },
          {
            title: 'Les usages qui exigent une plateforme certifiée',
            body: 'ObjectStack n’a pas de certification de conformité propre. Quand un usage doit tourner sur une plateforme certifiée, certifier votre déploiement vous revient.',
          },
        ],
      },
      {
        id: 'in-depth',
        eyebrow: 'En détail',
        title: 'Les comparaisons, produit par produit',
        copy:
          'Plus haut par catégorie, ici par produit. Chaque article énonce d’abord les forces de l’autre, puis le point à comparer. L’étiquette indique la catégorie sur cette page.',
        items: [
          {
            title: 'Ontologie, couche sémantique et graphe de connaissances',
            body: 'Une couche sémantique définit le sens d’un chiffre ; un graphe stocke ce qui est relié à quoi ; seule une ontologie porte actions et droits. Avec un tableau de décision.',
            meta: 'Ontologies de connaissances',
            href: '/en/blog/ontology-vs-semantic-layer-vs-knowledge-graph/',
          },
          {
            title: 'Fabric IQ, Palantir, Unity Catalog, Snowflake et Looker',
            body: 'Cinq éditeurs ont lancé une ontologie ou une couche sémantique d’entreprise entre novembre 2025 et août 2026, comparées point par point : objets, relations, actions, droits, interfaces pour agents.',
            meta: 'Couches sémantiques · ontologies opérationnelles',
            href: '/en/blog/enterprise-ontology-platform-comparison/',
          },
          {
            title: 'Ontologies d’entreprise ouvertes et fermées',
            body: 'Le protocole est ouvert, la définition reste dans la plateforme : à qui appartient la sémantique métier après ces cinq lancements ?',
            meta: 'Couches sémantiques',
            href: '/fr/blog/enterprise-ontology-race-open-vs-closed/',
          },
          {
            title: 'Airtable Omni et les plateformes d’applis d’IA gouvernées',
            body: 'Le langage naturel sur des tables est puissant. Pour un système de référence, la question est de savoir si une modification de l’IA sur les droits, champs et flux devient un diff relisible avant sa mise en ligne.',
            meta: 'Plateformes à métadonnées',
            href: '/fr/blog/airtable-omni-vs-governed-ai-app-platform/',
          },
          {
            title: 'Retool et les plateformes d’applis d’IA gouvernées',
            body: 'RBAC, journal d’audit, SSO et auto-hébergement de Retool sont solides. Ce qu’il faut comparer, c’est l’autorité métier : remboursements, validations et écritures éparpillés dans du JavaScript ne se relisent pas en diff.',
            meta: 'Plateformes à métadonnées',
            href: '/fr/blog/retool-vs-ai-native-app-platform/',
          },
          {
            title: 'Dépendance à Power Platform : Dataverse, Azure et l’arbitrage de l’auto-hébergement',
            body: 'Identité, Teams, Dynamics et facturation dans un même locataire : un vrai avantage. Souveraineté, coût à grande échelle et relecture des modifications de l’IA sont les limites à chiffrer d’abord.',
            meta: 'Plateformes à métadonnées',
            href: '/fr/blog/power-platform-lock-in-dataverse-self-host/',
          },
          {
            title: 'Agentforce et un runtime ouvert auto-hébergé',
            body: 'Agentforce, Copilot Studio et les agents ServiceNow sont forts dans leur écosystème. La question est de savoir si vos données, processus et droits s’y trouvent aussi.',
            meta: 'Plateformes à métadonnées',
            href: '/fr/blog/beyond-agentforce-copilot-open-runtime/',
          },
          {
            title: 'Lovable est-il sûr en production ?',
            body: 'Très bien pour des prototypes. En production, la question est de savoir qui peut relire le contrôle d’accès : la limite doit être visible, appliquée et validée côté serveur.',
            meta: 'Génération de code par l’IA',
            href: '/fr/blog/is-lovable-safe-for-production/',
          },
          {
            title: 'La dette technique du vibe coding',
            body: 'Le code généré par l’IA livre vite un prototype. Le problème arrive des mois plus tard, quand personne n’a lu l’ensemble ni ne sait expliquer les arbitrages métier qu’il contient.',
            meta: 'Génération de code par l’IA',
            href: '/fr/blog/vibe-coding-technical-debt-2026/',
          },
        ],
      },
    ],
    table: {
      eyebrow: 'Côte à côte',
      title: 'Chaque catégorie dans son ensemble, face aux quatre promesses',
      columns: ['Catégorie', `${p.t3[0]} · ${p.t3[1]} · ${p.t3[2]}`, `${p.t3[3]} · Est le système lui-même`],
      rows: [
        ['Ontologies de connaissances', 'Non, on raisonne dessus · Possible · Requêtes seulement', 'Oui, standards ouverts · Non'],
        ['Couches sémantiques et de contexte', 'Non, on l’interroge · Possible · Surtout lecture', 'Variable · Non, une couche'],
        ['Ontologies opérationnelles', 'Actions seulement · Possible · Oui', 'Surtout chez l’éditeur · Non, une couche'],
        ['Plateformes à métadonnées', 'Oui · Variable · Souvent, via MCP', 'Variable · Oui'],
        ['Génération de code par l’IA', 'Oui · Oui · Si vous le construisez', 'Oui · Oui'],
        ['ObjectStack', 'Oui · Oui, avec contrôle · Oui, par défaut', 'Oui, Apache-2.0 · Oui'],
      ],
    },
    checklistTitle: 'Cinq questions avant de commencer',
    checklist: [
      'Ce que nous avons : les objets et leurs champs.',
      'Comment c’est relié : les références et les liens maître-détail.',
      'Ce qui peut être fait : les actions qu’une personne ou un agent peut lancer sur un enregistrement.',
      'Qui peut le faire : jeux de droits, sécurité par ligne et par champ, partage.',
      'Ce qui se passe et quand : déclencheurs, tâches planifiées, validations, workflows.',
    ],
    faqs: [
      {
        question: 'ObjectStack est-il une couche sémantique ?',
        answer:
          'Non. Une couche sémantique est une correspondance en lecture seule sur des systèmes existants : elle décrit l’activité, sans la faire tourner. L’ontologie d’ObjectStack est le système : base, API, interface et outils d’agent en sont dérivés. Fédérer une source externe est possible, en lecture seule par défaut et encore récent. ObjectStack ne remplace pas non plus la couche sémantique d’un entrepôt ; une entreprise qui fait sérieusement de la BI en voudra toujours une.',
      },
      {
        question: 'Est-ce une plateforme low-code ?',
        answer:
          'Les plateformes à métadonnées sont ses plus proches parentes, la ressemblance est donc réelle. La différence tient à l’endroit où vit la définition et à qui elle s’adresse : le plus souvent, les métadonnées sont une configuration stockée dans la base de la plateforme et modifiée par son interface, alors que la définition d’ObjectStack est du TypeScript typé et déclaratif dans votre dépôt, versionnée, relue en diff, contrôlée par os validate avant de tourner et conçue pour être écrite par une IA.',
      },
      {
        question: 'Pourquoi ne pas simplement laisser l’agent écrire le code ?',
        answer:
          'Parfois, il le faut : le code n’a pas de plafond, et un optimiseur, une simulation, un éditeur graphique ou un jeu se construisent mieux directement en code. Pour une application métier, le résultat reste du code : il grossit, ses couches divergent, passé une certaine taille aucun agent ne le saisit en entier, et rien ne le compare à une définition de l’activité, puisqu’il n’y en a pas. ObjectStack garde la définition, déplace le code dans le runtime et rejette une définition fausse dès l’écriture.',
      },
      {
        question: 'Combien de temps prend la première ontologie ?',
        answer:
          'Si l’équipe sait répondre aux cinq questions ci-dessus, c’est l’affaire d’une journée, car un agent écrit. Sinon, aucun outil n’aide encore, celui-ci compris. Le premier investissement est de répondre à ces questions, pas d’installer quoi que ce soit.',
      },
      {
        question: 'Où se situe ObjectOS dans cette comparaison ?',
        answer: `Ce n’est pas une sixième catégorie. ${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
