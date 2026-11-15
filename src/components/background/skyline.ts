/** Generador determinista de siluetas de ruinas (mismo resultado en cada build). */

export function createRng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export interface Skyline {
  /** Silueta rellena de edificios en ruinas */
  body: string;
  /** Vigas/varillas rotas que sobresalen */
  beams: string;
}

export function skylinePath(
  seed: number,
  width: number,
  height: number,
  minH: number,
  maxH: number,
): Skyline {
  const r = createRng(seed);
  const f = (n: number) => n.toFixed(1);
  let x = 0;
  let body = `M0 ${height}`;
  let beams = '';

  while (x < width) {
    const w = 30 + r() * 120;
    const h = minH + r() * (maxH - minH);
    const top = height - h;
    body += ` L${f(x)} ${f(top)}`;

    // Techo quebrado
    const steps = 2 + Math.floor(r() * 4);
    for (let i = 1; i <= steps; i++) {
      const sx = x + (w * i) / steps;
      const jag = Math.min(height, top + (r() - 0.35) * h * 0.3);
      body += ` L${f(sx)} ${f(jag)}`;
    }

    // Vigas expuestas
    if (r() > 0.55) {
      const bx = x + r() * w;
      const by = top + 8;
      const ang = (r() - 0.5) * 1.2;
      const len = 25 + r() * 70;
      beams += ` M${f(bx)} ${f(by)} L${f(bx + Math.sin(ang) * len)} ${f(by - Math.cos(ang) * len)}`;
    }

    x += w;

    // Huecos con escombros entre edificios
    if (r() > 0.7) {
      const gap = 8 + r() * 30;
      const rubble = height - (5 + r() * minH * 0.4);
      body += ` L${f(x)} ${f(rubble)} L${f(x + gap)} ${f(rubble + r() * 8)}`;
      x += gap;
    }
  }

  body += ` L${width} ${height} Z`;
  return { body, beams };
}
