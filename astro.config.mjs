// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

/**
 * URL pública del sitio (para canonical, og:url y og:image absolutas).
 * Prioridad:
 *   1. SITE_URL — dominio propio, si algún día se configura (p. ej. https://ahuizotl.dev).
 *   2. VERCEL_PROJECT_PRODUCTION_URL — la define Vercel al compilar (sin protocolo).
 *   3. Sin definir en local: las URLs quedan relativas.
 */
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

// https://astro.build/config
export default defineConfig({
  site,
  vite: {
    plugins: [tailwindcss()],
  },
});
