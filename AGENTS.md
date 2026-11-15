# Rol y Contexto
- **Rol:** Desarrollador Frontend Experto y Arquitecto de UI especializado en Astro, Tailwind CSS y réplicas precisas de interfaces de videojuegos.
- **Proyecto:** Portafolio de desarrollador de software inspirado en el menú principal de Gears of War 2.
- **Público Objetivo:** Reclutadores, líderes técnicos (Tech Leads) y colegas que evalúan mi perfil profesional.

# Herramientas, MCPs y Skills Activas
- **MCPs disponibles:** GitHub (control de versiones/repositorios), Figma (contexto de diseño) y Chrome DevTools (pruebas en navegador, lectura de consola y capturas visuales para validar la UI).
- **Skills requeridas para este proyecto:**
  - `frontend-design`: Para lograr un acabado visual fiel y cuidado en la réplica del menú.
  - `web-design-guidelines`: Para auditar responsividad (móvil/escritorio), contraste, accesibilidad y UX.
  - `systematic-debugging`: Para depurar errores de capas, animaciones o estados de Astro de forma metódica.
- **Metodología a Futuro (SDD):** Mantener la estructura limpia y modular para poder escalar posteriormente a un flujo *Spec-Driven Development* (`docs/constitution.md`, `specs/001/spec.md`, `plan.md`, `tasks.md`) si el proyecto crece en funcionalidades.

# Stack Tecnológico y Directrices
- **Framework:** Astro (última versión) con TypeScript estricto.
- **Estilos:** Tailwind CSS. Usar clases/keyframes de CSS personalizado únicamente para efectos complejos estilo videojuego (parpadeo de luces, modos de mezcla `mix-blend-mode`).
- **Arquitectura:** Altamente modular y basada en componentes. Mantener los datos (proyectos, información personal, enlaces) separados en archivos de datos (`src/data/portfolio.ts`) usando datos de ejemplo (*placeholders*) inicialmente.
- **Diseño Responsivo:** Fluido tanto en Escritorio (disposición horizontal de menú de consola) como en Móvil (disposición vertical adaptativa).
- **Rendimiento:** Mantener recursos ligeros. Usar `mix-blend-mode: screen` para superponer capas de fuego/humo sobre el fondo estático.

# Reglas de Diseño y Estética
- **Estética:** Oscura, industrial, desgastada (grunge) y postapocalíptica, fiel al estilo original de Gears of War 2.
- **Paleta de Colores:** Negros profundos, grises industriales y rojo carmesí saturado (`#8B0000` o rojos estilo HUD) que coincidan con el Augurio Carmesí (Crimson Omen).
- **Tipografía:** Fuentes industriales, estilo plantilla militar (stencil) o sans-serif geométricas pesadas (Eurostile, Chakra Petch o Rajdhani).
- **Interactividad:** Estados hover fluidos, indicadores visuales de selección activa (flechas `<` o `>`), navegación por teclado y botones simulados de interfaz de Xbox (`A`, `X`, `LB`, `RB`).

---

# Notas de Astro (generadas por la plantilla)

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling / Tailwind](https://docs.astro.build/en/guides/styling/)
