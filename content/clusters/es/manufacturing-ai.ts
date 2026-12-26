import type { AuthoredClusterCopy } from '../../../src/lib/cluster-i18n';

// Authored Spanish copy of the English cluster in src/lib/clusters.ts.
const page: AuthoredClusterCopy = {
  slug: 'manufacturing-ai',
  title: 'IA para fabricación sobre sistemas existentes',
  shortTitle: 'IA para fabricación',
  description:
    'Guía práctica de IA para fabricación: conectar ERP, MES, órdenes de trabajo, informes y datos operativos sin sustituir los sistemas que ya mueven la producción.',
  eyebrow: 'Guía sectorial',
  lead:
    'La IA en fabricación se vuelve práctica cuando se conecta a los sistemas que ya mueven la producción. Los primeros logros suelen venir de informes, órdenes de trabajo, análisis de excepciones y procesos operativos gobernados.',
  definition:
    'La IA en fabricación conecta los datos de ERP, MES, WMS, órdenes de trabajo, calidad y equipos mediante una capa de objetos de negocio. Así la IA analiza excepciones, ayuda a planificar y apoya los procesos sin sustituir cada plataforma heredada.',
  whyNow: [
    'Los datos de fabricación son valiosos, pero suelen estar repartidos entre sistemas antiguos y hojas de cálculo.',
    'Los equipos de producción necesitan puntos de entrada prácticos a la IA que no interrumpan la operación.',
    'Las órdenes de trabajo, los informes y las excepciones aportan un valor claro antes de programas de transformación mayores.',
  ],
  capabilities: [
    'Conecta producción, inventario, equipos, calidad y órdenes de trabajo como objetos de negocio, federados en solo lectura por defecto desde las bases que ya mueven la producción.',
    'Usa la IA para explicar cambios en los informes, detectar excepciones y resumir el contexto operativo.',
    'Crea procesos tipo caso para mantenimiento, problemas de calidad y seguimiento de la cadena de suministro.',
    'Mantén estables los sistemas de origen mientras añades paneles, procesos y asistencia de agentes.',
  ],
  useCases: [
    'Analizar informes de producción y explicar las causas de las desviaciones.',
    'Resumir órdenes de trabajo, historial de mantenimiento y paradas de equipos.',
    'Coordinar procesos de excepción entre registros de ERP, MES, almacén y servicio.',
  ],
  faq: [
    {
      question: '¿Por dónde deben empezar los equipos de fabricación con la IA?',
      answer:
        'Por los informes y las órdenes de trabajo. Son conocidos, valiosos y están ligados a decisiones operativas reales, sin exigir sustituir de inmediato el ERP o el MES.',
    },
    {
      question: '¿Hay que sustituir el ERP o el MES?',
      answer:
        'No. Una primera arquitectura práctica conecta las bases existentes como fuentes de solo lectura (la federación es de solo lectura por defecto y está en fase temprana) y modela los registros relevantes como objetos de negocio, para que la IA lea y analice sin apropiarse de los sistemas de origen.',
    },
    {
      question: '¿Qué hace difícil la IA en fabricación?',
      answer:
        'Los datos suelen estar fragmentados entre ERP, MES, WMS, sistemas de calidad, registros de equipos y hojas de cálculo. La IA necesita una capa de objetos gobernada para entender y actuar a través de esas fronteras.',
    },
  ],
};

export default page;
