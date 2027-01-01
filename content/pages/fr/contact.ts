import type { ContactPage } from '../../../src/content-pages/types';
import {
  LEGAL_CONTACT,
  PRIVACY_CONTACT,
  SALES_CONTACT,
  SECURITY_CONTACT,
  SUPPORT_CONTACT,
} from '../../../src/lib/contact';

const page = {
  kind: 'contact',
  slug: 'contact',
  navLabel: 'Contact',
  title: 'Contacter ObjectOS : ventes, support et sécurité',
  description:
    'À qui écrire chez ObjectStack AI, l’entreprise derrière ObjectOS : ventes et démos, support et facturation, signalements de sécurité, vie privée et notifications légales.',
  eyebrow: 'Contact',
  heroTitle: 'Écrivez à l’équipe qui traite votre demande.',
  lead: 'Chaque adresse parvient aux personnes qui traitent ce type de demande. Choisissez celle qui correspond à la vôtre.',
  groups: [
    {
      id: 'sales',
      title: 'Ventes et démos',
      body: 'Licences ObjectOS Enterprise, tarifs de volume ou démo pour votre équipe.',
      email: SALES_CONTACT,
    },
    {
      id: 'support',
      title: 'Support',
      body: 'Questions sur votre compte, la facturation, un remboursement ou une résiliation. Indiquez votre numéro de commande si vous en avez un.',
      email: SUPPORT_CONTACT,
    },
    {
      id: 'security',
      title: 'Signalements de sécurité',
      body: 'Signalez une vulnérabilité présumée dans ObjectOS ou sur ce site, selon la politique de divulgation.',
      email: SECURITY_CONTACT,
      links: [
        { label: 'Politique de divulgation', href: '/fr/security/#disclosure' },
        { label: 'security.txt', href: '/.well-known/security.txt' },
      ],
    },
    {
      id: 'privacy',
      title: 'Vie privée',
      body: 'Questions de confidentialité, demandes sur vos données personnelles ou avenant de traitement des données.',
      email: PRIVACY_CONTACT,
    },
    {
      id: 'legal',
      title: 'Juridique',
      body: 'Notifications légales et questions sur les conditions d’utilisation.',
      email: LEGAL_CONTACT,
    },
  ],
  company: {
    title: 'Entreprise et adresse postale',
    nameLabel: 'Entreprise',
    addressLabel: 'Adresse postale',
  },
} satisfies ContactPage;

export default page;
