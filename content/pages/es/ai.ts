import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'ai',
  navLabel: 'Crear apps con IA',
  title: 'Crea apps con IA: descríbela, revisa el borrador, publica',
  description:
    'Di qué necesitas y la IA prepara las tablas, las páginas y el menú. Nada se publica hasta que lo revisas. Después tu equipo puede pedir a la IA un dato o un cambio en un registro, cada cual con sus propios permisos.',
  heroTitle: 'Di qué necesitas. La IA lo crea. Tú lo publicas.',
  lead: 'Préstamo de equipos, control de muestras, turnos: estos sistemas pequeños ya no tienen que esperar a un desarrollador. Dile a la IA qué necesitas. Prepara las tablas, las páginas y el menú; tú los revisas y publicas.',
  hero: [
    {
      image: 'ai-en/said',
      alt: 'La IA enumera lo que ha preparado para el préstamo de equipos: dos tablas, un tablero y un menú, e indica que aún no hay nada publicado (pantalla en inglés)',
      captionTitle: 'El borrador de la IA',
      caption: 'A partir de un párrafo sencillo, en menos de un minuto',
    },
    {
      image: 'ai-en/board',
      alt: 'La app de préstamo de equipos ya publicada: un tablero con una columna para lo prestado y otra para lo devuelto (pantalla en inglés)',
      captionTitle: 'El resultado',
      caption: 'La app publicada: quién tiene qué y cuándo lo devuelve',
    },
  ],
  concerns: {
    title: 'Por qué las peticiones pequeñas nunca se hacen',
    items: [
      { title: 'Los desarrolladores están ocupados', body: 'La petición es tan pequeña que siempre queda detrás del gran proyecto. Cuando le llega el turno, la gente ya se ha apañado de otra forma.' },
      { title: 'Las hojas de cálculo se descontrolan', body: 'Cada uno guarda su copia. Nadie sabe quién cambió qué ni qué equipos no han vuelto.' },
      { title: 'Cuesta fiarse del código escrito por IA', body: 'Escribe un programa, pero ¿quién puede ver los datos, quién lo mantiene y qué pasa si falla? Nadie lo sabe.' },
    ],
  },
  diagram: {
    kind: 'path',
    title: 'De un párrafo a una app que funciona',
    stops: [
      { title: 'Tú la describes', body: 'Con tus palabras: qué controlar y cómo verlo' },
      { title: 'La IA prepara el borrador', body: 'Tablas, páginas y menú, guardados como borrador' },
      { title: 'Tú lo revisas', body: 'Repasa lo nuevo, punto por punto' },
      { title: 'Tú lo publicas', body: 'Todo junto: se publica todo o nada' },
      { title: 'Todos la usan', body: 'Cada persona ve solo lo que debe ver' },
    ],
    foot: 'Hasta que una persona publica, nada cambia',
  },
  steps: [
    {
      title: 'Descríbelo con tus palabras',
      body: 'Qué equipos hay, quién los tiene, cuándo se devuelven y cómo quieres verlo. ¿Olvidaste algo? Añade una frase y la IA sigue con el mismo borrador.',
      shots: [{ image: 'ai-en/need', phone: 'whole', alt: 'La petición del préstamo de equipos escrita en el cuadro Ask AI (pantalla en inglés)' }],
    },
    {
      title: 'Lo que entrega la IA es un borrador',
      body: 'Enumera cada tabla y página que ha preparado e indica si está lista para publicarse. En el producto, una tabla se llama «objeto». Tu equipo aún no ve nada de esto.',
      shots: [{ image: 'ai-en/drafts', phone: 'whole', alt: 'Borradores guardados en este paso: dos objetos, dos vistas y una app, todos marcados para publicarse (pantalla en inglés)' }],
    },
    {
      title: 'Revisa cada cambio antes de publicarlo',
      body: 'Abre la lista para ver qué tablas son nuevas, qué campos tienen y qué partes preparó la IA. Si algo no está bien, pide a la IA que lo cambie o cámbialo tú.',
      shots: [{ image: 'ai-en/review', phone: 'whole', alt: 'Cambios pendientes: la tabla Equipment abierta, con cuatro campos nuevos y una nota de que los preparó el asistente de IA (pantalla en inglés)' }],
    },
    {
      title: 'Publica y ya se puede usar',
      body: 'No hay nada que desplegar ni cuentas aparte que crear. La nueva app aparece junto a las que ya tienes, con el mismo inicio de sesión, los mismos permisos y el mismo registro de auditoría. Tú decides quién accede.',
      shots: [{ image: 'ai-en/devices', alt: 'Lista de equipos: cinco elementos con número de inventario, categoría y si se pueden prestar (pantalla en inglés)' }],
    },
    {
      title: 'La IA escribe el código y tú lo revisas y ajustas en pantalla',
      body: 'Los desarrolladores escriben una app con una herramienta como Claude Code y la envían a un sistema de pruebas. Tú la abres y la miras. ¿Una columna tiene mal el nombre o falta un campo? Cámbialo en pantalla. Los cambios pasan al código, solo cambian las líneas que tocaste y la IA sigue desde ahí.',
      note: 'Las tablas, listas, informes, paneles, páginas, flujos, menús, permisos y traducciones se sincronizan en ambos sentidos. Las tareas programadas y las conexiones con otros sistemas se guardan aparte. Desde la versión 19.1 de la plataforma.',
      shots: [
        { image: 'ai-en/edit', phone: 'right', caption: 'En pantalla: «Issue» pasa a ser «Symptom» y se añade la columna «Engineer»', alt: 'Edición de la lista de reparaciones en Studio: la primera columna se llama ahora Symptom y al final hay una columna nueva, Engineer (pantalla en inglés)' },
        { image: 'ai-en/code', phone: 'whole', caption: 'En el código: solo cambian las líneas que tocaste', alt: 'Diferencias en el código: la línea de Symptom ha cambiado, la de Engineer es nueva y el resto sigue igual' },
      ],
    },
    {
      title: '¿Necesitas un dato? Pregunta',
      body: 'Sin esperar un informe. La IA lo calcula con los datos de tu sistema y te dice el periodo, el alcance y de dónde sale la cifra.',
      shots: [{ image: 'ai-en/ask', phone: 'whole', alt: 'La IA responde cuántas ventas cerró cada comercial en los últimos 12 meses, con el periodo y la fuente (pantalla en inglés)' }],
    },
    {
      title: 'La IA pregunta antes de cambiar un registro',
      body: 'Muestra cada campo con el valor anterior y el nuevo. No se guarda nada hasta que confirmas. La IA integrada cambia un registro cada vez y nunca borra por ti.',
      shots: [{ image: 'ai-en/confirm', phone: 'whole', alt: 'Tarjeta de confirmación de una oportunidad: valores anterior y nuevo de la fecha de cierre y los próximos pasos, con un botón para confirmar (pantalla en inglés)' }],
    },
  ],
  film: {
    slug: 'ai-build-app',
    heroLabel: 'Ver el vídeo de un minuto (en inglés)',
    title: 'Mira cómo una aplicación pasa de cero a funcionar',
    body: 'Empieza con una aplicación vacía y termina con un tablero de préstamos en uso. Todas las pantallas son de un sistema en marcha; solo se han cortado las esperas.',
  },
  more: {
    title: '¿Prefieres no usar IA, o usar la tuya? Ambas opciones valen',
    items: [
      { title: 'Cámbialo a mano', body: 'Añade campos, edita páginas y dibuja flujos con unos clics. Sin código.' },
      { title: 'Los desarrolladores conservan sus herramientas', body: 'Con la edición de código abierto puedes crear con herramientas como Claude Code. Los cambios van a tu repositorio y pasan por tu revisión habitual.' },
      { title: 'Conecta el asistente que ya usas', body: 'Se conecta por MCP, un estándar abierto. Solo puede ver y cambiar lo mismo que tú.' },
    ],
  },
  faqs: [
    {
      question: '¿Puede la IA estropear el sistema que usamos?',
      answer: 'No puede cambiar directamente el sistema en uso. Lo que crea se guarda como un borrador que tu equipo no ve y solo entra en vigor cuando un administrador lo revisa y lo publica.',
    },
    {
      question: '¿Quién puede crear apps con IA?',
      answer:
        'Los administradores. En ObjectOS Cloud está disponible a partir del plan Team. En un despliegue privado de ObjectOS Enterprise, crear con IA está por ahora en vista previa: viene desactivado y lo activa un administrador.',
    },
    { question: '¿Necesito conocimientos técnicos?', answer: 'No hace falta programar. Basta con saber decir qué quieres controlar y cómo quieres verlo. Para conectar otros sistemas o para reglas muy complejas, cuenta con un desarrollador.' },
    { question: '¿Puedo cambiar después lo que creó la IA?', answer: 'Sí. Sus tablas, páginas y menús son iguales que los que haces a mano, así que puedes cambiarlos cuando quieras.' },
    {
      question: '¿Podría la IA mostrar a alguien datos que no debe ver?',
      answer: 'No. La IA consulta con los permisos de quien pregunta. Si esa persona no puede abrir un registro, la IA tampoco puede leerlo.',
    },
  ],
  closing: {
    title: 'Trae esa petición pequeña para la que nadie tiene tiempo',
    body: 'En la demo se la describimos a la IA y vemos cómo prepara el borrador. Publicarlo o no lo decides tú.',
    secondary: { label: 'Ver precios', href: '/es/pricing/' },
  },
} satisfies CapabilityPage;

export default page;
