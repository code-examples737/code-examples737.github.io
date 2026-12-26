// Препятствия в воздухе. Без DOM. Каждое препятствие собрано из капсул (отрезок a-b и радиус r), время t в секундах.
// Движение зависит только от t, поэтому на подготовке видно, куда всё придёт, и прыжок можно подгадать.
(function (root) {
  'use strict';
  const cap = (ax, ay, bx, by, r, mat) => ({ ax, ay, bx, by, r, mat });
  const wave = (h, t) => Math.sin(2 * Math.PI * (t / h.period + (h.phase || 0)));

  // Бочка и ворота: run = { t: секунд с начала прыжка, delay: когда игрок отпускает бочку }. roll: сколько катится, lift: за сколько ворота встают, hold: сколько стоят, drop: за сколько падают.
  const GATE = { roll: 1.15, lift: 0.22, hold: 1.1, drop: 0.2 };
  const rolled = run => run && run.t > 0 ? Math.max(0, Math.min(1, (run.t - run.delay) / GATE.roll)) ** 2 : 0;
  /** Насколько подняты ворота, 0..1. */
  function lifted(run) {
    if (!run || !(run.t > 0)) return 0;
    const t = run.t - run.delay - GATE.roll;
    return t < 0 ? 0 : t < GATE.lift ? t / GATE.lift : t < GATE.lift + GATE.hold ? 1 : Math.max(0, 1 - ((t - GATE.lift - GATE.hold) / GATE.drop) ** 2);
  }
  const barrel = (h, run) => { const k = rolled(run); return { x: h.x0 + 0.4 + (h.x1 - h.x0 - 0.2) * k, y: h.y0 + 0.42 + (h.y1 - h.y0) * Math.min(1, (0.4 + (h.x1 - h.x0 - 0.2) * k) / (h.x1 - h.x0)), k }; };

  const KINDS = {
    portal: () => [], // сквозь портал пролетают
    beam: h => [cap(h.x0, h.y, h.x1, h.y, 0.1, 'iron')], // железная балка, к ней липнут магнитные ботинки
    ring: () => [], // кольцо для крюка, об него не ударишься
    chute: (h, t, held, run) => { const b = barrel(h, run); return [cap(h.x0, h.y0, h.x1, h.y1, 0.07, 'wood'), cap(b.x, b.y, b.x, b.y, 0.34, 'wood')]; },
    // стена с проёмом, решётка уезжает вверх
    gate: (h, t, held, run) => { const up = lifted(run) * (h.open - 0.1); return [cap(h.x, h.y + h.open + 0.25, h.x, h.y + h.high, 0.25, 'stone'), cap(h.x, h.y + up + 0.08, h.x, h.y + up + h.open - 0.1, 0.08, 'wood')]; },
    // кольцо на шесте: пролететь можно сквозь него, над ним или под трапецией
    hoop: h => [cap(h.x, h.y - h.r, h.x, h.y - h.r, 0.08, 'wood'), cap(h.x, h.y + h.r, h.x, h.y + h.r, 0.08, 'wood'), cap(h.x, h.floor, h.x, h.y - h.r, 0.07, 'wood')],
    trapeze: (h, t, held) => { const a = bob(h, t, held); return [cap(a.x - Math.cos(a.a) * 0.5, a.y - Math.sin(a.a) * 0.5, a.x + Math.cos(a.a) * 0.5, a.y + Math.sin(a.a) * 0.5, 0.07, 'wood')]; },
    // каменный зуб от y0 к острию y1
    fang: h => { const out = []; for (let i = 0; i < 9; i++) { const k = i / 9, m = (i + 1) / 9; out.push(cap(h.x, h.y0 + (h.y1 - h.y0) * k, h.x, h.y0 + (h.y1 - h.y0) * m, 0.06 + h.w * (1 - m), 'stone')); } return out; },
    roof: h => [cap(-60, h.y + 0.5, 60, h.y + 0.5, 0.5, 'stone')],
    mill: (h, t) => [0, 1, 2, 3].map(i => { const a = turn(h, t) + i * Math.PI / 2; return cap(h.x, h.y, h.x + Math.cos(a) * h.len, h.y + Math.sin(a) * h.len, 0.09, 'wood'); }),
    balloon: (h, t) => { const y = h.y + wave(h, t) * h.bob; return [cap(h.x, y, h.x, y, h.r, 'cloth'), cap(h.x - 0.15, y - h.r - 0.75, h.x + 0.15, y - h.r - 0.75, 0.2, 'wood')]; },
  };
  /** Вход и выход портала: центр, угол (куда смотрит) и полуширина. Угол выхода выбирает игрок. */
  const ends = (h, run) => [{ x: h.x, y: h.y, a: h.a * Math.PI / 180, r: h.r }, { x: h.ox, y: h.oy, a: (run && run.tilt !== undefined ? run.tilt : 45) * Math.PI / 180, r: h.r }];

  // held: { h, a } трапеция, за которую хватались, дальше она качается уже сама
  function bob(h, t, held) { const a = held && held.h === h ? held.a : h.swing * wave(h, t); return { a, x: h.x + Math.sin(a) * h.len, y: h.y - Math.cos(a) * h.len }; }
  const turn = (h, t) => -2 * Math.PI * t / h.period;

  /** skip: препятствие, которое сейчас не мешает (за него держатся). */
  const shapes = (level, t, held, skip, run) => level.hazards ? level.hazards.flatMap(h => h === skip ? [] : KINDS[h.kind](h, t, held, run)) : [];

  /** Самое глубокое касание круга с капсулами. was: капсулы шагом раньше, по ним считается скорость препятствия. */
  function hit(caps, was, x, y, r, dt) {
    let best = null;
    for (let i = 0; i < caps.length; i++) {
      const c = caps[i], dx = c.bx - c.ax, dy = c.by - c.ay, l2 = dx * dx + dy * dy;
      const k = l2 ? Math.max(0, Math.min(1, ((x - c.ax) * dx + (y - c.ay) * dy) / l2)) : 0;
      const px = c.ax + dx * k, py = c.ay + dy * k, ex = x - px, ey = y - py, d = Math.hypot(ex, ey), depth = r + c.r - d;
      if (depth <= 0 || d === 0 || best && depth <= best.depth) continue;
      const o = was[i];
      best = { nx: ex / d, ny: ey / d, depth, material: c.mat, vx: (px - o.ax - (o.bx - o.ax) * k) / dt, vy: (py - o.ay - (o.by - o.ay) * k) / dt };
    }
    return best;
  }

  const api = { GATE, ends, lifted, barrel, shapes, hit, bob, turn, wave };
  root.Hazards = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
