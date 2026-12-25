import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.fr;

const page = {
    slug: 'product-tour',
    navLabel: 'Visite du produit',
    title: 'Visite d’ObjectOS : de la demande à l’application gouvernée',
    description:
      'Comment les équipes mènent une application ObjectStack de la demande à la production avec ObjectOS : métadonnées typées, différences relues par une personne, exploitation gouvernée.',
    eyebrow: 'Visite du produit',
    heroTitle: 'D’une demande à une application gouvernée.',
    lead: `${p.t2} ${p.t4}`,
    primary: { label: 'Commencez avec votre agent', href: '/fr/agent-developer/' },
    secondary: { label: 'Voir le modèle de confiance', href: '/fr/trust-center/' },
    metrics: [
      { value: '4 contrôles', label: 'Typé, validé, relu, gouverné : entre l’agent et vos utilisateurs' },
      { value: '1 définition', label: 'Base de données, API REST, SDK client, interface et outils MCP en découlent' },
      { value: 'Vue entière', label: 'Des applis assez petites pour que l’IA les saisisse en entier : le CRM fourni se charge de bout en bout' },
    ],
    artifact: {
      eyebrow: 'Ce qui est relu',
      title: 'La frontière du produit, c’est le diff.',
      body:
        'Au lieu de demander à quelqu’un d’auditer tout le code d’une application générée, ObjectStack donne à l’agent une couche de définition ouverte et typée à modifier : objets, champs, vues, droits, workflows, actions, API et outils.',
      code: `import { ObjectSchema, Field } from '@objectstack/spec/data';

export const Case = ObjectSchema.create({
  name: 'support_case',
  label: 'Case',
  fields: {
    subject: Field.text({ label: 'Subject', required: true, searchable: true }),
    customer: Field.lookup('crm_account', { label: 'Customer' }),
    priority: Field.select({
      label: 'Priority',
      options: [
        { label: 'Low', value: 'low', default: true },
        { label: 'Normal', value: 'normal' },
        { label: 'Urgent', value: 'urgent', color: '#EF4444' },
      ],
    }),
    status: Field.select({
      label: 'Status',
      trackHistory: true,
      options: [
        { label: 'New', value: 'new', default: true },
        { label: 'Triage', value: 'triage' },
        { label: 'Waiting', value: 'waiting' },
        { label: 'Resolved', value: 'resolved' },
      ],
    }),
  },
});`,
    },
    sections: [
      {
        id: 'flow',
        eyebrow: 'Comment ça marche',
        title: 'Le cycle de création gouverné',
        copy:
          'Le cycle est pensé pour les deux lecteurs qui comptent : l’IA qui écrit le système et la personne qui doit le comprendre et l’approuver.',
        items: [
          {
            title: '1. Décrire le changement métier',
            body: 'Partez d’un vrai besoin : une file de dossiers, une chaîne de validation, un processus d’achat, un portail client ou un workflow qui a déjà ses responsables et ses règles.',
            meta: 'Intention humaine',
          },
          {
            title: '2. L’agent écrit les métadonnées',
            body: 'L’agent de code modifie des définitions ObjectStack en TypeScript strict, conformes aux schémas Zod publiés, au lieu de produire à la main contrôleurs, écrans, migrations, API et code de droits.',
            meta: 'L’IA écrit',
          },
          {
            title: '3. Une personne donne son accord',
            body: 'Une fois la validation passée, le relecteur vérifie un diff compact : noms de champs, relations, droits, transitions, règles de workflow et outils exposés.',
            meta: 'Relecture humaine',
          },
          {
            title: '4. Le runtime fournit les interfaces',
            body: 'Le runtime ObjectStack en dérive tables, vues, formulaires, ObjectQL, API, pistes d’audit, outils MCP et écrans d’administration. ObjectOS exploite l’application obtenue en production.',
            meta: 'Couche runtime',
          },
          {
            title: '5. Les agents opèrent dans les règles',
            body: 'L’IA interroge et agit par des outils gouvernés qui héritent de l’identité, des règles d’enregistrement et de champ, des validations et du journal d’audit.',
            meta: 'IA gouvernée',
          },
        ],
      },
      {
        id: 'connect',
        eyebrow: 'Systèmes existants',
        title: 'Ajoutez une couche d’objets à côté de vos systèmes de référence, en lecture seule par défaut',
        copy:
          `L’essentiel de la valeur des logiciels d’entreprise est déjà enfermé dans des bases de données, ERP, CRM, outils de tickets, fichiers et développements maison. ObjectStack peut fédérer une base que vous exploitez déjà comme source externe et donner aux agents un modèle d’objets explicite par-dessus : en lecture seule par défaut, et encore à un stade précoce ; le système de référence continue d’écrire les lignes. Avec ${p.descriptor}, les équipes exécutent et exploitent les applications bâties sur ce modèle.`,
        items: [
          {
            title: 'Connecter la base que vous exploitez déjà',
            body: 'Connectez-la comme source de données, d’abord en lecture seule ou avec un utilisateur de base sans écriture, puis modélisez les tables utiles en objets, relations, champs calculés et actions. L’écriture s’active volontairement, objet par objet, une fois le modèle éprouvé.',
          },
          {
            title: 'Garder l’autorité explicite',
            body: 'Chaque objet dit qui peut le lire, l’écrire, le valider, l’exporter, l’automatiser ou l’exposer comme outil. Cette autorité reste visible à la relecture.',
          },
          {
            title: 'Livrer de nouvelles interfaces par-dessus',
            body: 'La même définition alimente applications internes, tableaux de bord, portails, workflows, API, rapports et outils pour agents d’IA.',
          },
        ],
      },
    ],
    table: {
      columns: ['Couche', 'L’IA écrit', 'Le runtime ObjectStack en dérive'],
      rows: [
        ['Modèle de données', 'Objets, champs, relations, règles de validité', 'Tables, migrations, ObjectQL, API générées'],
        ['Expérience', 'Vues, formulaires, tableaux de bord, actions', 'Interface, navigation, états, contrôle d’accès'],
        ['Gouvernance', 'Rôles, règles de ligne, règles de champ, validations', 'Application à l’exécution, journal d’audit, outils limités à l’utilisateur'],
        ['Accès pour l’IA', 'Outils d’agent, skills, prompts, contrats d’actions', 'Exposition par MCP, contrôle des droits, traces d’exécution'],
      ],
    },
    checklistTitle: 'Ce qu’un relecteur doit pouvoir dire',
    checklist: [
      'Quels objets métier ont changé ?',
      'Quelles personnes, quels rôles, quels agents ont gagné des droits ?',
      'Quelles actions doivent être validées avant exécution ?',
      'Quelles données peuvent sortir du runtime, s’il y en a ?',
      'Que verra-t-on dans le journal d’audit après la modification ?',
    ],
    faqs: [
      {
        question: 'ObjectOS est-il un outil low-code ?',
        answer: `Non. Le low-code aide surtout des personnes à assembler des écrans. ObjectOS (${p.descriptor}) part d’une autre idée. ${p.t1} Un agent l’écrit, une personne relit les différences, et le runtime ObjectStack garde les métadonnées relisibles et applique les règles à chaque appel.`,
      },
      {
        question: 'Quelle différence entre ObjectStack et ObjectOS ?',
        answer: `ObjectStack est le socle open source : il définit et exécute l’application comme une seule ontologie métier, ouverte et versionnée, avec objets et champs, relations, actions, droits, flux, définitions d’agents et d’outils. ObjectOS (${p.descriptor}) y ajoute la création et les questions avec l’IA dans l’application, l’exploitation en équipe, le choix du déploiement et le support entreprise. ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
