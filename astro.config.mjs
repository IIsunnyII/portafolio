// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

/**
 * URL pública canónica del sitio (canonical, og:url y og:image absolutas).
 * Es el dominio de producción elegido en Vercel. Para cambiarlo sin tocar el código
 * (p. ej. un dominio propio), definir SITE_URL en las variables de entorno de Vercel.
 * No se usa VERCEL_PROJECT_PRODUCTION_URL: Vercel puede devolver su dominio
 * autogenerado (portafolio-gamma-smoky-28.vercel.app) en lugar del elegido.
 */
const site = process.env.SITE_URL || 'https://ahuizotl-morales.vercel.app';

// https://astro.build/config
export default defineConfig({
  site,
  vite: {
    plugins: [tailwindcss()],
  },
});
