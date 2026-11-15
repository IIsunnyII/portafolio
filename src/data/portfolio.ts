/**
 * Datos del portafolio — PLACEHOLDERS.
 * Se reemplazarán con la información real del usuario al terminar diseño y funcionalidad.
 */

export type MenuId = 'about' | 'projects' | 'skills' | 'contact';

export interface MenuItem {
  id: MenuId;
  /** Etiqueta estilo GoW2 mostrada en el menú */
  label: string;
  /** Sección real del portafolio */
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

export interface SocialLink {
  label: string;
  url: string;
  icon?: string;
}

export const menu: MenuItem[] = [
  { id: 'about', label: 'Solo Campaign', section: 'Acerca de Mí', description: 'Conoce la historia detrás del desarrollador.' },
  { id: 'projects', label: 'Multiplayer / Horde', section: 'Proyectos', description: 'Despliegues completados en el campo de batalla.' },
  { id: 'skills', label: 'War Journal', section: 'Habilidades y Experiencia', description: 'Arsenal técnico y registro de servicio.' },
  { id: 'contact', label: 'Credits', section: 'Contacto y Redes', description: 'Establece comunicación con el escuadrón.' },
];

export const profile: Profile = {
  name: 'Nombre Apellido',
  role: 'Software Developer',
  location: 'Ciudad, País',
  summary:
    'Resumen profesional de ejemplo. Aquí irá una breve presentación: qué construyes, qué te motiva y qué tipo de equipos buscas. Se reemplazará con información real.',
  status: 'Disponible para nuevas oportunidades',
};

export const projects: Project[] = [
  { title: 'Proyecto Alfa', description: 'Descripción de ejemplo del proyecto.', stack: ['TypeScript', 'Astro'], repoUrl: '#' },
  { title: 'Proyecto Bravo', description: 'Descripción de ejemplo del proyecto.', stack: ['Node.js', 'PostgreSQL'], repoUrl: '#' },
  { title: 'Proyecto Charlie', description: 'Descripción de ejemplo del proyecto.', stack: ['C#', 'Unity'], repoUrl: '#' },
];

export const skills: SkillGroup[] = [
  { category: 'Frontend', items: ['HTML', 'CSS', 'TypeScript'] },
  { category: 'Backend', items: ['Node.js', 'SQL'] },
  { category: 'Herramientas', items: ['Git', 'Docker'] },
];

export const experience: Experience[] = [
  { company: 'Empresa Ejemplo', position: 'Desarrollador', period: '2024 — Presente', highlights: ['Logro de ejemplo 1', 'Logro de ejemplo 2'] },
];

export const socials: SocialLink[] = [
  { label: 'GitHub', url: '#' },
  { label: 'LinkedIn', url: '#' },
  { label: 'Email', url: 'mailto:correo@ejemplo.com' },
];
