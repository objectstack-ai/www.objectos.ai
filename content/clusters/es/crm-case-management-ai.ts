import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored Spanish copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'crm-case-management-ai',
  title: 'IA para CRM y gestión de casos',
  shortTitle: 'CRM y gestión de casos',
  description:
    'Cómo la IA puede entender clientes, oportunidades, casos y procesos de servicio cuando los datos de CRM y de casos se modelan como objetos de negocio gobernados.',
  eyebrow: 'Guía de soluciones',
  lead:
    'El CRM y la gestión de casos son un punto de partida natural para la IA empresarial porque están cerca de los ingresos, la calidad del servicio y la confianza del cliente. El primer paso útil no es la venta autónoma, sino la comprensión gobernada.',
  definition:
    'La IA para CRM y gestión de casos funciona mejor cuando cuentas, contactos, oportunidades, actividades, casos, tareas y aprobaciones están representados como objetos de negocio. Así los agentes responden preguntas, sugieren acciones y manejan procesos dentro de los permisos del usuario.',
  whyNow: [
    'Los datos de clientes y casos suelen estar dispersos entre CRM, soporte, contratos, notas y hojas de cálculo.',
    'Los responsables necesitan más visibilidad sin exportar datos a informes de un solo uso.',
    'Los equipos quieren ayuda de la IA sin que la automatización contacte con clientes ni cambie casos fuera de los límites aprobados.',
  ],
  capabilities: [
    'Modela clientes, oportunidades, casos, actividades, responsables y cambios de estado.',
    'Deja que la IA responda preguntas de negocio respetando a quién pertenece cada cuenta y los permisos de los registros.',
    'Lleva por aprobación las acciones de riesgo, como cambios de estado, reembolsos o escalados.',
    'Crea paneles y procesos con el mismo modelo de objetos que usan los agentes.',
  ],
  useCases: [
    'Resumir el historial de una cuenta e identificar oportunidades estancadas.',
    'Encontrar casos de riesgo o antiguos y recomendar los siguientes pasos al equipo de servicio.',
    'Generar aplicaciones internas de CRM o gestión de casos a partir de un requisito estructurado.',
  ],
  faq: [
    {
      question: '¿Por qué empezar la IA empresarial por el CRM?',
      answer:
        'El CRM está cerca de los ingresos y ya contiene clientes, oportunidades, contactos e historial de actividad. La IA aporta valor pronto si ayuda a entender qué ha pasado y qué requiere atención.',
    },
    {
      question: '¿Debe la IA contactar automáticamente con los clientes?',
      answer:
        'Normalmente no como primer paso. Es mejor empezar por la comprensión interna, los resúmenes, la detección de riesgos y la revisión del responsable antes de automatizar la comunicación externa.',
    },
    {
      question: '¿Cómo cambia la gestión de casos con la IA?',
      answer:
        'La IA ayuda a clasificar, resumir, priorizar y recomendar acciones, pero el ciclo de vida del caso sigue necesitando permisos, reglas de escalado, aprobaciones y auditoría.',
    },
  ],
};

export default page;
