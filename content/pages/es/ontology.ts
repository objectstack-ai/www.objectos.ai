import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.es;

const page = {
    slug: 'ontology',
    navLabel: 'Ontología',
    title: '¿Qué es una ontología de negocio ejecutable? La definición de ObjectStack',
    description:
      `${p.t1} ${p.t2} Qué significa: un núcleo de seis tipos que el runtime ejecuta, cuatro proyecciones, cuatro aclaraciones y el mecanismo de cada promesa.`,
    eyebrow: 'Ontología',
    heroTitle: p.t1,
    lead:
      `${p.t2} Esta página explica qué significa aquí la palabra. La ontología es la definición de tu negocio que el runtime ejecuta: se escribe como metadatos tipados en tu repositorio, se compila en un artefacto y se pone en marcha. La base de datos, la API, la interfaz y las herramientas de agente se derivan de ella, y la definición se aplica en cada llamada. Escrita para quien elige y para el agente que escribe.`,
    primary: { label: 'Reservar demo', href: '/es/contact/' },
    secondary: { label: 'Empieza con tu agente', href: '/es/agent-developer/' },
    metrics: [
      { value: '6 tipos', label: 'en el núcleo: objetos y campos, relaciones, acciones, permisos, flujos y definiciones de agentes y herramientas' },
      { value: '4 proyecciones', label: 'Vistas, paneles, apps y traducciones: se escriben como metadatos y pasan el mismo control, pero no forman parte de la ontología' },
      { value: '4 controles', label: 'Tipado, validado, revisado, gobernado: entre el agente y tus usuarios' },
    ],
    artifact: {
      eyebrow: 'Cómo la ejecuta el runtime',
      title: 'Entra una definición. Todo lo demás se deriva.',
      body:
        'La ontología se escribe como metadatos tipados en objectstack.config.ts y se compila en el artefacto objectstack.json. De él, el runtime deriva el esquema de la base de datos sobre un controlador intercambiable, una API REST y en tiempo real, la interfaz de la Console y un servidor MCP, y aplica la definición en cada llamada. La seguridad por rol, fila y campo, el uso compartido y la auditoría valen por igual para una petición REST, un clic en la Console y una llamada de un agente. En ejecución no se razona nada: funciona lo que se validó.',
      code: `objectstack.config.ts
  # la ontología, como metadatos tipados
        │  se compila
        ▼
objectstack.json
  # el artefacto que carga el runtime
        │  deriva
        ▼
esquema de base de datos · API REST y en tiempo real
interfaz dirigida por el servidor · servidor MCP
        │  aplica, en cada llamada
        ▼
RBAC · seguridad por fila y por campo
compartición · auditoría`,
    },
    sections: [
      {
        id: 'core',
        eyebrow: 'El núcleo',
        title: 'Seis tipos de cosas, una definición',
        copy:
          'La ontología es una sola definición, abierta y versionada. Vive en tu repositorio como TypeScript corriente, se revisa como un diff y está especificada y licenciada bajo Apache-2.0. No es un grafo guardado en el sistema de un proveedor y accesible solo desde su consola. Todo lo demás lo deriva el runtime.',
        items: [
          {
            title: 'Objetos y campos',
            body: 'Las entidades del negocio y sus atributos tipados: validaciones, fórmulas, valores por defecto, archivos.',
            meta: 'Ver guía',
            href: '/es/data-modeling/',
          },
          {
            title: 'Relaciones',
            body: 'Referencias y vínculos maestro-detalle entre objetos.',
          },
          {
            title: 'Acciones',
            body: 'Las operaciones que una persona o un agente puede realizar sobre un registro y las condiciones en que aparecen.',
          },
          {
            title: 'Permisos',
            body: 'Quién puede leer, crear, editar y borrar qué: seguridad por rol, fila y campo, y uso compartido.',
            meta: 'Ver guía',
            href: '/es/permissions/',
          },
          {
            title: 'Flujos',
            body: 'Los procesos del negocio: flujos DAG, disparadores de registro, tareas programadas, aprobaciones, flujos de trabajo.',
            meta: 'Ver guía',
            href: '/es/automation/',
          },
          {
            title: 'Definiciones de agentes y herramientas',
            body: 'Los agentes de IA que trae la app, las herramientas que pueden usar y los skills que los orientan.',
            meta: 'Ver guía',
            href: '/es/mcp/',
          },
        ],
      },
      {
        id: 'projections',
        eyebrow: 'Proyecciones',
        title: 'Las vistas, los paneles, las apps y las traducciones la proyectan',
        copy:
          'Las proyecciones también se escriben como metadatos y pasan el mismo control, pero no son parte de la ontología. Si cambia el núcleo, ellas lo siguen; si quitas una, el negocio que mostraba no cambia. Esta distinción limita lo que un agente debe abarcar para razonar sobre el negocio: el núcleo, no cada pantalla.',
        items: [
          {
            title: 'Una vista',
            body: 'Proyecta los campos y permisos de un objeto en una tabla.',
            meta: 'Proyección',
          },
          {
            title: 'Un panel',
            body: 'Proyecta consultas sobre objetos en gráficos.',
            meta: 'Proyección',
          },
          {
            title: 'Una app',
            body: 'Agrupa objetos, vistas y acciones en un producto con navegación.',
            meta: 'Proyección',
          },
          {
            title: 'Una traducción',
            body: 'Proyecta cada etiqueta en un idioma.',
            meta: 'Proyección',
          },
        ],
      },
      {
        id: 'not',
        eyebrow: 'Lo que no es',
        title: 'Cuatro aclaraciones sobre la palabra',
        copy:
          'La palabra ontología abarca cosas distintas y arrastra dos hábitos de pensamiento. Ninguno de estos cuatro casos se aplica aquí; con qué se compara ObjectStack está en la página de comparación.',
        items: [
          {
            title: 'No es una ontología de conocimiento',
            body: 'OWL, RDF y los grafos de conocimiento describen un dominio, con herencia de clases y axiomas, y un motor de inferencia razona sobre ellos. ObjectStack no tiene herencia de objetos, ni axiomas, ni razonador: la definición se valida con esquemas Zod y os validate, y después se ejecuta. Por eso mismo se eliminó la clave abstract de la especificación.',
          },
          {
            title: 'No es la capa semántica del sector',
            body: 'Una capa semántica es un mapa de solo lectura sobre sistemas existentes: describe el negocio, pero no lo ejecuta. La ontología de ObjectStack es el sistema: la base de datos, la API, la interfaz y las herramientas de agente se derivan de ella. Se puede federar una fuente externa, de solo lectura por defecto y en fase temprana.',
          },
          {
            title: 'No es una ontología formal en sentido filosófico',
            body: 'No afirma nada sobre lo que existe en general. Es la aplicación de un negocio, definida con la precisión suficiente para ejecutarse.',
          },
          {
            title: 'El código no desaparece',
            body: 'Pasa al runtime. Los hooks, el cuerpo de las acciones y las expresiones CEL de fórmulas, condiciones y políticas se ejecutan dentro de los permisos y la auditoría del runtime; el JSX restringido de las páginas se convierte en un árbol de interfaz dirigido por el servidor y nunca se ejecuta como código. Nada queda disperso en una base de código que la ontología tendría que describir.',
          },
        ],
      },
      {
        id: 'promises',
        eyebrow: 'Las cuatro promesas',
        title: 'Cada promesa nombra el mecanismo que la cumple',
        copy:
          'Estas cuatro palabras no son adjetivos. Cada una la cumple algo concreto del runtime, las herramientas o la licencia, y aquí aparece junto a ello.',
        items: [
          {
            title: p.t3[0],
            body: 'La definición es lo que se ejecuta. Del artefacto compilado, el runtime deriva la base de datos, la API REST y en tiempo real, la Console y el servidor MCP; aplica los permisos en cada llamada (petición REST, clic o llamada de un agente) y audita las lecturas y escrituras de registros.',
            meta: 'Ver guía',
            href: '/es/platform/',
          },
          {
            title: p.t3[1],
            body: 'El generador instala los skills de IA y escribe un AGENTS.md, así que el agente de programación empieza con las reglas del protocolo cargadas. TypeScript estricto y Zod rechazan los errores de forma en el editor; os validate rechaza metadatos que pasan los tipos pero fallarían en silencio (enlaces rotos, condiciones CEL erróneas, falta de configuración de seguridad), con ubicación y texto de corrección que el agente lee y arregla solo. Tú apruebas un diff pequeño y legible.',
            meta: 'Ver guía',
            href: '/es/agent-developer/',
          },
          {
            title: p.t3[2],
            body: 'La app en marcha es un servidor MCP, activado por defecto: cada objeto es una herramienta, cada acción expuesta también; los permisos deciden qué puede llamar un agente y la auditoría registra lo que hizo. Un agente opera la app por la misma vía tipada y con permisos que una persona, nunca con SQL directo ni leyendo la pantalla.',
            meta: 'Ver guía',
            href: '/es/mcp/',
          },
          {
            title: p.t3[3],
            body: 'La definición vive en tu repositorio como TypeScript corriente, versionada y revisable como un diff, no como un grafo en el sistema de un proveedor. Todo lo que hay en el repositorio de ObjectStack es la pila abierta (protocolo, micronúcleo, SDK, CLI y runtime de producción), Apache-2.0 sin letra pequeña, y el proyecto generado está listo para contenedores y autoalojamiento.',
            meta: 'Código fuente',
            href: 'https://github.com/objectstack-ai/objectstack',
          },
        ],
      },
    ],
    table: {
      columns: ['Tú declaras', 'El runtime deriva', 'El runtime hace cumplir'],
      rows: [
        ['Objetos, campos, relaciones', 'El esquema de la base de datos sobre un controlador intercambiable; una API REST y en tiempo real', 'Validaciones, fórmulas y valores por defecto, según lo declarado en el campo'],
        ['Acciones', 'Botones y operaciones de servidor con control de permisos; cada acción expuesta es también una herramienta MCP', 'Cuándo aparece una acción y quién puede invocarla'],
        ['Permisos', 'Nada que generar: son la propia barrera', 'Seguridad por rol, fila y campo, uso compartido y auditoría de lecturas y escrituras, por igual en una petición REST, un clic o la llamada de un agente; las llamadas de la IA de la app se auditan en Enterprise'],
        ['Flujos', 'Flujos DAG, disparadores de registro, tareas programadas, aprobaciones con colas', 'Cadenas de aprobación en varios pasos con rastro de auditoría completo'],
        ['Definiciones de agentes y herramientas', 'El servidor MCP de la app, activado por defecto', 'Los permisos deciden qué puede llamar un agente; la auditoría registra lo que hizo'],
        ['Vistas, paneles, apps, traducciones', 'La interfaz de la Console, dirigida por el servidor', 'Una vista proyecta los campos y permisos de un objeto; si la quitas, el negocio no cambia'],
      ],
    },
    faqs: [
      {
        question: '¿Es lo mismo que una ontología al estilo de Palantir?',
        answer:
          'El vocabulario se parece; el lugar donde vive, no. Una ontología operativa define objetos, enlaces, acciones y permisos sobre datos integrados de otros sistemas, y escribe los cambios de vuelta en ellos; la referencia es Palantir Ontology. Sigue siendo una capa sobre sistemas que están en otra parte y, en el caso de Palantir, una plataforma propietaria. ObjectStack deriva el esquema de la base de datos, la API, la interfaz y las herramientas MCP de la propia definición, y es Apache-2.0.',
      },
      {
        question: '¿Con una ontología ya nadie escribe código?',
        answer:
          'No es así. El código no desaparece: pasa al runtime. Los hooks, las acciones y las expresiones CEL se ejecutan dentro de los permisos y la auditoría; el JSX restringido de las páginas se convierte en un árbol de interfaz en lugar de ejecutarse. Lo que cambia es que nada queda disperso en una base de código que la ontología tendría que describir.',
      },
      {
        question: '¿Por qué importa tanto el tamaño?',
        answer:
          'Porque de ello dependen las dos mitades del ciclo. Tanto el agente que escribe la definición como el que opera la app necesitan abarcarlo todo: una app lo bastante pequeña se lee, se razona y se refactoriza entera. El CRM de ejemplo (objetos, vistas, un panel, un flujo de conversión de clientes potenciales, conjuntos de permisos, acciones, traducciones) cabe completo en un agente, que puede responder qué se rompe si algo cambia.',
      },
      {
        question: '¿Dónde entra ObjectOS?',
        answer: `${p.t4} ${p.e1}`,
      },
    ],
  } satisfies MarketingPage;

export default page;
