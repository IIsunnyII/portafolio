/**
 * Datos del portafolio — basados en el CV de Ahuizotl Morales.
 */

export type MenuId = 'about' | 'projects' | 'skills' | 'contact';

export interface MenuItem {
  id: MenuId;
  /** Nombre de la sección mostrado en el menú, el HUD y la vista */
  section: string;
  /** Texto del panel HUD derecho */
  description: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  summary: string;
  /** Estado mostrado en el HUD (p. ej. disponibilidad) */
  status: string;
  avatar?: string;
}

export interface Project {
  title: string;
  description: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  image?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Experience {
  company: string;
  position: string;
  period: string;
  highlights: string[];
}

export interface Education {
  title: string;
  institution: string;
  period: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon?: string;
}

export const menu: MenuItem[] = [
  { id: 'about', section: 'Acerca de Mí', description: 'Perfil, formación y objetivos del desarrollador.' },
  { id: 'projects', section: 'Proyectos', description: 'Despliegues completados en el campo de batalla.' },
  { id: 'skills', section: 'Habilidades y Experiencia', description: 'Arsenal técnico, registro de servicio y formación.' },
  { id: 'contact', section: 'Contacto y Redes', description: 'Establece comunicación con el escuadrón.' },
];

export const profile: Profile = {
  name: 'Ahuizotl Morales',
  role: 'Desarrollador Backend',
  location: 'Cancún, México',
  summary:
    'Desarrollador backend enfocado en el diseño y desarrollo de bases de datos. Realizo pruebas para garantizar el correcto funcionamiento de cada sistema, creo wireframes y prototipos, y mantengo una comunicación clara para entregar los proyectos a tiempo. Actualmente curso la Ingeniería en Desarrollo de Software y Gestión en la Universidad Tecnológica de Cancún.',
  status: 'Abierto a nuevas oportunidades',
};

export const projects: Project[] = [
  {
    title: 'Sitio de eventos — Moria MKT',
    description:
      'Base de datos de un sitio web para la organización de eventos y actividades recreativas, y su conexión con el frontend para presentar la información.',
    stack: ['MySQL', 'MySQL Workbench', 'JavaScript'],
  },
  {
    title: "Don't Pet Me",
    description:
      'Videojuego 3D desarrollado en equipo con Unity: varios niveles, HUD con controles y sistema de guardado de partida.',
    stack: ['Unity', 'C#', 'Git'],
    repoUrl: 'https://github.com/BryanChuc2509/DontPetMe',
  },
  {
    title: 'Portafolio interactivo',
    description:
      'Este sitio: un menú estilo consola con navegación por teclado, mouse y control (Gamepad API), fondo animado por capas y secciones modales.',
    stack: ['Astro', 'TypeScript', 'Tailwind CSS'],
  },
];

export const skills: SkillGroup[] = [
  { category: 'Backend y datos', items: ['Python', 'MySQL', 'MySQL Workbench', 'Diseño de bases de datos', 'Pruebas'] },
  { category: 'Frontend', items: ['JavaScript', 'React'] },
  { category: 'Diseño UX/UI', items: ['Investigación de usuarios', 'Diseño de interfaz (UI)', 'Wireframes', 'Prototipado'] },
  { category: 'Habilidades blandas', items: ['Colaboración', 'Comunicación', 'Entrega a tiempo'] },
];

export const experience: Experience[] = [
  {
    company: 'Moria MKT',
    position: 'Desarrollo Backend',
    period: 'May 2025 — Jul 2025',
    highlights: [
      'Desarrollo de la base de datos de un sitio web enfocado en la organización de eventos y actividades recreativas.',
      'Implementación y conexión con el frontend para la presentación de la información.',
    ],
  },
];

export const education: Education[] = [
  {
    title: 'Ingeniería en Desarrollo de Software y Gestión',
    institution: 'Universidad Tecnológica de Cancún',
    period: '2025 — Presente',
  },
  {
    title: 'TSU en Desarrollo de Software',
    institution: 'Universidad Tecnológica de Cancún',
    period: '2023 — 2025',
  },
  {
    title: 'The Cybersecurity Landscape',
    institution: 'Cisco Networking Academy',
    period: '2026',
  },
  {
    title: 'Python — principiante e intermedio',
    institution: 'Cisco Networking Academy',
    period: '2025 — 2026',
  },
  {
    title: 'JavaScript — principiante e intermedio',
    institution: 'Cisco Networking Academy',
    period: '2025 — 2026',
  },
];

export const socials: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/IIsunnyII' },
  { label: 'Correo', url: 'mailto:ahuizotl2912@gmail.com' },
  // Pendiente: añadir LinkedIn cuando esté disponible.
];
