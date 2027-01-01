import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.fr;

const page = {
    slug: 'mcp',
    navLabel: 'Outils et MCP',
    title: 'Serveur MCP ObjectStack : vos objets métier, outils d’IA gouvernés',
    description:
      'Le serveur @objectstack/mcp transforme objets, requêtes et actions en outils contrôlés pour Claude, Cursor ou tout client MCP. Les droits s’appliquent à chaque appel.',
    eyebrow: 'Outils et MCP',
    heroTitle: 'Vos objets métier, en outils gouvernés pour toute IA.',
    lead:
      `La plupart des entreprises relient l’IA à leurs données par du code écrit à la main, qui contourne tous les contrôles en place. ObjectStack génère plutôt des outils gouvernés à partir de l’ontologie. « ${p.t3[2]} » est l’une de ses quatre promesses : les objets déclarés dans votre définition et les actions qu’elle expose deviennent des outils MCP, appelés avec les droits, les validations et l’audit de la personne connectée, quel que soit votre modèle : Claude, Cursor ou un modèle entièrement local. Le serveur MCP fait partie du framework ouvert et il est actif par défaut dans chaque édition ; ${p.descriptor} utilisent le même serveur.`,
    primary: { label: 'Lire la documentation MCP (en anglais)', href: 'https://docs.objectos.ai/docs/configure/mcp' },
    secondary: { label: 'Commencez avec votre agent', href: '/fr/agent-developer/' },
    metrics: [
      { value: 'Automatique', label: 'Les outils de requête, de schéma et d’action s’enregistrent seuls à partir de vos objets' },
      { value: 'Tout client', label: 'Claude, Cursor, des modèles locaux ou votre propre environnement d’agents' },
      { value: 'Droits de chacun', label: 'Les règles de ligne et de champ s’appliquent à chaque appel d’outil' },
    ],
    artifact: {
      eyebrow: 'Connecté en quelques minutes',
      title: 'Reliez n’importe quel client MCP à votre runtime.',
      body:
        'Tout déploiement ObjectStack sert déjà MCP sur /api/v1/mcp : actif par défaut, rien à installer. Une commande, ou une entrée dans la configuration de votre client, relie le modèle à vos objets gouvernés. Ensuite, chaque requête et chaque action est vérifiée avec les droits de la personne connectée.',
      code: `# Claude Code : le premier appel d’outil ouvre la connexion dans le navigateur
claude mcp add --transport http my-app \\
  https://your-deployment.example.com/api/v1/mcp

# N’importe quel client MCP (.mcp.json), avec une clé d’API
{
  "mcpServers": {
    "objectstack": {
      "type": "http",
      "url": "https://your-deployment.example.com/api/v1/mcp",
      "headers": { "x-api-key": "osk_..." }
    }
  }
}`,
    },
    sections: [
      {
        id: 'tools',
        eyebrow: 'Ce que l’IA reçoit',
        title: 'Des outils qui connaissent déjà votre métier',
        copy:
          'Comme les outils proviennent de l’ontologie qui définit l’application, l’IA voit de vrais objets, de vraies relations et de vraies actions, pas un export brut de la base.',
        items: [
          {
            title: 'Interroger les objets métier',
            body: 'Chercher, filtrer et suivre les relations entre clients, commandes, dossiers et tout ce que décrivent vos définitions, avec le schéma pour contexte.',
          },
          {
            title: 'Lancer les actions exposées',
            body: 'Seules les actions explicitement exposées par les métadonnées deviennent des outils : attribuer un dossier, lancer un flux, produire un résumé. Rien d’implicite.',
          },
          {
            title: 'Consulter le schéma',
            body: 'Les agents peuvent lire les définitions d’objets et de champs pour préparer leur travail, dans la limite de ce que la personne connectée peut voir.',
          },
        ],
      },
      {
        id: 'governance',
        eyebrow: 'Les mêmes règles que pour les personnes',
        title: 'Un appel d’outil n’est qu’une requête gouvernée de plus',
        copy:
          'Le serveur MCP est dans le runtime, pas à côté : il n’y a donc pas de porte dérobée. Chaque appel passe par les mêmes contrôles qu’un clic dans l’interface.',
        items: [
          {
            title: 'Identité de la personne connectée',
            body: 'Les appels d’outils portent l’identité de l’utilisateur. Les règles de ligne et de champ s’appliquent exactement comme à l’écran ou par l’API.',
          },
          {
            title: 'Écritures soumises à validation',
            body: 'Les actions soumises à accord attendent la validation, qu’elles soient appelées par une IA ou par une personne.',
          },
          {
            title: 'Chaque appel est audité',
            body: 'Les appels d’outils sont inscrits au journal d’audit : qui, quoi, quand. Ils y figurent à côté de l’activité humaine, avec les mêmes filtres et la même comparaison ancienne valeur → nouvelle valeur.',
          },
        ],
      },
    ],
    table: {
      columns: ['Appel d’outil', 'Ce que l’IA envoie', 'Ce que le runtime vérifie'],
      rows: [
        ['Interroger des enregistrements', 'Des filtres sur les objets métier', 'Règles de ligne et de champ de la personne connectée'],
        ['Lancer une action', 'Une action nommée avec ses paramètres', 'Droit, validation requise, contrôle des paramètres'],
        ['Consulter le schéma', 'Une lecture de métadonnées', 'Seulement les objets et champs visibles par l’utilisateur'],
        ['Modifier un enregistrement', 'Des champs modifiés sur un enregistrement', 'Droits par champ, règles de validité, entrée d’audit'],
      ],
    },
    faqs: [
      {
        question: 'Le serveur MCP fait-il partie d’ObjectStack open source ?',
        answer:
          'Oui, c’est le cœur de l’usage de l’IA dans ObjectStack open source. @objectstack/mcp est livré avec ObjectStack : vous pouvez relier Claude, Cursor ou un modèle entièrement local à vos objets gouvernés sans abonnement cloud.',
      },
      {
        question: 'Faut-il tout exposer à l’IA ?',
        answer:
          'Non. Les objets métier sont reliés automatiquement, les objets système restent exclus par défaut. Une action ne devient un outil que si les métadonnées l’exposent, et chaque appel reste filtré par les droits de ligne et de champ de l’appelant.',
      },
    ],
  } satisfies MarketingPage;

export default page;
