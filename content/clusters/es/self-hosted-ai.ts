import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored Spanish copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'self-hosted-ai',
  title: 'IA autoalojada para aplicaciones empresariales',
  shortTitle: 'IA autoalojada',
  description:
    'Cuándo conviene autoalojar la IA empresarial, qué partes del runtime importan más y cómo mantener bajo control permisos, aprobaciones, herramientas y registros de auditoría.',
  eyebrow: 'Guía de gobernanza',
  lead:
    'La IA autoalojada no trata solo de dónde se ejecuta el modelo. En cuanto la IA lee datos de negocio y llama a herramientas, el runtime de la aplicación, que controla objetos, permisos, aprobaciones y pruebas de auditoría, pasa a ser el punto de control decisivo.',
  definition:
    'Una plataforma de aplicaciones de IA autoalojada permite a la empresa ejecutar el runtime de negocio gobernado en su propia infraestructura. El modelo puede ser local o externo, pero el acceso a los datos, las herramientas, la ejecución de los procesos y la política de auditoría siguen bajo su control. Aquí hay dos cosas que encajan: el framework ObjectStack, gratuito y Apache-2.0, y ObjectOS Enterprise, la edición autogestionada con licencia y por contrato, que añade la IA dentro del producto.',
  whyNow: [
    'Los agentes de IA necesitan cada vez más acceso a datos sensibles de clientes, operaciones y finanzas.',
    'Los equipos regulados necesitan pruebas de quién accedió a qué, qué acción se ejecutó y qué aprobación hizo falta.',
    'Los equipos de seguridad necesitan un lugar claro donde aplicar las políticas de identidad, red, claves y registros.',
  ],
  capabilities: [
    'Ejecuta los objetos de negocio, el registro de herramientas, las aprobaciones y la auditoría en infraestructura controlada: gratis con el framework de código abierto ObjectStack, o con licencia como ObjectOS autogestionado si quieres AI Builder y Ask dentro del producto en tu propia infraestructura.',
    'Conecta modelos externos o locales mediante políticas explícitas, no con supuestos fijados en el código.',
    'Mantén archivos, registros, logs y credenciales alineados con los controles que ya tiene la empresa.',
    'Da a los agentes herramientas acotadas en lugar de credenciales de administrador sin límites.',
  ],
  useCases: [
    'Implantar procesos con IA en torno a datos sensibles de CRM, contratos, RR. HH. u operaciones.',
    'Dejar que los agentes de IA ayuden a los usuarios sin saltarse el control de acceso por roles.',
    'Dar soporte a entornos regulados que exigen pruebas de auditoría y control de la infraestructura.',
  ],
  faq: [
    {
      question: '¿La IA autoalojada necesita un modelo local?',
      answer:
        'No siempre. Lo primero que hay que controlar suele ser el runtime de la aplicación: objetos de negocio, herramientas, aprobaciones, permisos y auditoría. Los modelos pueden ser locales o externos según la política.',
    },
    {
      question: '¿Por qué importa más el runtime que la interfaz de chat?',
      answer:
        'El runtime decide qué registros se pueden leer, qué herramientas se ejecutan, qué acciones requieren aprobación y qué pruebas se conservan. Una interfaz de chat por sí sola no puede hacer cumplir esas reglas de forma fiable.',
    },
    {
      question: '¿Cómo deben acceder los agentes a los datos en un entorno autoalojado?',
      answer:
        'Los agentes deben actuar en nombre de un usuario o de una identidad de servicio gobernada, heredar su alcance de permisos, llamar a herramientas explícitas y dejar en la auditoría cada acción relevante.',
    },
    {
      question: '¿Autoalojar es gratis y qué añade ObjectOS?',
      answer:
        'El autoalojamiento gratuito es ObjectOS Community, basado en el framework de código abierto ObjectStack (Apache-2.0): protocolo, núcleo, CLI, runtime de producción, Console y servidor MCP, sin diferencias de funciones entre desarrollo y producción; tu propia IA se conecta por MCP. La edición autogestionada con licencia es ObjectOS Enterprise: una sola edición en despliegue privado, con Ask y, en vista previa, AI Builder dentro del producto, gobernanza de la IA, acceso a registros según la jerarquía, licencia sin conexión por contrato, SCIM 2.0 activado por defecto y opciones de modelo propio y soporte con SLA; se licencia por usuario de IA, con un mínimo de 25. El inicio de sesión único es de código abierto y Enterprise le añade soporte; ObjectOS Enterprise también licencia y da soporte a varias organizaciones en un mismo despliegue. La alta disponibilidad con varias réplicas está en desarrollo y aún no se ofrece. Tu ontología son metadatos ObjectStack corrientes. Está previsto poder exportarla desde ObjectOS Cloud u ObjectOS Enterprise para ejecutarla en el runtime de código abierto. Para empezar: npm create objectstack@latest, apunta tu agente de programación al proyecto generado y a su AGENTS.md, y luego npx os dev --ui.',
    },
  ],
};

export default page;
