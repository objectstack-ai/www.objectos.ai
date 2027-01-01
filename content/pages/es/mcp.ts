import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.es;

const page = {
    slug: 'mcp',
    navLabel: 'Herramientas y MCP',
    title: 'Servidor MCP de ObjectStack: tus objetos de negocio como herramientas de IA gobernadas',
    description:
      'El servidor @objectstack/mcp convierte objetos, consultas y acciones en herramientas con control de permisos para Claude, Cursor o cualquier cliente MCP. Los permisos se aplican en cada llamada.',
    eyebrow: 'Herramientas y MCP',
    heroTitle: 'Tus objetos de negocio, como herramientas gobernadas para cualquier IA.',
    lead:
      `La mayoría de las empresas conecta la IA con sus datos mediante código hecho a mano que se salta todos los controles. ObjectStack genera herramientas gobernadas a partir de la ontología. «${p.t3[2]}» es una de sus cuatro promesas: los objetos que declara tu definición y las acciones que expone se convierten en herramientas MCP, que se llaman con los permisos, las aprobaciones y la auditoría de quien ha iniciado sesión, sea cual sea tu modelo: Claude, Cursor o uno totalmente local. El servidor MCP viene en el framework abierto y está activado por defecto en todas las ediciones; ${p.descriptor} usan el mismo servidor.`,
    primary: { label: 'Leer la documentación de MCP (en inglés)', href: 'https://docs.objectos.ai/docs/configure/mcp' },
    secondary: { label: 'Empieza con tu agente', href: '/es/agent-developer/' },
    metrics: [
      { value: 'Automático', label: 'Las herramientas de consulta, esquema y acciones se registran solas a partir de tus objetos' },
      { value: 'Cualquier cliente', label: 'Claude, Cursor, modelos locales o tu propio entorno de agentes' },
      { value: 'Con sus permisos', label: 'Las reglas de fila y de campo se aplican en cada llamada' },
    ],
    artifact: {
      eyebrow: 'Conecta en minutos',
      title: 'Conecta cualquier cliente MCP a tu runtime.',
      body:
        'Todo despliegue de ObjectStack ya ofrece MCP en /api/v1/mcp: activado por defecto, sin nada que instalar. Un comando, o una entrada en la configuración de tu cliente, conecta el modelo con tus objetos gobernados. A partir de ahí, cada consulta y cada acción se comprueba con los permisos de quien ha iniciado sesión.',
      code: `# Claude Code: la primera llamada abre el inicio de sesión en el navegador
claude mcp add --transport http my-app \\
  https://your-deployment.example.com/api/v1/mcp

# Cualquier cliente MCP (.mcp.json), con una clave de API
{
  "mcpServers": {
    "objectstack": {
      "type": "http",
      "url": "https://your-deployment.example.com/api/v1/mcp",
      "headers": { "x-api-key": "osk_..." }
    }
  }
}`,
    },
    sections: [
      {
        id: 'tools',
        eyebrow: 'Qué recibe la IA',
        title: 'Herramientas que ya conocen tu negocio',
        copy:
          'Como las herramientas salen de la ontología que define la aplicación, la IA ve objetos, relaciones y acciones reales, no un volcado de la base de datos.',
        items: [
          {
            title: 'Consultar objetos de negocio',
            body: 'Buscar, filtrar y recorrer relaciones entre clientes, pedidos, casos o lo que modelen tus definiciones, con el esquema como contexto.',
          },
          {
            title: 'Ejecutar acciones expuestas',
            body: 'Solo las acciones que los metadatos exponen de forma explícita se convierten en herramientas: asignar un caso, iniciar un flujo, generar un resumen. Nada queda implícito.',
          },
          {
            title: 'Inspeccionar el esquema',
            body: 'Los agentes pueden leer las definiciones de objetos y campos para planificar su trabajo, dentro de lo que puede ver quien ha iniciado sesión.',
          },
        ],
      },
      {
        id: 'governance',
        eyebrow: 'Las mismas reglas que las personas',
        title: 'Una llamada a una herramienta es una petición gobernada más',
        copy:
          'El servidor MCP está dentro del runtime, no al lado, así que no hay puerta trasera. Cada llamada pasa por los mismos controles que un clic en la interfaz.',
        items: [
          {
            title: 'Identidad de la sesión',
            body: 'Las llamadas llevan la identidad del usuario. Las reglas de fila y de campo se aplican igual que en una pantalla o en una petición a la API.',
          },
          {
            title: 'Escrituras con aprobación',
            body: 'Las acciones que requieren visto bueno quedan a la espera de aprobación, las llame una IA o una persona.',
          },
          {
            title: 'Cada llamada, auditada',
            body: 'Las llamadas quedan en el registro de auditoría con quién, qué y cuándo. En el visor aparecen junto a la actividad humana, con los mismos filtros y la misma comparación entre valor anterior y nuevo.',
          },
        ],
      },
    ],
    table: {
      columns: ['Llamada', 'Qué envía la IA', 'Qué comprueba el runtime'],
      rows: [
        ['Consultar registros', 'Filtros sobre objetos de negocio', 'Reglas de fila y campo de quien ha iniciado sesión'],
        ['Ejecutar una acción', 'Una acción con nombre y sus parámetros', 'Permiso, necesidad de aprobación, validación de parámetros'],
        ['Inspeccionar el esquema', 'Una lectura de metadatos', 'Solo los objetos y campos que el usuario puede ver'],
        ['Actualizar un registro', 'Cambios de campos en un registro', 'Permisos por campo, validaciones, entrada de auditoría'],
      ],
    },
    faqs: [
      {
        question: '¿El servidor MCP viene en ObjectStack de código abierto?',
        answer:
          'Sí, es la base del uso de IA en ObjectStack de código abierto. @objectstack/mcp viene con ObjectStack, así que puedes conectar Claude, Cursor o un modelo totalmente local a tus objetos gobernados sin una suscripción en la nube.',
      },
      {
        question: '¿Tenemos que exponer todo a la IA?',
        answer:
          'No. Los objetos de negocio se conectan de forma automática y los del sistema quedan excluidos por defecto. Las acciones solo se convierten en herramientas si los metadatos las exponen, y cada llamada se filtra según los permisos de fila y de campo de quien llama.',
      },
    ],
  } satisfies MarketingPage;

export default page;
