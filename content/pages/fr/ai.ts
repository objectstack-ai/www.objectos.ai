import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'ai',
  navLabel: 'Créer des applis avec l’IA',
  title: 'Créer une appli avec l’IA : décrire, relire, publier',
  description:
    'Dites ce qu’il vous faut : l’IA prépare les tables, les pages et le menu. Rien n’est en ligne tant que vous n’avez pas relu et publié. Votre équipe peut ensuite lui demander un chiffre ou une mise à jour, chacun dans la limite de ses droits.',
  heroTitle: 'Dites ce qu’il vous faut. L’IA le crée. Vous publiez.',
  lead: 'Prêt de matériel, suivi d’échantillons, plannings : ces petits systèmes n’attendent plus qu’un développeur se libère. Dites à l’IA ce qu’il vous faut. Elle prépare les tables, les pages et le menu ; vous relisez, puis vous publiez.',
  hero: [
    {
      image: 'ai-en/said',
      alt: 'L’IA liste ce qu’elle a préparé pour le prêt de matériel : deux tables, un tableau et un menu, en précisant que rien n’est encore en ligne (écran en anglais)',
      captionTitle: 'Le brouillon de l’IA',
      caption: 'À partir d’un simple paragraphe, en moins d’une minute',
    },
    {
      image: 'ai-en/board',
      alt: 'L’appli de prêt de matériel publiée : un tableau avec une colonne pour les prêts en cours et une pour les retours (écran en anglais)',
      captionTitle: 'Le résultat',
      caption: 'L’appli publiée : qui a quoi, et pour quand',
    },
  ],
  concerns: {
    title: 'Pourquoi les petites demandes n’aboutissent jamais',
    items: [
      { title: 'Les développeurs sont occupés', body: 'La demande est trop petite : elle passe toujours après le grand projet. Quand vient son tour, chacun a déjà trouvé un contournement.' },
      { title: 'Les tableurs s’emmêlent', body: 'Chacun garde sa copie. Personne ne sait qui a changé quoi, ni quel matériel n’est jamais revenu.' },
      { title: 'Difficile de se fier au code écrit par l’IA', body: 'Elle écrit un programme, mais qui peut voir les données, qui s’en occupe, et que se passe-t-il en cas de panne ? Personne ne sait le dire.' },
    ],
  },
  diagram: {
    kind: 'path',
    title: 'D’un paragraphe à une appli qui fonctionne',
    stops: [
      { title: 'Vous décrivez', body: 'Avec vos mots : quoi suivre, comment le voir' },
      { title: 'L’IA prépare', body: 'Tables, pages et menu, enregistrés en brouillon' },
      { title: 'Vous relisez', body: 'Parcourez les nouveautés, une à une' },
      { title: 'Vous publiez', body: 'Tout ensemble : tout est mis en ligne, ou rien' },
      { title: 'Tout le monde l’utilise', body: 'Chacun ne voit que ce qu’il doit voir' },
    ],
    foot: 'Tant qu’une personne n’a pas publié, rien n’est en ligne',
  },
  steps: [
    {
      title: 'Décrivez avec vos mots',
      body: 'Quel matériel vous avez, qui l’a emprunté, quand il doit revenir, comment vous voulez le voir. Un oubli ? Ajoutez une phrase, l’IA continue sur le même brouillon.',
      shots: [{ image: 'ai-en/need', phone: 'whole', alt: 'La demande de prêt de matériel saisie dans la zone Ask AI (écran en anglais)' }],
    },
    {
      title: 'Ce que l’IA remet est un brouillon',
      body: 'Elle liste chaque table et chaque page préparées, et indique si elles sont prêtes à être publiées. Dans le produit, une table s’appelle un « objet ». Votre équipe n’en voit encore rien.',
      shots: [{ image: 'ai-en/drafts', phone: 'whole', alt: 'Brouillons enregistrés à cette étape : deux objets, deux vues et une appli, tous marqués « sera publié » (écran en anglais)' }],
    },
    {
      title: 'Vérifiez chaque modification avant la mise en ligne',
      body: 'Ouvrez la liste : quelles tables sont nouvelles, quels champs elles contiennent, ce que l’IA a préparé. Si quelque chose ne va pas, demandez à l’IA de le corriger ou corrigez-le vous-même.',
      shots: [{ image: 'ai-en/review', phone: 'whole', alt: 'Modifications en attente : la table Equipment est ouverte, avec quatre nouveaux champs et la mention qu’ils viennent de l’assistant IA (écran en anglais)' }],
    },
    {
      title: 'Publiez, et c’est prêt',
      body: 'Rien à déployer, aucun compte à créer en plus. La nouvelle appli se place à côté des autres, avec la même connexion, le même système de droits et le même journal d’audit. Vous décidez qui y accède.',
      shots: [{ image: 'ai-en/devices', alt: 'Liste du matériel : cinq articles avec numéro d’inventaire, catégorie et disponibilité au prêt (écran en anglais)' }],
    },
    {
      title: 'L’IA écrit le code, vous relisez et ajustez à l’écran',
      body: 'Les développeurs écrivent une appli avec un outil comme Claude Code et l’envoient sur un système de test. Vous l’ouvrez et vous regardez. Une colonne porte le mauvais nom, un champ manque ? Modifiez-le à l’écran. Les modifications sont récupérées dans le code, seules les lignes concernées changent, et l’IA continue à partir de là.',
      note: 'Les tables, listes, rapports, tableaux de bord, pages, flux, menus, droits et traductions se synchronisent dans les deux sens. Les tâches planifiées et les connexions à d’autres systèmes sont gérées à part. À partir de la version 19.1 de la plateforme.',
      shots: [
        { image: 'ai-en/edit', phone: 'right', caption: 'À l’écran : « Issue » devient « Symptom », et une colonne « Engineer » s’ajoute', alt: 'Modification de la liste des réparations dans Studio : la première colonne s’appelle désormais Symptom, et une colonne Engineer a été ajoutée à la fin (écran en anglais)' },
        { image: 'ai-en/code', phone: 'whole', caption: 'Dans le code : seules les lignes concernées changent', alt: 'Comparaison du code : la ligne de Symptom a changé, celle d’Engineer est nouvelle, le reste est intact' },
      ],
    },
    {
      title: 'Besoin d’un chiffre ? Demandez',
      body: 'Plus besoin d’attendre un rapport. L’IA calcule à partir de votre système et indique la période, le périmètre et l’origine du chiffre.',
      shots: [{ image: 'ai-en/ask', phone: 'whole', alt: 'L’IA indique combien d’affaires chaque commercial a gagnées sur les 12 derniers mois, avec la période et la source (écran en anglais)' }],
    },
    {
      title: 'L’IA demande avant de modifier un enregistrement',
      body: 'Elle montre pour chaque champ l’ancienne et la nouvelle valeur. Rien n’est enregistré sans votre confirmation. L’IA intégrée modifie un enregistrement à la fois et ne supprime jamais rien.',
      shots: [{ image: 'ai-en/confirm', phone: 'whole', alt: 'Carte de confirmation d’une affaire : anciennes et nouvelles valeurs de la date de clôture et des prochaines étapes, avec un bouton de confirmation (écran en anglais)' }],
    },
  ],
  film: {
    slug: 'ai-build-app',
    heroLabel: 'Voir la vidéo d’une minute (en anglais)',
    title: 'Voyez une application naître de zéro',
    body: 'Elle commence par une application vide et se termine sur un tableau des prêts en service. Tous les écrans viennent d’un système qui tourne ; seules les attentes ont été coupées.',
  },
  more: {
    title: 'Sans IA, ou avec la vôtre ? Les deux sont possibles',
    items: [
      { title: 'Modifier à la main', body: 'Ajoutez des champs, modifiez des pages, dessinez des flux en quelques clics. Sans code.' },
      { title: 'Les développeurs gardent leurs outils', body: 'Avec l’édition open source, créez avec des outils comme Claude Code. Les modifications vont dans votre dépôt et suivent votre relecture habituelle.' },
      { title: 'Connectez l’assistant que vous utilisez déjà', body: 'La connexion passe par MCP, un standard ouvert. Il ne voit et ne modifie que ce que vous pouvez voir et modifier.' },
    ],
  },
  faqs: [
    {
      question: 'L’IA peut-elle casser le système que nous utilisons ?',
      answer: 'Elle ne peut pas modifier directement le système en service. Ce qu’elle crée est enregistré en brouillon, invisible pour votre équipe, et ne prend effet qu’après relecture et publication par un administrateur.',
    },
    {
      question: 'Qui peut créer des applis avec l’IA ?',
      answer:
        'Les administrateurs. Dans ObjectOS Cloud, dès l’offre Team. Dans un déploiement privé d’ObjectOS Enterprise, la création avec l’IA est pour l’instant en préversion : désactivée par défaut, un administrateur l’active.',
    },
    { question: 'Faut-il des compétences techniques ?', answer: 'Pas besoin de coder. Si vous savez dire quoi suivre et comment le voir, cela suffit. Pour relier d’autres systèmes ou pour des règles très complexes, faites appel à un développeur.' },
    { question: 'Puis-je modifier ensuite ce que l’IA a créé ?', answer: 'Oui. Ses tables, pages et menus sont identiques à ceux que vous faites à la main : vous pouvez les modifier à tout moment.' },
    {
      question: 'L’IA pourrait-elle montrer des données à quelqu’un qui ne doit pas les voir ?',
      answer: 'Non. L’IA cherche avec les droits de la personne qui demande. Un enregistrement que celle-ci ne peut pas ouvrir, l’IA ne peut pas le lire.',
    },
  ],
  closing: {
    title: 'Venez avec une petite demande que personne n’a le temps de traiter',
    body: 'Pendant la démo, nous la décrivons à l’IA et vous la voyez préparer le brouillon. Publier ou non, c’est vous qui décidez.',
    secondary: { label: 'Voir les tarifs', href: '/fr/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
