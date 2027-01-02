import type { CapabilityPage } from '../../../src/content-pages/types';
import { SUPPORT_CONTACT } from '../../../src/lib/contact';

// The plans and prices were read on each product's public pricing page on
// 2027-01-02. Before changing a cell, open that page again and update the day
// under the table, in every language. Where to look: zh-Hans/free-enterprise-features.ts.
const page = {
  kind: 'capability',
  slug: 'free-enterprise-features',
  navLabel: 'Ce qui est gratuit',
  title: 'SSO et journal d’audit gratuits ? ObjectOS et 6 autres produits comparés',
  description:
    'Authentification unique, journal d’audit, hébergement sur vos serveurs : à partir de quelle offre chaque produit les propose, et à quel prix. L’édition open source gratuite d’ObjectOS a les trois, sans limite d’utilisateurs. Chaque prix renvoie à sa source.',
  heroTitle: 'L’essentiel pour l’entreprise, sans acheter Enterprise',
  lead: 'Se connecter avec le compte de l’entreprise, voir qui a modifié quoi, tout garder sur vos serveurs. Beaucoup de produits en réservent une partie aux offres payantes. L’édition open source gratuite d’ObjectOS a les trois, sans limite d’utilisateurs.',
  hero: [],
  diagram: {
    kind: 'table',
    title: 'À partir de quelle offre',
    columns: ['Produit', 'Comptes de l’entreprise (SSO)', 'Journal d’audit', 'Sur vos propres serveurs'],
    rows: [
      { name: 'ObjectOS', ours: true, cells: [{ free: true, text: 'Édition open source gratuite' }, { free: true, text: 'Édition open source gratuite' }, { free: true, text: 'Édition open source gratuite' }] },
      {
        name: 'NocoBase 3',
        href: 'https://www.nocobase.com/pricing/',
        cells: [
          { free: true, text: 'Édition Community gratuite' },
          { text: 'Enterprise, prix sur demande' },
          { free: true, text: 'Édition Community gratuite' },
        ],
      },
      {
        name: 'Budibase',
        href: 'https://budibase.com/pricing/',
        cells: [
          { free: true, text: 'Édition Community gratuite' },
          { text: 'Enterprise, prix sur demande' },
          { free: true, text: 'Édition Community gratuite' },
        ],
      },
      {
        name: 'Twenty',
        href: 'https://twenty.com/pricing',
        cells: [
          { text: 'Sur vos serveurs : 19 $ par utilisateur et par mois, jusqu’à 50 utilisateurs. Cloud : 39 $ par utilisateur et par mois' },
          { text: 'Sur vos serveurs : 19 $ par utilisateur et par mois, jusqu’à 50 utilisateurs. Cloud : 39 $ par utilisateur et par mois' },
          { free: true, text: 'Version gratuite' },
        ],
      },
      {
        name: 'Appsmith',
        href: 'https://www.appsmith.com/pricing',
        cells: [
          { text: 'Enterprise, 2 500 $ par mois pour 100 utilisateurs' },
          { text: 'Business, 15 $ par utilisateur et par mois' },
          { free: true, text: 'Édition Community gratuite' },
        ],
      },
      {
        name: 'ToolJet',
        href: 'https://www.tooljet.com/pricing',
        cells: [
          { text: 'Team, 199 $ par créateur et par mois, dans le cloud ou sur vos serveurs' },
          { text: 'Team, même prix, conservé 14 jours' },
          { free: true, text: 'Version gratuite' },
        ],
      },
      {
        name: 'Retool',
        href: 'https://retool.com/pricing',
        cells: [
          { text: 'Enterprise, prix sur demande' },
          { text: 'Business, 50 $ par créateur et 15 $ par utilisateur, par mois' },
          { text: 'Enterprise, prix sur demande' },
        ],
      },
    ],
    foot:
      'D’après la page de tarifs publique de chaque produit, vérifiée le 2 janvier 2027. Chaque nom mène à cette page. Les prix de Retool, ToolJet et Twenty sont mensuels, avec paiement annuel. « Comptes de l’entreprise » veut dire relier votre propre fournisseur d’identité par les standards ouverts OIDC ou SAML. Se connecter seulement avec un compte Google ou GitHub ne compte pas.',
  },
  steps: [
    {
      title: 'Chacun se connecte avec son compte d’entreprise',
      body: 'Un administrateur ajoute votre fournisseur d’identité dans les réglages, et personne n’a de mot de passe en plus à retenir.',
      points: {
        items: [
          { title: 'Standards ouverts', body: 'OIDC et SAML 2.0' },
          { title: 'Vérification en deux étapes', body: 'Vous pouvez l’imposer à tous' },
          { title: 'Règles de mot de passe et de session', body: 'Robustesse du mot de passe, blocage après plusieurs échecs, déconnexion en cas d’inactivité' },
        ],
      },
    },
    {
      title: 'Savoir qui a modifié quoi',
      body: 'Créations, modifications, suppressions et restaurations, à rechercher par personne, date et table. Chaque entrée garde la valeur d’avant et celle d’après.',
      shots: [{ image: 'permissions-en/audit', alt: 'Journal d’audit avec filtres par action, objet, personne et date (écran en anglais)' }],
    },
    {
      title: 'Les décisions importantes attendent une personne',
      body: 'Quand une remise ou un montant dépasse la limite, le travail s’arrête jusqu’à la décision du responsable. Qui a décidé, et quand, reste attaché à l’enregistrement.',
      shots: [{ image: 'permissions-en/awaiting', alt: 'Un devis attend la responsable des ventes : la remise passe de 0 à 35 pour cent, avec des boutons pour accepter ou refuser (écran en anglais)' }],
    },
    {
      title: 'Une même liste, et chacun voit sa part',
      body: 'Réglez les droits par rôle, par enregistrement et par champ. Dans la même liste d’affaires, la responsable en voit 10, le commercial ne voit que les 3 siennes.',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'Liste de la responsable : 10 enregistrements, 2 017 500 au total (écran en anglais)', caption: 'Ouverte par la responsable des ventes' },
        { image: 'permissions-en/list-rep', alt: 'Liste du commercial : 3 enregistrements, 226 500 au total (écran en anglais)', caption: 'Ouverte par le commercial' },
      ],
    },
  ],
  more: {
    title: 'Quand Enterprise en vaut la peine',
    items: [
      { title: 'Vous voulez l’IA intégrée', body: 'Vos équipes interrogent l’IA et lui confient des tâches dans le système, et chaque recherche est consignée. Avec l’édition gratuite, vous reliez votre propre IA, qui respecte elle aussi les droits de chacun.' },
      { title: 'Vous gérez beaucoup de monde', body: 'Enterprise synchronise les personnes depuis votre annuaire et envoie le journal d’audit vers Splunk ou Datadog.' },
      { title: 'Vous voulez un interlocuteur', body: 'Enterprise comprend un support officiel, et les délais de réponse peuvent figurer au contrat. L’édition gratuite s’appuie sur la communauté.' },
    ],
  },
  faqs: [
    {
      question: 'L’édition gratuite l’est-elle vraiment ?',
      answer: 'Oui. Elle ne coûte rien, ne limite pas le nombre d’utilisateurs et ne demande pas de clé de licence. Elle est open source, sous licence Apache-2.0. Vous payez votre serveur, et quelqu’un chez vous l’installe et la met à jour.',
    },
    {
      question: 'L’offre Cloud gratuite a-t-elle aussi les trois ?',
      answer: 'Non. L’offre Cloud gratuite est limitée à 3 personnes et c’est nous qui l’exploitons ; elle ne permet pas encore de relier votre fournisseur d’identité. Cette page parle de l’édition open source gratuite, sur vos propres serveurs.',
    },
    {
      question: 'Les éditions gratuites des autres sont-elles mauvaises ?',
      answer: 'Pas du tout. Celles de NocoBase et de Budibase ne limitent pas non plus le nombre d’utilisateurs et acceptent les comptes de l’entreprise, et celle de NocoBase comprend les validations et les droits par ligne et par champ. Chez l’un comme chez l’autre, le journal d’audit est réservé à Enterprise. Listez d’abord ce qui vous est indispensable, puis lisez chaque page de tarifs.',
    },
    {
      question: 'Est-ce compatible avec notre fournisseur d’identité ?',
      answer: 'S’il prend en charge OIDC ou SAML 2.0, vous pouvez essayer. Indiquez votre fournisseur en réservant une démo. Nous vérifions d’abord, puis nous vous expliquons comment le relier.',
    },
    {
      question: 'Et si le tableau n’est plus à jour ?',
      answer: `Les offres et les prix changent, et c’est la page de tarifs du produit qui fait foi. Si une case est fausse, écrivez à ${SUPPORT_CONTACT} : nous vérifions et nous corrigeons.`,
    },
  ],
  closing: {
    title: 'Commencez par l’édition gratuite',
    body: 'Vous préférez la voir d’abord ? Réservez une démo : nous vous montrons chacun de ces points sur un système qui tourne.',
    secondary: { label: 'Comparer les deux éditions en détail', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
