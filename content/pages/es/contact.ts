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
  navLabel: 'Contacto',
  title: 'Contacta con ObjectOS: ventas, soporte y seguridad',
  description:
    'A quién escribir en ObjectStack AI, la empresa que está detrás de ObjectOS: ventas y demos, soporte y facturación, avisos de seguridad, privacidad y notificaciones legales.',
  eyebrow: 'Contacto',
  heroTitle: 'Escribe al equipo que atiende tu petición.',
  lead: 'Cada dirección llega a las personas que atienden ese tipo de peticiones. Elige la que corresponda.',
  groups: [
    {
      id: 'sales',
      title: 'Ventas y demos',
      body: 'Consultas sobre licencias de ObjectOS Enterprise, precios por volumen o una demo para tu equipo.',
      email: SALES_CONTACT,
    },
    {
      id: 'support',
      title: 'Soporte',
      body: 'Preguntas sobre tu cuenta, la facturación, un reembolso o una cancelación. Incluye el número de pedido si lo tienes.',
      email: SUPPORT_CONTACT,
    },
    {
      id: 'security',
      title: 'Avisos de seguridad',
      body: 'Informa de una posible vulnerabilidad en ObjectOS o en este sitio, según la política de divulgación.',
      email: SECURITY_CONTACT,
      links: [
        { label: 'Política de divulgación', href: '/es/security/#disclosure' },
        { label: 'security.txt', href: '/.well-known/security.txt' },
      ],
    },
    {
      id: 'privacy',
      title: 'Privacidad',
      body: 'Preguntas de privacidad, solicitudes sobre tus datos personales o un acuerdo de tratamiento de datos.',
      email: PRIVACY_CONTACT,
    },
    {
      id: 'legal',
      title: 'Legal',
      body: 'Notificaciones legales y preguntas sobre los términos del servicio.',
      email: LEGAL_CONTACT,
    },
  ],
  company: {
    title: 'Empresa y dirección postal',
    nameLabel: 'Empresa',
    addressLabel: 'Dirección postal',
  },
} satisfies ContactPage;

export default page;
