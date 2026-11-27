Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

# Decisiones
- **Stack:** Astro 7 + Tailwind CSS 4 (vía `@tailwindcss/vite`) + TypeScript estricto (macOS, Node 24).
- **Ubicación:** `/Users/sunny/gow2-portfolio` (separado del repo de Unity `DontPetMe`).
- **Repositorio:** https://github.com/IIsunnyII/portafolio (público, rama `main`). El token de `gh` está en el llavero de macOS: los comandos `gh`/`git push` deben correr en la terminal del usuario (`run_in_terminal`), no en el Bash aislado.
- **Entorno del Agente:** MCPs (GitHub, Figma, Chrome DevTools); Skills `frontend-design`, `web-design-guidelines`, `systematic-debugging`, `clean-git-attribution` (commits sin firma de IA).
- **Escalabilidad:** Estructura preparada para SDD (`specs/`, `docs/`).
- **Temática:** Réplica del menú de *Gears of War 2*, con la imagen de fondo que aportó el usuario (Crimson Omen en piedra).
- **Fondo:** `BackgroundCompositor.astro` = imagen `public/assets/backgrounds/menu-bg.webp` (1024×576; sustituir por versión en alta resolución con el mismo nombre) + capas animadas: fuego (`mix-blend-mode: screen`), humo, brasas, grano y viñeta. `skyline.ts` queda sólo por `createRng`.
- **Estilo del menú (más fiel al juego):** banda negra translúcida tras el menú, Oswald 500 pequeña con `letter-spacing: .3em`, lista compacta con divisoria antes de la 3.ª opción. Seleccionada: glifo verde **A** (hueco reservado, no mueve el texto), franja oscura con tinte carmesí y texto blanco.
- **Caja de descripción** (`HudPanel`, sustituye al antiguo Tac-Com): caja carmesí degradada con flecha roja hacia la izquierda (clip-path), junto al menú. En ≥1024 px sigue a la opción seleccionada con `transform` vía `--sel-y` (lo calcula `positionHud()` en menu.ts). El desplazamiento va en `.hud-track` y la animación `boot-in` en `.hud` interior: en el mismo elemento, el `transform: none` final de la animación anulaba el desplazamiento.
- **Proyectos (estilo «selección de ranura»):** columnas con insignia original (hexágono + alas en chevrón, NO el emblema del juego), título, tipo, miniatura y datos; la seleccionada en rojo sucio (manchas, moteado y desgaste con feTurbulence + bordes irregulares vía mask-image con feDisplacementMap) y glifo A. Detalle apilado (data-off) debajo. ←/→ y D-pad emiten `view:nav` sobre el dialog; A abre el primer enlace del proyecto seleccionado (`shortcut()` ignora paneles con `data-off`). Don't Pet Me se mantiene SIN capturas del juego de Unity (el usuario no quiere mezclarlo).
- **ViewShell `layout="screen"`** (hoy sólo Proyectos): dialog a pantalla completa sin marco, cabecera visible ni ✕ (h2 `sr-only`), fondo = el mismo fondo animado del menú (backdrop translúcido + `html:has(dialog.view-screen[open]) .main-ui { visibility:hidden }` oculta la interfaz del menú) y fila centrada de pistas (`hints` desde index.astro). Selectores `.view.view-screen` (más específicos que `.view`, que se declara después). Centrado vertical con `margin-block: auto` en el hijo, no `justify-content: center` (cortaba el contenido al desbordar en móvil).
- **Habilidades y Experiencia (cuaderno, layout screen):** diseño original de cuaderno abierto con papel GASTADO procedural igual que Acerca de Mí (aro y pliegues en posiciones distintas por página vía `--ring-x/--fold-x`; halo claro sólo en `.row:not(:hover)`) (sin emblemas ni textos del juego). Izquierda «Arsenal» (casilla ☒ = usada en algún proyecto, guía punteada, ×N); las categorías que no caben (~20 filas) siguen en la derecha, luego «Registro de servicio» y «Entrenamiento» + sello de totales. Hover: pincel negro del PRIMER diseño (vetas horizontales que se deshilachan + goterones; feTurbulence .04/.6 + feDisplacementMap 12). Clave: el pincel estirado en vertical agranda la distorsión y se come el texto en filas altas. Solución: unión de capas → mitades superior/inferior del mismo pincel (viewBox 0 0 400 20 y 0 20 400 20) con ALTURA FIJA 24px (sólo se estiran a lo ancho) + pincel completo (colas laterales) + núcleo sólido en la caja del texto (tapado por la parte sólida de los bordes). `::before` sobresale 12px arriba/abajo. El usuario rechazó: núcleo rectangular visible, bordes rectos y bordes por piezas repetidos. Las secciones a pantalla completa se configuran en `screenHints` de index.astro.
- **Acerca de Mí (ficha del operador, layout screen):** diseño original inspirado en una pantalla de estadísticas: página de cuaderno al fondo (◀ Perfil del operador ▶) y ficha delante con barra oscura, franja clara con foto + nombre grande, dos columnas etiqueta/valor (perfil | totales reales: proyectos, tecnologías, misiones, entrenamientos, año), «Informe», anillas de carpeta y botón B Cerrar. Sin textos ni datos del juego. Papel MÁS gastado (petición del usuario): manchas, borrones suaves, rayones, fibras, mancha de aro, pliegues, bordes tostados y página de fondo con bordes rasgados; halo claro tenue (`text-shadow`) tras el texto pequeño para que se lea sobre las manchas.
- Barra de controles `fixed` al borde inferior (`.controls-bar`).
- **Componentes:** `menu/MainMenu`, `hud/HudPanel`, `ui/ControlsBar`, `ui/XboxButton`, `views/ViewShell` (+ About/Projects/Skills/Contact).
- **Vistas:** `<dialog>` nativo con `showModal()` (foco atrapado y Esc gratis). Estado y navegación en `src/scripts/menu.ts`.
- **Sistema «expediente militar» (todas las vistas):** cabecera «Sección 0N — {codename}» + indicador de 4 segmentos + línea carmesí; clases compartidas en `global.css`: `dossier-cell/label/value`, `section-title`, `tac-panel`. `font-gears` es alias de Oswald. `codename` en `MenuItem` (Expediente, Proyectos, War Journal, Credits).
- **Contacto:** cada `SocialLink` tiene `button` (A/X/Y) y `handle`; dentro de una vista, A/X/Y (teclado o mando) activan `[data-shortcut]`. War Journal muestra «×N» = proyectos que usan esa tecnología (no niveles inventados).
- **Controles:** ↑↓/W S navegar · Enter (A) entrar · Esc/Retroceso (B) volver · Q/E o RePág/AvPág (LB/RB) cambiar sección · Gamepad API (D-pad, stick, A, B, LB, RB).
- **Fuentes:** auto-alojadas con `@fontsource` (no CDN de Google): Oswald 500–700 (`font-heading`: h1, menú, títulos del HUD y de las vistas), Saira Condensed (`font-condensed`), Chakra Petch (`font-display`), Rajdhani (`font-body`). Sin peticiones externas.
- **Accesibilidad (AA):** `--color-hud` #ff4048 (5,5:1) y `--color-menu-idle` #b4b5b8 + velo oscuro tras el menú en la viñeta (≈6,5:1 sobre fuego). No volver a #e0262b / #8d8e91 (fallaban).
- **SEO/redes:** Layout emite description corta (`profile.metaDescription`), theme-color, Open Graph y Twitter. `og:image` = `public/og-image.jpg` (regenerar con `npm run og`, usa Swift + Oswald). `site` en `astro.config.mjs` = `SITE_URL` o, por defecto, `https://ahuizotl-morales.vercel.app` (no usar `VERCEL_PROJECT_PRODUCTION_URL`: devolvía el dominio autogenerado).
- **Despliegue:** Vercel, **https://ahuizotl-morales.vercel.app** (dominio de producción público). Cada push a `main` publica. Las URLs generadas por despliegue (`portafolio-<hash>-iisunnyiis-projects.vercel.app`) están protegidas por SSO de Vercel: no compartirlas.
- **Iconos:** `favicon.svg` propio (flecha de selección) + `apple-touch-icon.png` 180×180. Se eliminó `favicon.ico` de Astro.
- **Rendimiento móvil:** con `max-width:767px` o `pointer:coarse` se desactivan animaciones de fondo/humo/grano, la mitad de las brasas y los `backdrop-filter`.
- **Tokens:** `@theme` en `src/styles/global.css` (`omen`, `hud`, `steel-*`, `bone`) + clases `hud-frame`, `metal-text`, `kicker`, `chip`, `boot-in`.
- **Menú:** sólo nombres en español (sin etiquetas en inglés ni subtítulos): Acerca de Mí · Proyectos · Habilidades y Experiencia · Contacto y Redes. El HUD y las vistas usan «Sección 0N» como antetítulo.

