// Copia estática sincronizada a mano con backend/projects.json.
// Se usa para que el HTML pre-renderizado (SSG) incluya los proyectos reales
// sin depender de un fetch al backend en tiempo de build.
// Si se agrega/edita un proyecto real en el backend, actualizar también acá.

export type ProjectStatus = 'completed' | 'in-progress';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  url: string;
  status: ProjectStatus;
  ctaLabel?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'ZConnect',
    description:
      'Sistema de chat interno empresarial que conecta a todo tu equipo en tiempo real, sin depender de internet ni de las redes personales de cada empleado. Ideal para plantas, depósitos y operaciones donde la comunicación rápida es crítica: mensajes instantáneos, cero uso de dispositivos personales en el piso de trabajo y un entorno más seguro, con menos distracciones y menos riesgo de accidentes.',
    image: '/projects/zconnect.png',
    tags: ['Angular', 'NestJS', 'Tauri'],
    url: 'https://wa.me/543471330560?text=Hola%20Zencode%21%20Quiero%20solicitar%20una%20demo%20de%20ZConnect',
    status: 'in-progress',
    ctaLabel: 'Solicitar demo',
  },
  {
    id: 2,
    title: 'ZSphere',
    description:
      'Sistema de ventas moderno y flexible, pensado para adaptarse a cualquier tipo de negocio. Personalizá procesos, pantallas y funciones a tu gusto para tener una herramienta de venta que trabaja como vos trabajás, no al revés.',
    image: '/projects/zsphere.png',
    tags: ['Angular', 'Node.js'],
    url: 'https://wa.me/543471330560?text=Hola%20Zencode%21%20Quiero%20solicitar%20una%20demo%20de%20ZSphere',
    status: 'in-progress',
    ctaLabel: 'Solicitar demo',
  },
  {
    id: 3,
    title: 'Wapia',
    description:
      'Bots inteligentes para WhatsApp, potenciados con IA y armados a medida según lo que tu negocio necesite: asistente personal, atención de delivery, ventas o soporte al cliente. Automatizá las conversaciones que hoy te quitan tiempo y dejá que la IA responda, tome pedidos y cierre ventas las 24 horas. Registrate y probalo gratis por 14 días, sin tarjeta.',
    image: '/projects/wapia.png',
    tags: ['Node.js', 'WhatsApp API', 'IA / Claude'],
    url: 'https://wapia.com.ar',
    status: 'completed',
  },
  {
    id: 4,
    title: 'Rufina Web',
    description:
      'Sitio web desarrollado para Rufina Estética, centro de belleza, cosmética y cuidado personal en Armstrong, Santa Fe. Una web pensada para mostrar sus servicios —maquillaje, depilación tradicional, limpieza facial y masajes relajantes— y facilitar el contacto directo por WhatsApp, con una presentación prolija que refleja la identidad de la marca y ayuda a captar y fidelizar clientas.',
    image: '/projects/rufina.png',
    tags: ['Angular'],
    url: 'https://rufinaestetica.com.ar',
    status: 'completed',
  },
  {
    id: 5,
    title: 'ZShop',
    description:
      'Tu tienda online, hecha a medida y sin plantillas genéricas. Diseñamos y desarrollamos un e-commerce propio para cada negocio, adaptado a tu marca, tus productos y la forma en que querés vender.',
    image: '/projects/zshop.png',
    tags: ['Angular', 'Node.js'],
    url: 'https://zencode.com.ar/zshopping/',
    status: 'in-progress',
    ctaLabel: 'Ver demo',
  },
  {
    id: 6,
    title: 'ZResolve',
    description:
      'Plataforma de incidencias para gestionar el soporte de tu empresa, tanto interno como de atención al cliente: registrá, asigná y resolvé cada caso en un solo lugar. Las incidencias se cargan desde la web o por WhatsApp a través de Wapia: el cliente manda su requerimiento y el registro se genera solo, con seguimiento por link personal y avisos automáticos del progreso. Incluye métricas, reseñas y datos para medir el desempeño de tu operación.',
    image: '/projects/zresolve.png',
    tags: ['Angular', 'NestJS', 'WhatsApp API'],
    url: 'https://zencode.com.ar/incidencias/',
    status: 'completed',
    ctaLabel: 'Ir al portal',
  },
  {
    id: 7,
    title: 'Timeway',
    description:
      'Aplicación web, PWA y Android para gestionar turnos y reservas en cualquier rubro. Cualquier negocio, local, pyme o emprendimiento que trabaje con turnos puede sumarse, y los clientes reservan sin complicaciones. Un mismo usuario puede ser cliente, dueño o empleado: ve sus turnos reservados, y los locales tienen su agenda completa y métricas de su actividad.',
    image: '/projects/timeway.png',
    tags: ['Angular', 'PWA', 'Android'],
    url: 'https://zencode.com.ar/ztick/',
    status: 'in-progress',
    ctaLabel: 'Probar',
  },
  {
    id: 8,
    title: 'Finetech',
    description:
      'Aplicación para llevar tus finanzas personales al día: resumen mensual, movimientos de ingresos y gastos, gastos fijos y metas de ahorro, todo en un solo lugar. Disponible en la web y como app Android, con respaldo y sincronización de tus datos.',
    image: '/projects/finetech.png',
    tags: ['Web', 'Android', 'Node.js'],
    url: 'https://zencode.com.ar/finetech/',
    status: 'in-progress',
    ctaLabel: 'Probar',
  },
  {
    id: 9,
    title: 'ZRest',
    description:
      'Sistema de gestión para bares y restaurantes: plano de mesas en tiempo real con estados (libre, ocupada, reservada), comandas, y todo el salón sincronizado entre dispositivos. Una herramienta ágil para que el equipo atienda más rápido y con menos errores.',
    image: '/projects/zrest.png',
    tags: ['Angular', 'NestJS', 'Tiempo real'],
    url: 'https://wa.me/543471330560?text=Hola%20Zencode%21%20Quiero%20solicitar%20una%20demo%20de%20ZRest',
    status: 'in-progress',
    ctaLabel: 'Solicitar demo',
  },
];
