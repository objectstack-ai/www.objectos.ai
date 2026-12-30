import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.fr;

const page = {
    slug: 'platform',
    navLabel: 'Plateforme',
    title: 'Plateforme ObjectOS : ce qui porte les applis métier écrites par l’IA',
    description: `${p.descriptor} : création et questions avec l’IA dans l’application, déploiement et exploitation en équipe sur le runtime ouvert et gouverné d’ObjectStack.`,
    eyebrow: 'Plateforme',
    heroTitle: 'Tout ce qu’il faut à un système métier. Prêt pour la production.',
    lead: `Votre agent décrit l’activité sous la forme d’une seule ontologie ObjectStack typée. Le runtime ouvert ObjectStack en dérive la base de données, les API, des écrans adaptés aux droits, les processus automatisés, les files de validation et les tableaux de bord, et applique les règles à chaque appel. ${p.t4}`,
    primary: { label: 'Réserver une démo', href: '/fr/contact/' },
    secondary: { label: 'Commencez avec votre agent', href: '/fr/agent-developer/' },
    metrics: [
      { value: '12', label: 'Briques typées comprises par le runtime, des objets et des droits aux outils d’IA et aux sources de données' },
      { value: '6', label: 'Domaines fonctionnels, de la modélisation des données à l’analyse' },
      { value: '4 contrôles', label: 'Typé, validé, relu, gouverné : entre l’agent et vos utilisateurs' },
    ],
    artifact: {
      eyebrow: 'Des métadonnées typées écrites par votre agent',
      title: 'Une définition. Derrière, toute une application.',
      body:
        'Voici la forme d’un objet commande gouverné. Les jeux de droits, les flux de validation, les vues et les outils d’IA sont d’autres définitions ObjectStack, dans le même format relisible ; le runtime ObjectStack en dérive les tables, les API, les écrans, les files et l’audit.',
      code: `import { ObjectSchema, Field } from '@objectstack/spec/data';

export const Order = ObjectSchema.create({
  name: 'sales_order',
  label: 'Order',
  fields: {
    customer: Field.lookup('crm_account', { label: 'Customer', required: true }),
    total: Field.currency({ label: 'Total', min: 0 }),
    discount: Field.percent({ label: 'Discount', max: 30 }),
    status: Field.select({
      label: 'Status',
      trackHistory: true,
      options: [
        { label: 'Draft', value: 'draft', default: true },
        { label: 'Submitted', value: 'submitted' },
        { label: 'Approved', value: 'approved' },
        { label: 'Fulfilled', value: 'fulfilled' },
      ],
    }),
  },
});`,
    },
    sections: [
      {
        id: 'capabilities',
        eyebrow: 'Carte des fonctions',
        title: 'Six domaines fonctionnels, un seul runtime ouvert et gouverné',
        copy:
          'Les fonctions que vous attendez d’une plateforme métier mûre, à une différence près : votre IA écrit la définition ObjectStack et le runtime fait l’assemblage.',
        items: [
          {
            title: 'Modélisation des données',
            body: 'Objets, relations et validations deviennent des tables, des migrations, un langage de requête et des API REST, sur PostgreSQL, MySQL, SQLite, MongoDB et d’autres.',
            meta: 'Voir le guide',
            href: '/fr/data-modeling/',
          },
          {
            title: 'Interfaces applicatives',
            body: 'Formulaires, vues et tableaux de bord s’affichent directement à partir des métadonnées, et chacun voit exactement ce que ses droits permettent, sans interface développée à la main.',
            meta: 'Voir le guide',
            href: '/fr/app-ui/',
          },
          {
            title: 'Automatisation des processus',
            body: 'Des flux qui se mettent en pause et reprennent sans rien perdre, des déclencheurs sur modification, planifiés ou par API, des tâches de fond et une livraison fiable des webhooks.',
            meta: 'Voir le guide',
            href: '/fr/automation/',
          },
          {
            title: 'Validations',
            body: 'Des validations à plusieurs étapes par utilisateur, rôle, équipe et hiérarchie, avec escalade et verrouillage de l’enregistrement tant que la décision est attendue.',
            meta: 'Voir le guide',
            href: '/fr/approvals/',
          },
          {
            title: 'Droits et sécurité',
            body: 'Contrôle par rôle, par ligne et par champ, avec partage d’enregistrements, isolation des locataires et piste d’audit inaltérable.',
            meta: 'Voir le guide',
            href: '/fr/permissions/',
          },
          {
            title: 'Analyses et rapports',
            body: 'Agrégations, séries temporelles, entonnoirs et tableaux de bord sur les mêmes objets gouvernés, sans outil de BI séparé à brancher.',
            meta: 'Voir le guide',
            href: '/fr/analytics/',
          },
        ],
      },
      {
        id: 'ai-native',
        eyebrow: 'Conçu pour l’IA',
        title: 'Écrit par des agents, relu par des personnes',
        copy:
          `Chacune de ces fonctions d’ObjectStack est définie sous forme de métadonnées. C’est ce qui rend le développement piloté par les métadonnées possible quand l’auteur est une IA : la définition tient entière dans le contexte, les différences se lisent, les règles s’appliquent à l’exécution. ObjectOS existe en trois éditions, ${p.descriptor}. Cloud intègre les questions sur vos données, et la création d’applis avec l’IA dès l’offre Team. Enterprise tourne sur vos propres serveurs avec les questions et la gouvernance de l’IA, et la création d’applis avec l’IA en préversion.`,
        items: [
          {
            title: 'Créer et questionner avec l’IA',
            body: 'Décrivez une modification avec vos mots et relisez les différences, ou posez des questions sur vos données en direct, toujours dans les limites des droits de la personne connectée. Les questions sont disponibles dans ObjectOS Cloud et Enterprise ; la création d’applis est comprise dans l’offre Team de Cloud et en préversion dans Enterprise.',
            meta: 'Voir le guide',
            href: '/fr/ai/',
          },
          {
            title: 'Outils et MCP',
            body: 'Objets, requêtes et actions deviennent des outils contrôlés pour Claude, Cursor ou tout client MCP : déclarés en métadonnées, jamais collés à la main par du code.',
            meta: 'Voir le guide',
            href: '/fr/mcp/',
          },
          {
            title: 'Concepteurs et console',
            body: 'La Console open source affiche la vraie application et Studio édite visuellement les mêmes métadonnées : concepteur d’objets, canevas de flux, boîte des validations, matrice des droits et journal d’audit. Chacun peut ainsi ajuster tout ce que l’IA a ébauché.',
          },
          {
            title: 'La boucle de relecture',
            body: 'La modification de structure faite par votre agent est une différence de métadonnées compacte, relue par une personne avant la fusion. Dans ObjectOS Cloud, une modification de l’AI Builder sur une appli en service qui contient déjà des enregistrements reste à l’état de brouillon jusqu’à ce qu’une personne la publie.',
            meta: 'Voir le guide',
            href: '/fr/product-tour/',
          },
        ],
      },
    ],
    table: {
      columns: ['Besoin métier', 'L’IA écrit', 'Le runtime ObjectStack en dérive'],
      rows: [
        ['Une base clients avec API', 'Objets, champs, relations', 'Tables, migrations, langage de requête, points d’accès REST'],
        ['Des écrans pour chaque équipe', 'Vues, formulaires, tableaux de bord', 'Une interface qui respecte les droits de chacun'],
        ['Une validation avant d’accorder une remise', 'Une règle de flux avec une étape de validation', 'Files de validation, escalade, verrouillage, audit'],
        ['Une IA qui répond à partir de données en direct', 'Contrats d’outils et d’actions', 'Outils MCP contrôlés, limités à la personne connectée'],
      ],
    },
    faqs: [
      {
        question: 'Quelles fonctions trouve-t-on dans l’ObjectStack open source ?',
        answer:
          'Les fonctions du runtime présentées ici (données, interface, automatisation, validations, droits, analyse) font partie d’ObjectStack open source, sous Apache-2.0 : le protocole, le noyau, la CLI, le runtime de production, la Console et le serveur MCP, sans différence de fonctions entre développement et production. L’IA, c’est la vôtre : un agent de code écrit les métadonnées sous forme de fichiers source et tout client MCP peut interroger vos objets. L’AI Builder et les questions dans l’application sont ce qu’ObjectOS ajoute, dans Cloud et dans Enterprise.',
      },
      {
        question: 'Peut-on l’exécuter sur notre propre infrastructure ?',
        answer:
          'Oui. ObjectOS Community s’auto-héberge gratuitement, avec votre propre IA via MCP. ObjectOS Enterprise est l’édition sous licence qui ajoute l’IA dans l’application, la gouvernance de l’IA et les contrôles d’entreprise, sur votre propre modèle ou clé, avec un support entreprise. Les deux tournent dans un VPC, sur des serveurs locaux ou dans un réseau isolé (Enterprise avec une licence hors ligne), avec des modèles locaux et votre propre gestion des secrets. Un déploiement tourne aujourd’hui sur un seul nœud, avec sauvegarde et restauration ; la haute disponibilité sur plusieurs réplicas est en développement et n’est pas encore proposée.',
      },
    ],
  } satisfies MarketingPage;

export default page;
