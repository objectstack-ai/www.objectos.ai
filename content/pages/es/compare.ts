import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.es;

const page = {
    slug: 'compare',
    navLabel: 'Comparativa',
    title: 'Cómo se compara ObjectStack, y cuándo no usarlo',
    description:
      'ObjectStack junto a ontologías de conocimiento, capas semánticas, ontologías operativas, plataformas de metadatos y generación de código con IA: en qué destaca cada una, la diferencia clave y qué no encaja hoy.',
    eyebrow: 'Comparativa',
    heroTitle: 'Cinco cosas con las que se compara. No es ninguna de ellas.',
    lead:
      `En 2026 la palabra ontología abarca cosas distintas, y los productos que la usan resuelven problemas distintos. Esta página pone ObjectStack junto a las cinco con las que más se compara: tres que usan la palabra y dos que responden a la misma pregunta sin ella. Después dice dónde es más fuerte cada una y dónde ObjectStack no encaja hoy. Lo que sí es: ${p.t2}`,
    primary: { label: 'Reservar demo', href: '/es/contact/' },
    secondary: { label: 'Empieza con tu agente', href: '/es/agent-developer/' },
    metrics: [
      { value: '5 tipos', label: 'con los que se compara: tres usan la palabra ontología y dos responden a lo mismo sin ella' },
      { value: '4 casos', label: 'en los que otra categoría es más fuerte: grandes datos existentes, razonamiento, trabajo algorítmico, madurez del ecosistema' },
      { value: '5 cargas de trabajo', label: 'que hoy no encajan, desde el ERP central de una gran empresa hasta lo que exige una plataforma certificada' },
    ],
    artifact: {
      eyebrow: 'Buen encaje',
      title: 'Dónde encaja hoy',
      body:
        'ObjectStack es para aplicaciones de negocio cuya definición quieres poseer, que la IA escribe y los agentes operan. Hoy encajan cinco tipos de trabajo. Lo que no encaja viene después de la comparación, y las cinco preguntas previas están al final.',
      steps: [
        'Aplicaciones de negocio nuevas: CRM, tickets, aprobaciones, operaciones y herramientas internas. Son sobre todo objetos, relaciones, acciones, permisos y flujos, justo lo que declara la ontología.',
        'Equipos pequeños en los que una o pocas personas pueden definir el negocio. El agente escribe, pero alguien debe saber qué tiene que decir. Cuantos menos deban ponerse de acuerdo, más rápido va.',
        'Proveedores de software con muchas apps verticales. Cada vertical es una definición sobre el mismo runtime; cambia la definición, no la base.',
        'La larga cola de apps departamentales en torno al ERP: alta de proveedores, inspecciones, solicitudes internas. Cada una pasa a ser una definición tipada en un repositorio en vez de un archivo que circula por correo.',
        'Back offices pensados para que los operen agentes desde el primer día. Cada despliegue es un servidor MCP por defecto: los objetos y las acciones expuestas son herramientas, y los permisos deciden qué puede llamar un agente.',
      ],
    },
    sections: [
      {
        id: 'categories',
        eyebrow: 'Cinco categorías',
        title: 'Qué es, en qué destaca, la única diferencia',
        copy:
          'Cada entrada valora la categoría en conjunto; los productos concretos varían. La diferencia que se nombra es la que decide si responde a tu pregunta.',
        items: [
          {
            title: 'Ontologías de conocimiento',
            body: 'RDF y OWL, los estándares del W3C para describir un dominio con enunciados, clases, propiedades y axiomas, y las herramientas basadas en ellos, como el editor Protégé; un razonador infiere hechos que nadie guardó y comprueba la coherencia. Destacan en vocabularios compartidos entre organizaciones, integración de datos que no se diseñaron para encajar y respuestas por inferencia. La diferencia: una ontología de conocimiento describe un dominio; nada la ejecuta como aplicación. La de ObjectStack no tiene axiomas ni razonador: se valida y se ejecuta.',
            meta: 'Usa la palabra',
          },
          {
            title: 'Capas semánticas y de contexto sobre datos existentes',
            body: 'Una capa que hace comprensibles para agentes y analistas los datos que viven en otra parte: nombres de negocio, métricas, relaciones y contexto sobre almacenes, lakehouses y bases operativas. A finales de 2026 incluye el elemento de ontología de Microsoft Fabric IQ (en versión preliminar), Databricks Genie con las vistas de métricas de Unity Catalog, las vistas semánticas de Snowflake, AWS Context y Google Cloud Knowledge Catalog; en código abierto, capas semánticas de métricas y grafos de memoria para agentes. Destaca al dar un significado coherente a un gran patrimonio de datos sin moverlo; es sobre todo de lectura, y algunas añaden reglas y acciones. La diferencia: el sistema de referencia se queda donde estaba. La ontología de ObjectStack es el sistema: la base de datos, la API, la interfaz y las herramientas de agente se derivan de ella.',
            meta: 'Usa la palabra',
          },
          {
            title: 'Ontologías operativas sobre sistemas existentes',
            body: 'Objetos, enlaces, acciones y permisos definidos sobre datos integrados de otros sistemas, con escritura de vuelta. La referencia es Palantir Ontology: un tipo de acción agrupa las ediciones con su validación y sus efectos, y la escritura de vuelta las mantiene sincronizadas con los datos de origen. Destaca como un único modelo gobernado sobre muchos sistemas grandes que siguen donde están. La diferencia: sigue siendo una capa sobre sistemas ajenos y, en el caso de Palantir, una plataforma propietaria. ObjectStack deriva el esquema, la API, la interfaz y las herramientas MCP de la definición, y es Apache-2.0.',
            meta: 'Usa la palabra',
          },
          {
            title: 'Plataformas de aplicaciones basadas en metadatos',
            body: 'Plataformas en las que los metadatos generan tablas, API e interfaz: los parientes más cercanos. Los metadatos de Salesforce son el antepasado; entre los primos de código abierto están Frappe Framework con ERPNext, Odoo, NocoBase, Payload y Twenty, y varios ya ofrecen servidores MCP. Destacan en crear rápido aplicaciones de negocio sobre un runtime probado, con apps, módulos e integraciones de partida. La diferencia: dónde vive la definición y para quién está escrita. En la mayoría, los metadatos son configuración guardada en la base de datos de la plataforma y editada desde su interfaz; cuando son código, es código del framework. La definición de ObjectStack es TypeScript tipado y declarativo en tu repositorio: versionado, revisado como diff, comprobado por os validate antes de ejecutarse y pensado para que lo escriba una IA.',
            meta: 'Misma pregunta',
          },
          {
            title: 'Generación de código con IA',
            body: 'Un agente escribe a partir de un prompt una base de código convencional: esquema, controladores, componentes y el pegamento entre ellos. En qué destaca: no hay techo impuesto por un runtime; todo lo que el código puede hacer, puede producirlo. La diferencia: el resultado sigue siendo código. Crece, sus capas se separan y, a partir de cierto tamaño, ningún agente lo abarca entero. Las pruebas y los tipos comparan el código consigo mismo; nada lo compara con una definición del negocio, porque no existe. ObjectStack conserva la definición y lleva el código al runtime, y una definición errónea se rechaza al escribirla, no cuando falla en producción.',
            meta: 'Misma pregunta',
          },
        ],
      },
      {
        id: 'stronger',
        eyebrow: 'Dónde son más fuertes las demás',
        title: 'Cuatro casos para elegir otra cosa',
        copy:
          'Una comparación que solo enumera victorias es un anuncio. En estos cuatro casos, otra categoría parte con ventaja.',
        items: [
          {
            title: 'Datos existentes y sistemas heredados',
            body: 'Capas semánticas y de contexto, ontologías operativas. Si los datos ya están en un almacén, un lakehouse y una docena de sistemas, empiezan donde estás. La federación de ObjectStack es reciente y de solo lectura por defecto; no sirve para poner un modelo único sobre todo un patrimonio existente.',
          },
          {
            title: 'Razonar sobre datos heterogéneos',
            body: 'Ontologías de conocimiento. Inferir hechos no guardados, clasificar por axiomas, comprobar coherencia, alinear vocabularios: eso lo hace un razonador, y ObjectStack no tiene.',
          },
          {
            title: 'Trabajo algorítmico e interfaces poco habituales',
            body: 'Código. Un optimizador, una simulación, un editor gráfico, un juego: escribe código. ObjectStack puede envolver un algoritmo como acción, pero su interfaz se genera desde metadatos; si no se parece a una app de negocio, es más fácil hacerla directamente.',
          },
          {
            title: 'Madurez del ecosistema e integraciones',
            body: 'Las plataformas de metadatos. Salesforce, Odoo y ERPNext aportan años en producción, aplicaciones hechas, tiendas de apps y socios de implantación. ObjectStack es más joven: cuenta con construir más por tu cuenta.',
          },
        ],
      },
      {
        id: 'not-a-fit',
        eyebrow: 'Cuándo no usarlo',
        title: 'Hoy no encaja',
        copy:
          'ObjectStack es software de código abierto que despliegas y operas para aplicaciones de negocio cuya definición quieres poseer. Estas cinco cargas de trabajo quedan fuera hoy; la respuesta honesta es construir alrededor o elegir otra cosa.',
        items: [
          {
            title: 'Sustituir el ERP central o el sistema financiero de una gran empresa',
            body: 'El libro mayor, la consolidación, los impuestos y las nóminas arrastran normas y casos especiales que los sistemas comerciales ya resuelven. Construye alrededor de ese núcleo, no en su lugar.',
          },
          {
            title: 'Trabajos cuyo valor es integrar muchos sistemas existentes',
            body: 'ObjectStack puede federar una base de datos externa, pero es reciente y de solo lectura por defecto; escribir exige activarlo tanto en la fuente como en el objeto. Si la tarea es sobre todo hacer legibles los sistemas para los agentes, encaja mejor una capa por encima.',
          },
          {
            title: 'Analítica sobre lagos de datos',
            body: 'La analítica define métricas sobre los objetos de la propia app para sus informes y paneles. No está hecha para consultar un lago de datos.',
          },
          {
            title: 'Ámbitos muy algorítmicos, como precios o planificación',
            body: 'Salvo que el algoritmo se envuelva como acción. La ontología declara qué se puede hacer; no expresa un optimizador. Escríbelo como código detrás de una acción y se le aplicarán permisos, auditoría y acceso de agentes como a cualquier otra.',
          },
          {
            title: 'Cargas de trabajo que exigen una plataforma certificada',
            body: 'ObjectStack no tiene certificación de cumplimiento propia. Si algo debe funcionar en una plataforma certificada, certificar tu despliegue corre de tu cuenta.',
          },
        ],
      },
      {
        id: 'in-depth',
        eyebrow: 'En detalle',
        title: 'Las comparaciones, producto a producto',
        copy:
          'Arriba, por categoría; aquí, por producto. Cada artículo expone primero los puntos fuertes del otro y luego lo único que hay que comparar. La etiqueta es la categoría en esta página.',
        items: [
          {
            title: 'Ontología, capa semántica y grafo de conocimiento',
            body: 'Una capa semántica define qué significa un número; un grafo guarda qué se conecta con qué; solo una ontología lleva acciones y permisos. Con tabla de decisión.',
            meta: 'Ontologías de conocimiento',
            href: '/en/blog/ontology-vs-semantic-layer-vs-knowledge-graph/',
          },
          {
            title: 'Fabric IQ, Palantir, Unity Catalog, Snowflake y Looker',
            body: 'Cinco proveedores lanzaron una ontología o capa semántica empresarial entre noviembre de 2025 y agosto de 2026, comparadas celda a celda: objetos, relaciones, acciones, permisos e interfaces para agentes.',
            meta: 'Capas semánticas · ontologías operativas',
            href: '/en/blog/enterprise-ontology-platform-comparison/',
          },
          {
            title: 'Ontologías empresariales abiertas y cerradas',
            body: 'El protocolo es abierto y la definición se queda en la plataforma: quién posee la semántica del negocio tras los cinco lanzamientos.',
            meta: 'Capas semánticas',
            href: '/es/blog/enterprise-ontology-race-open-vs-closed/',
          },
          {
            title: 'Airtable Omni y las plataformas de apps de IA gobernadas',
            body: 'El lenguaje natural sobre tablas es potente. En un sistema de referencia, la pregunta es si un cambio de la IA en permisos, campos y flujos se convierte en un diff revisable antes de publicarse.',
            meta: 'Plataformas basadas en metadatos',
            href: '/es/blog/airtable-omni-vs-governed-ai-app-platform/',
          },
          {
            title: 'Retool y las plataformas de apps de IA gobernadas',
            body: 'El RBAC, la auditoría, el SSO y el autoalojamiento de Retool son sólidos. Lo que hay que comparar es la autoridad de negocio: reembolsos, aprobaciones y escrituras repartidos por código JavaScript no se pueden revisar como un diff.',
            meta: 'Plataformas basadas en metadatos',
            href: '/es/blog/retool-vs-ai-native-app-platform/',
          },
          {
            title: 'Dependencia de Power Platform: Dataverse, Azure y el dilema del autoalojamiento',
            body: 'Identidad, Teams, Dynamics y facturación en un solo inquilino es una ventaja real. Soberanía, coste a escala y revisión de los cambios de la IA son los límites que conviene valorar primero.',
            meta: 'Plataformas basadas en metadatos',
            href: '/es/blog/power-platform-lock-in-dataverse-self-host/',
          },
          {
            title: 'Agentforce y un runtime abierto autoalojado',
            body: 'Agentforce, Copilot Studio y los agentes de ServiceNow son fuertes en su ecosistema. La pregunta es si tus datos, procesos y permisos están en ese mismo.',
            meta: 'Plataformas basadas en metadatos',
            href: '/es/blog/beyond-agentforce-copilot-open-runtime/',
          },
          {
            title: '¿Es seguro Lovable para producción?',
            body: 'Bien para prototipos. En producción, la pregunta es quién puede revisar el control de acceso: el límite debe ser visible, aplicarse y aprobarse en el servidor.',
            meta: 'Generación de código con IA',
            href: '/es/blog/is-lovable-safe-for-production/',
          },
          {
            title: 'La deuda técnica del vibe coding',
            body: 'El código generado por IA entrega un prototipo enseguida. El problema llega meses después, cuando nadie ha leído la implementación entera ni puede explicar las decisiones de negocio que contiene.',
            meta: 'Generación de código con IA',
            href: '/es/blog/vibe-coding-technical-debt-2026/',
          },
        ],
      },
    ],
    table: {
      eyebrow: 'Lado a lado',
      title: 'Cada categoría en conjunto, frente a las cuatro promesas',
      columns: ['Categoría', `${p.t3[0]} · ${p.t3[1]} · ${p.t3[2]}`, `${p.t3[3]} · Es el propio sistema`],
      rows: [
        ['Ontologías de conocimiento', 'No, se razona sobre ella · Posible · Solo consulta', 'Sí, estándares abiertos · No'],
        ['Capas semánticas y de contexto', 'No, se consulta · Posible · Sobre todo lectura', 'Varía · No, es una capa'],
        ['Ontologías operativas', 'Solo acciones · Posible · Sí', 'Casi siempre del proveedor · No, es una capa'],
        ['Plataformas basadas en metadatos', 'Sí · Varía · A menudo, por MCP', 'Varía · Sí'],
        ['Generación de código con IA', 'Sí · Sí · Si lo construyes tú', 'Sí · Sí'],
        ['ObjectStack', 'Sí · Sí, con validación · Sí, por defecto', 'Sí, Apache-2.0 · Sí'],
      ],
    },
    checklistTitle: 'Cinco preguntas antes de empezar',
    checklist: [
      'Qué tenemos: los objetos y sus campos.',
      'Cómo se relaciona: las referencias y los vínculos maestro-detalle.',
      'Qué se puede hacer: las acciones que una persona o un agente puede realizar sobre un registro.',
      'Quién puede hacerlo: conjuntos de permisos, seguridad por fila y campo, uso compartido.',
      'Qué ocurre y cuándo: disparadores de registro, tareas programadas, aprobaciones, flujos de trabajo.',
    ],
    faqs: [
      {
        question: '¿ObjectStack es una capa semántica?',
        answer:
          'No. Una capa semántica es un mapa de solo lectura sobre sistemas existentes: describe el negocio, pero no lo ejecuta. La ontología de ObjectStack es el sistema: la base de datos, la API, la interfaz y las herramientas de agente se derivan de ella. Se puede federar una fuente externa, de solo lectura por defecto y en fase temprana. Tampoco sustituye a la capa semántica de un almacén de datos: una empresa con BI en serio seguirá necesitándola.',
      },
      {
        question: '¿Es una plataforma low-code?',
        answer:
          'Las plataformas basadas en metadatos son sus parientes más cercanos, así que el parecido es real. La diferencia es dónde vive la definición y para quién está escrita: en la mayoría, los metadatos son configuración guardada en la base de datos de la plataforma y editada desde su interfaz, mientras que la definición de ObjectStack es TypeScript tipado y declarativo en tu repositorio, versionado, revisado como diff, comprobado por os validate antes de ejecutarse y pensado para que lo escriba una IA.',
      },
      {
        question: '¿Por qué no dejar que el agente escriba el código sin más?',
        answer:
          'A veces conviene: el código no tiene techo, y un optimizador, una simulación, un editor gráfico o un juego se hacen mejor directamente. En una aplicación de negocio, el resultado sigue siendo código: crece, sus capas se separan, a partir de cierto tamaño ningún agente lo abarca entero y nada lo compara con una definición del negocio, porque no existe. ObjectStack conserva la definición, lleva el código al runtime y rechaza una definición errónea al escribirla.',
      },
      {
        question: '¿Cuánto se tarda en hacer la primera ontología?',
        answer:
          'Si el equipo sabe responder a las cinco preguntas de arriba, es un día de trabajo, porque escribe un agente. Si no, ninguna herramienta ayuda todavía, tampoco esta. La primera inversión es responder a esas preguntas, no instalar nada.',
      },
      {
        question: '¿Dónde se sitúa ObjectOS en esta comparación?',
        answer: `No es una sexta categoría. ${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
