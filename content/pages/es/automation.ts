import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'automation',
    navLabel: 'Automatización de procesos',
    title: 'Automatización de procesos: flujos, disparadores, tareas y webhooks',
    description:
      'Flujos de varios pasos que se pausan y reanudan, un lienzo visual con más de 16 tipos de nodos, historial con pruebas, tres tipos de disparadores, tareas en segundo plano y webhooks fiables.',
    eyebrow: 'Automatización de procesos',
    heroTitle: 'Procesos que avanzan solos y esperan a las personas cuando hace falta.',
    lead:
      'Piensa en un proceso real: entra un pedido de más de 100.000 $, finanzas debe dar el visto bueno, el ERP necesita el resultado y el responsable quiere saberlo. Eso es una bifurcación, una espera humana, una llamada externa y un aviso: justo la forma para la que están hechos los flujos de ObjectStack. Son duraderos, de varios pasos, y los escribe tu agente como metadatos o los dibuja tu equipo en un lienzo. En ObjectOS, además, el AI Builder de la app prepara el borrador a partir de una petición en lenguaje corriente.',
    primary: { label: 'Leer la documentación de flujos (en inglés)', href: 'https://docs.objectos.ai/docs/build/automation/flows' },
    secondary: { label: 'Ver aprobaciones', href: '/es/approvals/' },
    metrics: [
      { value: '16+', label: 'Nodos tipados en el lienzo: decisión, espera, aprobación, script, subflujo' },
      { value: 'Duradero', label: 'Los flujos esperan a las personas y se reanudan sin perder el estado' },
      { value: 'Bandeja de salida', label: 'Entrega de webhooks con una cola duradera que reintenta' },
    ],
    artifact: {
      eyebrow: 'Un proceso que se puede leer',
      title: 'La política de escalado es el diff.',
      body:
        'Esta es una política completa y en funcionamiento: cuando un caso incumple su SLA, sube la prioridad y se avisa al responsable en su bandeja. Tu agente la escribe en unas pocas líneas legibles, y el mismo flujo se abre como diagrama en el diseñador visual.',
      code: `import { defineFlow } from '@objectstack/spec';

export const EscalateBreachedCases = defineFlow({
  name: 'support_escalate_breached',
  label: 'Escalate SLA Breaches',
  type: 'autolaunched',
  nodes: [
    {
      id: 'start',
      type: 'start',
      label: 'On SLA Breach',
      config: {
        objectName: 'support_case',
        triggerType: 'record-after-update',
        condition: 'sla_breached == true && previous.sla_breached != true',
      },
    },
    {
      id: 'raise',
      type: 'update_record',
      label: 'Raise Priority',
      config: {
        objectName: 'support_case',
        filter: { id: '{record.id}' },
        fields: { priority: 'urgent' },
      },
    },
    {
      id: 'notify',
      type: 'notify',
      label: 'Notify Case Owner',
      config: {
        topic: 'case.sla_breach',
        recipients: ['{record.owner}'],
        channels: ['inbox'],
        severity: 'warning',
        title: 'SLA breached: {record.subject}',
        actionUrl: '/support_case/{record.id}',
      },
    },
    { id: 'end', type: 'end', label: 'End' },
  ],
  edges: [
    { id: 'e1', source: 'start', target: 'raise' },
    { id: 'e2', source: 'raise', target: 'notify' },
    { id: 'e3', source: 'notify', target: 'end' },
  ],
});`,
    },
    sections: [
      {
        id: 'flows',
        eyebrow: 'Construye el proceso',
        title: 'Sigue el pedido de 100.000 $ por el flujo',
        copy:
          'Cada paso es un nodo tipado de la misma definición. Las partes que suelen acabar en código imposible de mantener siguen siendo declarativas y revisables.',
        items: [
          {
            title: 'Bifurcar según condiciones de negocio',
            body: 'Un nodo de decisión dirige el pedido: por debajo de 100.000 $ va directo a preparación; por encima, a aprobación. Las condiciones son expresiones sobre campos reales, no código escondido.',
          },
          {
            title: 'Esperar a finanzas sin perder nada',
            body: 'El nodo de aprobación detiene el flujo. Si el visto bueno tarda dos semanas, el estado sobrevive a cada despliegue y reinicio, y se reanuda exactamente en ese nodo.',
          },
          {
            title: 'Actualizar, avisar, llamar fuera',
            body: 'Con la aprobación, un nodo update_record cambia el estado, un nodo notify avisa al responsable y un nodo http_request envía el pedido al ERP.',
          },
          {
            title: 'Prever el camino que falla',
            body: 'Que el ERP no responda forma parte de la definición: los reintentos y las rutas de error se dibujan en el flujo y se revisan como todo lo demás.',
          },
          {
            title: 'Incluir a las personas en el proceso',
            body: 'Los nodos de pantalla piden datos a mitad del proceso, como un motivo de rechazo o un proveedor alternativo, y el paso pendiente aparece en la lista del responsable.',
          },
        ],
      },
      {
        id: 'designer',
        eyebrow: 'El diseñador de flujos',
        title: 'Se dibuja en un lienzo, se ejecuta desde una cola, se depura con el historial',
        copy:
          'Todo flujo se abre en un diseñador visual en la Console de ObjectStack, de código abierto: la misma definición que escribe tu agente, como un diagrama que tu equipo de operaciones puede hacer suyo.',
        items: [
          {
            title: 'Más de 16 nodos tipados',
            body: 'Arrastra al lienzo nodos de inicio, decisión, espera, aprobación, crear o actualizar registro, http_request, script, bucle, paralelo y subflujo; suéltalos sobre una conexión para insertarlos en medio.',
          },
          {
            title: 'Ramas con nombre',
            body: 'Las conexiones llevan condiciones y etiquetas (aprobar, rechazar, por encima del límite), y la validación señala las rutas rotas con avisos en los que se puede hacer clic antes de ejecutar nada.',
          },
          {
            title: 'Simular antes de publicar',
            body: 'Recorre el flujo paso a paso en el lienzo: se resaltan los nodos y las conexiones visitados, y ves el camino que seguiría un registro sin tocar datos.',
          },
          {
            title: 'Pruebas e historial',
            body: 'Lanza una prueba con entradas tipadas, consulta la tabla de ejecuciones (estado, duración, resultado) y abre cualquiera para ver qué hizo cada paso.',
          },
          {
            title: 'Programación con vista previa',
            body: 'Las expresiones cron muestran las cinco próximas ejecuciones mientras escribes, así «cada último viernes» queda comprobado antes de que la tarea se ejecute.',
          },
        ],
      },
      {
        id: 'run',
        eyebrow: 'Inícialo, prográmalo, conéctalo',
        title: 'Todas las formas en que un proceso empieza y sale al exterior',
        copy:
          'Los disparadores, la programación y la entrega son servicios del runtime: ningún proceso necesita su propia infraestructura.',
        items: [
          {
            title: 'Por cambio de registro',
            body: 'Reacciona a altas, cambios y bajas con condiciones: cuando un descuento supera el 15 %, cuando un caso se reabre, cuando una etapa cambia de manos.',
          },
          {
            title: 'Ejecuciones programadas',
            body: 'Programación por cron o intervalo para lo recurrente: resúmenes nocturnos, avisos de renovación, revisión de SLA.',
          },
          {
            title: 'Por API',
            body: 'Inicia un flujo desde un sistema externo o una llamada de la IA, con las entradas validadas según la definición.',
          },
          {
            title: 'Tareas en segundo plano y colas',
            body: 'El trabajo largo pasa a una cola duradera con reintentos: las peticiones siguen siendo rápidas y el proceso, fiable.',
          },
          {
            title: 'Entrega de webhooks',
            body: 'Las llamadas salientes pasan por una bandeja de salida duradera con reintentos y registro de entrega: las integraciones dejan de perder eventos en silencio.',
          },
        ],
      },
    ],
    table: {
      columns: ['Necesidad del negocio', 'La IA escribe', 'El runtime aporta'],
      rows: [
        ['Los pedidos de más de 100.000 $ esperan a finanzas', 'Un nodo de decisión y un nodo de aprobación', 'Espera duradera, colas, bloqueo, reanudación'],
        ['Escalar cada noche los casos vencidos', 'Un flujo programado con condiciones', 'Ejecución, reintentos e historial'],
        ['Pasar los pedidos aprobados al ERP', 'Un nodo http_request tras la aprobación', 'Bandeja de salida duradera, reintentos, registro de entrega'],
        ['Operaciones ajusta el flujo sin desplegar', 'Nada: el lienzo edita los mismos metadatos', 'El diseñador visual, la validación, la simulación'],
      ],
    },
    checklistTitle: 'Lo que debe confirmar una revisión de automatización',
    checklist: [
      'Cada flujo tiene un responsable y un propósito legible.',
      'Los pasos de aprobación declaran un SLA: a quién se escala y qué ocurre si se incumple.',
      'Las esperas por tiempo van acompañadas de una revisión periódica o una aprobación: un nodo de espera no despierta antes por un plazo.',
      'Las llamadas externas pasan por la bandeja de salida de webhooks, no por peticiones sueltas.',
      'Las rutas de fallo están dibujadas en el flujo, no sobreentendidas.',
      'Los cambios de flujo llegan como diffs con rastro de aprobación.',
    ],
    faqs: [
      {
        question: '¿Qué pasa con los flujos en curso al desplegar o reiniciar?',
        answer:
          'El estado es duradero. Un proceso que espera a una persona o a un temporizador se reanuda justo donde se detuvo: ni los reinicios ni los despliegues pierden o duplican trabajo.',
      },
      {
        question: '¿Qué es de código abierto y qué añade ObjectOS?',
        answer:
          'Los flujos, los tres tipos de disparadores, las colas, la entrega de webhooks y el lienzo con su paleta de nodos, validación, simulación, historial y vista previa de horarios vienen en la Console de ObjectStack, de código abierto (Apache-2.0). ObjectOS añade el AI Builder de la app, que redacta flujos y acciones a partir de una petición en lenguaje corriente y deja cada cambio de metadatos a la espera de aprobación humana, y en Enterprise la gobernanza de la IA: auditoría de acciones, límites de seguridad y alcance de permisos.',
      },
    ],
  } satisfies MarketingPage;

export default page;