## Aprendizajes y errores a evitar
- Tailwind 4 no usa `tailwind.config.js`: los tokens van en `@theme` dentro del CSS.
- El preflight de Tailwind pone `margin: 0` a `<dialog>`: añadir `margin: auto` para centrarlo. No poner clases `flex/grid` en el `<dialog>` (anulan el `display: none` cerrado); usar un contenedor interno.
- Si `document.hidden` es true, el panel del navegador de la app está oculto y las capturas salen viejas o a medias: comprobar con getComputedStyle antes de «arreglar» nada.
- Las capturas justo tras abrir un dialog salen vacías por la animación de entrada (0,4 s): esperar ~1 s antes de validar.
- El navegador del panel no resuelve Google Fonts → usar `@fontsource`.
- Los paneles del HUD comparten celda de grid y se ocultan con `data-off` (visibility) + `aria-hidden`, NO con `hidden`: si el HUD cambia de altura, la fila centrada re-centra el menú y el hover oscila entre ítems. Validar con un PerformanceObserver de `layout-shift` (debe dar 0).
- Hover con el foco de teclado en el menú mueve también el foco (si no, Enter abría el ítem enfocado y no el resaltado).
- Al cerrar un `<dialog>`, el navegador devuelve el foco al elemento previo y su `focus` reescribe el índice activo: en `cycle()` calcular el destino antes de cerrar y enfocar el ítem destino antes de abrir.
- Servidor: `npx astro dev --background` (puerto 4321); `npx astro dev stop` para detenerlo.

