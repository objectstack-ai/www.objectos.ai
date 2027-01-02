import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.es;

const page = {
    slug: 'connect-existing-systems',
    navLabel: 'Conectar sistemas existentes',
    title: 'Conectar sistemas existentes: federar, copiar o escribir con acciones',
    description:
      'Tres formas de trabajar con un sistema que ya usas: federarlo y leerlo en vivo, copiarlo en un sentido a un objeto de solo lectura o cambiarlo mediante una acción declarada. Cómo elegir.',
    eyebrow: 'Conectar sistemas existentes',
    heroTitle: 'Conserva el sistema que funciona. Léelo en vivo, cópialo o actúa sobre él.',
    lead:
      'La mayor parte del negocio ya vive en una base de datos, un ERP o un sistema de tickets que nadie va a reescribir. Hay tres formas de ponerlo bajo una sola definición: federarlo, y las filas se quedan donde están y cada lectura es en vivo; copiarlo, y una tarea trae las filas en un sentido a un objeto corriente que los miembros leen pero no editan; o cambiarlo con una acción declarada, y la escritura va al origen y la siguiente extracción la trae de vuelta. Esta página explica cómo elegir, para quien decide y para el agente que escribe la conexión.',
    primary: { label: 'Empieza con tu agente', href: '/es/agent-developer/' },
    secondary: { label: 'Leer «Pulling a mapping» (en inglés)', href: 'https://objectstack.ai/docs/automation/jobs#pulling-a-mapping' },
    metrics: [
      { value: '3 vías', label: 'Federar y leer en vivo, copiar en un sentido o cambiar el origen con una acción declarada' },
      { value: '403', label: 'Lo que recibe cualquier edición, creación o borrado de una fila copiada por la API de datos: solo la extracción escribe' },
      { value: '1 registro', label: 'por extracción, en sys_sync_run: filas leídas, creadas, actualizadas y rechazadas, y la posición alcanzada' },
    ],
    artifact: {
      eyebrow: 'La conexión completa',
      title: 'Una correspondencia dice qué va dónde. Una tarea dice cuándo.',
      body:
        'Esta es la parte de copia, tal como se ejecutó en un proyecto generado con la versión actual: una tabla federada de una base SQLite existente, copiada cada 20 segundos a un objeto local marcado como synced. La primera ejecución copió 25 filas; tras cambiar una fila y añadir otra en el origen, la siguiente leyó 4 filas desde la última posición confirmada, actualizó 3 y creó 1. La clave de origen se asigna a id, y la marca de avance es un campo que solo crece.',
      code: `// La copia: un objeto normal, de solo lectura para los miembros.
export const OrderCopy = ObjectSchema.create({
  name: 'app_order_copy',
  managedBy: 'synced',
  sharingModel: 'public_read',  // una fila copiada no tiene dueño
  fields: { order_no: Field.text(), status: Field.text(), /* … */ },
});

// Qué va dónde: desde el objeto federado, por ventanas.
export const OrdersPull = defineMapping({
  name: 'orders_pull',
  targetObject: 'app_order_copy',
  mode: 'upsert',
  upsertKey: ['order_no'],
  fieldMapping: [{ source: 'id', target: 'order_no' }, /* … */],
  datasourceSource: {
    object: 'app_legacy_order',  // external.columnMap: { order_no: 'id' }
    watermark: { field: 'updated_at', start: '2020-01-01T00:00:00.000Z' },
  },
});

// Cuándo: cada ejecución sigue desde la última posición confirmada.
export const OrdersPullJob = defineJob({
  name: 'orders_pull_job',
  schedule: { type: 'interval', intervalMs: 20000 },
  pull: { mapping: 'orders_pull' },
});`,
    },
    sections: [
      {
        id: 'three-ways',
        eyebrow: 'Las tres vías',
        title: 'En vivo, copiado o con una acción',
        copy:
          'La pregunta no es qué conector comprar, sino si una copia sería un error. Federa cuando lo sería: se calcula al pedirlo, no puede guardarse o cambia más rápido de lo que una sincronización seguiría. Copia cuando solo es cómodo: informes, uniones con tus propios objetos, preguntas sobre los datos, un origen lento o frágil. Usa una acción cuando algo deba cambiar en el sistema de origen.',
        items: [
          {
            title: 'Federación',
            body: 'La base de origen o el servicio OData se declara como fuente externa y sus tablas se vinculan como objetos. Los datos se quedan en el origen y cada lectura se le envía en vivo. De solo lectura por defecto.',
            meta: 'Los datos se quedan',
          },
          {
            title: 'Copia en un sentido',
            body: 'Una tarea trae el origen de una correspondencia (un conector REST u OpenAPI, o un objeto federado) a un objeto corriente marcado managedBy: \'synced\'. Los miembros lo leen como cualquier otro y no pueden editarlo. Cada ejecución deja un registro.',
            meta: 'Los datos se copian',
          },
          {
            title: 'Escribir de vuelta con una acción',
            body: 'Una acción declarada llama al sistema de origen mediante un conector, con la credencial del propio conector. La copia local no se edita; la siguiente extracción trae el cambio. No hay sincronización bidireccional.',
            meta: 'Cambia el origen',
          },
          {
            title: 'Modernizar lo heredado, un ámbito cada vez',
            body: 'La guía sobre cómo conservar el sistema de referencia mientras crecen a su alrededor nuevos procesos, pantallas y agentes.',
            meta: 'Ver guía',
            href: '/es/legacy-system-modernization/',
          },
        ],
      },
      {
        id: 'federation',
        eyebrow: 'Federación',
        title: 'Deja las filas donde están y léelas en vivo',
        copy:
          'La federación lee una base de datos madura que no pertenece a la plataforma con el mismo motor de consultas, la misma API REST y los mismos controles de permisos que un objeto propio. ObjectStack nunca ejecuta DDL en ella.',
        items: [
          {
            title: 'Qué alcanza',
            body: 'Postgres, MySQL y SQLite con el controlador SQL integrado; Oracle y SQL Server solo para federación; y servicios OData v4 y v2, como SAP S/4HANA y Dynamics 365, con el controlador OData incluido.',
          },
          {
            title: 'De solo lectura por defecto',
            body: 'Escribir exige dos activaciones: allowWrites en la fuente y writable en el objeto. Si falta una, toda inserción, actualización o eliminación se rechaza con 403 EXTERNAL_WRITE_FORBIDDEN.',
          },
          {
            title: 'Informes sobre la tabla remota',
            body: 'Los paneles e informes sobre un objeto federado agregan sobre la tabla y las columnas remotas correctas, resueltas por el propio controlador.',
          },
          {
            title: 'Límites por diseño',
            body: 'Sin uniones entre fuentes. Con un controlador de plugin, incluido OData, una lectura con más filas que el tope (1.000 por defecto, 10.000 como máximo) se rechaza en lugar de responderse a medias, igual que una lectura limitada por el acceso a un registro padre. Una caída responde 503, nunca una lista vacía.',
          },
          {
            title: 'Leer en vivo la base existente, solo lectura',
            body: 'Paso a paso: conectar la base que ya usas como fuente de solo lectura. Las lecturas van en vivo y las escrituras se rechazan hasta abrir dos interruptores.',
            meta: 'Leer más',
            href: '/es/blog/ai-business-layer-over-an-existing-database/',
          },
        ],
      },
      {
        id: 'sync-in',
        eyebrow: 'Copia en un sentido',
        title: 'Copiar las filas a un objeto que los miembros leen pero no editan',
        copy:
          'La copia se declara en el destino. Una correspondencia en modo upsert dice de dónde vienen las filas y cómo casa una fila traída con una guardada; una tarea cuyo pull nombra esa correspondencia dice cuándo. Una vez copiadas, son un objeto corriente: valen todas las consultas, informes y reglas de permisos, y leer no toca el origen.',
        items: [
          {
            title: 'Dos tipos de origen',
            body: 'Un connectorSource lee un conector REST u OpenAPI, una respuesta por ejecución. Un datasourceSource lee un objeto federado por tramos según su campo de avance, y cada ejecución sigue desde la última posición confirmada.',
          },
          {
            title: 'Solo la extracción escribe',
            body: 'Un objeto copiado no ofrece crear, importar, editar ni borrar. Editar, crear o borrar por la API de datos se rechaza con 403, también a un administrador, y userActions no puede abrir la escritura. La exportación a CSV sigue disponible.',
          },
          {
            title: 'Registro de cada ejecución',
            body: 'Cada extracción deja una fila en sys_sync_run: la correspondencia, la ejecución que la lanzó, las filas leídas, creadas, actualizadas y rechazadas, desde dónde leyó, la posición confirmada y cómo terminó. Se guardan 30 días, salvo la que conserva la posición de cada correspondencia.',
          },
          {
            title: 'Los permisos empiezan de cero',
            body: 'Los permisos del origen no viajan con sus filas. Una fila copiada no tiene propietario, así que defines aquí el modelo de uso compartido y los permisos; os validate recomienda public_read, o private con una regla que conceda la lectura.',
          },
          {
            title: 'Leer en vivo o copiar: qué elegir',
            body: 'Si los datos deben estar al segundo, léelos en vivo; si personas, informes e IA deben cruzarlos, cópialos con un solo escritor por fila.',
            meta: 'Leer más',
            href: '/es/blog/should-you-federate-external-data-or-copy-it-in/',
          },
        ],
      },
      {
        id: 'write-back',
        eyebrow: 'Escribir de vuelta',
        title: 'Cambia el origen con una acción declarada; la siguiente extracción lo trae de vuelta',
        copy:
          'Los datos de origen se cambian en el origen. La acción que lo hace son metadatos declarados: en el código, una persona la ve como un diff; en ObjectOS Cloud, un cambio en una app activa que ya tiene registros espera como borrador a que una persona lo publique. Pasa por la misma puerta que cualquier acción y llama al origen con la credencial del conector; el agente nunca recibe una cuenta de base de datos.',
        items: [
          {
            title: 'Una acción declarada llama al origen',
            body: 'Una acción de tipo flow inicia un flujo cuyo nodo connector_action envía el cambio al origen. Medido: la acción envió PATCH /tickets/T-2 y la fila local seguía en open.',
          },
          {
            title: 'La siguiente extracción concilia',
            body: 'En la siguiente extracción programada, la tarea volvió a leer el origen y la fila local pasó a closed. La copia solo cambia cuando la escribe la extracción, así que el origen sigue siendo el sistema de referencia.',
          },
          {
            title: 'Sin sincronización bidireccional',
            body: 'Sin escritura automática de vuelta, sin fusión de conflictos y sin capa de ediciones sobre la copia. Una edición rechazada se lo dice al usuario: cambia el origen con una acción declarada.',
          },
          {
            title: 'Un escritor por fila, una acción de vuelta',
            body: 'El ciclo medido: solo la extracción programada escribe la copia, y un cambio va al origen por una única acción declarada.',
            meta: 'Leer más',
            href: '/es/blog/should-you-federate-external-data-or-copy-it-in/',
          },
          {
            title: 'Cuando el sistema antiguo solo tiene una API',
            body: 'Sin acceso a la base: declara la API del proveedor desde su archivo OpenAPI, copia las lecturas de forma programada y envía las escrituras por una acción cuyo proceso lleva el permiso. El proveedor ve una clave compartida, así que quién actuó queda registrado en tu lado.',
            meta: 'Leer más',
            href: '/es/blog/connect-an-old-system-that-only-has-an-api/',
          },
        ],
      },
      {
        id: 'in-development',
        status: 'in-development',
        eyebrow: 'En desarrollo y previsto',
        title: 'No está en la versión actual',
        copy:
          'En construcción sobre el mismo núcleo, salvo los dos elementos de Enterprise, que están previstos. Las descripciones salen del registro público de diseño ADR-0153, y los dos elementos de Enterprise, del reparto por ediciones de objectstack#31763.',
        items: [
          {
            title: 'Marcar lo borrado en el origen',
            body: 'Una fila que ya no existe en el origen se marca como «borrada en el origen», y la marca desaparece si vuelve; una extracción nunca borra físicamente. Las claves deletePolicy y deletedField se pueden declarar, pero aún no cambian nada.',
            meta: 'En desarrollo',
          },
          {
            title: 'Procedencia en cada fila',
            body: 'Columnas de la plataforma en cada fila copiada: la correspondencia que la escribió, su clave en el origen, cuándo se escribió por última vez y en qué ejecución. El prefijo _sync_ ya está reservado para ellas.',
            meta: 'En desarrollo',
          },
          {
            title: 'Paginación en las extracciones por conector',
            body: 'Una convención de paginación declarada (page, cursor u offset) para que la extracción lea todas las páginas y no una sola respuesta.',
            meta: 'En desarrollo',
          },
          {
            title: 'El asistente de copia en Studio',
            body: 'Crear el objeto, la correspondencia y la tarea desde la página de la fuente, con modelo de uso compartido, frecuencia e historial; hoy la tarea se declara en código.',
            meta: 'En desarrollo',
          },
          {
            title: 'Controladores para almacenes de datos',
            body: 'Snowflake y BigQuery como paquetes de controlador, para que una tabla del almacén sea origen de extracción en su propio dialecto.',
            meta: 'En desarrollo',
          },
          {
            title: 'La guía de copia',
            body: 'Una guía y skills de agente que enseñan la regla de las tres vías, cómo escribir de vuelta y la forma de correspondencias y tareas.',
            meta: 'En desarrollo',
          },
          {
            title: 'Linaje por registro',
            body: 'De dónde vino cada registro y qué alimentó, uno por uno.',
            meta: 'Previsto · Enterprise',
          },
          {
            title: 'Control de acceso por etiquetas',
            body: 'El acceso lo deciden las etiquetas de los datos, con restricción de finalidad sobre su uso.',
            meta: 'Previsto · Enterprise',
          },
        ],
      },
    ],
    table: {
      eyebrow: 'Tabla de decisión',
      title: 'Federar o copiar, pregunta a pregunta',
      columns: ['La pregunta', 'Federación', 'Copia en un sentido'],
      rows: [
        ['¿En vivo o copiado?', 'En vivo: cada lectura va al sistema de origen', 'Copiado según el horario de la tarea; cada ejecución sigue desde la última posición confirmada'],
        ['Uniones e informes', 'Los informes agregan sobre la tabla remota; sin uniones entre fuentes', 'Las filas están en la base de la plataforma, así que filtros, totales e informes se ejecutan en local'],
        ['Lecturas grandes', 'Con un controlador de plugin, incluido OData, se rechaza una lectura por encima del tope (1.000 filas por defecto, 10.000 como máximo)', 'Una fuente SQL integrada se lee por tramos, sin tope de filas'],
        ['Preguntas de un agente', 'Cada pregunta es una consulta en vivo, a la velocidad del origen y dentro del tope', 'Las preguntas consultan la copia local; el origen no se toca'],
        ['Permisos', 'Se definen en el objeto de ObjectStack, como en cualquier otro', 'Se configuran aquí desde cero: los del origen no viajan con las filas'],
        ['Escritura de vuelta', 'Desactivada por defecto; se activa en dos sitios, la fuente y el objeto', 'La copia no se edita; una acción declarada cambia el origen y la siguiente extracción lo trae'],
        ['Cuando el origen está caído', 'Las lecturas responden 503, nunca una lista vacía', 'La copia sigue disponible; la siguiente ejecución se pone al día'],
      ],
    },
    checklistTitle: 'Antes de que un agente escriba la conexión, decide',
    checklist: [
      'Si una copia sería un error: calculado, no almacenable o en tiempo real significa federar.',
      'Quién puede leer la copia: define su modelo de uso compartido y sus permisos, porque del origen no llega nada.',
      'Qué columna del origen se asigna a id y qué campo de avance solo crece.',
      'Qué acciones pueden cambiar el origen y quién puede ejecutarlas.',
      'Qué despliegue ejecuta la tarea, con el trabajo programado de los paquetes activado.',
    ],
    faqs: [
      {
        question: '¿Es sincronización bidireccional?',
        answer:
          'No. La copia va en un solo sentido: solo la extracción escribe un objeto copiado. Un cambio en el origen pasa por una acción declarada que llama a ese sistema, y la siguiente extracción lo trae. No hay fusión de conflictos ni capa de ediciones.',
      },
      {
        question: '¿Los permisos del origen vienen con las filas?',
        answer:
          'No. Los permisos de un objeto copiado se configuran aquí desde cero. Sus filas no tienen propietario, así que un modelo basado en el propietario las ocultaría a todos: usa public_read, o private con una regla que conceda la lectura, y da acceso al objeto a los roles que deban verlo.',
      },
      {
        question: '¿Se puede corregir un valor erróneo en la copia?',
        answer:
          'No por la API de datos: editar, crear o borrar una fila copiada se rechaza con 403 PERMISSION_DENIED, también a un administrador, y el mensaje indica que se cambie el origen con una acción declarada. Una edición local se conservaría o se sobrescribiría sin que nadie lo notara; por eso se rechaza.',
      },
      {
        question: '¿ObjectStack transforma o une los datos antes de guardarlos?',
        answer:
          'No. Aquí no se construyen pipelines ni transformaciones: unir, limpiar y agregar entre fuentes es tarea del almacén de datos o del proveedor de ETL, que son socios, y ObjectStack copia el resultado. La transformación por campo de una correspondencia convierte un valor cada vez y no se convierte en un pipeline.',
      },
      {
        question: '¿Qué necesita una tarea de extracción para ejecutarse?',
        answer:
          'Una correspondencia con un origen, en modo upsert y con upsertKey, hacia un objeto declarado managedBy: \'synced\', y una tarea declarada en código cuyo pull la nombre. os validate rechaza un pull que nombre una correspondencia inexistente o sin origen. Las tareas de los paquetes solo se ejecutan con OS_AUTOMATION_SCHEDULED_WORK_ENABLED=true; está desactivado por defecto.',
      },
      {
        question: '¿Dónde entra ObjectOS?',
        answer: `La federación, la copia y las acciones por conector forman parte del runtime de código abierto ObjectStack, Apache-2.0. ${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
