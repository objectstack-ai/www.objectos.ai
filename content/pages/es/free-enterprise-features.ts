import type { CapabilityPage } from '../../../src/content-pages/types';
import { SUPPORT_CONTACT } from '../../../src/lib/contact';

// The plans and prices were read on each product's public pricing page on
// 2027-01-02. Before changing a cell, open that page again and update the day
// under the table, in every language. Where to look: zh-Hans/free-enterprise-features.ts.
const page = {
  kind: 'capability',
  slug: 'free-enterprise-features',
  navLabel: 'Qué es gratis',
  title: '¿SSO y registro de auditoría gratis? ObjectOS y otros 6 productos',
  description:
    'Inicio de sesión único, registro de auditoría y servidores propios: desde qué plan los ofrece cada producto y cuánto cuestan. La edición gratuita de código abierto de ObjectOS incluye los tres, sin límite de usuarios. Cada precio, con su fuente.',
  heroTitle: 'Lo básico para la empresa, sin comprar Enterprise',
  lead: 'Entrar con la cuenta de la empresa, ver quién cambió qué, tenerlo en tus propios servidores. Muchos productos reservan parte de esto para los planes de pago. La edición gratuita de código abierto de ObjectOS incluye las tres cosas, sin límite de usuarios.',
  hero: [],
  diagram: {
    kind: 'table',
    title: 'Desde qué plan lo ofrece cada uno',
    columns: ['Producto', 'Cuentas de empresa (SSO)', 'Registro de auditoría', 'En tus propios servidores'],
    rows: [
      { name: 'ObjectOS', ours: true, cells: [{ free: true, text: 'Edición gratuita de código abierto' }, { free: true, text: 'Edición gratuita de código abierto' }, { free: true, text: 'Edición gratuita de código abierto' }] },
      {
        name: 'NocoBase 3',
        href: 'https://www.nocobase.com/pricing/',
        cells: [
          { free: true, text: 'Edición Community gratuita' },
          { text: 'Enterprise, precio a consultar' },
          { free: true, text: 'Edición Community gratuita' },
        ],
      },
      {
        name: 'Budibase',
        href: 'https://budibase.com/pricing/',
        cells: [
          { free: true, text: 'Edición Community gratuita' },
          { text: 'Enterprise, precio a consultar' },
          { free: true, text: 'Edición Community gratuita' },
        ],
      },
      {
        name: 'Twenty',
        href: 'https://twenty.com/pricing',
        cells: [
          { text: 'En tus servidores: 19 $ por usuario al mes, hasta 50 usuarios. En la nube: 39 $ por usuario al mes' },
          { text: 'En tus servidores: 19 $ por usuario al mes, hasta 50 usuarios. En la nube: 39 $ por usuario al mes' },
          { free: true, text: 'Versión gratuita' },
        ],
      },
      {
        name: 'Appsmith',
        href: 'https://www.appsmith.com/pricing',
        cells: [
          { text: 'Enterprise, 2.500 $ al mes para 100 usuarios' },
          { text: 'Business, 15 $ por usuario al mes' },
          { free: true, text: 'Edición Community gratuita' },
        ],
      },
      {
        name: 'ToolJet',
        href: 'https://www.tooljet.com/pricing',
        cells: [
          { text: 'Team, 199 $ por creador al mes, en la nube o en tus servidores' },
          { text: 'Team, mismo precio, se guarda 14 días' },
          { free: true, text: 'Versión gratuita' },
        ],
      },
      {
        name: 'Retool',
        href: 'https://retool.com/pricing',
        cells: [
          { text: 'Enterprise, precio a consultar' },
          { text: 'Business, 50 $ por creador y 15 $ por usuario al mes' },
          { text: 'Enterprise, precio a consultar' },
        ],
      },
    ],
    foot:
      'Datos de la página pública de precios de cada producto, comprobados el 2 de enero de 2027. Cada nombre enlaza con esa página. Los precios de Retool, ToolJet y Twenty son mensuales con pago anual. «Cuentas de empresa» significa conectar tu propio proveedor de identidad con los estándares abiertos OIDC o SAML. No cuenta poder entrar solo con cuentas de Google o GitHub.',
  },
  steps: [
    {
      title: 'Cada persona entra con su cuenta de empresa',
      body: 'Un administrador añade tu proveedor de identidad en la configuración y nadie tiene que recordar otra contraseña.',
      points: {
        items: [
          { title: 'Estándares abiertos', body: 'OIDC y SAML 2.0' },
          { title: 'Verificación en dos pasos', body: 'Puedes exigirla a todo el mundo' },
          { title: 'Reglas de contraseña y sesión', body: 'Seguridad de la contraseña, bloqueo tras varios intentos fallidos y cierre de sesión por inactividad' },
        ],
      },
    },
    {
      title: 'Averigua quién cambió qué',
      body: 'Registros creados, cambiados, borrados y recuperados, con búsqueda por persona, fecha y tabla. Cada entrada guarda el valor de antes y el de después.',
      shots: [{ image: 'permissions-en/audit', alt: 'Registro de auditoría con filtros por acción, objeto, persona y fecha (pantalla en inglés)' }],
    },
    {
      title: 'Las decisiones importantes esperan a una persona',
      body: 'Cuando un descuento o un importe supera el límite, el trabajo se detiene hasta que decide la persona responsable. Quién decidió y cuándo queda guardado junto al registro.',
      shots: [{ image: 'permissions-en/awaiting', alt: 'Una oferta a la espera de la responsable de ventas: el descuento pasa del 0 al 35 por ciento, con botones para aprobar o rechazar (pantalla en inglés)' }],
    },
    {
      title: 'Una misma lista, y cada persona ve su parte',
      body: 'Define permisos por rol, por registro y por campo. En la misma lista de oportunidades, la responsable ve 10 y el comercial solo las 3 suyas.',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'Lista de oportunidades de la responsable: 10 registros, 2.017.500 en total (pantalla en inglés)', caption: 'Abierta por la responsable de ventas' },
        { image: 'permissions-en/list-rep', alt: 'Lista de oportunidades del comercial: 3 registros, 226.500 en total (pantalla en inglés)', caption: 'Abierta por el comercial' },
      ],
    },
  ],
  more: {
    title: 'Cuándo merece la pena Enterprise',
    items: [
      { title: 'Quieres la IA integrada', body: 'El equipo pregunta a la IA y le encarga tareas dentro del sistema, y cada consulta queda registrada. En la edición gratuita conectas tu propia IA, que también respeta los permisos de cada persona.' },
      { title: 'Gestionas a muchas personas', body: 'Enterprise sincroniza a las personas desde el directorio de la empresa y envía el registro de auditoría a Splunk o Datadog.' },
      { title: 'Necesitas a quién llamar', body: 'Enterprise incluye soporte oficial, y los tiempos de respuesta se pueden fijar por contrato. En la edición gratuita ayuda la comunidad.' },
    ],
  },
  faqs: [
    {
      question: '¿La edición gratuita es gratis de verdad?',
      answer: 'Sí. No cuesta nada, no limita los usuarios y no necesita clave de licencia. Es código abierto con licencia Apache-2.0. Pagas tu propio servidor, y alguien de tu equipo se encarga de instalarla y actualizarla.',
    },
    {
      question: '¿El plan gratuito de Cloud también incluye las tres?',
      answer: 'No. El plan gratuito de Cloud es para un máximo de 3 personas y lo gestionamos nosotros; por ahora no permite conectar tu proveedor de identidad. Esta página trata de la edición gratuita de código abierto en tus propios servidores.',
    },
    {
      question: '¿Las ediciones gratuitas de los demás no valen?',
      answer: 'Claro que valen. Las de NocoBase y Budibase tampoco limitan los usuarios y permiten entrar con cuentas de empresa, y la de NocoBase incluye aprobaciones y permisos por fila y campo. En ambas, el registro de auditoría está en Enterprise. Haz primero una lista de lo imprescindible y luego lee cada página de precios.',
    },
    {
      question: '¿Funciona con nuestro proveedor de identidad?',
      answer: 'Si admite OIDC o SAML 2.0, puedes probarlo. Dinos qué proveedor usas al reservar la demo. Primero lo comprobamos y luego te explicamos cómo se conecta.',
    },
    {
      question: '¿Y si algo de la tabla ha cambiado?',
      answer: `Los planes y los precios cambian, y lo que vale es la página de precios de cada producto. Si ves un dato incorrecto, escribe a ${SUPPORT_CONTACT}; lo comprobamos y lo corregimos.`,
    },
  ],
  closing: {
    title: 'Empieza con la edición gratuita',
    body: '¿Quieres verla antes? Reserva una demo y te enseñamos cada uno de estos puntos en un sistema en marcha.',
    secondary: { label: 'Comparar las dos ediciones al completo', href: '/en/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
