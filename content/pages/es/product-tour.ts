import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.es;

const page = {
    slug: 'product-tour',
    navLabel: 'Recorrido del producto',
    title: 'Recorrido por ObjectOS: de la petición a una app gobernada',
    description:
      'Así llevan los equipos una app de ObjectStack con ObjectOS desde la petición hasta producción: metadatos tipados, cambios revisados por una persona y operación gobernada.',
    eyebrow: 'Recorrido del producto',
    heroTitle: 'De una petición a una aplicación gobernada.',
    lead: `${p.t2} ${p.t4}`,
    primary: { label: 'Empieza con tu agente', href: '/es/agent-developer/' },
    secondary: { label: 'Ver el modelo de confianza', href: '/es/trust-center/' },
    metrics: [
      { value: '4 controles', label: 'Tipado, validado, revisado, gobernado: entre el agente y tus usuarios' },
      { value: '1 definición', label: 'La base de datos, la API REST, el SDK de cliente, la interfaz y las herramientas MCP salen de ella' },
      { value: 'Cabe entera', label: 'Apps lo bastante pequeñas para que la IA las abarque enteras: el CRM incluido se carga de principio a fin' },
    ],
    artifact: {
      eyebrow: 'Qué se revisa',
      title: 'El límite del producto es el diff.',
      body:
        'En lugar de pedir a alguien que audite el código generado de una aplicación, ObjectStack da al agente una capa de definición abierta y tipada para modificar: objetos, campos, vistas, permisos, flujos, acciones, API y herramientas.',
      code: `import { ObjectSchema, Field } from '@objectstack/spec/data';

export const Case = ObjectSchema.create({
  name: 'support_case',
  label: 'Case',
  fields: {
    subject: Field.text({ label: 'Subject', required: true, searchable: true }),
    customer: Field.lookup('crm_account', { label: 'Customer' }),
    priority: Field.select({
      label: 'Priority',
      options: [
        { label: 'Low', value: 'low', default: true },
        { label: 'Normal', value: 'normal' },
        { label: 'Urgent', value: 'urgent', color: '#EF4444' },
      ],
    }),
    status: Field.select({
      label: 'Status',
      trackHistory: true,
      options: [
        { label: 'New', value: 'new', default: true },
        { label: 'Triage', value: 'triage' },
        { label: 'Waiting', value: 'waiting' },
        { label: 'Resolved', value: 'resolved' },
      ],
    }),
  },
});`,
    },
    sections: [
      {
        id: 'flow',
        eyebrow: 'Cómo funciona',
        title: 'El ciclo de creación gobernado',
        copy:
          'El ciclo está pensado para los dos lectores que importan: la IA que escribe el sistema y la persona que debe entenderlo y aprobarlo.',
        items: [
          {
            title: '1. Describe el cambio de negocio',
            body: 'Empieza con una necesidad real: una cola de casos, una cadena de aprobación, un proceso de compras, un portal de clientes o un flujo que ya tiene responsables y reglas.',
            meta: 'Intención humana',
          },
          {
            title: '2. El agente escribe metadatos',
            body: 'El agente de programación edita definiciones de ObjectStack en TypeScript estricto, que deben cumplir los esquemas Zod publicados, en vez de generar a mano controladores, pantallas, migraciones, API y código de permisos.',
            meta: 'La IA escribe',
          },
          {
            title: '3. Una persona da el visto bueno',
            body: 'Cuando pasa la validación, quien revisa comprueba un diff compacto: nombres de campos, relaciones, permisos, transiciones, reglas de flujo y herramientas expuestas.',
            meta: 'Revisión humana',
          },
          {
            title: '4. El runtime aporta las superficies',
            body: 'El runtime de ObjectStack deriva tablas, vistas, formularios, ObjectQL, API, pistas de auditoría, herramientas MCP y pantallas de administración. ObjectOS opera la app resultante en producción.',
            meta: 'Capa de runtime',
          },
          {
            title: '5. Los agentes operan dentro de las reglas',
            body: 'La IA consulta y actúa con herramientas gobernadas que heredan la identidad, las reglas de registro y de campo, las aprobaciones y el registro de auditoría.',
            meta: 'IA gobernada',
          },
        ],
      },
      {
        id: 'connect',
        eyebrow: 'Sistemas existentes',
        title: 'Añade una capa de objetos junto a tus sistemas de referencia, de solo lectura por defecto',
        copy:
          `La mayor parte del valor del software empresarial ya está encerrada en bases de datos, ERP, CRM, sistemas de tickets, archivos y desarrollos propios. ObjectStack puede federar una base de datos que ya usas como fuente externa y dar a los agentes un modelo de objetos explícito sobre ella: de solo lectura por defecto y aún en una fase temprana; el sistema de referencia sigue escribiendo las filas. Con ${p.descriptor}, los equipos ejecutan y operan las apps creadas sobre ese modelo.`,
        items: [
          {
            title: 'Conecta la base de datos que ya usas',
            body: 'Conéctala como fuente de datos, para empezar de solo lectura o con un usuario de base de datos sin escritura, y modela las tablas que te importan como objetos, relaciones, campos calculados y acciones. La escritura se activa a propósito, objeto por objeto, cuando confíes en el modelo.',
          },
          {
            title: 'Mantén explícita la autoridad',
            body: 'Cada objeto indica quién puede leerlo, escribirlo, aprobarlo, exportarlo, automatizarlo o exponerlo como herramienta. Esa autoridad se ve en la revisión.',
          },
          {
            title: 'Publica nuevas superficies encima',
            body: 'La misma definición sirve para apps internas, paneles, portales, flujos, API, informes y herramientas para agentes de IA.',
          },
        ],
      },
    ],
    table: {
      columns: ['Capa', 'La IA escribe', 'El runtime de ObjectStack deriva'],
      rows: [
        ['Modelo de datos', 'Objetos, campos, relaciones, validaciones', 'Tablas, migraciones, ObjectQL, API generadas'],
        ['Experiencia', 'Vistas, formularios, paneles, acciones', 'Interfaz, navegación, estados, control de acceso'],
        ['Gobernanza', 'Roles, reglas de fila, reglas de campo, aprobaciones', 'Aplicación en ejecución, registro de auditoría, herramientas limitadas al usuario'],
        ['Superficie de IA', 'Herramientas de agente, skills, prompts, contratos de acciones', 'Exposición por MCP, control de permisos, registros de ejecución'],
      ],
    },
    checklistTitle: 'Lo que debe poder responder quien revisa',
    checklist: [
      '¿Qué objetos de negocio han cambiado?',
      '¿Qué personas, roles y agentes han ganado autoridad?',
      '¿Qué acciones necesitan aprobación antes de ejecutarse?',
      '¿Qué datos pueden salir del runtime, si los hay?',
      '¿Qué aparecerá en el registro de auditoría tras el cambio?',
    ],
    faqs: [
      {
        question: '¿ObjectOS es una herramienta low-code?',
        answer: `No. El low-code suele facilitar que las personas monten pantallas. ObjectOS (${p.descriptor}) parte de otra idea. ${p.t1} Un agente la escribe, una persona revisa los cambios y el runtime de ObjectStack mantiene los metadatos revisables y aplica las reglas en cada llamada.`,
      },
      {
        question: '¿En qué se diferencian ObjectStack y ObjectOS?',
        answer: `ObjectStack es la base de código abierto: define y ejecuta la aplicación como una única ontología de negocio abierta y versionada, con objetos y campos, relaciones, acciones, permisos, flujos y definiciones de agentes y herramientas. ObjectOS (${p.descriptor}) añade la creación y las preguntas con IA dentro de la app, la operación en equipo, las opciones de despliegue y el soporte empresarial. ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
