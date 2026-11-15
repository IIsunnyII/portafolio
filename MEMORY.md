Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

# Decisiones
- **Stack:** Astro 7 + Tailwind CSS 4 (vía `@tailwindcss/vite`) + TypeScript estricto (macOS, Node 24).
- **Ubicación:** `/Users/sunny/gow2-portfolio` (separado del repo de Unity `DontPetMe`).
- **Entorno del Agente:** MCPs (GitHub, Figma, Chrome DevTools); Skills `frontend-design`, `web-design-guidelines`, `systematic-debugging`, `clean-git-attribution` (commits sin firma de IA).
- **Escalabilidad:** Estructura preparada para SDD (`specs/`, `docs/`).
- **Temática:** UI inspirada en el menú de *Gears of War 2*. El emblema del cielo es **original** (no el Crimson Omen oficial, que es marca registrada); se puede sustituir por imagen propia.
- **Fondo:** `BackgroundCompositor.astro` 100 % procedural (cielo en gradientes, nubes/humo con `feTurbulence`, ruinas SVG generadas con semilla en `skyline.ts`, fuego con `mix-blend-mode: screen`, brasas, grano, scanlines, viñeta). Prop opcional `image` para foto panorámica en `public/assets/backgrounds/`.
- **Componentes:** `menu/MainMenu`, `hud/HudPanel`, `ui/ControlsBar`, `ui/XboxButton`, `views/ViewShell` (+ About/Projects/Skills/Contact).
- **Vistas:** `<dialog>` nativo con `showModal()` (foco atrapado y Esc gratis). Estado y navegación en `src/scripts/menu.ts`.
- **Controles:** ↑↓/W S navegar · Enter (A) entrar · Esc/Retroceso (B) volver · Q/E o RePág/AvPág (LB/RB) cambiar sección · Gamepad API (D-pad, stick, A, B, LB, RB).
- **Fuentes:** auto-alojadas con `@fontsource` (Chakra Petch display, Rajdhani cuerpo). Sin peticiones externas.
- **Tokens:** `@theme` en `src/styles/global.css` (`omen`, `hud`, `steel-*`, `bone`) + clases `hud-frame`, `metal-text`, `kicker`, `chip`, `boot-in`.
- **Mapeo del Menú:** Solo Campaign → Acerca de Mí · Multiplayer / Horde → Proyectos · War Journal → Habilidades y Experiencia · Credits → Contacto y Redes.

## Aprendizajes y errores a evitar
- Tailwind 4 no usa `tailwind.config.js`: los tokens van en `@theme` dentro del CSS.
- El preflight de Tailwind pone `margin: 0` a `<dialog>`: añadir `margin: auto` para centrarlo. No poner clases `flex/grid` en el `<dialog>` (anulan el `display: none` cerrado); usar un contenedor interno.
- Las capturas justo tras abrir un dialog salen vacías por la animación de entrada (0,4 s): esperar ~1 s antes de validar.
- El navegador del panel no resuelve Google Fonts → usar `@fontsource`.
- Servidor: `npx astro dev --background` (puerto 4321); `npx astro dev stop` para detenerlo.

## Próximos pasos
- [x] Inicializar Astro + Tailwind, `AGENTS.md`, `MEMORY.md`.
- [x] Fondo compuesto, menú, HUD, barra de controles y 4 vistas modales con datos de ejemplo.
- [x] Validado en escritorio y móvil (375 px, sin scroll horizontal).
- [ ] Pulido opcional: pantalla «Presiona Start», sonidos de menú, imagen de fondo real, metadatos Open Graph.
- [ ] Auditoría de accesibilidad/contraste (`web-design-guidelines`).
- [ ] Solicitar información personal del usuario para poblar `src/data/portfolio.ts`.
