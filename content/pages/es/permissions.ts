import type { CapabilityPage } from '../../../src/content-pages/types';

const page = {
  kind: 'capability',
  slug: 'permissions',
  navLabel: 'Gobernanza y seguridad',
  title: 'Gobernanza y seguridad: los mismos permisos para personas e IA',
  description:
    'Decide una vez quién puede ver y cambiar qué. Personas e IA siguen los mismos permisos, lo importante espera aprobación, cada cambio queda registrado y lo borrado se puede recuperar.',
  heroTitle: 'Personas e IA siguen las mismas reglas',
  lead: 'Decides una vez quién puede ver qué y quién puede cambiar qué. Da igual que alguien abra una página o pida a la IA que lo consulte: se aplican los mismos permisos y queda constancia de lo que se hace.',
  question: 'Dos personas hacen a la IA la misma pregunta: ¿cómo se reparten las oportunidades abiertas por etapa?',
  hero: [
    {
      image: 'permissions-en/ask-manager',
      alt: 'Respuesta de la IA a la responsable de ventas: 2.017.500 en total en 10 oportunidades abiertas (pantalla en inglés)',
      captionTitle: '10 oportunidades, 2.017.500',
      caption: 'Marta Quinn, responsable de ventas, dirige todo el equipo',
    },
    {
      image: 'permissions-en/ask-rep',
      alt: 'Respuesta de la IA al comercial: 226.500 en 3 oportunidades abiertas (pantalla en inglés)',
      captionTitle: '3 oportunidades, 226.500',
      caption: 'Emil Roth, comercial, solo lleva Europa',
    },
  ],
  concerns: {
    title: 'Tres cosas que aclarar antes de meter la IA en la empresa',
    items: [
      { title: '¿Verá lo que no debe?', body: 'Dar a la IA una cuenta que lo lee todo es lo fácil, y lo peligroso. Cualquiera que pregunte obtiene las cifras de toda la empresa.' },
      { title: '¿Se puede saber quién lo hizo?', body: 'Una cifra ha cambiado. ¿Fue alguien del equipo, o la IA en nombre de alguien? ¿Cuándo? Hace falta un registro, no una suposición.' },
      { title: '¿Quién lo aprueba?', body: 'Un gran descuento o un cambio de contrato no debería salir adelante solo porque la IA es rápida.' },
    ],
  },
  diagram: {
    kind: 'gate',
    title: 'Toda petición pasa por la misma puerta',
    from: [
      { title: 'Tu gente', body: 'Abre páginas, lee informes, exporta datos' },
      { title: 'La IA integrada', body: 'Responde a las preguntas de tu gente' },
      { title: 'Tu propia IA y otros sistemas', body: 'Se conectan como una persona concreta' },
    ],
    gate: { title: 'Un único conjunto de permisos', body: 'Qué tablas se abren, qué registros y campos se ven y qué se puede cambiar' },
    to: [
      { title: 'Permitido', body: 'Devuelve solo lo que esa persona puede ver' },
      { title: 'Requiere aprobación', body: 'Va a la persona responsable y espera' },
      { title: 'No permitido', body: 'Se rechaza al momento' },
    ],
    foot: 'Lo que se hizo queda registrado',
  },
  steps: [
    {
      id: 'admin',
      title: 'Cada persona ve solo sus registros',
      body: 'Es la misma lista de oportunidades. Quien dirige el equipo ve 10; el comercial de Europa ve 3. Hasta los totales cuentan solo lo que cada persona puede ver, así que un total nunca delata registros ocultos.',
      shots: [
        { image: 'permissions-en/list-manager', alt: 'Lista de oportunidades de la responsable: 10 registros, 2.017.500 en total (pantalla en inglés)', caption: 'Abierta por Marta Quinn, responsable de ventas' },
        { image: 'permissions-en/list-rep', alt: 'Lista de oportunidades del comercial: 3 registros, 226.500 en total (pantalla en inglés)', caption: 'Abierta por Emil Roth, comercial' },
      ],
    },
    {
      id: 'ai-safety',
      title: 'Ve cada consulta que hizo la IA',
      body: 'Quién preguntó, qué tabla se leyó y si se permitió o se rechazó. La primera fila es Priya Raman, de atención al cliente, sin acceso a las oportunidades. Al preguntar por la conexión que usa la IA externa, también se le denegó.',
      note: 'El registro de auditoría de la IA forma parte de ObjectOS Enterprise',
      shots: [{ image: 'permissions-en/ai-log', alt: 'Registro de auditoría de la IA: la primera fila, una consulta de Priya Raman, denegada por la política; las demás, permitidas (pantalla en inglés)' }],
    },
    {
      title: 'Las decisiones importantes esperan a una persona',
      body: 'Cuando un descuento o un importe supera el límite, el trabajo se detiene hasta que decide la persona responsable. Ve qué ha cambiado, y la decisión queda guardada junto al registro.',
      shots: [{ image: 'permissions-en/awaiting', alt: 'Una oferta a la espera de la responsable de ventas: el descuento pasa del 0 al 35 por ciento, con botones para aprobar o rechazar (pantalla en inglés)' }],
    },
    {
      title: 'Averigua quién lo cambió',
      body: 'Registros creados, cambiados, borrados y recuperados, con búsqueda por persona, fecha y tabla. Se acabó ir preguntando.',
      shots: [{ image: 'permissions-en/audit', alt: 'Registro de auditoría con filtros por acción, objeto, persona y fecha (pantalla en inglés)' }],
    },
    {
      title: '¿Borrado por error? Recupéralo',
      body: 'Los registros borrados van a la papelera y permanecen allí 30 días por defecto, o 7 en el plan gratuito de Cloud. Ves quién los borró y cuándo, y al recuperar uno vuelven también los registros relacionados que se borraron con él.',
      shots: [{ image: 'permissions-en/bin', alt: 'Papelera: un cliente potencial borrado con un botón para recuperarlo (pantalla en inglés)' }],
    },
  ],
  film: {
    slug: 'enterprise-overview',
    heroLabel: 'Ver el vídeo de un minuto (en inglés)',
    title: 'Cómo Enterprise mantiene a la IA dentro de sus límites, en poco más de un minuto',
    body: 'Un responsable regional ve las oportunidades de un comercial solo mientras este depende de él. Atención al cliente no tiene acceso a las oportunidades, y una petición por la conexión que usa la IA externa también se rechaza. Todas las pantallas son de un sistema en marcha.',
  },
  more: {
    title: 'Encaja con tu forma de gestionar a las personas',
    items: [
      { title: 'Inicio de sesión con cuentas de empresa', body: 'En tus propios servidores, la edición de código abierto y Enterprise admiten inicio de sesión único por OIDC y SAML, sin otra contraseña más. También puedes exigir la verificación en dos pasos a todo el mundo.' },
      { title: 'Altas y bajas siempre al día', body: 'Enterprise usa SCIM para sincronizar a las personas desde el directorio de la empresa. Cuando alguien se va, su cuenta se desactiva.' },
      { title: 'Tú eliges dónde funciona', body: 'Usa ObjectOS Cloud o mantén el sistema y los datos en tus propios servidores.' },
    ],
  },
  faqs: [
    { question: '¿Puede la IA revelar datos que una persona no puede ver?', answer: 'No. La IA consulta con los permisos de quien pregunta. Lo que esa persona no puede abrir, la IA no lo puede leer.' },
    { question: 'Queremos usar nuestra propia IA. ¿Se aplican las reglas?', answer: 'Sí. Una IA externa se conecta como una persona concreta y no tiene más acceso que ella.' },
    { question: '¿Hacen falta desarrolladores para configurar los permisos?', answer: 'No. Un administrador marca casillas para cada rol: qué tablas se abren, qué campos se ven y qué se puede cambiar.' },
    {
      question: '¿Funciona con nuestro proveedor de identidad?',
      answer: 'Admite los estándares abiertos OIDC, SAML y SCIM. Dinos qué proveedor usas al reservar la demo. Primero lo comprobamos y luego te explicamos cómo se conecta.',
    },
    {
      question: '¿Necesitamos Enterprise para esto?',
      answer: 'Los permisos, las aprobaciones, el registro de auditoría, la papelera y el inicio de sesión único están en la edición gratuita de código abierto. La IA integrada está en ObjectOS Cloud y Enterprise. El registro de auditoría de la IA y SCIM, en Enterprise.',
    },
  ],
  closing: {
    title: 'Trae la duda de permisos que más te preocupa',
    body: 'En la demo, dos personas preguntan lo mismo delante de ti y tú compruebas qué recibe cada una.',
    secondary: { label: 'Para tu revisión de seguridad', href: '/es/trust-center/' },
  },
} satisfies CapabilityPage;

export default page;
