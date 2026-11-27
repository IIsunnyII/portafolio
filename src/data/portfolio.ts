/**
 * Datos del portafolio — basados en el CV de Ahuizotl Morales (Ingeniero de Sistemas Jr. · Desarrollador Fullstack).
 */

export type MenuId = 'about' | 'projects' | 'skills' | 'contact';

export interface MenuItem {
  id: MenuId;
  /** Nombre de la sección mostrado en el menú, el HUD y la vista */
  section: string;
  /** Nombre en clave mostrado en la cabecera de la vista («Sección 03 — War Journal») */
  codename: string;
  /** Texto del panel HUD derecho */
  description: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  summary: string;
  /** Rango / puesto formal (p. ej. «Ingeniero de Sistemas Jr.») */
  rank?: string;
  /** Estado mostrado en el HUD (p. ej. disponibilidad) */
  status: string;
  avatar?: string;
  /** PDF del CV descargable desde el menú (en /public) */
  cvUrl?: string;
  /** Descripción corta (≤155 caracteres) para buscadores y vistas previas */
  metaDescription: string;
}

export interface Project {
  title: string;
  description: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  itchUrl?: string;
  image?: string;
  /** Tipo de despliegue mostrado en la tarjeta (p. ej. «Videojuego», «Web») */
  kind: string;
  /** Proyecto destacado: va primero y lleva la etiqueta «Destacado» */
  featured?: boolean;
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
  /** Texto visible junto a la etiqueta (usuario, correo…) */
  handle: string;
  /** Botón de mando que abre el enlace dentro de la vista de contacto */
  button: 'A' | 'X' | 'Y';
}

export const menu: MenuItem[] = [
  { id: 'about', section: 'Acerca de Mí', codename: 'Expediente', description: 'Perfil, formación y objetivos del desarrollador.' },
  { id: 'projects', section: 'Proyectos', codename: 'Proyectos', description: 'Despliegues completados en el campo de batalla.' },
  { id: 'skills', section: 'Habilidades y Experiencia', codename: 'War Journal', description: 'Arsenal técnico, registro de servicio y formación.' },
  { id: 'contact', section: 'Contacto y Redes', codename: 'Credits', description: 'Establece comunicación con el escuadrón.' },
];

export const profile: Profile = {
  name: 'Ahuizotl Morales',
  role: 'Desarrollador Fullstack',
  rank: 'Ingeniero de Sistemas Jr.',
  location: 'Cancún, México',
  summary:
    'T.S.U. titulado en Desarrollo de Software y estudiante de Ingeniería en Desarrollo de Software y Gestión. Me enfoco en diseñar bases de datos relacionales, escribir consultas SQL (SQL Server y MySQL) y conectarlas con el backend y con interfaces en HTML5, CSS y JavaScript. Uso asistentes de IA a diario para acelerar el desarrollo y depurar código. Busco aportar en desarrollo, optimización y soporte de sistemas.',
  status: 'Disponible para home office',
  avatar: '/assets/avatar.jpg',
  cvUrl: '/assets/cv/CV_Ahuizotl_Morales.pdf',
  metaDescription:
    'Ahuizotl Morales, desarrollador fullstack en Cancún: bases de datos SQL Server y MySQL, Python, Node.js y React. Proyectos, experiencia y contacto.',
};

