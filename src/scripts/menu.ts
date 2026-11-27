/**
 * Navegación del menú principal estilo consola.
 * Teclado: ↑/↓ (o W/S) navegar · Enter/Espacio (A) entrar · Esc/Retroceso (B) volver · Q/E (LB/RB) cambiar sección.
 * Mando: D-pad / stick, A, B, X, Y, LB, RB mediante la Gamepad API.
 * Dentro de una vista, A/X/Y activan el elemento con `data-shortcut` correspondiente (p. ej. canales de contacto).
 */

type Action = 'up' | 'down' | 'left' | 'right' | 'select' | 'back' | 'prev' | 'next' | 'x' | 'y';

export function initMenu(): void {
  const items = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-menu-item]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-hud-panel]'));
  const hud = document.querySelector<HTMLElement>('[data-hud]');
  const nav = items[0]?.closest('nav');
  if (items.length === 0) return;

  /**
   * Alinea la caja de descripción con la opción seleccionada (sólo escritorio).
   * Usa transform vía --sel-y: no cambia el layout, así que no puede provocar
   * el re-centrado del menú bajo el cursor.
   */
  function positionHud(): void {
    if (!hud || !nav) return;
    const item = items[index];
    if (!item || !window.matchMedia('(min-width: 1024px)').matches) {
      hud.style.setProperty('--sel-y', '0px');
      return;
    }
    const y = item.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    hud.style.setProperty('--sel-y', `${Math.round(y)}px`);
  }
  window.addEventListener('resize', () => positionHud());

  let index = 0;

  const openDialog = () => document.querySelector<HTMLDialogElement>('dialog[open]');
  const dialogFor = (i: number) =>
    document.getElementById(`view-${items[i]?.dataset.id ?? ''}`) as HTMLDialogElement | null;

  function setActive(i: number, focus = true): void {
    index = (i + items.length) % items.length;
    const id = items[index]?.dataset.id;
    items.forEach((el, j) => {
      const active = j === index;
      el.classList.toggle('is-active', active);
      if (active) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
    // Los paneles se ocultan con visibility (no display) para que el HUD no cambie de altura.
    panels.forEach((p) => {
      const on = p.dataset.id === id;
      p.toggleAttribute('data-off', !on);
      if (on) p.removeAttribute('aria-hidden');
      else p.setAttribute('aria-hidden', 'true');
    });
    positionHud();
    if (focus) items[index]?.focus({ preventScroll: true });
  }

  function open(i = index): void {
    setActive(i, false);
    const dlg = dialogFor(index);
    if (dlg && !dlg.open) dlg.showModal();
  }

  function close(): void {
    const dlg = openDialog();
    if (!dlg) return;
    dlg.close();
  }

  /** Cambia de sección; si hay una vista abierta, abre la siguiente. */
  function cycle(delta: number): void {
    // Calcular el destino ANTES de cerrar: al cerrar, el navegador devuelve el foco
    // al elemento previo y su evento `focus` reescribe `index`.
    const target = index + delta;
    const wasOpen = Boolean(openDialog());
    if (wasOpen) openDialog()?.close();
    // Enfocar el ítem destino antes de abrir, para que al cerrar la vista el foco vuelva a él.
    setActive(target, true);
    if (wasOpen) open(index);
  }

  /** Activa el atajo (A/X/Y) de la vista abierta, con un destello visual. */
  function shortcut(btn: 'A' | 'X' | 'Y'): boolean {
    // Ignora atajos de paneles inactivos (p. ej. el detalle de un proyecto no seleccionado)
    const target = Array.from(
      openDialog()?.querySelectorAll<HTMLElement>(`[data-shortcut="${btn}"]`) ?? [],
    ).find((el) => !el.closest('[data-off]'));
    if (!target) return false;
    target.classList.add('is-pressed');
    window.setTimeout(() => target.classList.remove('is-pressed'), 180);
    target.click();
    return true;
  }

  function run(action: Action): void {
    const inView = Boolean(openDialog());
    switch (action) {
      case 'up':
        if (!inView) setActive(index - 1);
        break;
      case 'down':
        if (!inView) setActive(index + 1);
        break;
      case 'select':
        if (inView) shortcut('A');
        else open();
        break;
      case 'left':
      case 'right':
        // Navegación horizontal dentro de la vista (p. ej. ranuras de Proyectos)
        openDialog()?.dispatchEvent(new CustomEvent('view:nav', { detail: action === 'left' ? -1 : 1 }));
        break;
      case 'x':
        if (inView) shortcut('X');
        else document.querySelector<HTMLElement>('[data-cv]')?.click();
        break;
      case 'y':
        if (inView) shortcut('Y');
        break;
      case 'back':
        close();
        break;
      case 'prev':
        cycle(-1);
        break;
      case 'next':
        cycle(1);
        break;
    }
  }

  // Ratón / táctil sobre los elementos del menú
  items.forEach((el, i) => {
    el.addEventListener('pointerenter', () => {
      // Si el foco de teclado está en el menú, moverlo con el ratón: así Enter abre
      // el ítem resaltado y no el que conservaba el foco.
      const keyboardInMenu = items.includes(document.activeElement as HTMLButtonElement);
      setActive(i, keyboardInMenu);
    });
    el.addEventListener('focus', () => setActive(i, false));
    el.addEventListener('click', () => open(i));
  });

  // Botones de controles en pantalla
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const btn = target?.closest<HTMLElement>('[data-action]');
    if (btn?.dataset.action) {
      run(btn.dataset.action as Action);
      return;
    }
    // Clic en el fondo del dialog (fuera del panel) cierra
    if (target instanceof HTMLDialogElement && target.open) close();
  });

  // Al cerrar cualquier vista, devolver el foco al menú
  document.querySelectorAll<HTMLDialogElement>('dialog[data-view]').forEach((dlg) => {
    dlg.addEventListener('close', () => {
      if (!openDialog()) items[index]?.focus({ preventScroll: true });
    });
  });

  // Teclado
  const isTyping = (el: Element | null) =>
    el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || (el as HTMLElement | null)?.isContentEditable;

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isTyping(document.activeElement)) return;
    const inView = Boolean(openDialog());
    const onMenuItem = document.activeElement instanceof HTMLElement && 'menuItem' in document.activeElement.dataset;
    const key = e.key.toLowerCase();

    let action: Action | null = null;
    if (!inView && (key === 'arrowup' || key === 'w')) action = 'up';
    else if (!inView && (key === 'arrowdown' || key === 's')) action = 'down';
    else if (!inView && (key === 'enter' || key === ' ') && !onMenuItem) action = 'select';
    else if (inView && key === 'backspace') action = 'back';
    else if (inView && key === 'a') action = 'select';
    else if (key === 'x') action = 'x';
    else if (inView && key === 'y') action = 'y';
    else if (inView && key === 'arrowleft') action = 'left';
    else if (inView && key === 'arrowright') action = 'right';
    else if (key === 'q' || key === 'pageup') action = 'prev';
    else if (key === 'e' || key === 'pagedown') action = 'next';
    // Esc lo gestiona el <dialog> nativo; Enter/Espacio sobre un botón ya dispara click.

    if (action) {
      e.preventDefault();
      run(action);
    }
  });

  initGamepad(run);
  setActive(0, false);
}

