// Рисунки новых механик: старый мост, бочка с воротами, кольца и верёвка с крюком, надувной шар.
(function (root) {
  'use strict';
  const { PAPER, rng, smooth } = root.Pencil, { tube, ribs, lines, blob, INK, HAZARD } = root.Art, Z = root.Hazards, B = root.Rigs.BRIDGE;
  const begin = ctx => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };
  const circle = (x, y, r, n) => Array.from({ length: (n || 20) + 1 }, (_, i) => { const a = i / (n || 20) * Math.PI * 2; return [x + Math.cos(a) * r, y + Math.sin(a) * r]; });

  /** Мост: доски на двух канатах. Сломанная доска падает и крутится, канаты рвутся вместе с последней. */
  function bridge(ctx, sim, px, boil) {
    begin(ctx);
    const r = sim.rig, o = { line: px }, rnd = rng(17), w = B.plank, end = r.fell.length, whole = r.fell.every(f => f === null), sag = x => -0.1 * Math.sin((x - B.from) / -B.from * Math.PI);
    for (const x of [B.from - 0.15, -0.05]) { if (x > -1 && r.fell[end - 1] !== null) continue; tube(ctx, [[x, x < -1 ? 0 : -0.4], [x, 1.15]], 0.13, o, 'rgba(48,48,54,.35)'); ribs(ctx, [[x, 0], [x, 1.15]], 0.13, 0.12, 0.04, 'rgba(48,48,54,.5)', px); }
    // канаты: целые от левого столба до первой дыры и от последней дыры до правого столба
    const first = whole ? end : r.fell.findIndex(f => f !== null), rope = (a, b) => { const p = []; for (let i = a; i <= b; i++) { const x = B.from + i * w; p.push([x, 1.05 + sag(x) * 3]); } if (p.length > 1) lines(ctx, [p, ...p.filter((_, i) => i % 2).map(q => [q, [q[0], sag(q[0])]])], px * 1.7, 0.75); };
    if (whole) rope(0, end); else {
      rope(0, first); const x = B.from + first * w; lines(ctx, [smooth([[x, 1.05 + sag(x) * 3], [x + 0.12, 0.3], [x - 0.04, -0.7]], 4)], px * 1.7, 0.7);
      let last = end; while (last > 0 && r.fell[last - 1] === null) last--; if (last < end) rope(last, end);
    }
    for (let i = 0; i < end; i++) {
      const cx = B.from + (i + 0.5) * w, age = r.fell[i] === null ? 0 : sim.t - r.fell[i], rot = sim.level.rotten.includes(i), side = rnd() - 0.5, tilt = rot ? 0.05 : side * 0.05;
      const y = -0.07 + sag(cx) - 4.9 * age * age, a = tilt + age * (3 + 6 * side) * Math.sign(side || 1); if (y < -14) continue;
      const u = [Math.cos(a) * w * 0.46, Math.sin(a) * w * 0.46], p = [[cx - u[0], y - u[1]], [cx + u[0], y + u[1]]];
      tube(ctx, p, 0.13, o, rot ? 'rgba(48,48,54,.45)' : ''); ribs(ctx, p, 0.12, 0.13, 0.07, 'rgba(48,48,54,.45)', px);
      if (rot) lines(ctx, [[[cx - 0.1, y + 0.09], [cx - 0.02, y], [cx - 0.07, y - 0.05], [cx + 0.05, y - 0.13]], [[cx + 0.1, y + 0.08], [cx + 0.14, y - 0.03]]], px * 2.4, 0.95); // трещина: доска гнилая
    }
  }

  HAZARD.ring = (ctx, h, t, px, boil) => {
    begin(ctx); const o = { line: px }, y = h.y + 0.3, top = h.up;
    if (top > y) { lines(ctx, [[[h.x - 0.03, y], [h.x - 0.03, top]], [[h.x + 0.03, y], [h.x + 0.03, top]]], px * 1.4, 0.8); }
    if (!h.cave) { // балка на тросах, концы уходят за край листа
      tube(ctx, [[h.x - 1.1, top], [h.x + 1.1, top]], 0.2, o, 'rgba(48,48,54,.25)'); ribs(ctx, [[h.x - 1.1, top], [h.x + 1.1, top]], 0.2, 0.14, 0.05, 'rgba(48,48,54,.5)', px);
      lines(ctx, [[[h.x - 0.9, top + 0.1], [h.x - 0.4, top + 9]], [[h.x + 0.9, top + 0.1], [h.x + 0.4, top + 9]]], px * 1.4, 0.6);
    }
    const p = circle(h.x, h.y, 0.27); tube(ctx, p, 0.09, o); ribs(ctx, p, 0.09, 0.12, 0.01, 'rgba(48,48,54,.7)', px * 1.3);
  };
  HAZARD.chute = (ctx, h, t, px, boil, held, run) => {
    begin(ctx); const o = { line: px }, b = Z.barrel(h, run), floor = -5, deep = (h.y1 - h.y0) / (h.x1 - h.x0);
    for (const k of [0.06, 0.5]) { const x = h.x0 + (h.x1 - h.x0) * k, y = h.y0 + (h.y1 - h.y0) * k; tube(ctx, [[x, floor], [x, y]], 0.12, o); }
    tube(ctx, [[h.x0, h.y0], [h.x1, h.y1]], 0.14, o); ribs(ctx, [[h.x0, h.y0], [h.x1, h.y1]], 0.14, 0.18, 0.05, 'rgba(48,48,54,.5)', px);
    if (!b.k) lines(ctx, [[[b.x + 0.42, b.y - 0.5], [b.x + 0.46, b.y + 0.15]]], px * 3.4, 0.9); // колышек держит бочку
    // плита и цепь к воротам
    const down = b.k >= 1 ? 0.08 : 0; tube(ctx, [[h.x1 + 0.05, floor + 0.2 - down], [h.x1 + 0.95, floor + 0.2 - down]], 0.14, o, 'rgba(48,48,54,.4)'); lines(ctx, [[[h.x1 + 0.95, floor + 0.18], [6.75, floor + 0.3], [6.75, 0.2], [7.3, 0.25]]], px * 1.8, 0.75);
    const spin = -b.k * (h.x1 - h.x0) / 0.34, c = circle(b.x, b.y, 0.34); blob(ctx, c, px, 'rgba(70,70,76,.16)');
    const at = (q, z) => [b.x + Math.cos(spin) * q - Math.sin(spin) * z, b.y + Math.sin(spin) * q + Math.cos(spin) * z]; lines(ctx, [-0.18, 0, 0.18].map(q => [at(q, -Math.sqrt(0.1 - q * q)), at(q, Math.sqrt(0.1 - q * q))]), px * 1.4, 0.65); lines(ctx, [circle(b.x, b.y, 0.25)], px * 1.6, 0.7);
  };
  HAZARD.gate = (ctx, h, t, px, boil, held, run) => {
    begin(ctx); const o = { line: px }, up = Z.lifted(run) * (h.open - 0.1), y0 = h.y + h.open, L = h.x - 0.25, R = h.x + 0.25, r = rng(31);
    const bars = []; for (const d of [-0.1, 0.1]) bars.push([[h.x + d, h.y + up], [h.x + d, y0 + 0.1]]); for (let y = up; y < h.open; y += 0.42) bars.push([[h.x - 0.16, h.y + y], [h.x + 0.16, h.y + y]]);
    lines(ctx, bars, px * 2.6, 0.9); lines(ctx, [-0.1, 0.1].map(d => [[h.x + d - 0.05, h.y + up + 0.12], [h.x + d, h.y + up - 0.02], [h.x + d + 0.05, h.y + up + 0.12]]), px * 2, 0.9);
    const wall = [[L, y0]]; for (let y = y0 + 0.5; y < h.y + h.high; y += 0.5) wall.push([L - r() * 0.03, y]); wall.push([L, h.y + h.high + 14], [R, h.y + h.high + 14], [R, y0]);
    blob(ctx, wall, px, 'rgba(70,70,76,.12)', 2.8);
    const m = []; for (let y = y0 + 0.35, i = 0; y < h.y + h.high + 13; y += 0.35, i++) { m.push([[L, y], [R, y]], [[h.x + (i % 2 ? 0.1 : -0.08), y], [h.x + (i % 2 ? 0.1 : -0.08), y + 0.35]]); if (r() < 0.5) m.push([[h.x + 0.1, y + 0.05], [h.x + 0.22, y + 0.28]]); } lines(ctx, m, px * 1.3, 0.5);
    tube(ctx, [[L - 0.12, y0], [R + 0.12, y0]], 0.14, o, 'rgba(48,48,54,.35)');
  };

  HAZARD.beam = (ctx, h, t, px) => { // двутавр на цепях, заклёпки
    begin(ctx); const w = h.x1 - h.x0, r = 0.1; for (const x of [h.x0 + 0.35, h.x1 - 0.35]) { const m = []; for (let y = h.y + r; y < h.y + 12; y += 0.34) m.push(circle(x, y + 0.13, 0.07, 8).map(q => [q[0], y + 0.13 + (q[1] - y - 0.13) * 1.7])); lines(ctx, m, px * 1.3, 0.55); }
    blob(ctx, [[h.x0, h.y - r], [h.x1, h.y - r], [h.x1, h.y + r], [h.x0, h.y + r], [h.x0, h.y - r]], px, 'rgba(48,48,54,.42)', 2.6);
    lines(ctx, [[[h.x0, h.y - r * 0.45], [h.x1, h.y - r * 0.45]], [[h.x0, h.y + r * 0.45], [h.x1, h.y + r * 0.45]]], px * 1.4, 0.8); const m = []; for (let x = h.x0 + 0.2; x < h.x1; x += 0.4) m.push(circle(x, h.y, 0.03, 6)); lines(ctx, m, px * 1.6, 0.9);
  };
  HAZARD.portal = (ctx, h, t, px, boil, held, run) => {
    begin(ctx); Z.ends(h, run).forEach((p, out) => {
      const n = [Math.cos(p.a), Math.sin(p.a)], u = [-n[1], n[0]], at = (a, k, d) => [p.x + u[0] * Math.cos(a) * p.r * k + n[0] * (Math.sin(a) * 0.3 * k + (d || 0)), p.y + u[1] * Math.cos(a) * p.r * k + n[1] * (Math.sin(a) * 0.3 * k + (d || 0))], oval = (k, d) => Array.from({ length: 27 }, (_, i) => at(i / 26 * Math.PI * 2, k, d));
      if (!out) for (const s of [-1, 1]) tube(ctx, [at(s > 0 ? Math.PI : 0, 1), [p.x + s * p.r * 0.9, h.floor === undefined ? -10 : h.floor]], 0.1, { line: px }); // вход стоит на ножках
      blob(ctx, oval(1.06), px, 'rgba(48,48,54,.5)', 3); lines(ctx, [oval(0.92)], px * 1.6, 0.8);
      const swirl = []; for (let a = 0; a < 15; a += 0.4) swirl.push(at(a * (out ? 1 : -1) + t * 2.4, 0.86 * (1 - a / 15.5))); ctx.save(); ctx.globalAlpha *= 0.95; lines(ctx, [smooth(swirl, 3)], px * 2.2, 0.95); ctx.restore();
      const dir = out ? 1 : -1, m = []; for (const s of [-0.5, 0, 0.5]) { const q = (d, e) => [p.x + u[0] * (s * p.r + (e || 0)) + n[0] * d, p.y + u[1] * (s * p.r + (e || 0)) + n[1] * d], a = out ? 0.45 : 1.15, b = a + dir * 0.55; m.push([q(a), q(b)], [q(b - dir * 0.16, 0.1), q(b), q(b - dir * 0.16, -0.1)]); } lines(ctx, m, px * 1.7, 0.7); // куда втягивает и куда бросает
    });
  };

  /** Магнитные ботинки: подкова под каждой стопой. on: притянуты. */
  function boots(ctx, legs, px, on, t) {
    begin(ctx); for (const [knee, foot] of legs) {
      const l = Math.hypot(foot[0] - knee[0], foot[1] - knee[1]) || 1, d = [(foot[0] - knee[0]) / l, (foot[1] - knee[1]) / l], s = [-d[1], d[0]], q = (a, b) => [foot[0] + d[0] * a + s[0] * b, foot[1] + d[1] * a + s[1] * b];
      tube(ctx, smooth([q(0.09, -0.12), q(-0.02, -0.11), q(-0.07, 0), q(-0.02, 0.11), q(0.09, 0.12)], 4), 0.075, { line: px }, 'rgba(48,48,54,.55)');
      if (on) lines(ctx, [0, 1].map(i => [q(0.14 + i * 0.06, -0.1), q(0.17 + i * 0.06 + 0.02 * Math.sin(t * 30), 0), q(0.14 + i * 0.06, 0.1)]), px * 1.4, 0.6);
    }
  }

  /** Верёвка от рук к кольцу, на конце крюк. */
  function rope(ctx, from, ring, px) {
    begin(ctx); const dx = ring.x - from[0], dy = ring.y - from[1], l = Math.hypot(dx, dy) || 1, u = [dx / l, dy / l], end = [ring.x - u[0] * 0.2, ring.y - u[1] * 0.2], tail = [from[0] - u[0] * 0.9, from[1] - u[1] * 0.9];
    tube(ctx, [tail, end], 0.035, { line: px * 0.9 }); lines(ctx, [smooth([end, [ring.x + u[0] * 0.12 - u[1] * 0.1, ring.y + u[1] * 0.12 + u[0] * 0.1], [ring.x + u[0] * 0.05 - u[1] * 0.24, ring.y + u[1] * 0.05 + u[0] * 0.24]], 5)], px * 3.2, 0.95);
  }
  /** До какого кольца сейчас достаёт крюк: пунктирный круг. */
  function reach(ctx, ring, px) { ctx.setLineDash([5 * px, 5 * px]); lines(ctx, [circle(ring.x, ring.y, 0.55, 26)], px * 2.4, 0.9); ctx.setLineDash([]); }
  /** Мотка верёвки на поясе. */
  function coil(ctx, at, px) { begin(ctx); lines(ctx, [circle(at[0], at[1], 0.13, 12), circle(at[0] + 0.02, at[1] - 0.02, 0.1, 12), smooth([[at[0], at[1] - 0.13], [at[0] + 0.07, at[1] - 0.24], [at[0] - 0.05, at[1] - 0.27]], 4)], px * 1.9, 0.85); }

  /** Шар над руками: size 0..1, перед тем как лопнуть, дрожит. */
  function float(ctx, f, from, px, t) {
    begin(ctx); const s = f.size, r = 0.15 + 0.62 * s, shake = f.left < 0.6 ? Math.sin(t * 60) * 0.03 : 0, x = from[0] + shake, y = from[1] + 0.35 + 0.45 * s + r;
    lines(ctx, [smooth([from, [from[0] + 0.05, from[1] + 0.25], [x, y - r - 0.06]], 5)], px * 1.6, 0.8);
    const p = circle(x, y, r, 26).map(q => [q[0], q[1] < y ? y + (q[1] - y) * 1.12 : q[1]]); blob(ctx, p, px, 'rgba(70,70,76,.12)');
    lines(ctx, [[[x - 0.06, y - r * 1.12 - 0.08], [x, y - r * 1.12], [x + 0.06, y - r * 1.12 - 0.08], [x - 0.06, y - r * 1.12 - 0.08]], smooth([[x - r * 0.62, y + r * 0.2], [x - r * 0.5, y + r * 0.55], [x - r * 0.2, y + r * 0.72]], 4)], px * 1.8, 0.8);
    const m = []; for (let i = 0; i < 12; i++) { const q = -0.75 + i * 0.12, w = Math.sqrt(1 - q * q); m.push([[x + w * r * 0.92, y + q * r], [x + w * r * 0.58, y + q * r - r * 0.24]]); } lines(ctx, m, px * 1.4, 0.5);
  }

  function icon(ctx, kind, view) {
    if (kind === 'hook') { const px = view(40, 0, 0); rope(ctx, [-0.2, -0.35], { x: 0.35, y: 0.42 }, px); coil(ctx, [-0.28, -0.2], px); lines(ctx, [circle(0.35, 0.42, 0.2)], px * 2.2, 0.8); }
    if (kind === 'boots') { const px = view(62, 0, 0.02); for (const x of [-0.2, 0.2]) tube(ctx, [[x, 0.3], [x, 0]], 0.12, { line: px }, 'rgba(48,48,54,.2)'); boots(ctx, [[[-0.2, 0.3], [-0.2, -0.05]], [[0.2, 0.3], [0.2, -0.05]]], px, true, 0); }
    if (kind === 'balloon') float(ctx, { size: 1, left: 2 }, [0, -1], view(27, 0, 0.1), 0);
    if (kind === 'bridge') { const px = view(17, -7.6, 0.2); bridge(ctx, { t: 0, level: { rotten: [2] }, rig: { fell: Array(12).fill(null) } }, px, 1); }
  }
  Object.assign(root.Art, { bridge, boots, rope, reach, coil, float, gadgetIcon: icon });
})(globalThis);
