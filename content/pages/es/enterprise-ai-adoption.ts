import type { MarketingPage } from '../../../src/content-pages/types';
import { positioning } from '../../../src/lib/positioning';

const p = positioning.es;

const page = {
    slug: 'enterprise-ai-adoption',
    navLabel: 'IA en la empresa',
    title: 'Adoptar IA en la empresa: cómo se asienta y por dónde empezar',
    description:
      'Para la dirección que ha recibido este enlace: por qué los pilotos de IA se atascan en reglas no escritas, sistemas inaccesibles y falta de rastro; una regla de gastos en tres estados y un piloto en tres pasos.',
    eyebrow: 'Adopción de IA en la empresa',
    heroTitle: 'Cómo se asienta de verdad la IA en una empresa: primero, escribe las reglas.',
    lead:
      'Cuando un piloto de IA se atasca, la causa no suele ser el modelo, sino la organización que lo rodea: las reglas están en la cabeza de la gente, los sistemas con los datos quedan fuera del alcance de la IA y, cuando actúa, no hay un rastro que se pueda comprobar. Cierra esos tres huecos en un proceso y la IA podrá asumir trabajo real ahí, dentro de la autoridad que le des. A continuación: una regla de gastos corriente escrita de tres formas, un piloto en tres pasos y lo que este enfoque no resuelve.',
    primary: { label: 'Ver una regla en tres estados', href: '#three-states' },
    secondary: { label: 'Casos de uso por equipo', href: '/es/use-cases/' },
    metrics: [
      { value: 'Reglas en la cabeza', label: 'La política existe como experiencia y excepciones, no como algo escrito que un sistema pueda comprobar.' },
      { value: 'Fuera de alcance', label: 'Los registros que la IA necesita están en el ERP, el CRM y hojas de cálculo que no puede leer con seguridad.' },
      { value: 'Sin rastro', label: 'Cuando la IA actúa, nadie puede mostrar quién lo permitió, qué cambió y con qué autoridad.' },
    ],
    artifact: {
      eyebrow: 'La idea',
      title: 'Cuanto más claras estén escritas las reglas, más se puede confiar en que la IA actúe.',
      body:
        'La IA solo puede respetar una regla que pueda leer y que un runtime pueda comprobar. Toma una regla corriente de gastos de viaje. Como párrafo en un documento, un asistente puede citarla, pero nadie puede obligarle a cumplirla. Escrita en la ontología (un objeto, sus campos, una validación y un paso de aprobación), la misma regla se aplica en cada escritura, a personas y agentes por igual, y cada solicitud y decisión queda registrada. Es un ejemplo genérico, no la regla de un cliente.',
      code: `// (a) La norma, tal como está escrita hoy: política de viajes, sección 4
//   4.1 Toda solicitud de gastos de viaje lleva un justificante.
//   4.2 Una solicitud no puede superar el presupuesto aprobado del viaje.
//   4.3 Las solicitudes de más de 5.000 las aprueba el jefe de departamento.
//   4.4 Los auditores leen las solicitudes; no las modifican.

// (b) La misma norma, escrita en la ontología
export const TravelClaim = ObjectSchema.create({
  name: 'travel_claim',
  label: 'Gastos de viaje',
  fields: {
    amount: Field.currency({ label: 'Importe', required: true }),
    trip_budget: Field.currency({ label: 'Presupuesto' }),
    receipt: Field.file({ label: 'Justificante', required: true }), // 4.1
  },
  validations: [{                                            // 4.2
    name: 'within_trip_budget',
    type: 'script',
    condition: 'record.amount > record.trip_budget',
    message: 'Norma 4.2: la solicitud supera el presupuesto.',
  }],
});

// 4.3: un paso de aprobación en el flujo (ver /approvals/),
//      se inicia cuando 'amount > 5000'
{ id: 'head_review', type: 'approval', config: {
    approvers: [{ type: 'role', value: 'department_head' }],
    lockRecord: true,
} }

// 4.4: el conjunto de permisos del auditor (ver /permissions/)
travel_claim: { allowRead: true, allowCreate: false,
                allowEdit: false, allowDelete: false }

// (c) El runtime la hace cumplir
// solicitud 6.200, presupuesto 5.000 → rechazada: norma 4.2
// solicitud 6.200, presupuesto 8.000 → guardada; registro bloqueado
//                    hasta que decida el jefe de departamento
// el auditor edita una solicitud → rechazado: solo lectura (4.4)
// registro de auditoría: solicitud creada por el asistente de IA
//            en nombre del empleado conectado; head_review
//            aprobado por el jefe de departamento`,
    },
    sections: [
      {
        id: 'three-states',
        eyebrow: 'Una regla, tres estados',
        title: 'La misma regla de gastos como párrafo, como ontología y como sistema en marcha',
        copy:
          'Cada estado cumple una función. El párrafo dice a las personas cuál es la regla. La ontología se lo dice al sistema. El runtime hace que todos la cumplan, personas y agentes, y guarda el registro.',
        items: [
          {
            meta: '(a) El texto de la política',
            title: 'Cuatro frases en un documento',
            body: 'Recibos, presupuesto del viaje, aprobación por encima de un límite, auditores solo de lectura. Un asistente de IA puede citarlo, pero nada le impide, ni a él ni a nadie, presentar un gasto que lo incumpla.',
          },
          {
            meta: '(b) La ontología',
            title: 'Un objeto que se puede leer',
            href: '/es/data-modeling/',
            body: 'Las mismas cuatro frases como un objeto de solicitud con campos tipados, una validación junto al campo que protege, un paso de aprobación y un conjunto de permisos de solo lectura: una definición pequeña, no lógica repartida por pantallas.',
          },
          {
            meta: '(c) El runtime',
            title: 'Se rechaza, se deriva, se registra',
            href: '/es/approvals/',
            body: 'Un gasto fuera de presupuesto se rechaza por cualquier vía: el formulario, la API, una importación o una llamada de la IA. Uno por encima del límite espera a la jefatura del departamento con el registro bloqueado. Cada solicitud y decisión queda auditada.',
          },
          {
            meta: 'La IA, bajo la misma regla',
            title: 'El asistente es el empleado, no un superusuario',
            href: '/es/permissions/',
            body: 'El asistente que presentó el gasto actuó como el empleado que había iniciado sesión, dentro de sus permisos. La edición de un auditor se rechaza igual. Los registros que el asistente lee y cambia aparecen en el mismo registro de auditoría que las acciones de las personas; en Enterprise, la gobernanza de la IA audita además cada llamada a herramientas de la IA de la app.',
          },
        ],
      },
      {
        id: 'systems',
        eyebrow: 'Dónde se conecta la IA',
        title: 'Empieza por los sistemas que ya usas',
        copy:
          'La IA es tan útil como los registros a los que llega. El camino de menor riesgo suele empezar leyendo lo que ya hay en los sistemas existentes, no sustituyéndolos.',
        items: [
          {
            title: 'Conecta antes de migrar',
            href: '/es/legacy-system-modernization/',
            body: 'Una base de datos de ERP o CRM existente se puede montar como objetos gobernados sin mover un solo registro, así que la IA la lee con los mismos permisos que todo lo demás. La guía de modernización lo explica paso a paso.',
          },
          {
            title: 'De solo lectura por defecto, y aún en fase temprana',
            href: '/es/data-modeling/',
            body: 'La federación es de solo lectura por defecto; la escritura en el sistema de origen se activa a propósito, objeto por objeto. Además es reciente: lo maduro es la lectura, así que plantea el primer piloto en torno a leer.',
          },
          {
            title: 'Los agentes pasan por herramientas gobernadas',
            href: '/es/trust-center/',
            body: 'Tanto si es tu propio agente, conectado por MCP, como si es la IA de ObjectOS, actúa con herramientas gobernadas como el usuario que ha iniciado sesión, no con acceso directo a la base de datos. El centro de confianza explica por qué controles pasa cada acción de la IA.',
          },
        ],
      },
      {
        id: 'pilot',
        eyebrow: 'Un piloto en tres pasos',
        title: 'Elige un proceso, escríbelo, mide tres cifras',
        copy:
          'Un primer piloto debe ser lo bastante pequeño para terminarlo y lo bastante concreto para juzgarlo. Nada de esto depende de tu sector.',
        items: [
          {
            meta: 'Paso 1',
            title: 'Elige un proceso con reglas escritas',
            body: 'Escoge uno cuya política ya esté en papel y tenga un responsable de negocio: gastos, solicitudes de compra, tickets de servicio. Si nadie puede escribir la regla, aún no está listo para un piloto.',
          },
          {
            meta: 'Paso 2',
            title: 'Escríbelo en la ontología',
            href: '/es/agent-developer/',
            body: 'Convierte la política en objetos, campos, validaciones, pasos de aprobación y permisos. Tu agente de programación puede redactar la definición; el responsable del proceso la revisa como un diff pequeño, cláusula por cláusula.',
          },
          {
            meta: 'Paso 3',
            title: 'Mide tres cifras',
            href: '/es/customer-stories/#evidence',
            body: 'Horas ahorradas, tiempo desde la solicitud hasta la decisión y tasa de errores, cada una frente a un valor de partida tomado antes de empezar. La página de escenarios de referencia enumera qué más debe medir un piloto.',
          },
        ],
      },
      {
        id: 'limits',
        eyebrow: 'Lo que no resuelve',
        title: 'Tres cosas que escribir las reglas no arregla',
        copy:
          'Este enfoque lleva la política escrita a un sistema que la aplica. No hace nada por la parte del trabajo que no está escrita, y es mejor decirlo antes de un piloto que después.',
        items: [
          {
            title: 'Política que nadie ha escrito',
            body: 'Si la regla solo vive en el criterio de un responsable, aún no hay nada que modelar. Escribirla es trabajo de la organización y a menudo lleva más tiempo que construir.',
          },
          {
            title: 'Criterio que nadie sabe expresar',
            body: 'Algunas decisiones se basan en experiencia que nadie ha puesto en palabras: la relación con un proveedor, la historia de un cliente. La IA puede preparar esos casos; debe decidirlos una persona.',
          },
          {
            title: 'Integraciones que aún no existen',
            body: 'Un sistema sin base de datos ni API accesibles seguirá fuera de alcance. La federación es reciente, y escribir en el sistema de origen es un paso deliberado, no lo predeterminado.',
          },
        ],
      },
    ],
    checklistTitle: 'Antes de empezar, confirma',
    checklist: [
      'El proceso tiene una política escrita y un responsable de negocio.',
      'Los registros necesarios se pueden leer, de un sistema propio o por importación.',
      'Están listadas todas las acciones que la IA puede hacer y marcadas las que requieren aprobación.',
      'Hay valores de partida para horas, tiempo de ciclo y tasa de errores.',
      'Todos están de acuerdo en qué no cubrirá el piloto.',
    ],
    faqs: [
      {
        question: '¿Qué es ObjectStack, en una frase?',
        answer: p.t2,
      },
      {
        question: '¿La IA actúa por su cuenta?',
        answer:
          'Solo dentro de la autoridad que le das. Un agente actúa como el usuario que ha iniciado sesión, con sus permisos; las decisiones que requieren aprobación esperan a una persona en un paso del flujo; y los registros que lee y cambia van al mismo registro de auditoría que las acciones de las personas. La auditoría de cada llamada de la IA de la app forma parte de la gobernanza de la IA en Enterprise.',
      },
      {
        question: '¿Podemos llevarnos la ontología?',
        answer: p.e1,
      },
    ],
  } satisfies MarketingPage;

export default page;
