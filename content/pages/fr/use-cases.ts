import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'use-cases',
    navLabel: 'Cas d’usage',
    title: 'ObjectOS par équipe : ventes, service, finance, RH, juridique, projets',
    description:
      'Des scénarios d’IA par équipe : comment le travail se fait aujourd’hui, ce que l’IA prend en charge dans une application ObjectOS, et ce qui attend encore l’accord d’une personne.',
    eyebrow: 'Cas d’usage',
    heroTitle: 'Ce que l’IA fait pour votre équipe, et ce qu’une personne valide toujours.',
    lead:
      'Trouvez votre équipe ci-dessous. Chaque carte résume en trois lignes un scénario détaillé sur le blog : comment le travail se fait aujourd’hui, ce que l’IA prend en charge une fois les objets, règles et outils définis, et ce qui reste à une personne. Les droits et l’audit sont imposés par le runtime, pas par le prompt.',
    primary: { label: 'Parcourir les modèles', href: '/fr/templates/' },
    secondary: { label: 'Comment marchent les validations', href: '/fr/approvals/' },
    metrics: [
      { value: '6 équipes', label: 'Ventes, service, finance et achats, RH, juridique et conformité, projets' },
      { value: '10 scénarios', label: 'Chacun détaillé sur le blog, en huit langues' },
      { value: '7 modèles', label: 'Des points de départ pour sept des scénarios' },
    ],
    artifact: {
      eyebrow: 'Comment lire une carte',
      title: 'Trois lignes, les mêmes à chaque scénario',
      body:
        'Les cartes sont volontairement courtes. L’article complet montre les objets, les règles et la première version ; le modèle, quand il existe, est l’application à installer ou à forker.',
      steps: [
        'Aujourd’hui : où le travail bloque, et pourquoi un formulaire ou une file ne suffit pas.',
        'Avec l’IA : ce que fait l’application une fois le travail modélisé : lire, classer, rédiger, vérifier, proposer.',
        'Une personne valide : ce qui reste une décision humaine, et ce que le runtime impose autour.',
        'Les agents agissent au nom de la personne connectée, dans la limite de ses droits. Les enregistrements lus et modifiés sont audités et, dans Enterprise, chaque appel d’outil de l’IA intégrée l’est aussi.',
      ],
    },
    sections: [
      {
        id: 'sales',
        eyebrow: 'Ventes',
        title: 'Garder le CRM à jour à partir des échanges',
        copy: 'La vente se fait en réunion, par e-mail et dans des notes. La fiche doit en découler, pas attendre qu’un commercial la saisisse.',
        items: [
          {
            title: 'Assistant commercial IA',
            body: 'Les commerciaux remplissent le CRM après coup, alors que le vrai contexte est dans les réunions, les e-mails, les notes et les promesses de suivi.',
            scenario: {
              post: 'ai-sales-assistant',
              readiness: 'integration',
              guide: 'crm-case-management-ai',
              withAi: 'La mise à jour se fait à la voix ou par écrit. L’IA résume les réunions, repère les prochaines étapes, signale les risques, propose des changements d’étape et prépare le rendez-vous suivant.',
              approves: 'Le commercial confirme chaque modification proposée, et les engagements envers le client doivent être confirmés. Les responsables fixent les règles de risque et les seuils de validation.',
            },
          },
        ],
      },
      {
        id: 'service',
        eyebrow: 'Service client',
        title: 'Lire le problème du client avant qu’il n’attende dans une file',
        copy: 'Le support, c’est du langage, du jugement et des décisions répétées : l’idéal pour une IA qui rédige et une personne qui décide de ce qui part.',
        items: [
          {
            title: 'Centre de tickets IA',
            body: 'Un long e-mail ou un chat agacé devient une fiche qui attend que quelqu’un lise, classe, cherche, réponde et escalade.',
            scenario: {
              post: 'ai-ticket-hub',
              readiness: 'integration',
              template: 'helpdesk',
              withAi: 'L’IA classe chaque demande, repère l’urgence et le ton, trouve les articles utiles, rédige des réponses sourcées et trie les dossiers selon le SLA.',
              approves: 'Les agents confirment brouillons, orientation et mises à jour. Les réponses sur un remboursement, une compensation ou un engagement contractuel peuvent attendre l’accord d’un responsable ; une escalade n’est créée qu’après contrôle des droits.',
            },
          },
        ],
      },
      {
        id: 'finance-procurement',
        eyebrow: 'Finance et achats',
        title: 'Juger une dépense avec les preuves sous les yeux',
        copy: 'Reconnaître une facture est la partie facile. La décision demande la règle, le budget, l’historique et une chaîne de validation qui sait se justifier.',
        items: [
          {
            title: 'Contrôle des notes de frais par l’IA',
            body: 'L’OCR remplit les champs, mais la finance vérifie encore à la main si la dépense respecte la règle, tient dans le budget, concerne le projet et n’est pas un doublon.',
            scenario: {
              post: 'ai-expense-audit',
              readiness: 'integration',
              withAi: 'L’IA extrait les données du reçu, vérifie règle, budget, projet et doublons, classe les demandes à examiner d’abord et cite la règle derrière chaque constat.',
              approves: 'L’IA recommande ; le paiement suit une chaîne d’autorité claire, les demandes à risque passent en revue à la finance, et les corrections sont enregistrées.',
            },
          },
          {
            title: 'Risque fournisseurs avec l’IA',
            body: 'Le risque fournisseur est dispersé : certificats qui expirent, livraisons en retard, prix inhabituels, lacunes contractuelles, retours qualité.',
            scenario: {
              post: 'ai-procurement-risk',
              readiness: 'integration',
              template: 'procurement',
              withAi: 'Avant la commande, l’IA vérifie qualifications et délais, compare le devis à l’historique, signale les problèmes de qualité et de contrat et propose des alternatives.',
              approves: 'L’IA ne prend pas la décision d’achat : les achats valident avec l’explication du risque sous les yeux, et les résultats alimentent la gestion des fournisseurs.',
            },
          },
        ],
      },
      {
        id: 'hr',
        eyebrow: 'RH et services aux employés',
        title: 'L’employé demande, le bon processus démarre',
        copy: 'Les employés ne raisonnent pas par catégories de systèmes. Le centre de services doit d’abord comprendre la demande, puis l’orienter en sécurité.',
        items: [
          {
            title: 'Centre de services aux employés avec l’IA',
            body: 'L’employé a besoin d’un VPN, d’un ordinateur, d’un congé ou d’une réponse, et le portail l’oblige d’abord à trouver le bon formulaire RH, informatique, administratif ou financier.',
            scenario: {
              post: 'ai-employee-service-center',
              readiness: 'rule',
              template: 'hr',
              withAi: 'L’IA découpe un message en demandes de service, préremplit les informations de l’employé, répond aux questions de règlement depuis la base de connaissances et répartit les tâches.',
              approves: 'Les demandes ne passent que par un catalogue de services gouverné ; accès, matériel et remboursements restent soumis aux droits et validations, suivis dans la même conversation.',
            },
          },
        ],
      },
      {
        id: 'legal-compliance',
        eyebrow: 'Juridique et conformité',
        title: 'Signaler d’abord le risque ; le responsable signe',
        copy: 'Contrats et politiques sont des textes denses. L’IA peut les lire en premier et rédiger des constats ; la responsabilité reste au juridique et aux responsables des contrôles.',
        items: [
          {
            title: 'Revue de contrats par l’IA',
            body: 'Le registre des contrats est tenu, mais pas leur relecture : le risque reste dans les pièces jointes et les commentaires, et les valideurs manquent de contexte.',
            scenario: {
              post: 'ai-contract-risk',
              readiness: 'rule',
              template: 'contracts',
              withAi: 'L’IA extrait parties, montants, conditions et clauses atypiques, les compare au modèle standard et transforme les écarts en risques enregistrés.',
              approves: 'Le juridique confirme ou corrige chaque constat et signe l’avis final. Les constats à risque passent en validation, et les obligations signées deviennent des tâches de suivi.',
            },
          },
          {
            title: 'Conformité et contrôle interne avec l’IA',
            body: 'Les équipes conformité rapprochent à la main les textes et des preuves dispersées entre IAM, contrats, achats, journaux, workflows et tableurs.',
            scenario: {
              post: 'ai-compliance-control',
              readiness: 'integration',
              template: 'compliance',
              withAi: 'L’IA découpe les politiques en contrôles, associe les preuves, explique pourquoi un écart est à haut risque et propose des actions correctives.',
              approves: 'Les responsables confirment les constats graves et les preuves requises ; la correction et sa confirmation restent dans l’historique d’audit.',
            },
          },
        ],
      },
      {
        id: 'projects',
        eyebrow: 'Projets',
        title: 'Voir le retard dans le point d’avancement, pas à l’échéance manquée',
        copy: 'Le risque d’un projet s’annonce rarement. Il apparaît dans de petites remarques, bien avant qu’un jalon ne glisse.',
        items: [
          {
            title: 'Assistant de gestion de projet IA',
            body: 'Le risque se cache dans les comptes rendus, les tâches, les rapports hebdomadaires, les demandes de changement et les échanges sur les ressources, jusqu’au jalon manqué.',
            scenario: {
              post: 'ai-project-risk-assistant',
              readiness: 'rule',
              template: 'project',
              withAi: 'L’IA relie les notes aux tâches et jalons, détecte blocages et conflits de dépendances ou de ressources, crée des risques avec actions proposées et répond aux questions sur l’état du projet.',
              approves: 'L’IA détecte et explique ; les engagements restent des décisions humaines. Les responsables transforment les risques retenus en plans d’action, et une règle peut bloquer un changement de périmètre tant que son impact n’est pas évalué.',
            },
          },
        ],
      },
      {
        id: 'across-teams',
        eyebrow: 'Entre équipes',
        title: 'Deux schémas réutilisables par toute équipe',
        copy: 'Ils n’appartiennent à aucune équipe : un processus de contenu et un atelier d’agent généraliste, avec la même limite entre proposer et faire.',
        items: [
          {
            title: 'Atelier de contenu IA',
            body: 'L’IA accélère peut-être un brouillon, mais idées, sources, commentaires, calendrier et bilans restent éparpillés.',
            scenario: {
              post: 'ai-content-workbench',
              readiness: 'integration',
              template: 'content',
              withAi: 'L’IA regroupe les sources par thème, rédige des briefs avec public et preuves, signale les affirmations non étayées et résume les résultats après publication.',
              approves: 'Avant publication, les brouillons passent par la marque, le produit, le juridique ou le service client ; commentaires et validations sont des enregistrements structurés.',
            },
          },
          {
            title: 'Atelier d’agent IA',
            body: 'L’assistant répond, puis l’utilisateur doit quand même ouvrir le système pour créer des tâches, lancer des validations, modifier des fiches et laisser une trace.',
            scenario: {
              post: 'ai-agent-workbench',
              readiness: 'rule',
              withAi: 'L’agent transforme un objectif en plan visible et utilise des outils gouvernés : il interroge des enregistrements, crée des tâches, lance des validations et produit des rapports.',
              approves: 'Il vérifie les droits avant d’interroger, demande avant de créer des tâches, retient les actions à risque à une étape de validation, et ce qu’il lit et modifie est audité.',
            },
          },
        ],
      },
    ],
    table: {
      eyebrow: 'La limite commune',
      title: 'Ce que l’IA peut faire seule, et ce qui attend une personne',
      columns: ['Type d’action', 'Exemples tirés des scénarios', 'Ce qui se passe'],
      rows: [
        ['Se fait seul', 'Résumés, classement, brouillons, rappels internes, signalement de risques, rapports', 'L’IA le fait ; le résultat est visible et enregistré'],
        ['Demande confirmation', 'Création de tâches, statuts, orientation, modifications courantes', 'La personne qui utilise l’application confirme avant toute écriture'],
        ['Exige une validation', 'Engagements envers les clients, mouvements d’argent, clauses contractuelles, changements d’accès, export de données, clôture d’audit', 'Un valideur décide ; sinon, le runtime ne l’exécute pas'],
      ],
    },
    faqs: [
      {
        question: 'Est-ce que ce sont des témoignages clients ?',
        answer:
          'Non. Chaque carte résume un scénario publié sur le blog : comment le travail d’une équipe peut être modélisé et gouverné dans une application ObjectOS. Aucune ne parle d’un client nommé.',
      },
      {
        question: 'Faut-il partir d’un modèle ?',
        answer:
          'Non. Sept scénarios ont un modèle à installer ou à forker ; les autres partent d’une description du travail. Dans les deux cas, on obtient le même type d’application : objets, droits, workflows et outils d’agent qu’une personne peut relire.',
      },
      {
        question: 'Qui décide de ce que l’IA peut faire seule ?',
        answer:
          'Votre équipe, dans la définition de l’application : quelles actions se font seules, lesquelles demandent une confirmation, lesquelles exigent une validation. Le runtime impose cette limite aux personnes comme aux agents, et les agents agissent au nom de la personne connectée, jamais avec une identité d’IA privilégiée.',
      },
    ],
  } satisfies MarketingPage;

export default page;