export const projects: Project[] = [
  {
    title: "Don't Pet Me",
    kind: 'Videojuego 3D',
    featured: true,
    description:
      'Videojuego 3D desarrollado en equipo con Unity, protagonizado por Mochi, un hámster. Varios niveles, HUD con controles y sistema de guardado de partida.',
    stack: ['Unity', 'C#', 'Git'],
    repoUrl: 'https://github.com/BryanChuc2509/DontPetMe',
    itchUrl: 'https://iisunnyii29.itch.io/dont-petme',
    image: '/assets/projects/dont-pet-me.jpg',
  },
  {
    title: 'Portafolio interactivo',
    kind: 'Web · Frontend',
    featured: true,
    description:
      'Este sitio: un menú estilo consola con navegación por teclado, mouse y control (Gamepad API), fondo animado por capas y secciones a pantalla completa.',
    stack: ['Astro', 'Tailwind CSS', 'TypeScript'],
    image: '/assets/projects/portafolio.jpg',
    repoUrl: 'https://github.com/IIsunnyII/portafolio',
    liveUrl: 'https://ahuizotl-morales.vercel.app',
  },
  {
    title: 'Sitio web de consultoría de software',
    kind: 'Web · Trabajo en equipo',
    description:
      'Sitio de una consultoría de software desarrollado en equipo con ramas, pull requests revisados y CI en GitHub Actions; Lighthouse 100 y despliegue en GitHub Pages.',
    stack: ['Astro', 'Tailwind CSS', 'TypeScript', 'GitHub Actions'],
  },
  {
    title: 'Sitio de eventos — Moria MKT',
    kind: 'Web · Backend',
    description:
      'Base de datos en MySQL y lógica de backend con Python y Node.js para gestionar eventos y actividades recreativas, conectada con el frontend y probada para asegurar su funcionamiento.',
    stack: ['MySQL', 'Python', 'Node.js', 'JavaScript'],
  },
  {
    title: 'Bases de datos en SQL Server',
    kind: 'Bases de datos · Académico',
    description:
      'Proyecto en la Universidad Tecnológica de Cancún: creación de tablas y relaciones, y consultas SQL para obtener y revisar información.',
    stack: ['SQL Server', 'Consultas SQL'],
  },
];

export const skills: SkillGroup[] = [
  {
    category: 'Bases de datos',
    items: ['SQL Server', 'MySQL', 'MySQL Workbench', 'Diseño de esquemas relacionales', 'Consultas SQL'],
  },
  { category: 'Frontend', items: ['HTML5', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Wireframes y prototipos'] },
  { category: 'Backend', items: ['Python', 'Node.js', 'Conexión backend–frontend'] },
  { category: 'Inteligencia artificial', items: ['Ingeniería de prompts con asistentes de IA'] },
  { category: 'Otras herramientas', items: ['TypeScript', 'Astro', 'Git', 'GitHub Actions', 'Unity', 'C#'] },
  {
    category: 'Habilidades profesionales',
    items: ['Comunicación', 'Trabajo en equipo', 'Entrega en tiempo', 'Investigación de usuarios', 'Diseño UI'],
  },
];

export const experience: Experience[] = [
  {
    company: 'Moria MKT',
    position: 'Desarrollador Backend',
    period: 'May 2025 — Jul 2025',
    highlights: [
      'Diseñé y desarrollé la base de datos en MySQL de un sitio web para la organización de eventos y actividades recreativas.',
      'Desarrollé la lógica del backend con Python y Node.js para gestionar la información de eventos y actividades.',
      'Conecté el backend con el frontend y realicé pruebas para asegurar su correcto funcionamiento.',
    ],
  },
];

export const education: Education[] = [
  {
    title: 'Ingeniería en Desarrollo de Software y Gestión',
    institution: 'Universidad Tecnológica de Cancún',
    period: '2025 — En curso',
  },
  {
    title: 'T.S.U. en Desarrollo de Software (Titulado)',
    institution: 'Universidad Tecnológica de Cancún',
    period: '2023 — 2025',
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
  {
    title: 'The Cybersecurity Landscape',
    institution: 'Cisco Networking Academy',
    period: '2026',
  },
];

export const socials: SocialLink[] = [
  { label: 'GitHub', handle: 'IIsunnyII', url: 'https://github.com/IIsunnyII', button: 'X' },
  { label: 'Correo', handle: 'Ahuizotl2912@gmail.com', url: 'mailto:Ahuizotl2912@gmail.com', button: 'A' },
  // Pendiente: LinkedIn → { label: 'LinkedIn', handle: '…', url: 'https://www.linkedin.com/in/…', button: 'Y' },
];
