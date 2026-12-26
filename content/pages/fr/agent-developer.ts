import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.fr;

const page = {
    slug: 'agent-developer',
    navLabel: 'Développer avec un agent',
    title: 'Guide pour agents : comment l’IA écrit les métadonnées ObjectStack',
    description:
      'Le parcours du README : npm create objectstack@latest écrit un AGENTS.md, l’agent écrit des métadonnées typées, os validate rejette ce qui échouerait à l’exécution et npx os dev --ui affiche l’appli.',
    eyebrow: 'Développer avec un agent',
    heroTitle: 'N’apprenez pas à chaque développeur à écrire des applis à la main. Apprenez à votre agent à écrire l’ontologie.',
    lead:
      `${p.t2} L’ontologie, c’est ce que l’agent écrit (« ${p.t3[1]} », l’une des quatre promesses du README), et c’est vous qui relisez : le générateur écrit un AGENTS.md pour que l’agent démarre avec les règles du protocole ; TypeScript strict, les schémas Zod et os validate rejettent ce qui est faux avant le runtime ; et l’appli reste assez petite pour que l’IA la saisisse en entier.`,
    primary: { label: 'Suivre le README (en anglais)', href: 'https://github.com/objectstack-ai/objectstack#try-it-in-five-minutes' },
    secondary: { label: 'Voir les modèles', href: '/fr/templates/' },
    metrics: [
      { value: 'AGENTS.md', label: 'Écrit par le générateur, pour que l’agent démarre avec les règles du protocole' },
      { value: '4 contrôles', label: 'Typé, validé, relu, gouverné : entre l’agent et vos utilisateurs' },
      { value: 'Vue entière', label: 'Des applis assez petites pour que l’IA les saisisse en entier : le CRM fourni se charge de bout en bout' },
    ],
    artifact: {
      eyebrow: 'Le parcours du README',
      title: 'Trois commandes, et votre agent connaît les règles',
      body:
        'Le générateur installe les skills d’IA et écrit un AGENTS.md : l’agent démarre avec les règles du protocole, pas avec des réflexes génériques du type « écris-moi du TypeScript ». Décrivez le besoin dans Claude Code, Cursor ou Copilot : l’agent écrit des métadonnées typées, pas une base de code, et le contrôle rejette ce qui échouerait en silence à l’exécution. Vous voyez ensuite la vraie appli dans le navigateur et demandez la modification suivante sur un diff lisible.',
      code: `# 1 · Créer un projet : installe les skills d’IA, écrit AGENTS.md
npm create objectstack@latest my-app && cd my-app

# 2 · Ouvrez-le dans Claude Code (ou Cursor, Copilot…) et décrivez le besoin :
#    « Crée un support client. Ajoute un objet ticket avec sujet,
#     description, choix de priorité et de statut. Ajoute une action
#     Resolve visible seulement sur les tickets non résolus. Ajoute une
#     liste Open tickets et un groupe de navigation Support. À la fin,
#     lance npm run validate. »

# 3 · Aperçu dans le navigateur
npx os dev --ui   # -> http://localhost:3000/_console/`,
    },
    sections: [
      {
        id: 'workflow',
        eyebrow: 'Déroulement',
        title: 'Le cycle de développement avec un agent',
        copy:
          'Le cycle est volontairement simple : donner à l’agent la définition actuelle complète et le contexte métier, le laisser modifier des métadonnées typées, passer la validation, puis relire les droits avant le déploiement.',
        items: [
          {
            title: '1. Donner le contexte métier',
            body: 'Donnez à l’agent le processus métier, les noms d’objets, les limites de droits, les états, les contraintes d’intégration et la définition actuelle complète. L’appli reste assez petite pour que l’IA la saisisse en entier (le CRM du README se charge de bout en bout) : elle s’examine comme un tout au lieu d’être reconstituée par morceaux.',
            meta: 'Contexte',
          },
          {
            title: '2. Écrire l’ontologie',
            body: 'L’agent modifie l’ontologie (objets et champs, relations, actions, droits, flux, outils) et ses projections (vues, tableaux de bord, traductions) en TypeScript strict, au lieu de produire du code de liaison.',
            meta: 'Écrire',
          },
          {
            title: '3. Passer la validation',
            body: 'Compiler en TypeScript strict, valider chaque définition avec son schéma Zod, puis vérifier droits, libellés obligatoires, données d’exemple, requêtes et transitions.',
            meta: 'Vérifier',
          },
          {
            title: '4. Relire les droits',
            body: 'Des personnes relisent ce qui a changé dans les droits : accès aux données, écriture, contournement de validations, exports, outils d’IA exposés.',
            meta: 'Approuver',
          },
        ],
      },
      {
        id: 'patterns',
        eyebrow: 'Bonnes pratiques',
        title: 'Ce que l’agent doit produire',
        copy:
          'Une bonne modification nomme clairement les notions métier et rend explicites les pouvoirs accordés.',
        items: [
          {
            title: 'Objets et champs',
            body: 'Des noms métier, relations, règles de validité, index et règles de cycle de vie qui correspondent à la réalité et respectent les schémas Zod publiés.',
          },
          {
            title: 'Vues et actions',
            body: 'Listes, formulaires, kanban, tableaux de bord et actions issus du modèle d’objets, pas des écrans isolés.',
          },
          {
            title: 'Workflows et validations',
            body: 'Définir explicitement transitions et validations, pour que le runtime les impose aux personnes comme aux agents.',
          },
          {
            title: 'Outils d’agent',
            body: 'N’exposer par MCP que des requêtes et actions bornées, avec contrôle des droits et noms clairs pour l’audit.',
          },
        ],
      },
    ],
    table: {
      columns: ['Ce qu’on développait avant', 'Ce que l’agent écrit dans ObjectStack', 'Question du relecteur'],
      rows: [
        ['Code de contrôleurs', 'Métadonnées d’actions d’objet', 'Qui peut lancer cette action ?'],
        ['Contrôles d’accès maison', 'Droits d’objet, de ligne et de champ', 'Quel droit sur les données a changé ?'],
        ['Écrans faits à la main', 'Métadonnées de vues et de formulaires', 'Quel processus cet écran sert-il ?'],
        ['Prompt d’IA improvisé', 'Contrat d’outil soumis aux règles', 'Que peut lire ou modifier le modèle ?'],
      ],
    },
    checklistTitle: 'Liste de relecture d’un diff écrit par un agent',
    checklist: [
      'L’agent a-t-il examiné toute l’application actuelle au lieu de deviner à partir de fragments ?',
      'La modification passe-t-elle la compilation TypeScript stricte, les schémas Zod et la validation ?',
      'Le diff change-t-il des droits ou seulement la présentation ?',
      'Les noms d’objets et de champs sont-ils stables et propres au métier ?',
      'Les réglages par défaut de lecture, d’écriture, d’export et d’outils sont-ils prudents ?',
      'Les validations des actions sensibles sont-elles explicites ?',
      'Des tests ou des données d’exemple peuvent-ils montrer le processus ?',
      'Un futur agent pourra-t-il retrouver et réutiliser le même modèle ?',
    ],
    faqs: [
      {
        question: 'Les développeurs doivent-ils quand même comprendre ObjectStack ?',
        answer:
          'Oui, mais leur tâche principale change. Les personnes fixent les limites, relisent les diffs, écrivent les tests et entretiennent les exemples ; les agents prennent en charge une plus grande part de l’écriture répétitive des métadonnées.',
      },
      {
        question: 'N’importe quel agent de code peut-il écrire de l’ObjectStack ?',
        answer:
          'Tout agent de code performant peut travailler avec ce format s’il dispose d’une documentation claire, d’exemples, de règles, de tests et de toute la définition actuelle. TypeScript strict, les schémas Zod et la validation donnent un retour déterministe. La même appli validée est ensuite auto-hébergée sur ObjectStack ou exploitée avec ObjectOS, qui utilise le même runtime ouvert.',
      },
    ],
  } satisfies MarketingPage;

export default page;
