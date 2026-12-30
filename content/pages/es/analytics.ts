import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'analytics',
    navLabel: 'Analítica e informes',
    title: 'Analítica e informes: paneles e informes sobre objetos gobernados',
    description:
      'Agregaciones, series temporales, embudos y paneles sobre los mismos objetos de la app, con un diseñador de paneles y otro de informes, siempre según los permisos.',
    eyebrow: 'Analítica e informes',
    heroTitle: 'Respuestas del propio sistema, no de una segunda plataforma de datos.',
    lead:
      'Finanzas quiere el MRR por plan, mes a mes. Operaciones quiere un panel de SLA. Lo habitual es exportar a una herramienta de BI, donde los permisos, las definiciones y la actualidad se desvían sin que nadie lo note. El runtime de ObjectStack responde a las mismas preguntas sobre los propios objetos gobernados: se definen una vez como dataset, se muestran en paneles y se montan en un diseñador. En ObjectOS, el asistente de preguntas responde además en el chat, con los mismos permisos.',
    primary: { label: 'Leer la documentación de paneles (en inglés)', href: 'https://docs.objectos.ai/docs/build/interface/dashboards' },
    secondary: { label: 'Ver el modelado de datos', href: '/es/data-modeling/' },
    metrics: [
      { value: '3', label: 'Estrategias de consulta: SQL nativo, ObjectQL, en memoria' },
      { value: 'Mismas reglas', label: 'Los permisos de fila y campo se aplican a cada informe' },
      { value: 'Sin ETL', label: 'Los informes leen objetos vivos, no copias exportadas' },
    ],
    artifact: {
      eyebrow: 'Métricas como metadatos',
      title: 'Define la medida una vez. Úsala en todas partes.',
      body:
        'Un dataset pone nombre a las medidas y dimensiones que importan. Los paneles, los informes y las preguntas a la IA usan la misma definición, así que «ingresos recurrentes mensuales» significa una sola cosa.',
      code: `import { defineDataset, defineReport } from '@objectstack/spec/ui';

export const RevenueDataset = defineDataset({
  name: 'billing_revenue',
  label: 'Revenue',
  object: 'billing_subscription',
  dimensions: [
    { name: 'plan', label: 'Plan', field: 'plan', type: 'string' },
    { name: 'month', label: 'Month', field: 'renews_at', type: 'date', dateGranularity: 'month' },
  ],
  measures: [
    { name: 'mrr', label: 'MRR', aggregate: 'sum', field: 'mrr', format: '0.0' },
    { name: 'active_subs', label: 'Active Subscriptions', aggregate: 'count' },
  ],
});

export const MrrByPlan = defineReport({
  name: 'billing_mrr_by_plan',
  label: 'MRR by Plan',
  type: 'summary',
  drilldown: true,
  dataset: 'billing_revenue',
  rows: ['plan'],
  values: ['mrr'],
});`,
    },
    sections: [
      {
        id: 'primitives',
        eyebrow: 'Piezas para informes',
        title: 'Responde a finanzas y sigue adelante',
        copy:
          'El servicio de analítica lleva cada pregunta a la estrategia adecuada: en SQL cuando se puede, en el runtime cuando hace falta.',
        items: [
          {
            title: 'Agregaciones y agrupación',
            body: '«MRR por plan» es la suma del dataset por una dimensión. Las sumas, recuentos, medias y desgloses recorren las relaciones con el motor de consultas.',
          },
          {
            title: 'Series temporales',
            body: 'Las renovaciones por mes, el volumen de tickets por semana: agrupación por día, semana o mes sobre cualquier fecha, con la zona horaria correcta.',
          },
          {
            title: 'Embudos',
            body: 'De prueba a pago, de solicitud a aprobado y a completado: conversión de etapa a etapa sobre campos de estado y procesos.',
          },
          {
            title: 'Paneles',
            body: 'El gráfico de MRR, el contador de suscripciones activas y la tabla de bajas forman un panel compartido, junto a los registros que resumen.',
          },
          {
            title: 'Datasets semánticos',
            body: 'Con medidas y dimensiones con nombre, todos los equipos y todas las respuestas de la IA calculan los mismos números.',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: 'Los diseñadores de paneles e informes',
        title: 'Se montan con clics y se guardan como metadatos',
        copy:
          'Los paneles y los informes se abren en los diseñadores de la Console de ObjectStack, de código abierto. Lo que montas con clics se guarda como las mismas definiciones revisables que escribe un agente.',
        items: [
          {
            title: 'El diseñador de paneles',
            body: 'Haz clic en un widget y se abren su título, tipo de gráfico y origen de datos. Añade otros de entre más de diez tipos: los gráficos muestran datos reales mientras diseñas.',
          },
          {
            title: 'El diseñador de informes',
            body: 'Diseño por bandas: cabecera, detalle, pies de grupo y de página. Coloca textos, campos, gráficos y tablas, y cambia a la vista previa para comprobar el resultado.',
          },
          {
            title: 'Llegar hasta los registros',
            body: 'En los informes con desglose activado, un clic en la cifra de MRR lleva a las suscripciones exactas que hay detrás, con los permisos aplicados en todo el recorrido.',
          },
          {
            title: 'Un dataset los alimenta a todos',
            body: 'El diseñador enlaza los widgets con datasets, no con tablas en bruto: el panel, el informe y la respuesta de la IA comparten la misma definición de «ingresos».',
          },
        ],
      },
      {
        id: 'governed',
        eyebrow: 'Gobernado desde el diseño',
        title: 'El informe respeta la misma autoridad que la app',
        copy:
          'Como la analítica se ejecuta dentro del runtime, los permisos no son un añadido: son el propio camino de ejecución.',
        items: [
          {
            title: 'Resultados según permisos',
            body: 'El panel de una gerencia regional suma solo las filas de su región; los campos ocultos no se filtran a ningún gráfico ni exportación.',
          },
          {
            title: 'Las mismas reglas para la IA y las personas',
            body: 'La IA responde con los mismos permisos que cualquier panel: una respuesta en el chat nunca muestra más que la pantalla.',
          },
          {
            title: 'Sin desfases por exportación',
            body: 'Los informes leen objetos vivos, no copias viejas: la cifra de la reunión es la cifra del sistema.',
          },
        ],
      },
    ],
    table: {
      columns: ['Necesidad del negocio', 'La IA escribe', 'El runtime aporta'],
      rows: [
        ['MRR por plan y mes', 'Un dataset con medidas y dimensiones', 'Consultas compiladas, gráficos y caché'],
        ['Una nueva tarjeta de KPI en el panel de operaciones', 'Nada: se monta con clics en el diseñador', 'Ajustes del widget, datos reales, guardado como metadatos'],
        ['Conversión de oportunidades por etapa', 'Un informe resumen sobre el campo de etapa', 'Cálculo de etapa a etapa y tendencias'],
        ['Preguntar a la IA «¿cómo cerró el tercer trimestre?»', 'Nada nuevo: basta con el dataset', 'Las mismas cifras gobernadas, en el chat'],
      ],
    },
    checklistTitle: 'Lo que debe confirmar una revisión de analítica',
    checklist: [
      'Las medidas clave se definen una vez, en datasets, no en cada gráfico.',
      'Los paneles heredan los permisos de fila y campo.',
      'Las series temporales usan zonas horarias y calendarios coherentes.',
      'Las respuestas de la IA parten de las mismas definiciones que los informes.',
      'Ningún proceso exporta datos a una copia menos controlada.',
    ],
    faqs: [
      {
        question: '¿Sustituye a nuestra herramienta de BI?',
        answer:
          'Para los informes operativos sobre objetos de negocio no necesitas otra plataforma: paneles, embudos y series temporales funcionan dentro. Con un almacén de datos entre sistemas, ObjectOS convive: la federación y las API facilitan consumir los objetos.',
      },
      {
        question: '¿Qué es de código abierto y qué añade ObjectOS?',
        answer:
          'Las agregaciones, series temporales, embudos, datasets semánticos, el desglose y los diseñadores de paneles e informes forman parte del runtime de ObjectStack, de código abierto (Apache-2.0), con los mismos permisos que el resto de la plataforma. ObjectOS añade el asistente para preguntar a tus datos: responde en el chat a partir de los mismos datasets, dentro de los permisos de quien pregunta, con auditoría y límites de seguridad en Enterprise. En el runtime abierto haces las mismas preguntas con cualquier cliente MCP y tu propio modelo.',
      },
    ],
  } satisfies MarketingPage;

export default page;
