/**
 * Navegación del menú principal estilo consola.
 * Teclado: ↑/↓ (o W/S) navegar · Enter/Espacio (A) entrar · Esc/Retroceso (B) volver · Q/E (LB/RB) cambiar sección.
 * Mando: D-pad / stick, A, B, LB, RB mediante la Gamepad API.
 */

type Action = 'up' | 'down' | 'select' | 'back' | 'prev' | 'next';

export function initMenu(): void {
  const items = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-menu-item]'));
  const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-hud-panel]'));
  if (items.length === 0) return;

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
    panels.forEach((p) => (p.hidden = p.dataset.id !== id));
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
    const wasOpen = Boolean(openDialog());
    if (wasOpen) openDialog()?.close();
    setActive(index + delta, !wasOpen);
    if (wasOpen) open(index);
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
        if (!inView) open();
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
    el.addEventListener('pointerenter', () => setActive(i, false));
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