## Próximos pasos
- [x] Inicializar Astro + Tailwind, `AGENTS.md`, `MEMORY.md`.
- [x] Fondo compuesto, menú, HUD, barra de controles y 4 vistas modales con datos de ejemplo.
- [x] Validado en escritorio y móvil (375 px, sin scroll horizontal).
- [ ] Pulido opcional: pantalla «Presiona Start», sonidos de menú, imagen de fondo real, metadatos Open Graph.
- [ ] Auditoría de accesibilidad/contraste (`web-design-guidelines`).
- [x] Datos reales cargados desde el CV (perfil, experiencia Moria MKT, formación UT Cancún + Cisco, habilidades). Se añadió `education` al modelo y la sección «Formación» en SkillsView.
- [x] GitHub del usuario: https://github.com/IIsunnyII (en Contacto y Redes).
- [x] Foto del usuario en `public/assets/avatar.jpg` (recorte 480×480 centrado en la cara; en B/N sin tinte rojo, sólo viñeta neutra — el usuario pidió quitar el filtro rojo).
- [ ] Pendiente del usuario: URL de LinkedIn, URL de itch.io, confirmar proyecto Don't Pet Me y si incluir Video-Game-Tournament-System. Teléfono y dirección del CV se omitieron a propósito (privacidad).
