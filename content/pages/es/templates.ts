import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'templates',
    navLabel: 'Plantillas',
    title: 'Plantillas de ObjectStack para apps de IA gobernadas',
    description:
      'Empieza con una de las ocho plantillas de ObjectStack (tareas, contratos, compras, cumplimiento, soporte, contenidos, RR. HH. y proyectos) en lugar de pedir a la IA todo el código de una app.',
    eyebrow: 'Plantillas',
    heroTitle: 'Empieza con un modelo de trabajo, no con una app en blanco.',
    lead:
      'Las plantillas dan a los agentes de programación un objetivo concreto: modelos de objetos, vistas, permisos, flujos, acciones y herramientas de IA que se pueden copiar, revisar, adaptar y ejecutar en ObjectOS.',
    primary: { label: 'Abrir el código de las plantillas', href: 'https://github.com/objectstack-ai/templates' },
    secondary: { label: 'Ver el recorrido del producto', href: '/es/product-tour/' },
    metrics: [
      { value: '8 plantillas', label: 'Tareas, contratos, compras, cumplimiento, soporte, contenidos, RR. HH., proyectos' },
      { value: 'Una sola capa', label: 'Objetos, interfaz, flujos, API y herramientas de IA desde la misma definición' },
      { value: 'Revisable', label: 'Los cambios en cada plantilla son diferencias de metadatos' },
    ],
    artifact: {
      eyebrow: 'Anatomía de una plantilla',
      title: 'Toda plantilla debería leerse como un sistema de negocio',
      body:
        'Una plantilla útil es más que pantallas. Pone nombre a los objetos, las autoridades, las transiciones, las aprobaciones, los informes y las herramientas de agente que hacen gobernable el proceso.',
      steps: [
        'Modelo de objetos: registros, relaciones, estados y validaciones.',
        'Modelo de autoridad: quién puede leer, escribir, aprobar, exportar o delegar.',
        'Modelo de flujo: transiciones, plazos de SLA, reglas de escalado y aprobaciones.',
        'Herramientas de agente: las lecturas y acciones seguras que se exponen por MCP o a la IA de la app.',
      ],
    },
    sections: [
      {
        id: 'catalog',
        eyebrow: 'Catálogo',
        title: 'Qué trae el catálogo',
        copy:
          'Ocho puntos de partida, cada uno una app real y completa: instálala desde el Marketplace con un clic, o clónala con la CLI para obtener una base de código TypeScript que ampliar. Apache-2.0: haz un fork sin pedir permiso. Tu agente puede hacer el fork, cambiar los metadatos y abrir un diff para revisión.',
        items: [
          {
            id: 'template-todo',
            title: 'todo',
            body: 'Punto de partida para cualquier herramienta de «cosas por hacer, agrupadas de algún modo».',
            meta: 'Tareas y proyectos',
          },
          {
            id: 'template-contracts',
            title: 'contracts',
            body: 'Punto de partida para aprobaciones y lectura de documentos con IA.',
            meta: 'Gestión de contratos con extracción de cláusulas por IA',
          },
          {
            id: 'template-procurement',
            title: 'procurement',
            body: 'Punto de partida para cadenas de aprobación y recepción.',
            meta: 'Proveedores, pedidos de compra, conciliación a tres bandas',
          },
          {
            id: 'template-compliance',
            title: 'compliance',
            body: 'Punto de partida para recopilar evidencias.',
            meta: 'Controles de SOC 2 / ISO 27001',
          },
          {
            id: 'template-helpdesk',
            title: 'helpdesk',
            body: 'Punto de partida para tickets, SLA y asistencia con IA.',
            meta: 'Atención al cliente con la IA en primera línea',
          },
          {
            id: 'template-content',
            title: 'content',
            body: 'Punto de partida para ciclo de vida y métricas.',
            meta: 'Calendario editorial y ROI por canal',
          },
          {
            id: 'template-hr',
            title: 'hr',
            body: 'Punto de partida para apps centradas en personas.',
            meta: 'Directorio, organigrama, vacaciones',
          },
          {
            id: 'template-project',
            title: 'project',
            body: 'Punto de partida para herramientas de gestión de proyectos.',
            meta: 'Seguimiento de proyectos, tareas e hitos',
          },
        ],
      },
      {
        id: 'why',
        eyebrow: 'Por qué importan las plantillas',
        title: 'Las plantillas reducen el tiempo de creación y el riesgo de revisión',
        copy:
          'El camino más seguro para el software hecho por IA no es un prompt en blanco, sino un modelo de trabajo conocido cuyos objetos y reglas reconoce quien revisa.',
        items: [
          {
            title: 'Los agentes heredan los nombres',
            body: 'Los nombres de objetos, campos, flujos y permisos se mantienen coherentes, lo que facilita los cambios posteriores a personas y modelos.',
          },
          {
            title: 'Quien revisa parte de una base conocida',
            body: 'Una plantilla da a TI y al negocio una referencia conocida con la que comparar, en lugar de un código totalmente nuevo.',
          },
          {
            title: 'El equipo conserva la propiedad',
            body: 'Las plantillas viven como metadatos fuente en tu repositorio y se adaptan sin esperar a la hoja de ruta de un proveedor.',
          },
        ],
      },
    ],
    table: {
      columns: ['Vía', 'Qué haces', 'Qué obtienes'],
      rows: [
        ['Instalar desde el Marketplace', 'Abre el Marketplace, busca la plantilla, haz clic en instalar y recarga', 'La app en tu menú: registros, vistas, flujos y permisos, todo funcionando'],
        ['Hacer un fork como código', 'pnpm dlx @objectstack/cli create my-app --template todo', 'Un paquete pnpm autónomo: archivos *.object.ts, *.view.ts, *.flow.ts que puedes editar, analizar, probar y confirmar'],
        ['Publicar tu fork', 'pnpm build y después os package publish', 'Tu marketplace: los clientes que instalan tu fork reciben tu marca y tus cambios'],
      ],
    },
    checklistTitle: 'Lista de revisión de plantillas',
    checklist: [
      '¿Se entiende el modelo de objetos en cinco minutos?',
      '¿Las acciones de alto riesgo están separadas de las sugerencias?',
      '¿Los permisos por defecto son prudentes?',
      '¿Los eventos de auditoría tienen nombres claros?',
      '¿Funciona con datos de ejemplo antes de tocar producción?',
    ],
    faqs: [
      {
        question: '¿Las plantillas son sistemas de producción?',
        answer:
          'Son puntos de partida. Antes de llevarlas a producción conviene revisar nombres de objetos, permisos, flujos, enrutamiento de modelos, datos de ejemplo, límites de integración y política de auditoría.',
      },
      {
        question: '¿Mi agente puede modificar una plantilla?',
        answer:
          'Sí, para eso está: el agente recibe un formato de destino claro y quien revisa, un diff pequeño de metadatos.',
      },
    ],
  } satisfies MarketingPage;

export default page;
