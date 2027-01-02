import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.fr;

const page = {
    slug: 'connect-existing-systems',
    navLabel: 'Connecter l’existant',
    title: 'Connecter l’existant : fédérer, copier ou réécrire par des actions',
    description:
      'Trois façons de travailler avec un système déjà en service : le fédérer et le lire en direct, le copier à sens unique dans un objet en lecture seule, ou le modifier par une action déclarée. Comment choisir.',
    eyebrow: 'Connecter l’existant',
    heroTitle: 'Gardez le système qui tourne. Lisez-le en direct, copiez-le ou agissez dessus.',
    lead:
      'L’essentiel de l’activité vit déjà dans une base de données, un ERP ou un outil de tickets que personne ne réécrira. Il y a trois façons de le réunir sous une seule définition : le fédérer (les lignes restent où elles sont et chaque lecture est en direct) ; le copier (une tâche importe les lignes à sens unique dans un objet ordinaire que les membres lisent sans pouvoir le modifier) ; ou le modifier par une action déclarée (l’écriture part vers la source et la prochaine extraction la ramène). Cette page aide à choisir, pour la personne qui décide et pour l’agent qui écrit la liaison.',
    primary: { label: 'Commencez avec votre agent', href: '/fr/agent-developer/' },
    secondary: { label: 'Lire « Pulling a mapping » (en anglais)', href: 'https://objectstack.ai/docs/automation/jobs#pulling-a-mapping' },
    metrics: [
      { value: '3 voies', label: 'Fédérer et lire en direct, copier à sens unique ou modifier la source par une action déclarée' },
      { value: '403', label: 'La réponse à toute modification, création ou suppression d’une ligne copiée via l’API de données : seule l’extraction y écrit' },
      { value: '1 trace', label: 'par extraction, dans sys_sync_run : lignes lues, créées, mises à jour et refusées, et position atteinte' },
    ],
    artifact: {
      eyebrow: 'Toute la liaison',
      title: 'Une correspondance dit quoi va où. Une tâche dit quand.',
      body:
        'Voici la partie copie, telle qu’exécutée sur un projet généré avec la version actuelle : une table fédérée d’une base SQLite existante, copiée toutes les 20 secondes dans un objet local marqué synced. La première exécution a copié 25 lignes ; après une ligne modifiée et une ajoutée à la source, la suivante a lu 4 lignes depuis la dernière position validée, en a mis à jour 3 et créé 1. La clé source correspond à id, et le repère d’avancement est un champ qui ne fait que croître.',
      code: `// La copie : un objet ordinaire, en lecture seule pour les membres.
export const OrderCopy = ObjectSchema.create({
  name: 'app_order_copy',
  managedBy: 'synced',
  sharingModel: 'public_read',  // une ligne copiée n’a pas de propriétaire
  fields: { order_no: Field.text(), status: Field.text(), /* … */ },
});

// Quoi va où : depuis l’objet fédéré, par fenêtres.
export const OrdersPull = defineMapping({
  name: 'orders_pull',
  targetObject: 'app_order_copy',
  mode: 'upsert',
  upsertKey: ['order_no'],
  fieldMapping: [{ source: 'id', target: 'order_no' }, /* … */],
  datasourceSource: {
    object: 'app_legacy_order',  // external.columnMap: { order_no: 'id' }
    watermark: { field: 'updated_at', start: '2020-01-01T00:00:00.000Z' },
  },
});

// Quand : chaque exécution reprend à la dernière position validée.
export const OrdersPullJob = defineJob({
  name: 'orders_pull_job',
  schedule: { type: 'interval', intervalMs: 20000 },
  pull: { mapping: 'orders_pull' },
});`,
    },
    sections: [
      {
        id: 'three-ways',
        eyebrow: 'Les trois voies',
        title: 'En direct, copié ou par une action',
        copy:
          'La question n’est pas quel connecteur acheter, mais si une copie serait une erreur. Fédérez quand elle le serait : calculé à la demande, interdit de stockage ou changeant trop vite pour être suivi. Copiez quand c’est simplement pratique : rapports, jointures avec vos objets, questions sur les données, source lente ou fragile. Passez par une action quand quelque chose doit changer dans le système source.',
        items: [
          {
            title: 'Fédération',
            body: 'La base source ou le service OData est déclaré comme source externe et ses tables sont liées en objets. Les données restent à la source ; chaque lecture lui est transmise en direct. Lecture seule par défaut.',
            meta: 'Données en place',
          },
          {
            title: 'Copie à sens unique',
            body: 'Une tâche importe la source d’une correspondance (connecteur REST ou OpenAPI, ou objet fédéré) dans un objet ordinaire marqué managedBy: \'synced\'. Les membres le lisent comme tout objet, sans pouvoir le modifier. Chaque exécution laisse une trace.',
            meta: 'Données copiées',
          },
          {
            title: 'Réécrire par une action',
            body: 'Une action déclarée appelle le système source via un connecteur, avec les identifiants propres à ce connecteur. La copie locale n’est pas modifiée ; la prochaine extraction ramène le changement. Pas de synchronisation dans les deux sens.',
            meta: 'La source change',
          },
          {
            title: 'Moderniser l’existant, un domaine à la fois',
            body: 'Le guide pour garder le système de référence en place pendant que de nouveaux flux, écrans et agents se développent autour.',
            meta: 'Voir le guide',
            href: '/fr/legacy-system-modernization/',
          },
        ],
      },
      {
        id: 'federation',
        eyebrow: 'Fédération',
        title: 'Laissez les lignes où elles sont et lisez-les en direct',
        copy:
          'La fédération lit une base mature qui n’appartient pas à la plateforme, avec le même moteur de requêtes, la même API REST et les mêmes contrôles de droits qu’un objet natif. ObjectStack n’y exécute jamais de DDL.',
        items: [
          {
            title: 'Ce qui est accessible',
            body: 'Postgres, MySQL et SQLite par le pilote SQL intégré, Oracle et SQL Server pour la fédération seulement, et les services OData v4 et v2 comme SAP S/4HANA et Dynamics 365 par le pilote OData fourni.',
          },
          {
            title: 'Lecture seule par défaut',
            body: 'Écrire demande deux activations : allowWrites sur la source et writable sur l’objet. Si l’une manque, tout ajout, modification ou suppression est refusé avec 403 EXTERNAL_WRITE_FORBIDDEN.',
          },
          {
            title: 'Rapports sur la table distante',
            body: 'Tableaux de bord et rapports sur un objet fédéré agrègent la bonne table et les bonnes colonnes distantes, résolues par le pilote lui-même.',
          },
          {
            title: 'Limites voulues',
            body: 'Pas de jointure entre sources. Avec un pilote en plugin, OData compris, une lecture dépassant le plafond de lignes (1 000 par défaut, 10 000 au plus) est refusée plutôt que servie en partie, de même qu’une lecture limitée par l’accès à un enregistrement parent. Une panne répond 503, jamais une liste vide.',
          },
          {
            title: 'Lire la base existante en direct, en lecture seule',
            body: 'Pas à pas : connecter la base déjà en service comme source en lecture seule. Les lectures y vont en direct, les écritures restent refusées tant que deux options ne sont pas activées.',
            meta: 'En savoir plus',
            href: '/fr/blog/ai-business-layer-over-an-existing-database/',
          },
        ],
      },
      {
        id: 'sync-in',
        eyebrow: 'Copie à sens unique',
        title: 'Copier les lignes dans un objet que les membres lisent sans le modifier',
        copy:
          'La copie se déclare sur sa cible. Une correspondance en mode upsert dit d’où viennent les lignes et comment une ligne importée correspond à une ligne stockée ; une tâche dont le pull nomme cette correspondance dit quand. Une fois copiées, les lignes forment un objet ordinaire : requêtes, rapports et règles de droits s’appliquent, et une lecture ne touche pas la source.',
        items: [
          {
            title: 'Deux types de source',
            body: 'Un connectorSource lit un connecteur REST ou OpenAPI, une réponse par exécution. Un datasourceSource lit un objet fédéré par tranches selon son champ repère, et chaque exécution reprend à la dernière position validée.',
          },
          {
            title: 'Seule l’extraction écrit',
            body: 'Un objet copié n’offre ni création, ni import, ni modification, ni suppression. Via l’API de données, toute écriture est refusée avec 403, administrateur compris, et userActions ne peut pas l’ouvrir. L’export CSV reste possible.',
          },
          {
            title: 'Une trace de chaque exécution',
            body: 'Chaque extraction laisse une ligne dans sys_sync_run : la correspondance, l’exécution qui l’a lancée, les lignes lues, créées, mises à jour et refusées, le point de départ, la position validée et l’issue. Les lignes sont gardées 30 jours, sauf celle qui porte la position de chaque correspondance.',
          },
          {
            title: 'Les droits partent de zéro',
            body: 'Les droits du système source ne voyagent pas avec ses lignes. Une ligne importée n’a pas de propriétaire : vous définissez ici le modèle de partage et les droits ; os validate recommande public_read, ou private avec une règle de partage qui accorde la lecture.',
          },
          {
            title: 'Lire en direct ou copier : que choisir',
            body: 'Données à la seconde près : lisez en direct. Données que les personnes, les rapports et l’IA doivent croiser : copiez, avec un seul auteur par ligne.',
            meta: 'En savoir plus',
            href: '/fr/blog/should-you-federate-external-data-or-copy-it-in/',
          },
        ],
      },
      {
        id: 'write-back',
        eyebrow: 'Réécrire',
        title: 'Modifiez la source par une action déclarée ; la prochaine extraction la ramène',
        copy:
          'Une donnée source se modifie dans la source. L’action qui le fait est une métadonnée déclarée : dans le code, une personne la voit en diff ; sur ObjectOS Cloud, une modification d’une appli en service qui contient déjà des données attend en brouillon qu’une personne la publie. Elle passe par la même porte que toute action et appelle la source avec les identifiants du connecteur ; l’agent ne reçoit jamais de compte de base de données.',
        items: [
          {
            title: 'Une action déclarée appelle la source',
            body: 'Une action de type flow lance un flux dont le nœud connector_action envoie la modification à la source. Mesuré : l’action a envoyé PATCH /tickets/T-2 et la ligne locale indiquait encore open.',
          },
          {
            title: 'La prochaine extraction aligne',
            body: 'À l’extraction planifiée suivante, la tâche a relu la source et la ligne locale indiquait closed. La copie ne change que lorsque l’extraction l’écrit : la source reste le système de référence.',
          },
          {
            title: 'Pas de synchronisation dans les deux sens',
            body: 'Pas de réécriture automatique, pas de fusion de conflits, pas de surcouche de modifications sur la copie. Une modification refusée le dit à l’utilisateur : modifiez plutôt la source par une action déclarée.',
          },
          {
            title: 'Un seul auteur par ligne, une action en retour',
            body: 'La boucle mesurée : seule l’extraction planifiée écrit la copie, et une modification part vers la source par une seule action déclarée.',
            meta: 'En savoir plus',
            href: '/fr/blog/should-you-federate-external-data-or-copy-it-in/',
          },
          {
            title: 'Quand l’ancien système n’a qu’une API',
            body: 'Sans accès à la base : déclarez l’API de l’éditeur depuis son fichier OpenAPI, copiez les lectures selon un calendrier et envoyez les écritures par une action dont le processus porte le droit. L’éditeur voit une clé partagée ; qui a agi est consigné de votre côté.',
            meta: 'En savoir plus',
            href: '/fr/blog/connect-an-old-system-that-only-has-an-api/',
          },
        ],
      },
      {
        id: 'in-development',
        status: 'in-development',
        eyebrow: 'En développement et prévu',
        title: 'Absent de la version actuelle',
        copy:
          'En cours de développement sur le même noyau, sauf les deux éléments Enterprise, qui sont prévus. Les descriptions viennent du document de conception public ADR-0153 et, pour les deux éléments Enterprise, de la répartition par édition d’objectstack#31763.',
        items: [
          {
            title: 'Suppressions à la source, signalées',
            body: 'Une ligne disparue de la source est marquée « supprimée à la source », et la marque s’efface si elle revient ; une extraction ne supprime jamais physiquement. Les clés deletePolicy et deletedField se déclarent, mais ne changent encore rien.',
            meta: 'En développement',
          },
          {
            title: 'Provenance sur chaque ligne',
            body: 'Des colonnes de la plateforme sur chaque ligne copiée : la correspondance qui l’a écrite, sa clé à la source, la dernière écriture et l’exécution. Le préfixe _sync_ leur est déjà réservé.',
            meta: 'En développement',
          },
          {
            title: 'Pagination des extractions par connecteur',
            body: 'Une convention de pagination déclarée (page, cursor ou offset), pour qu’une extraction par connecteur lise toutes les pages et non une seule réponse.',
            meta: 'En développement',
          },
          {
            title: 'L’assistant de copie dans Studio',
            body: 'Créer l’objet copié, la correspondance et la tâche depuis la page de la source, avec modèle de partage, fréquence et historique ; aujourd’hui, une tâche d’extraction se déclare dans le code.',
            meta: 'En développement',
          },
          {
            title: 'Pilotes d’entrepôt de données',
            body: 'Snowflake et BigQuery en paquets de pilotes, pour qu’une table d’entrepôt devienne une source dans son propre dialecte.',
            meta: 'En développement',
          },
          {
            title: 'Le guide de la copie',
            body: 'Un guide et des skills d’agent qui enseignent la règle des trois voies, la réécriture et la forme des correspondances et des tâches.',
            meta: 'En développement',
          },
          {
            title: 'Traçabilité par enregistrement',
            body: 'D’où vient chaque enregistrement et ce qu’il a alimenté, un par un.',
            meta: 'Prévu · Enterprise',
          },
          {
            title: 'Contrôle d’accès par étiquettes',
            body: 'L’accès est décidé par les étiquettes des données, avec restriction de finalité sur leur usage.',
            meta: 'Prévu · Enterprise',
          },
        ],
      },
    ],
    table: {
      eyebrow: 'Tableau de décision',
      title: 'Fédérer ou copier, question par question',
      columns: ['La question', 'Fédération', 'Copie à sens unique'],
      rows: [
        ['En direct ou copié ?', 'En direct : chaque lecture va au système source', 'Copié selon le calendrier de la tâche ; chaque exécution reprend à la dernière position validée'],
        ['Jointures et rapports', 'Les rapports agrègent la table distante ; pas de jointure entre sources', 'Les lignes sont dans la base de la plateforme : filtres, totaux et rapports s’exécutent localement'],
        ['Grandes lectures', 'Avec un pilote en plugin, OData compris, une lecture au-delà du plafond (1 000 lignes par défaut, 10 000 au plus) est refusée', 'Une source SQL intégrée est lue par tranches, sans plafond de lignes'],
        ['Questions d’un agent', 'Chaque question est une requête en direct, à la vitesse de la source et sous le plafond', 'Les questions interrogent la copie locale ; la source n’est pas touchée'],
        ['Droits', 'Définis sur l’objet dans ObjectStack, comme pour tout objet', 'Configurés localement en partant de zéro : ceux de la source ne suivent pas les lignes'],
        ['Réécriture', 'Désactivée par défaut ; deux activations, sur la source et sur l’objet', 'La copie n’est pas modifiable ; une action déclarée change la source et la prochaine extraction la ramène'],
        ['Quand la source est en panne', 'Les lectures répondent 503, jamais une liste vide', 'La copie reste disponible ; l’exécution suivante rattrape'],
      ],
    },
    checklistTitle: 'À décider avant qu’un agent écrive la liaison',
    checklist: [
      'Si une copie serait une erreur : calculé, interdit de stockage ou temps réel, il faut fédérer.',
      'Qui peut lire la copie : définissez le modèle de partage et les droits, car rien ne vient de la source.',
      'Quelle colonne source correspond à id, et quel champ repère ne fait que croître.',
      'Quelles actions peuvent modifier la source, et qui peut les lancer.',
      'Quel déploiement exécute la tâche, avec les travaux planifiés des paquets activés.',
    ],
    faqs: [
      {
        question: 'Est-ce une synchronisation dans les deux sens ?',
        answer:
          'Non. La copie est à sens unique : seule l’extraction écrit un objet copié. Une modification de la source passe par une action déclarée qui appelle ce système, et la prochaine extraction la ramène. Pas de fusion de conflits, pas de surcouche.',
      },
      {
        question: 'Les droits du système source suivent-ils les lignes ?',
        answer:
          'Non. Les droits d’un objet copié se configurent localement en partant de zéro. Ses lignes n’ont pas de propriétaire : un partage fondé sur le propriétaire les cacherait à tous. Choisissez public_read, ou private avec une règle qui accorde la lecture, et donnez accès à l’objet aux rôles concernés.',
      },
      {
        question: 'Peut-on corriger une valeur fausse dans la copie ?',
        answer:
          'Pas via l’API de données : modifier, créer ou supprimer une ligne copiée est refusé avec 403 PERMISSION_DENIED, administrateur compris, et le message invite à modifier la source par une action déclarée. Une correction locale serait conservée ou écrasée à l’extraction suivante sans que personne le remarque ; c’est pour cela qu’elle est refusée.',
      },
      {
        question: 'ObjectStack transforme-t-il ou joint-il les données avant de les copier ?',
        answer:
          'Non. Pas de pipelines ni de transformations ici : joindre, nettoyer et agréger plusieurs sources est le travail de l’entrepôt de données ou de l’éditeur d’ETL, qui sont des partenaires, et ObjectStack copie le résultat. La conversion par champ d’une correspondance traite une valeur à la fois et ne devient pas un pipeline.',
      },
      {
        question: 'Que faut-il pour qu’une tâche d’extraction tourne ?',
        answer:
          'Une correspondance avec une source, en mode upsert avec upsertKey, vers un objet déclaré managedBy: \'synced\', et une tâche déclarée dans le code dont le pull la nomme. os validate refuse un pull visant une correspondance absente ou sans source. Les tâches des paquets ne s’exécutent que si OS_AUTOMATION_SCHEDULED_WORK_ENABLED=true est défini ; c’est désactivé par défaut.',
      },
      {
        question: 'Où intervient ObjectOS ?',
        answer: `La fédération, la copie et les actions par connecteur font partie du runtime open source ObjectStack, sous Apache-2.0. ${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
