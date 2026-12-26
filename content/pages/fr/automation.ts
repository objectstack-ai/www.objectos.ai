import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'automation',
    navLabel: 'Automatisation des processus',
    title: 'Automatisation des processus : flux, déclencheurs, tâches et webhooks',
    description:
      'Des flux à plusieurs étapes qui se mettent en pause et reprennent, un canevas visuel à plus de 16 types de nœuds, un historique avec tests, trois types de déclencheurs, des tâches de fond et des webhooks fiables.',
    eyebrow: 'Automatisation des processus',
    heroTitle: 'Des processus qui avancent seuls et attendent les personnes quand il le faut.',
    lead:
      'Prenez un vrai processus : une commande dépasse 100 000 $, la finance doit donner son accord, l’ERP a besoin du résultat et le responsable veut être prévenu. C’est un embranchement, une attente humaine, un appel sortant et une notification : exactement ce pour quoi les flux ObjectStack sont faits. Ils sont durables, à plusieurs étapes, écrits en métadonnées par votre agent ou dessinés par votre équipe. Dans ObjectOS, l’AI Builder intégré en prépare aussi le brouillon à partir d’une demande en langage courant.',
    primary: { label: 'Lire la documentation des flux (en anglais)', href: 'https://docs.objectos.ai/docs/build/automation/flows' },
    secondary: { label: 'Voir les validations', href: '/fr/approvals/' },
    metrics: [
      { value: '16+', label: 'Des nœuds typés sur le canevas : décision, attente, validation, script, sous-flux' },
      { value: 'Durable', label: 'Les flux attendent les personnes et reprennent sans perdre leur état' },
      { value: 'Boîte d’envoi', label: 'Des webhooks livrés par une file durable qui réessaie' },
    ],
    artifact: {
      eyebrow: 'Un processus lisible',
      title: 'La règle d’escalade, c’est le diff.',
      body:
        'Voici une règle complète, prête à tourner : quand un dossier dépasse son SLA, sa priorité monte et le responsable est prévenu dans sa boîte de réception. Votre agent l’écrit en quelques lignes lisibles, et le même flux s’ouvre en diagramme dans le concepteur visuel.',
      code: `import { defineFlow } from '@objectstack/spec';

export const EscalateBreachedCases = defineFlow({
  name: 'support_escalate_breached',
  label: 'Escalate SLA Breaches',
  type: 'autolaunched',
  nodes: [
    {
      id: 'start',
      type: 'start',
      label: 'On SLA Breach',
      config: {
        objectName: 'support_case',
        triggerType: 'record-after-update',
        condition: 'sla_breached == true && previous.sla_breached != true',
      },
    },
    {
      id: 'raise',
      type: 'update_record',
      label: 'Raise Priority',
      config: {
        objectName: 'support_case',
        filter: { id: '{record.id}' },
        fields: { priority: 'urgent' },
      },
    },
    {
      id: 'notify',
      type: 'notify',
      label: 'Notify Case Owner',
      config: {
        topic: 'case.sla_breach',
        recipients: ['{record.owner}'],
        channels: ['inbox'],
        severity: 'warning',
        title: 'SLA breached: {record.subject}',
        actionUrl: '/support_case/{record.id}',
      },
    },
    { id: 'end', type: 'end', label: 'End' },
  ],
  edges: [
    { id: 'e1', source: 'start', target: 'raise' },
    { id: 'e2', source: 'raise', target: 'notify' },
    { id: 'e3', source: 'notify', target: 'end' },
  ],
});`,
    },
    sections: [
      {
        id: 'flows',
        eyebrow: 'Construire le processus',
        title: 'Suivez la commande de 100 000 $ dans le flux',
        copy:
          'Chaque étape est un nœud typé de la même définition. Ce qui finit d’habitude en code ingérable reste déclaratif et relisible.',
        items: [
          {
            title: 'Bifurquer selon des conditions métier',
            body: 'Un nœud de décision oriente la commande : sous 100 000 $, elle part en préparation ; au-dessus, en validation. Les conditions sont des expressions sur de vrais champs, pas du code caché.',
          },
          {
            title: 'Attendre la finance, sans rien perdre',
            body: 'Le nœud de validation met le flux en attente. Si l’accord prend deux semaines, l’état survit à chaque déploiement et redémarrage, puis le flux reprend exactement à ce nœud.',
          },
          {
            title: 'Mettre à jour, prévenir, transmettre',
            body: 'Une fois l’accord donné, un nœud update_record change le statut, un nœud notify prévient le responsable et un nœud http_request envoie la commande à l’ERP.',
          },
          {
            title: 'Prévoir le cas d’échec',
            body: 'Un ERP qui ne répond pas fait partie de la définition : nouvelles tentatives et chemins d’erreur sont dessinés dans le flux et relus comme le reste.',
          },
          {
            title: 'Faire intervenir des personnes en cours de route',
            body: 'Des nœuds d’écran demandent une saisie en cours de route (un motif de refus, un fournisseur de remplacement), et l’étape en attente apparaît dans la liste de la personne concernée.',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: 'Le concepteur de flux',
        title: 'Dessiné sur un canevas, exécuté depuis une file, débogué grâce à l’historique',
        copy:
          'Chaque flux s’ouvre dans un concepteur visuel de la Console ObjectStack open source : la même définition que celle de votre agent, sous forme d’un diagramme que votre équipe peut s’approprier.',
        items: [
          {
            title: 'Plus de 16 nœuds typés',
            body: 'Glissez sur le canevas des nœuds de début, décision, attente, validation, création ou mise à jour, http_request, script, boucle, parallèle et sous-flux ; déposez-en un sur un lien pour l’insérer au milieu.',
          },
          {
            title: 'Des branches nommées',
            body: 'Les liens portent des conditions et des libellés (accepté, refusé, seuil dépassé), et la validation signale les chemins rompus par des repères cliquables avant toute exécution.',
          },
          {
            title: 'Simuler avant de publier',
            body: 'Parcourez le flux pas à pas : les nœuds et liens traversés s’allument, et vous voyez le chemin d’un enregistrement sans toucher aux données.',
          },
          {
            title: 'Tests et historique',
            body: 'Lancez un test avec des entrées typées, lisez le tableau des exécutions (statut, durée, résultat), puis ouvrez-en une pour voir ce qu’a fait chaque étape.',
          },
          {
            title: 'Planification avec aperçu',
            body: 'Les expressions cron affichent les cinq prochaines exécutions pendant la saisie : « chaque dernier vendredi » est vérifié avant le premier lancement.',
          },
        ],
      },
      {
        id: 'run',
        eyebrow: 'Lancer, planifier, connecter',
        title: 'Toutes les façons dont un processus commence et sort de l’entreprise',
        copy:
          'Déclencheurs, planification et livraison sont des services du runtime : aucun processus n’exige d’infrastructure propre.',
        items: [
          {
            title: 'Sur modification d’enregistrement',
            body: 'Réagir aux créations, modifications et suppressions sous conditions : quand une remise dépasse 15 %, quand un dossier est rouvert, quand une étape change de mains.',
          },
          {
            title: 'Exécutions planifiées',
            body: 'Planification cron ou par intervalle pour les tâches récurrentes : consolidations nocturnes, rappels de renouvellement, contrôle des SLA.',
          },
          {
            title: 'Déclencheurs par API',
            body: 'Lancer un flux depuis un système externe ou un appel d’outil par l’IA, avec des entrées validées selon la définition.',
          },
          {
            title: 'Tâches de fond et files',
            body: 'Le travail long passe dans une file durable avec nouvelles tentatives : les requêtes restent rapides, le processus reste fiable.',
          },
          {
            title: 'Livraison des webhooks',
            body: 'Les appels sortants passent par une boîte d’envoi durable, avec nouvelles tentatives et traces de livraison : les intégrations ne perdent plus d’événements en silence.',
          },
        ],
      },
    ],
    table: {
      columns: ['Besoin métier', 'L’IA écrit', 'Le runtime fournit'],
      rows: [
        ['Les commandes de plus de 100 000 $ attendent la finance', 'Un nœud de décision et un nœud de validation', 'Attente durable, files, verrouillage, reprise'],
        ['Escalader chaque nuit les dossiers en retard', 'Un flux planifié avec conditions', 'Exécution, nouvelles tentatives et historique'],
        ['Transmettre les commandes validées à l’ERP', 'Un nœud http_request après la validation', 'Boîte d’envoi durable, nouvelles tentatives, traces de livraison'],
        ['L’équipe ajuste le flux sans déploiement', 'Rien : le canevas modifie les mêmes métadonnées', 'Concepteur visuel, validation, simulation'],
      ],
    },
    checklistTitle: 'Ce qu’une relecture d’automatisation doit confirmer',
    checklist: [
      'Chaque flux a un responsable désigné et un objectif lisible.',
      'Les étapes de validation déclarent un SLA : vers qui on escalade et ce qui se passe en cas de dépassement.',
      'Les attentes minutées sont associées à un contrôle périodique ou à une validation : un nœud d’attente ne se réveille pas plus tôt à cause d’une échéance.',
      'Les appels externes passent par la boîte d’envoi des webhooks, pas par des requêtes improvisées.',
      'Les chemins d’échec sont dessinés dans le flux, pas sous-entendus.',
      'Les modifications de flux arrivent sous forme de diffs avec trace de validation.',
    ],
    faqs: [
      {
        question: 'Que deviennent les flux en cours lors d’un déploiement ou d’un redémarrage ?',
        answer:
          'L’état d’un flux est durable. Un processus qui attend une personne ou une échéance reprend exactement où il s’était arrêté : redémarrages et déploiements ne perdent ni ne dupliquent rien.',
      },
      {
        question: 'Qu’est-ce qui est open source, et qu’ajoute ObjectOS ?',
        answer:
          'Les flux, les trois types de déclencheurs, les files, la livraison des webhooks et le canevas avec sa palette de nœuds, la validation, la simulation, l’historique et l’aperçu des horaires font partie de la Console ObjectStack open source, sous Apache-2.0. ObjectOS ajoute l’AI Builder intégré, qui rédige flux et actions à partir d’une demande en langage courant et soumet chaque modification de métadonnées à l’accord d’une personne, et, dans Enterprise, la gouvernance de l’IA : audit des actions, garde-fous, périmètre des droits.',
      },
    ],
  } satisfies MarketingPage;

export default page;
