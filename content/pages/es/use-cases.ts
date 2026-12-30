import type { MarketingPage } from '../../../src/content-pages/types';

const page = {
    slug: 'use-cases',
    navLabel: 'Casos de uso',
    title: 'ObjectOS por equipo: ventas, atención, finanzas, RR. HH., legal, proyectos',
    description:
      'Escenarios de IA por equipo: cómo se trabaja hoy, qué asume la IA en una app de ObjectOS y qué acciones siguen esperando la aprobación de una persona.',
    eyebrow: 'Casos de uso',
    heroTitle: 'Qué hace la IA por tu equipo y qué sigue aprobando una persona.',
    lead:
      'Busca tu equipo más abajo. Cada tarjeta resume en tres líneas un escenario descrito por completo en el blog: cómo se trabaja hoy, qué asume la IA cuando los objetos, las reglas y las herramientas están definidos, y qué acciones se quedan con una persona. Los permisos y la auditoría los aplica el runtime, no el prompt.',
    primary: { label: 'Ver las plantillas', href: '/es/templates/' },
    secondary: { label: 'Cómo funcionan las aprobaciones', href: '/es/approvals/' },
    metrics: [
      { value: '6 equipos', label: 'Ventas, atención, finanzas y compras, RR. HH., legal y cumplimiento, proyectos' },
      { value: '10 escenarios', label: 'Cada uno descrito por completo en el blog, en ocho idiomas' },
      { value: '7 plantillas', label: 'Puntos de partida para siete de los escenarios' },
    ],
    artifact: {
      eyebrow: 'Cómo leer una tarjeta',
      title: 'Tres líneas, iguales en todos los escenarios',
      body:
        'Las tarjetas son cortas a propósito. El artículo completo muestra los objetos, las reglas y la primera versión; la plantilla, cuando la hay, es la app que puedes instalar o de la que puedes hacer un fork.',
      steps: [
        'Hoy: dónde se atasca el trabajo y por qué no basta con un formulario o una cola.',
        'Con IA: qué hace la app cuando el trabajo está modelado: leer, clasificar, redactar, comprobar, proponer.',
        'Una persona aprueba: qué sigue siendo decisión humana y qué aplica el runtime a su alrededor.',
        'Los agentes actúan como el usuario que ha iniciado sesión, dentro de sus permisos. Los registros que leen y cambian quedan auditados y, en Enterprise, también cada llamada a herramientas de la IA de la app.',
      ],
    },
    sections: [
      {
        id: 'sales',
        eyebrow: 'Ventas',
        title: 'Mantén el CRM al día a partir de la conversación',
        copy: 'Se vende en reuniones, correos y notas. El registro debe salir de ahí, no esperar a que un comercial lo teclee.',
        items: [
          {
            title: 'Asistente de ventas con IA',
            body: 'Los comerciales rellenan el CRM después de vender, mientras el contexto real queda en reuniones, correos, notas y promesas de seguimiento.',
            scenario: {
              post: 'ai-sales-assistant',
              readiness: 'integration',
              guide: 'crm-case-management-ai',
              withAi: 'Se actualiza por voz o texto. La IA resume reuniones, detecta los próximos pasos, avisa de riesgos, sugiere cambios de etapa y prepara la siguiente reunión.',
              approves: 'El comercial confirma cada cambio sugerido en el CRM y los compromisos con el cliente también requieren confirmación. Los responsables fijan las reglas de riesgo y los límites de aprobación.',
            },
          },
        ],
      },
      {
        id: 'service',
        eyebrow: 'Atención al cliente',
        title: 'Leer el problema del cliente antes de que espere en una cola',
        copy: 'El soporte es lenguaje, criterio y decisiones repetidas: encaja bien con una IA que redacta y una persona que decide qué se envía.',
        items: [
          {
            title: 'Centro de tickets con IA',
            body: 'Un correo largo o un chat con enfado se convierte en un registro que espera a que alguien lo lea, clasifique, busque, responda y escale.',
            scenario: {
              post: 'ai-ticket-hub',
              readiness: 'integration',
              template: 'helpdesk',
              withAi: 'La IA clasifica cada caso, detecta urgencia y tono, busca artículos de ayuda, redacta respuestas con citas y ordena los casos por SLA.',
              approves: 'Los agentes humanos confirman borradores, asignaciones y cambios. Las respuestas sobre reembolsos, compensaciones o promesas contractuales pueden esperar la aprobación de un responsable; los escalados solo se crean tras comprobar permisos.',
            },
          },
        ],
      },
      {
        id: 'finance-procurement',
        eyebrow: 'Finanzas y compras',
        title: 'Valorar el gasto con las pruebas delante',
        copy: 'Reconocer una factura es lo fácil. La decisión necesita la política, el presupuesto, el historial y una cadena de aprobación que se explique sola.',
        items: [
          {
            title: 'Revisión de gastos con IA',
            body: 'El OCR rellena los campos, pero finanzas sigue juzgando a mano si el gasto cumple la política, cabe en el presupuesto, corresponde al proyecto y no está duplicado.',
            scenario: {
              post: 'ai-expense-audit',
              readiness: 'integration',
              withAi: 'La IA extrae los datos del recibo, comprueba política, presupuesto, proyecto y duplicados, ordena qué revisar primero y cita la norma que respalda cada hallazgo.',
              approves: 'La IA recomienda; la aprobación del pago sigue una cadena clara de autoridad, los gastos de alto riesgo pasan a revisión de finanzas y las correcciones quedan registradas.',
            },
          },
          {
            title: 'Riesgo de compras con IA',
            body: 'El riesgo de proveedores está repartido entre sistemas: certificados que caducan, entregas que se retrasan, precios raros, lagunas contractuales y devoluciones.',
            scenario: {
              post: 'ai-procurement-risk',
              readiness: 'integration',
              template: 'procurement',
              withAi: 'Antes de hacer el pedido, la IA revisa acreditaciones y entregas, compara la oferta con el historial, muestra problemas de calidad y contrato y propone alternativas.',
              approves: 'La IA no decide la compra: el equipo de compras aprueba con la explicación del riesgo delante, y los resultados vuelven a la gestión de proveedores.',
            },
          },
        ],
      },
      {
        id: 'hr',
        eyebrow: 'RR. HH. y servicios al empleado',
        title: 'El empleado pregunta y se pone en marcha el proceso correcto',
        copy: 'Los empleados no piensan en categorías de sistemas. El centro de servicios debe entender primero la petición y luego encaminarla con seguridad.',
        items: [
          {
            title: 'Centro de servicios al empleado con IA',
            body: 'El empleado necesita una VPN, un portátil, vacaciones o una respuesta, y el portal le hace buscar antes el formulario correcto de RR. HH., TI, administración o finanzas.',
            scenario: {
              post: 'ai-employee-service-center',
              readiness: 'rule',
              template: 'hr',
              withAi: 'La IA divide un mensaje en las solicitudes adecuadas, rellena los datos del empleado, responde dudas de normativa con la base de conocimiento y reparte las tareas.',
              approves: 'Las solicitudes solo se crean desde un catálogo de servicios controlado; accesos, equipos y reembolsos siguen sujetos a permisos y aprobaciones, con seguimiento en la misma conversación.',
            },
          },
        ],
      },
      {
        id: 'legal-compliance',
        eyebrow: 'Legal y cumplimiento',
        title: 'Primero se señala el riesgo; firma la persona responsable',
        copy: 'Los contratos y las políticas son textos densos. La IA puede leerlos primero y redactar hallazgos; la responsabilidad sigue siendo de legal y de los dueños de cada control.',
        items: [
          {
            title: 'Revisión de contratos con IA',
            body: 'El registro de contratos se gestiona, pero la revisión no: el riesgo queda en adjuntos y comentarios, y quien aprueba ve muy poco contexto.',
            scenario: {
              post: 'ai-contract-risk',
              readiness: 'rule',
              template: 'contracts',
              withAi: 'La IA extrae partes, importes, condiciones y cláusulas no estándar, los compara con el modelo habitual y convierte las desviaciones en registros de riesgo.',
              approves: 'Legal confirma o corrige cada hallazgo y firma la opinión final. Los de alto riesgo pasan a aprobación y las obligaciones firmadas se convierten en tareas de seguimiento.',
            },
          },
          {
            title: 'Cumplimiento y control interno con IA',
            body: 'Los equipos de cumplimiento cotejan a mano el texto de las políticas con pruebas dispersas en IAM, contratos, compras, registros, flujos y hojas de cálculo.',
            scenario: {
              post: 'ai-compliance-control',
              readiness: 'integration',
              template: 'compliance',
              withAi: 'La IA convierte las políticas en controles, empareja las pruebas, explica por qué una carencia es de alto riesgo y sugiere tareas de corrección.',
              approves: 'Los responsables confirman los hallazgos de alto riesgo y las pruebas exigidas; la corrección y su confirmación quedan en el historial de auditoría.',
            },
          },
        ],
      },
      {
        id: 'projects',
        eyebrow: 'Proyectos',
        title: 'Ver el retraso en el informe de estado, no en la fecha incumplida',
        copy: 'El riesgo de un proyecto rara vez se anuncia. Asoma en pequeños comentarios mucho antes de que se retrase un hito.',
        items: [
          {
            title: 'Asistente de proyectos con IA',
            body: 'El riesgo se esconde en actas, avances de tareas, informes semanales, peticiones de cambio y conversaciones sobre recursos, hasta que se retrasa un hito.',
            scenario: {
              post: 'ai-project-risk-assistant',
              readiness: 'rule',
              template: 'project',
              withAi: 'La IA vincula notas con tareas e hitos, detecta bloqueos y conflictos de dependencias y recursos, crea riesgos con acciones sugeridas y responde sobre la salud del proyecto.',
              approves: 'La IA detecta y explica; los compromisos siguen siendo decisiones humanas. Los responsables convierten los riesgos aceptados en planes de acción, y una regla puede retener los cambios de alcance hasta evaluar su impacto.',
            },
          },
        ],
      },
      {
        id: 'across-teams',
        eyebrow: 'Para varios equipos',
        title: 'Dos patrones que cualquier equipo puede reutilizar',
        copy: 'No pertenecen a un equipo concreto: un flujo de contenidos y un banco de trabajo general para agentes, ambos con la misma línea entre sugerir y hacer.',
        items: [
          {
            title: 'Banco de trabajo de contenidos con IA',
            body: 'La IA puede acelerar un borrador, pero las ideas, las fuentes, los comentarios, el calendario y los análisis posteriores siguen dispersos.',
            scenario: {
              post: 'ai-content-workbench',
              readiness: 'integration',
              template: 'content',
              withAi: 'La IA agrupa el material por temas, redacta briefings con público y pruebas, señala afirmaciones sin respaldo y resume los resultados tras publicar.',
              approves: 'Antes de publicar, los borradores pasan por marca, producto, legal o atención al cliente, y los comentarios y aprobaciones son registros estructurados.',
            },
          },
          {
            title: 'Banco de trabajo para agentes de IA',
            body: 'El asistente responde, pero después el usuario tiene que abrir igualmente el sistema para crear tareas, iniciar aprobaciones, cambiar registros y dejar constancia.',
            scenario: {
              post: 'ai-agent-workbench',
              readiness: 'rule',
              withAi: 'El agente convierte un objetivo en un plan visible y usa herramientas gobernadas: consulta registros, crea tareas, inicia aprobaciones y genera informes.',
              approves: 'Comprueba el acceso del usuario antes de consultar, pregunta antes de crear tareas, retiene las acciones de alto riesgo en un paso de aprobación del flujo, y los registros que lee y cambia quedan auditados.',
            },
          },
        ],
      },
    ],
    table: {
      eyebrow: 'La línea común',
      title: 'Qué puede hacer la IA sola y qué espera a una persona',
      columns: ['Tipo de acción', 'Ejemplos de los escenarios', 'Qué ocurre'],
      rows: [
        ['Se hace sola', 'Resúmenes, clasificación, borradores, recordatorios internos, avisos de riesgo, informes', 'La IA lo hace; el resultado se ve y queda registrado'],
        ['Pide confirmación', 'Crear tareas, cambiar estados, asignar, modificar registros operativos', 'La persona que usa la app confirma antes de que se escriba nada'],
        ['Requiere aprobación', 'Compromisos con clientes, movimientos de dinero, condiciones contractuales, cambios de acceso, exportación de datos, cierre de auditorías', 'Decide quien aprueba; sin ello, el runtime no lo ejecuta'],
      ],
    },
    faqs: [
      {
        question: '¿Son casos de clientes?',
        answer:
          'No. Cada tarjeta resume un escenario publicado en el blog: cómo se puede modelar y gobernar el trabajo de un equipo en una app de ObjectOS. Ninguna habla de un cliente concreto.',
      },
      {
        question: '¿Hay que empezar por una plantilla?',
        answer:
          'No. Siete escenarios tienen una plantilla que puedes instalar o de la que puedes hacer un fork; los demás parten de una descripción del trabajo. En ambos casos el resultado es el mismo tipo de app: objetos, permisos, flujos y herramientas de agente que una persona puede revisar.',
      },
      {
        question: '¿Quién decide qué puede hacer la IA por su cuenta?',
        answer:
          'Tu equipo, en la definición de la app: qué acciones se hacen solas, cuáles piden confirmación y cuáles requieren aprobación. El runtime aplica esa línea a personas y agentes por igual, y los agentes actúan como el usuario que ha iniciado sesión, nunca como una IA con privilegios.',
      },
    ],
  } satisfies MarketingPage;

export default page;
