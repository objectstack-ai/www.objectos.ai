import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.fr;

const page = {
    slug: 'enterprise-ai-adoption',
    navLabel: 'L’IA en entreprise',
    title: 'Adopter l’IA en entreprise : comment elle s’installe et par où commencer',
    description:
      'Pour le dirigeant qui a reçu ce lien : pourquoi les pilotes d’IA butent sur des règles non écrites, des systèmes hors d’atteinte et l’absence de traces ; une règle de frais en trois états et un pilote en trois étapes.',
    eyebrow: 'Adopter l’IA en entreprise',
    heroTitle: 'Comment l’IA s’installe vraiment dans une entreprise : écrivez d’abord les règles.',
    lead:
      'Quand un pilote d’IA s’enlise, la cause est souvent moins le modèle que l’organisation autour : les règles sont dans la tête des gens, les systèmes qui détiennent les données sont hors de portée de l’IA et, quand elle agit, aucune trace n’est vérifiable. Comblez ces trois lacunes dans un processus, et l’IA peut y prendre un vrai travail, dans la limite de l’autorité que vous lui donnez. Ci-dessous : une règle de frais ordinaire écrite de trois façons, un pilote en trois étapes, et ce que cette approche ne résout pas.',
    primary: { label: 'Voir une règle en trois états', href: '#three-states' },
    secondary: { label: 'Cas d’usage par équipe', href: '/fr/use-cases/' },
    metrics: [
      { value: 'Règles dans les têtes', label: 'La règle existe sous forme d’expérience et d’exceptions, pas d’un écrit qu’un système puisse vérifier.' },
      { value: 'Hors d’atteinte', label: 'Les données utiles à l’IA sont dans l’ERP, le CRM et des tableurs qu’elle ne peut pas lire en sécurité.' },
      { value: 'Aucune trace', label: 'Quand l’IA agit, personne ne peut montrer qui l’a permis, ce qu’elle a changé et avec quelle autorité.' },
    ],
    artifact: {
      eyebrow: 'L’idée',
      title: 'Plus les règles sont écrites clairement, plus on peut laisser l’IA agir.',
      body:
        'L’IA ne peut respecter qu’une règle qu’elle peut lire et qu’un runtime peut vérifier. Prenons une règle ordinaire de frais de déplacement. En paragraphe dans un document, un assistant peut la citer, mais rien ne l’y oblige. Écrite dans l’ontologie (un objet, ses champs, une règle de validité, une étape de validation), la même règle s’applique à chaque écriture, aux personnes comme aux agents, et chaque demande et décision est enregistrée. C’est un exemple générique, pas celui d’un client.',
      code: `// (a) La règle, telle qu’écrite aujourd’hui : politique de voyage, section 4
//   4.1 Toute note de frais de voyage comporte un justificatif.
//   4.2 Une note ne peut pas dépasser le budget de voyage approuvé.
//   4.3 Au-delà de 5 000, le chef de service doit valider.
//   4.4 Les auditeurs lisent les notes ; ils ne les modifient pas.

// (b) La même règle, écrite dans l’ontologie
export const TravelClaim = ObjectSchema.create({
  name: 'travel_claim',
  label: 'Note de frais',
  fields: {
    amount: Field.currency({ label: 'Montant', required: true }),
    trip_budget: Field.currency({ label: 'Budget' }),
    receipt: Field.file({ label: 'Justificatif', required: true }), // 4.1
  },
  validations: [{                                            // 4.2
    name: 'within_trip_budget',
    type: 'script',
    condition: 'record.amount > record.trip_budget',
    message: 'Règle 4.2 : la note dépasse le budget du voyage.',
  }],
});

// 4.3 : une étape de validation dans le flux (voir /approvals/),
//       lancée quand 'amount > 5000'
{ id: 'head_review', type: 'approval', config: {
    approvers: [{ type: 'role', value: 'department_head' }],
    lockRecord: true,
} }

// 4.4 : le jeu de droits de l’auditeur (voir /permissions/)
travel_claim: { allowRead: true, allowCreate: false,
                allowEdit: false, allowDelete: false }

// (c) Le runtime la fait respecter
// note de 6 200, budget 5 000 → refusée : règle 4.2
// note de 6 200, budget 8 000 → enregistrée ; verrouillée
//                jusqu’à la décision du chef de service
// l’auditeur modifie une note → refusé : lecture seule (4.4)
// journal d’audit : note créée par l’assistant d’IA au nom
//            de l’employé connecté ; head_review validé
//            par le chef de service`,
    },
    sections: [
      {
        id: 'three-states',
        eyebrow: 'Une règle, trois états',
        title: 'La même règle de frais en paragraphe, en ontologie et en système qui tourne',
        copy:
          'Chaque état a son rôle. Le paragraphe dit la règle aux personnes. L’ontologie la dit au système. Le runtime la fait respecter à tous, personnes et agents, et garde la trace.',
        items: [
          {
            meta: '(a) Le texte de la règle',
            title: 'Quatre phrases dans un document',
            body: 'Justificatifs, budget du voyage, validation au-delà d’un seuil, auditeurs en lecture seule. Un assistant peut les citer, mais rien ne l’empêche, ni lui ni personne, de déposer une note de frais qui les enfreint.',
          },
          {
            meta: '(b) L’ontologie',
            title: 'Un objet qu’un relecteur peut lire',
            href: '/fr/data-modeling/',
            body: 'Les mêmes quatre phrases deviennent un objet note de frais avec champs typés, une règle à côté du champ qu’elle protège, une étape de validation et un jeu de droits en lecture seule : une petite définition, pas une logique éparpillée dans les écrans.',
          },
          {
            meta: '(c) Le runtime',
            title: 'Refusé, orienté, enregistré',
            href: '/fr/approvals/',
            body: 'Une note hors budget est refusée par toutes les voies : formulaire, API, import ou appel d’outil par l’IA. Au-delà du seuil, elle attend le chef de service, enregistrement verrouillé. Chaque demande et décision est auditée.',
          },
          {
            meta: 'L’IA, sous la même règle',
            title: 'L’assistant est l’employé, pas un super-utilisateur',
            href: '/fr/permissions/',
            body: 'L’assistant qui a déposé la note a agi en tant qu’employé connecté, dans la limite de ses droits. La modification tentée par l’auditeur est refusée de la même façon. Ce que l’assistant lit et modifie figure dans le même journal d’audit que les actions des personnes ; dans Enterprise, la gouvernance de l’IA audite aussi chaque appel d’outil de l’IA intégrée.',
          },
        ],
      },
      {
        id: 'systems',
        eyebrow: 'Où l’IA se branche',
        title: 'Partez des systèmes que vous exploitez déjà',
        copy:
          'L’IA ne vaut que par les données qu’elle peut atteindre. La voie la moins risquée commence en général par lire ce que contiennent les systèmes existants, pas par les remplacer.',
        items: [
          {
            title: 'Connecter avant de migrer',
            href: '/fr/legacy-system-modernization/',
            body: 'Une base ERP ou CRM existante peut être montée en objets gouvernés sans déplacer un enregistrement : l’IA la lit avec les mêmes droits que le reste. Le guide de modernisation détaille la marche à suivre.',
          },
          {
            title: 'En lecture seule par défaut, et encore récent',
            href: '/fr/data-modeling/',
            body: 'La fédération est en lecture seule par défaut ; l’écriture vers le système source s’active volontairement, objet par objet. Elle est aussi récente : c’est la lecture qui est mûre, bâtissez donc le premier pilote autour d’elle.',
          },
          {
            title: 'Les agents passent par des outils gouvernés',
            href: '/fr/trust-center/',
            body: 'Que ce soit votre propre agent, connecté par MCP, ou l’IA d’ObjectOS, il agit par des outils gouvernés au nom de la personne connectée, pas par un accès direct à la base. Le centre de confiance décrit les contrôles que passe chaque action de l’IA.',
          },
        ],
      },
      {
        id: 'pilot',
        eyebrow: 'Un pilote en trois étapes',
        title: 'Choisir un processus, l’écrire, mesurer trois chiffres',
        copy:
          'Un premier pilote doit être assez petit pour aboutir et assez concret pour être jugé. Rien ici ne dépend de votre secteur.',
        items: [
          {
            meta: 'Étape 1',
            title: 'Choisir un processus aux règles écrites',
            body: 'Choisissez un processus dont la règle existe déjà sur papier et qui a un responsable métier : notes de frais, demandes d’achat, tickets. Si personne ne peut écrire la règle, il n’est pas prêt pour un pilote.',
          },
          {
            meta: 'Étape 2',
            title: 'L’écrire dans l’ontologie',
            href: '/fr/agent-developer/',
            body: 'Traduisez la règle en objets, champs, règles de validité, étapes de validation et droits. Votre agent de code peut rédiger la définition ; le responsable la relit sous forme d’un petit diff, clause par clause.',
          },
          {
            meta: 'Étape 3',
            title: 'Mesurer trois chiffres',
            href: '/fr/customer-stories/#evidence',
            body: 'Heures gagnées, délai entre la demande et la décision, taux d’erreur, chacun comparé à une mesure prise avant le départ. La page des scénarios de référence liste ce qu’il faut mesurer d’autre.',
          },
        ],
      },
      {
        id: 'limits',
        eyebrow: 'Ce que cela ne résout pas',
        title: 'Trois choses que l’écriture des règles ne corrigera pas',
        copy:
          'Cette approche fait passer la règle écrite dans un système qui l’applique. Elle ne fait rien pour la part du travail qui n’est pas écrite, et mieux vaut le dire avant un pilote qu’après.',
        items: [
          {
            title: 'Une règle que personne n’a écrite',
            body: 'Si la règle ne vit que dans le jugement d’un responsable, il n’y a encore rien à modéliser. L’écrire est le travail de l’organisation, et cela prend souvent plus de temps que la réalisation.',
          },
          {
            title: 'Un jugement que personne ne sait formuler',
            body: 'Certaines décisions reposent sur une expérience jamais mise en mots : la relation avec un fournisseur, l’histoire d’un client. L’IA peut préparer ces dossiers ; une personne doit encore les trancher.',
          },
          {
            title: 'Des intégrations qui n’existent pas encore',
            body: 'Un système sans base ni API accessibles reste hors d’atteinte. La fédération est récente, et écrire vers un système source est un choix délibéré, pas le réglage par défaut.',
          },
        ],
      },
    ],
    checklistTitle: 'Avant de démarrer, vérifiez',
    checklist: [
      'Le processus a une règle écrite et un responsable métier désigné.',
      'Les données nécessaires sont lisibles, depuis un système existant ou par import.',
      'Toutes les actions permises à l’IA sont listées, et celles qui exigent une validation sont signalées.',
      'Il existe une mesure de départ pour les heures, les délais et le taux d’erreur.',
      'Chacun est d’accord sur ce que le pilote ne couvrira pas.',
    ],
    faqs: [
      {
        question: 'ObjectStack en une phrase ?',
        answer: p.t2,
      },
      {
        question: 'L’IA agit-elle d’elle-même ?',
        answer:
          'Seulement dans la limite de l’autorité que vous lui donnez. Un agent agit au nom de la personne connectée, avec ses droits ; une décision soumise à validation attend une personne à une étape du flux ; ce qu’il lit et modifie figure dans le même journal d’audit que les actions des personnes. L’audit de chaque appel d’outil de l’IA intégrée relève de la gouvernance de l’IA dans Enterprise.',
      },
      {
        question: 'Peut-on emporter l’ontologie ?',
        answer: p.e1,
      },
    ],
  } satisfies MarketingPage;

export default page;
