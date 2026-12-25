import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.es;

const page = {
    slug: 'agent-developer',
    navLabel: 'Desarrollo con agentes',
    title: 'Guía para agentes: cómo escribe la IA metadatos de ObjectStack',
    description:
      'El camino del README: npm create objectstack@latest escribe un AGENTS.md, el agente escribe metadatos tipados, os validate rechaza lo que fallaría en ejecución y npx os dev --ui muestra la app.',
    eyebrow: 'Desarrollo con agentes',
    heroTitle: 'No enseñes a cada desarrollador a escribir apps a mano. Enseña a tu agente a escribir la ontología.',
    lead:
      `${p.t2} La ontología es lo que escribe el agente («${p.t3[1]}», una de las cuatro promesas del README) y quien revisa eres tú: el generador escribe un AGENTS.md para que el agente empiece con las reglas del protocolo cargadas; TypeScript estricto, los esquemas Zod y os validate rechazan lo incorrecto antes de que llegue al runtime; y toda la app sigue siendo lo bastante pequeña para que la IA la abarque entera.`,
    primary: { label: 'Seguir el README (en inglés)', href: 'https://github.com/objectstack-ai/objectstack#try-it-in-five-minutes' },
    secondary: { label: 'Ver plantillas', href: '/es/templates/' },
    metrics: [
      { value: 'AGENTS.md', label: 'Lo escribe el generador, para que el agente empiece con las reglas del protocolo cargadas' },
      { value: '4 controles', label: 'Tipado, validado, revisado, gobernado: entre el agente y tus usuarios' },
      { value: 'Cabe entera', label: 'Apps lo bastante pequeñas para que la IA las abarque enteras: el CRM incluido se carga de principio a fin' },
    ],
    artifact: {
      eyebrow: 'El camino del README',
      title: 'Tres comandos y tu agente ya tiene las reglas',
      body:
        'El generador instala los skills de IA y escribe un AGENTS.md, así que el agente empieza con las reglas del protocolo cargadas y no con ideas genéricas de «escríbeme algo de TypeScript». Describe el requisito en Claude Code, Cursor o Copilot: el agente escribe metadatos tipados, no una base de código, y el control rechaza lo que fallaría en silencio al ejecutarse. Después ves la app real en el navegador y pides el siguiente cambio sobre un diff que se puede leer.',
      code: `# 1 · Crea un proyecto: instala los skills de IA y escribe AGENTS.md
npm create objectstack@latest my-app && cd my-app

# 2 · Ábrelo en Claude Code (o Cursor, Copilot...) y describe qué necesitas:
#    «Crea un centro de soporte. Añade un objeto ticket con asunto,
#     descripción, selección de prioridad y de estado. Añade una acción
#     Resolve que solo aparezca en tickets sin resolver. Añade una lista
#     Open tickets y un grupo de navegación Support. Al terminar, ejecuta
#     npm run validate».

# 3 · Vista previa en el navegador
npx os dev --ui   # -> http://localhost:3000/_console/`,
    },
    sections: [
      {
        id: 'workflow',
        eyebrow: 'Flujo de trabajo',
        title: 'El ciclo de desarrollo con agentes',
        copy:
          'El ciclo es sencillo a propósito: da al agente la definición actual completa y el contexto operativo, deja que edite metadatos tipados, pasa la validación y revisa la autoridad antes de desplegar.',
        items: [
          {
            title: '1. Da el contexto operativo',
            body: 'Da al agente el proceso de negocio, los nombres de los objetos, los límites de permisos, los estados del flujo, las restricciones de integración y la definición actual completa. La app es lo bastante pequeña para que la IA la abarque entera (el CRM del README se carga de principio a fin), así que se examina completa en lugar de reconstruirla a partir de fragmentos.',
            meta: 'Contexto',
          },
          {
            title: '2. Escribe la ontología',
            body: 'El agente edita la ontología (objetos y campos, relaciones, acciones, permisos, flujos y herramientas) y sus proyecciones (vistas, paneles, traducciones) en TypeScript estricto, en lugar de generar código de enlace.',
            meta: 'Escribir',
          },
          {
            title: '3. Pasa la validación',
            body: 'Compila en TypeScript estricto, valida cada definición con su esquema Zod y comprueba permisos, etiquetas obligatorias, datos de ejemplo, consultas y transiciones.',
            meta: 'Verificar',
          },
          {
            title: '4. Revisa la autoridad',
            body: 'Las personas revisan qué autoridad ha cambiado: acceso a datos, escritura, atajos en aprobaciones, exportaciones y herramientas de IA expuestas.',
            meta: 'Aprobar',
          },
        ],
      },
      {
        id: 'patterns',
        eyebrow: 'Patrones',
        title: 'Qué debe generar el agente',
        copy:
          'Un buen cambio nombra con claridad los conceptos del negocio y deja a la vista el poder que otorga.',
        items: [
          {
            title: 'Objetos y campos',
            body: 'Nombres de negocio, relaciones, validaciones, índices y reglas de ciclo de vida que respondan a operaciones reales y cumplan los esquemas Zod publicados.',
          },
          {
            title: 'Vistas y acciones',
            body: 'Listas, formularios, kanban, paneles y acciones a partir del modelo de objetos, no pantallas sueltas.',
          },
          {
            title: 'Flujos y aprobaciones',
            body: 'Define transiciones y aprobaciones de forma explícita para que el runtime las aplique a personas y agentes.',
          },
          {
            title: 'Herramientas de agente',
            body: 'Expón por MCP solo consultas y acciones acotadas, con control de permisos y nombres claros para la auditoría.',
          },
        ],
      },
    ],
    table: {
      columns: ['Lo que se programaba antes', 'Lo que escribe el agente en ObjectStack', 'Pregunta de quien revisa'],
      rows: [
        ['Código de controladores', 'Metadatos de acciones de objeto', '¿Quién puede invocar esta acción?'],
        ['Comprobaciones de acceso a medida', 'Permisos de objeto, fila y campo', '¿Qué autoridad sobre los datos ha cambiado?'],
        ['Pantallas hechas a mano', 'Metadatos de vistas y formularios', '¿A qué flujo da soporte esta pantalla?'],
        ['Prompt de IA improvisado', 'Contrato de herramienta con reglas', '¿Qué puede leer o modificar el modelo?'],
      ],
    },
    checklistTitle: 'Lista de revisión de cambios escritos por un agente',
    checklist: [
      '¿El agente examinó toda la aplicación actual en lugar de deducir lo que falta a partir de fragmentos?',
      '¿El cambio supera la compilación en TypeScript estricto, los esquemas Zod y la validación?',
      '¿El diff cambia la autoridad o solo la presentación?',
      '¿Los nombres de objetos y campos son estables y propios del dominio?',
      '¿Los valores por defecto de lectura, escritura, exportación y herramientas son prudentes?',
      '¿Las aprobaciones de acciones sensibles son explícitas?',
      '¿Se puede mostrar el flujo con pruebas o datos de ejemplo?',
      '¿Podrá otro agente encontrar y reutilizar el mismo patrón?',
    ],
    faqs: [
      {
        question: '¿Los desarrolladores deben entender ObjectStack de todos modos?',
        answer:
          'Sí, pero la tarea principal cambia. Las personas diseñan los límites, revisan cambios, escriben pruebas y cuidan los ejemplos; los agentes asumen más de la escritura repetitiva de metadatos.',
      },
      {
        question: '¿Cualquier agente de programación puede escribir ObjectStack?',
        answer:
          'Cualquier agente de programación capaz puede trabajar con el formato si tiene documentación clara, ejemplos, reglas, pruebas y acceso a toda la definición actual. TypeScript estricto, los esquemas Zod y la validación dan una respuesta determinista. Después, la misma app validada se autoaloja con ObjectStack o se opera con ObjectOS, que usa el mismo runtime abierto.',
      },
    ],
  } satisfies MarketingPage;

export default page;
