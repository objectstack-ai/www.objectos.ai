import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.es;

const page = {
    slug: 'platform',
    navLabel: 'Plataforma',
    title: 'Plataforma ObjectOS: lo que sostiene las apps de negocio que escribe la IA',
    description: `${p.descriptor}: creación y consultas con IA dentro de la app, despliegue y operación en equipo sobre el runtime abierto y gobernado de ObjectStack.`,
    eyebrow: 'Plataforma',
    heroTitle: 'Todo lo que necesita un sistema de negocio. Listo para producción.',
    lead: `Tu agente describe el negocio como una única ontología tipada de ObjectStack. El runtime abierto de ObjectStack deriva de ella la base de datos, las API, las pantallas según permisos, los procesos automatizados, las colas de aprobación y los paneles, y aplica las reglas en cada llamada. ${p.t4}`,
    primary: { label: 'Reservar demo', href: '/es/contact/' },
    secondary: { label: 'Empieza con tu agente', href: '/es/agent-developer/' },
    metrics: [
      { value: '12', label: 'Elementos tipados que el runtime entiende, desde objetos y permisos hasta herramientas de IA y fuentes de datos' },
      { value: '6', label: 'Áreas funcionales, del modelado de datos a la analítica' },
      { value: '4 controles', label: 'Tipado, validado, revisado, gobernado: entre el agente y tus usuarios' },
    ],
    artifact: {
      eyebrow: 'Metadatos tipados que escribe tu agente',
      title: 'Una definición. Detrás, una aplicación completa.',
      body:
        'Esta es la forma de un objeto de pedido gobernado. Los conjuntos de permisos, los flujos de aprobación, las vistas y las herramientas de IA son definiciones hermanas de ObjectStack en el mismo formato revisable; el runtime de ObjectStack deriva tablas, API, pantallas, colas y auditoría.',
      code: `import { ObjectSchema, Field } from '@objectstack/spec/data';

export const Order = ObjectSchema.create({
  name: 'sales_order',
  label: 'Order',
  fields: {
    customer: Field.lookup('crm_account', { label: 'Customer', required: true }),
    total: Field.currency({ label: 'Total', min: 0 }),
    discount: Field.percent({ label: 'Discount', max: 30 }),
    status: Field.select({
      label: 'Status',
      trackHistory: true,
      options: [
        { label: 'Draft', value: 'draft', default: true },
        { label: 'Submitted', value: 'submitted' },
        { label: 'Approved', value: 'approved' },
        { label: 'Fulfilled', value: 'fulfilled' },
      ],
    }),
  },
});`,
    },
    sections: [
      {
        id: 'capabilities',
        eyebrow: 'Mapa de capacidades',
        title: 'Seis áreas funcionales, un solo runtime abierto y gobernado',
        copy:
          'Las mismas capacidades que esperas de una plataforma de negocio madura, con una diferencia: tu IA escribe la definición de ObjectStack y el runtime hace el montaje.',
        items: [
          {
            title: 'Modelado de datos',
            body: 'Los objetos, las relaciones y las validaciones se convierten en tablas, migraciones, un lenguaje de consulta y API REST, sobre PostgreSQL, MySQL, SQLite, MongoDB y otras.',
            meta: 'Ver guía',
            href: '/es/data-modeling/',
          },
          {
            title: 'Interfaces de la app',
            body: 'Los formularios, las vistas y los paneles se muestran directamente a partir de los metadatos, y cada persona ve exactamente lo que permiten sus permisos, sin programar un frontend.',
            meta: 'Ver guía',
            href: '/es/app-ui/',
          },
          {
            title: 'Automatización de procesos',
            body: 'Flujos que se pausan y se reanudan sin perder el estado, disparadores por cambio de registro, horario y API, tareas en segundo plano y entrega fiable de webhooks.',
            meta: 'Ver guía',
            href: '/es/automation/',
          },
          {
            title: 'Aprobaciones',
            body: 'Aprobaciones en varios pasos por usuario, rol, equipo y jerarquía, con escalado y bloqueo del registro mientras la decisión está pendiente.',
            meta: 'Ver guía',
            href: '/es/approvals/',
          },
          {
            title: 'Permisos y seguridad',
            body: 'Control por rol, por fila y por campo, con registros compartidos, aislamiento entre inquilinos y una pista de auditoría inmutable.',
            meta: 'Ver guía',
            href: '/es/permissions/',
          },
          {
            title: 'Analítica e informes',
            body: 'Agregaciones, series temporales, embudos y paneles sobre los mismos objetos gobernados, sin conectar una herramienta de BI aparte.',
            meta: 'Ver guía',
            href: '/es/analytics/',
          },
        ],
      },
      {
        id: 'ai-native',
        eyebrow: 'Pensado para la IA',
        title: 'Lo escriben los agentes, lo revisan las personas',
        copy:
          `Todas las capacidades anteriores de ObjectStack se definen como metadatos. Por eso el desarrollo dirigido por metadatos funciona cuando quien escribe es una IA: la definición cabe entera en el contexto, los cambios se leen con facilidad y las reglas se aplican en ejecución. ObjectOS se ofrece en tres ediciones, ${p.descriptor}. Cloud incluye las preguntas sobre tus datos, y la creación de apps con IA a partir del plan Team. Enterprise funciona en tus propios servidores con las preguntas y la gobernanza de la IA incluidas, y la creación de apps con IA en versión preliminar.`,
        items: [
          {
            title: 'Crear y preguntar con IA',
            body: 'Describe un cambio con tus palabras y revisa las diferencias, o haz preguntas sobre los datos vivos del negocio, siempre dentro de los permisos de quien ha iniciado sesión. Las preguntas están en ObjectOS Cloud y Enterprise; la creación de apps viene con el plan Team de Cloud y es una versión preliminar en Enterprise.',
            meta: 'Ver guía',
            href: '/es/ai/',
          },
          {
            title: 'Herramientas y MCP',
            body: 'Los objetos, las consultas y las acciones se convierten en herramientas con control de permisos para Claude, Cursor o cualquier cliente MCP: se declaran como metadatos, sin código de enlace escrito a mano.',
            meta: 'Ver guía',
            href: '/es/mcp/',
          },
          {
            title: 'Diseñadores y consola',
            body: 'La Console de código abierto muestra la app real y Studio edita visualmente los mismos metadatos: el diseñador de objetos, el lienzo de flujos, la bandeja de aprobaciones, la matriz de permisos y el visor de auditoría. Así las personas ajustan todo lo que esboza la IA.',
          },
          {
            title: 'El ciclo de revisión',
            body: 'El cambio estructural de tu agente es una diferencia compacta de metadatos que una persona revisa antes de integrarla. En ObjectOS Cloud, un cambio del AI Builder en una app en uso que ya tiene registros queda como borrador hasta que una persona lo publica.',
            meta: 'Ver guía',
            href: '/es/product-tour/',
          },
        ],
      },
    ],
    table: {
      columns: ['Necesidad del negocio', 'La IA escribe', 'El runtime de ObjectStack deriva'],
      rows: [
        ['Una base de datos de clientes con API', 'Objetos, campos, relaciones', 'Tablas, migraciones, lenguaje de consulta, endpoints REST'],
        ['Pantallas para cada equipo', 'Vistas, formularios, paneles', 'Una interfaz que respeta los permisos de cada usuario'],
        ['Una aprobación antes de conceder descuentos', 'Una regla de flujo con un paso de aprobación', 'Colas de aprobación, escalado, bloqueo de registros, auditoría'],
        ['IA que responde con datos vivos', 'Contratos de herramientas y acciones', 'Herramientas MCP con control de permisos, limitadas a quien ha iniciado sesión'],
      ],
    },
    faqs: [
      {
        question: '¿Qué capacidades incluye ObjectStack de código abierto?',
        answer:
          'Las capacidades del runtime que ves en esta página (datos, interfaz, automatización, aprobaciones, permisos, analítica) forman parte de ObjectStack de código abierto, bajo Apache-2.0: el protocolo, el kernel, la CLI, el runtime de producción, la Console y el servidor MCP, sin diferencias de funciones entre desarrollo y producción. La IA la pones tú: un agente de programación escribe los metadatos como archivos fuente y cualquier cliente MCP puede consultar tus objetos. El AI Builder y las preguntas dentro de la app son lo que añade ObjectOS, en Cloud y en Enterprise.',
      },
      {
        question: '¿Puede funcionar en nuestra propia infraestructura?',
        answer:
          'Sí. ObjectOS Community se autoaloja gratis con tu propia IA mediante MCP. ObjectOS Enterprise es la edición con licencia que añade la IA dentro de la app, la gobernanza de la IA y los controles empresariales, con tu propio modelo o clave y con soporte empresarial. Ambas funcionan en una VPC, en servidores locales o en una red aislada (Enterprise con licencia para redes aisladas), con modelos locales y tu propia gestión de secretos. Hoy un despliegue funciona en un solo nodo, con copia de seguridad y restauración; la alta disponibilidad con varias réplicas está en desarrollo y aún no se ofrece.',
      },
    ],
  } satisfies MarketingPage;

export default page;
