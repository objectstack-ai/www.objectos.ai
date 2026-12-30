import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored French copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'self-hosted-ai',
  title: 'IA auto-hébergée pour les applications d’entreprise',
  shortTitle: 'IA auto-hébergée',
  description:
    'Quand auto-héberger l’IA d’entreprise, quelles parties du runtime comptent le plus et comment garder la maîtrise des droits, validations, outils et journaux d’audit.',
  eyebrow: 'Guide de gouvernance',
  lead:
    'L’IA auto-hébergée ne se résume pas à l’endroit où tourne le modèle. Dès que l’IA lit des données métier et appelle des outils, le runtime de l’application, qui contrôle objets, droits, validations et preuves d’audit, devient le point de contrôle décisif.',
  definition:
    'Une plateforme d’applications d’IA auto-hébergée permet à l’entreprise d’exécuter le runtime métier gouverné dans sa propre infrastructure. Le modèle peut être local ou externe, mais l’accès aux données, les outils, l’exécution des flux et la politique d’audit restent sous son contrôle. Deux choses répondent ici à cette description : le framework ObjectStack, gratuit et sous Apache-2.0, et ObjectOS Enterprise, l’édition autogérée sous licence et par contrat, qui y ajoute l’IA intégrée au produit.',
  whyNow: [
    'Les agents d’IA ont de plus en plus besoin d’accéder à des données sensibles sur les clients, l’exploitation et les finances.',
    'Les équipes soumises à une réglementation ont besoin de preuves : qui a accédé à quoi, quelle action a été lancée, quelle validation était requise.',
    'Les équipes de sécurité ont besoin d’un endroit clair où appliquer les règles d’identité, de réseau, de clés et de journalisation.',
  ],
  capabilities: [
    'Exécutez objets métier, registre d’outils, validations et journaux d’audit dans une infrastructure maîtrisée : gratuitement avec le framework open source ObjectStack, ou sous licence avec ObjectOS autogéré si vous voulez AI Builder et Ask dans le produit, sur votre propre infrastructure.',
    'Connectez des modèles externes ou locaux selon des règles explicites, plutôt que des choix figés dans le code.',
    'Gardez fichiers, enregistrements, journaux et identifiants alignés sur les contrôles existants de l’entreprise.',
    'Donnez aux agents des outils au périmètre limité plutôt que des identifiants d’administrateur sans restriction.',
  ],
  useCases: [
    'Déployer des flux d’IA autour de données sensibles : CRM, contrats, RH ou exploitation.',
    'Laisser des agents d’IA assister les utilisateurs sans contourner le contrôle d’accès par rôle.',
    'Répondre aux environnements réglementés qui exigent preuves d’audit et maîtrise de l’infrastructure.',
  ],
  faq: [
    {
      question: 'L’IA auto-hébergée exige-t-elle un modèle local ?',
      answer:
        'Pas toujours. Ce qu’il faut maîtriser d’abord, c’est souvent le runtime de l’application : objets métier, outils, validations, droits et journaux d’audit. Les modèles peuvent être locaux ou externes selon vos règles.',
    },
    {
      question: 'Pourquoi le runtime compte-t-il plus que l’interface de discussion ?',
      answer:
        'Le runtime décide quels enregistrements peuvent être lus, quels outils peuvent tourner, quelles actions exigent une validation et quelles preuves sont conservées. Une interface de discussion seule ne peut pas faire respecter ces règles de façon fiable.',
    },
    {
      question: 'Comment les agents doivent-ils accéder aux données métier en auto-hébergement ?',
      answer:
        'Les agents doivent agir au nom d’un utilisateur ou d’une identité de service gouvernée, hériter de ses droits, appeler des outils explicites et inscrire chaque action importante dans le journal d’audit.',
    },
    {
      question: 'L’auto-hébergement est-il gratuit, et qu’ajoute ObjectOS ?',
      answer:
        'L’auto-hébergement gratuit, c’est ObjectOS Community, bâti sur le framework open source ObjectStack (Apache-2.0) : protocole, noyau, CLI, runtime de production, Console et serveur MCP, sans différence de fonctions entre développement et production ; votre propre IA se connecte par MCP. L’édition autogérée sous licence est ObjectOS Enterprise : une seule édition en déploiement privé, avec Ask et AI Builder (en préversion) dans le produit, gouvernance de l’IA, accès aux enregistrements selon la hiérarchie, licence hors ligne par contrat, SCIM 2.0 activé par défaut, et en option votre propre modèle et un support avec SLA ; la licence est par utilisateur d’IA, à partir de 25. L’authentification unique est open source et Enterprise y ajoute le support ; ObjectOS Enterprise couvre aussi, licence et support compris, plusieurs organisations sur un même déploiement. La haute disponibilité sur plusieurs réplicas est en développement et n’est pas encore proposée. Votre ontologie est constituée de métadonnées ObjectStack ordinaires. L’exporter depuis ObjectOS Cloud ou ObjectOS Enterprise pour l’exécuter sur le runtime open source est prévu. Pour commencer : npm create objectstack@latest, donnez à votre agent de code le projet généré et son AGENTS.md, puis npx os dev --ui.',
    },
  ],
};

export default page;
