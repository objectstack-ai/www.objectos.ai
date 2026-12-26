import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'permissions',
  navLabel: 'Gouvernance et sécurité',
  title: 'Gouvernance et sécurité : les mêmes droits pour les personnes et l’IA',
  description:
    'Décidez une fois qui peut voir et modifier quoi. Personnes et IA suivent les mêmes droits, les décisions importantes attendent un accord, chaque modification est tracée et ce qui est supprimé se restaure.',
  heroTitle: 'Les personnes et l’IA suivent les mêmes règles',
  lead: 'Vous décidez une fois qui peut voir quoi et qui peut modifier quoi. Que l’on ouvre une page ou que l’on interroge l’IA, les mêmes droits s’appliquent, et ce qui est fait est tracé.',
  question: 'Deux personnes posent la même question à l’IA : comment les affaires en cours se répartissent-elles par étape ?',
  hero: [
    {
      image: 'permissions-en/ask-manager',
      alt: 'Réponse de l’IA à la responsable des ventes : 2 017 500 au total sur 10 affaires en cours (écran en anglais)',
      captionTitle: '10 affaires, 2 017 500',
      caption: 'Marta Quinn, responsable des ventes, dirige toute l’équipe',
    },
    {
      image: 'permissions-en/ask-rep',
      alt: 'Réponse de l’IA au commercial : 226 500 sur 3 affaires en cours (écran en anglais)',
      captionTitle: '3 affaires, 226 500',
      caption: 'Emil Roth, commercial, couvre uniquement l’Europe',
    },
  ],
  concerns: {
    title: 'Trois points à régler avant d’accueillir l’IA dans l’entreprise',
    items: [
      { title: 'Verra-t-elle ce qu’elle ne doit pas voir ?', body: 'Donner à l’IA un compte qui lit tout, c’est la solution facile, et la plus dangereuse. Il suffit de demander pour obtenir les chiffres de toute l’entreprise.' },
      { title: 'Peut-on savoir qui l’a fait ?', body: 'Un chiffre a changé. Est-ce un collègue, ou l’IA agissant pour quelqu’un ? Quand ? Il faut une trace, pas une supposition.' },
      { title: 'Qui donne son accord ?', body: 'Une forte remise ou une modification de contrat ne doit pas passer simplement parce que l’IA va vite.' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: 'Chaque demande passe par la même porte',
    from: [
      { title: 'Vos équipes', body: 'Ouvrir des pages, lire des rapports, exporter des données' },
      { title: 'L’IA intégrée', body: 'Répond aux questions de vos équipes' },
      { title: 'Votre propre IA et d’autres systèmes', body: 'Se connectent au nom d’une personne identifiée' },
    ],
    gate: { title: 'Un seul jeu de droits', body: 'Quelles tables s’ouvrent, quels enregistrements et champs s’affichent, ce qui est modifiable' },
    to: [
      { title: 'Autorisé', body: 'Ne renvoie que ce que la personne peut voir' },
      { title: 'Validation requise', body: 'Part chez le responsable et attend' },
      { title: 'Refusé', body: 'Rejeté immédiatement' },
    ],
    foot: 'Ce qui a été fait reste tracé',
  },
  steps: [
    {
      id: 'admin',
      title: 'Chacun ne voit que ses enregistrements',
      body: 'C’est la même liste d’affaires. La responsable de l’équipe en voit 10, le commercial Europe en voit 3. Même les totaux ne comptent que ce que chacun peut voir : un total ne révèle jamais d’enregistrement caché.',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'Liste de la responsable : 10 enregistrements, 2 017 500 au total (écran en anglais)', caption: 'Ouverte par Marta Quinn, responsable des ventes' },
        { image: 'permissions-en/list-rep', alt: 'Liste du commercial : 3 enregistrements, 226 500 au total (écran en anglais)', caption: 'Ouverte par Emil Roth, commercial' },
      ],
    },
    {
      id: 'ai-safety',
      title: 'Voir chaque recherche faite par l’IA',
      body: 'Qui a demandé, quelle table a été lue, si c’était autorisé ou refusé. La première ligne concerne Priya Raman, du service client, qui n’a pas accès aux affaires. En passant par la connexion qu’utilisent les IA externes, sa demande a été refusée aussi.',
      note: 'Le journal d’audit de l’IA fait partie d’ObjectOS Enterprise',
      shots: [{ image: 'permissions-en/ai-log', alt: 'Journal d’audit de l’IA : la première ligne, une recherche pour Priya Raman, est refusée par la règle ; les autres sont autorisées (écran en anglais)' }],
    },
    {
      title: 'Les décisions importantes attendent une personne',
      body: 'Quand une remise ou un montant dépasse la limite, le travail s’arrête jusqu’à la décision du responsable. Il voit ce qui a changé, et sa décision reste attachée à l’enregistrement.',
      shots: [{ image: 'permissions-en/awaiting', alt: 'Un devis attend la responsable des ventes : la remise passe de 0 à 35 pour cent, avec des boutons pour accepter ou refuser (écran en anglais)' }],
    },
    {
      title: 'Savoir qui a modifié',
      body: 'Créations, modifications, suppressions et restaurations, à rechercher par personne, date et table. Plus besoin de faire le tour des bureaux.',
      shots: [{ image: 'permissions-en/audit', alt: 'Journal d’audit avec filtres par action, objet, personne et date (écran en anglais)' }],
    },
    {
      title: 'Supprimé par erreur ? Restaurez',
      body: 'Les enregistrements supprimés vont dans la corbeille et y restent 30 jours par défaut, ou 7 jours dans l’offre Cloud gratuite. Vous voyez qui les a supprimés et quand ; en restaurer un ramène aussi les enregistrements liés supprimés avec lui.',
      shots: [{ image: 'permissions-en/bin', alt: 'Corbeille : un prospect supprimé avec un bouton de restauration (écran en anglais)' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: 'Voir la vidéo d’une minute (en anglais)',
    title: 'Comment Enterprise garde l’IA dans ses limites, en un peu plus d’une minute',
    body: 'Un responsable régional ne voit les affaires d’un commercial que tant que celui-ci lui est rattaché. Le service client n’a pas accès aux affaires, et une demande passant par la connexion qu’utilise l’IA externe est refusée elle aussi. Tous les écrans viennent d’un système qui tourne.',
  },
  more: {
    title: 'S’adapte à votre façon de gérer les personnes',
    items: [
      { title: 'Connexion avec les comptes de l’entreprise', body: 'Sur vos propres serveurs, l’édition open source et Enterprise prennent en charge l’authentification unique par OIDC et SAML : pas de mot de passe en plus. Vous pouvez aussi imposer la vérification en deux étapes à tous.' },
      { title: 'Arrivées et départs synchronisés', body: 'Enterprise utilise SCIM pour synchroniser les personnes depuis votre annuaire. Au départ de quelqu’un, son compte est désactivé.' },
      { title: 'Vous choisissez où il tourne', body: 'Utilisez ObjectOS Cloud, ou gardez le système et les données sur vos propres serveurs.' },
    ],
  },
  faqs: [
    { question: 'L’IA peut-elle révéler des données qu’une personne n’a pas le droit de voir ?', answer: 'Non. L’IA cherche avec les droits de la personne qui demande. Ce que celle-ci ne peut pas ouvrir, l’IA ne peut pas le lire.' },
    { question: 'Nous voulons utiliser notre propre IA. Les règles s’appliquent-elles ?', answer: 'Oui. Une IA externe se connecte au nom d’une personne identifiée et n’a pas plus d’accès qu’elle.' },
    { question: 'Faut-il des développeurs pour configurer les droits ?', answer: 'Non. Un administrateur coche des cases pour chaque rôle : quelles tables s’ouvrent, quels champs s’affichent, ce qui est modifiable.' },
    {
      question: 'Est-ce compatible avec notre fournisseur d’identité ?',
      answer: 'ObjectOS prend en charge les standards ouverts OIDC, SAML et SCIM. Indiquez votre fournisseur en réservant une démo. Nous vérifions d’abord, puis nous vous expliquons comment le relier.',
    },
    {
      question: 'Faut-il Enterprise pour cela ?',
      answer: 'Droits, validations, journal d’audit, corbeille et authentification unique sont dans l’édition open source gratuite. L’IA intégrée est dans ObjectOS Cloud et Enterprise. Le journal d’audit de l’IA et SCIM sont dans Enterprise.',
    },
  ],
  closing: {
    title: 'Venez avec la question de droits qui vous inquiète le plus',
    body: 'Pendant la démo, deux personnes posent la même question devant vous, et vous vérifiez ce que chacune obtient.',
    secondary: { label: 'Pour votre revue de sécurité', href: '/fr/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
