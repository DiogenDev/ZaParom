/* Дым для первого экрана.

   Идёт из-за нижней кромки, сносит вправо. Держится низко и слабо,
   чтобы не спорить с заголовком.

   Клуб рисуем в офскрин один раз и дальше только копируем. Радиальный
   градиент сорок раз за кадр стоит дороже, чем весь остальной кадр вместе. */

type Options = { count?: number; seed?: number };

type Particle = {
  x: number;
  y: number;
  r: number;
  grow: number;
  wide: number;
  vx: number;
  vy: number;
  max: number;
  span: number;
  life: number;
  rot: number;
  spin: number;
  wob: number;
  tex: HTMLCanvasElement;
};

export type Smoke = {
  init: () => void;
  warm: (frames: number) => void;
  draw: () => void;
  start: () => void;
  stop: () => void;
};

/* Клуб дыма. Чистый радиальный градиент даёт ровный ватный шар, поэтому
   внутрь кладём шум в четыре октавы и гасим его к краю спрайта. Именно
   эта внутренняя рвань и читается как дым, когда клубы наезжают друг
   на друга. */
function makePuff(size: number, seed: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d");
  if (!g) return c;

  const img = g.createImageData(size, size);
  const d = img.data;

  let n = seed >>> 0;
  const rand = () => (n = (n * 1664525 + 1013904223) >>> 0) / 4294967296;

  const octaves = [
    { cells: 3, amp: 0.55, grid: new Float32Array(0) },
    { cells: 6, amp: 0.26, grid: new Float32Array(0) },
    { cells: 12, amp: 0.13, grid: new Float32Array(0) },
    { cells: 24, amp: 0.06, grid: new Float32Array(0) },
  ];
  for (const oc of octaves) {
    oc.grid = new Float32Array((oc.cells + 1) * (oc.cells + 1));
    for (let i = 0; i < oc.grid.length; i++) oc.grid[i] = rand();
  }

  const fade = (t: number) => t * t * (3 - 2 * t);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let v = 0;
      for (const oc of octaves) {
        const fx = (x / size) * oc.cells;
        const fy = (y / size) * oc.cells;
        const ix = Math.floor(fx);
        const iy = Math.floor(fy);
        const tx = fade(fx - ix);
        const ty = fade(fy - iy);
        const row = oc.cells + 1;
        const a = oc.grid[iy * row + ix];
        const b = oc.grid[iy * row + ix + 1];
        const c1 = oc.grid[(iy + 1) * row + ix];
        const d1 = oc.grid[(iy + 1) * row + ix + 1];
        const top = a + (b - a) * tx;
        const bot = c1 + (d1 - c1) * tx;
        v += oc.amp * (top + (bot - top) * ty);
      }

      const dx = (x - size / 2) / (size / 2);
      const dy = (y - size / 2) / (size / 2);
      const fall = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
      // порог отрезает муть, степень вытягивает жгуты
      const a = Math.pow(Math.max(0, v * fall * fall * 2.1 - 0.16), 1.5);

      const p = (y * size + x) * 4;
      d[p] = 228;
      d[p + 1] = 238;
      d[p + 2] = 255;
      d[p + 3] = Math.min(255, a * 255);
    }
  }

  g.putImageData(img, 0, 0);
  return c;
}

export function makeSmoke(canvas: HTMLCanvasElement, opts: Options = {}): Smoke {
  const count = opts.count ?? 46;
  const ctx = canvas.getContext("2d");

  // Генератор со своим зерном: раскладка дыма должна повторяться,
  // иначе макет расходится с сайтом.
  let s = (opts.seed ?? 20260812) >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

  const puffs = [
    makePuff(128, (opts.seed ?? 20260812) ^ 0x9e37),
    makePuff(128, (opts.seed ?? 20260812) ^ 0x51ed),
    makePuff(128, (opts.seed ?? 20260812) ^ 0xc2b2),
  ];

  let w = 0;
  let h = 0;
  const parts: Particle[] = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Мелкие клубы живут ниже и ярче, крупные висят выше и почти прозрачны:
  // так у полосы появляется глубина, а не одна плоская вата.
  function reset(p: Particle, seeded: boolean) {
    const big = rnd();
    p.x = -180 + rnd() * w * 0.6;
    p.y = h + 20 + rnd() * 80;
    p.r = 42 + big * big * 130;
    p.grow = 0.03 + rnd() * 0.05;
    p.wide = 1.35 + rnd() * 0.45;
    p.vx = 0.22 + rnd() * 0.34;
    p.vy = -(0.08 + rnd() * 0.16);
    p.max = 0.3 - big * 0.16 + rnd() * 0.05;
    p.span = 1000 + rnd() * 900;
    p.life = seeded ? rnd() * p.span : 0;
    p.rot = rnd() * Math.PI * 2;
    p.spin = (rnd() - 0.5) * 0.0018;
    p.wob = rnd() * Math.PI * 2;
    p.tex = puffs[(rnd() * puffs.length) | 0];
  }

  function step() {
    for (const p of parts) {
      p.life += 1;
      if (p.life > p.span || p.x - p.r > w) reset(p, false);
      p.x += p.vx + Math.sin(p.wob + p.life * 0.0035) * 0.16;
      p.y += p.vy;
      p.r += p.grow;
      p.rot += p.spin;
    }
  }

  function draw() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    for (const p of parts) {
      const a = p.max * Math.sin(Math.PI * Math.min(p.life / p.span, 1));
      if (a <= 0.002) continue;
      ctx.globalAlpha = a;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      // клуб растянут по горизонтали: его тянет тот же снос, что несёт вправо
      ctx.drawImage(p.tex, -p.r * p.wide, -p.r, p.r * 2 * p.wide, p.r * 2);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
  }

  function init() {
    resize();
    parts.length = 0;
    for (let i = 0; i < count; i++) {
      const p = {} as Particle;
      reset(p, true);
      parts.push(p);
    }
  }

  // Прогон без отрисовки: дым уже висит в воздухе к моменту, когда человек
  // увидел экран, а не начинает собираться у него на глазах.
  function warm(frames: number) {
    for (let i = 0; i < frames; i++) step();
  }

  let raf = 0;
  function loop() {
    step();
    draw();
    raf = requestAnimationFrame(loop);
  }

  return {
    init,
    warm,
    draw,
    start() {
      if (!raf) raf = requestAnimationFrame(loop);
    },
    stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    },
  };
}