/** Soporte de mando con detección de flancos; sólo hace polling mientras hay un mando conectado. */
function initGamepad(run: (a: Action) => void): void {
  if (!('getGamepads' in navigator)) return;

  const map: [number, Action][] = [
    [12, 'up'],
    [13, 'down'],
    [0, 'select'],
    [1, 'back'],
    [2, 'x'],
    [3, 'y'],
    [14, 'left'],
    [15, 'right'],
    [4, 'prev'],
    [5, 'next'],
  ];
  const prev = new Map<string, boolean>();
  let raf = 0;
  let stickLock = 0;

  const loop = (t: number) => {
    const pads = navigator.getGamepads().filter((p): p is Gamepad => p !== null);
    if (pads.length === 0) {
      raf = 0;
      return;
    }
    for (const pad of pads) {
      for (const [btn, action] of map) {
        const key = `${pad.index}:${btn}`;
        const pressed = pad.buttons[btn]?.pressed ?? false;
        if (pressed && !prev.get(key)) run(action);
        prev.set(key, pressed);
      }
      const y = pad.axes[1] ?? 0;
      if (Math.abs(y) > 0.6 && t > stickLock) {
        run(y < 0 ? 'up' : 'down');
        stickLock = t + 220;
      }
    }
    raf = requestAnimationFrame(loop);
  };

  window.addEventListener('gamepadconnected', () => {
    if (!raf) raf = requestAnimationFrame(loop);
  });
}
