// Рисунки живых и катящихся снарядов: лошадь, олень, вагонетка с рельсами, согнутое дерево.
(function (root) {
  'use strict';
  const { PAPER, rng, smooth } = root.Pencil, { tube, ribs, lines, INK } = root.Art, R = root.Rigs, Z = root.Hazards;
  const HAIR = 'rgba(48,48,54,.5)';
  const turn = (p, c, a) => { const s = Math.sin(a), k = Math.cos(a), x = p[0] - c[0], y = p[1] - c[1]; return [c[0] + x * k - y * s, c[1] + x * s + y * k]; };
  const begin = ctx => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };

  function hoof(ctx, p, px) { ctx.beginPath(); ctx.moveTo(p[0] - 0.07, p[1] + 0.02); ctx.lineTo(p[0] + 0.08, p[1] + 0.02); ctx.lineWidth = 0.08 + px; ctx.strokeStyle = INK; ctx.stroke(); }

  /** Лошадь у точки x, смотрит вправо (dir 1) или влево (-1). gait фаза галопа, buck вскинутый круп, kick удар задними. */
  function horse(ctx, x, dir, r, px, boil) {
    begin(ctx); ctx.save(); ctx.translate(x, 0); ctx.scale(dir, 1);
    const o = { line: px }, rnd = rng(boil * 23 + 5), run = r.v > 0.1 && r.kind === 'horse', g = r.gait || 0, k = r.k || 0, a = -(r.buck || 0) * 0.5 + (k < 0 ? 0 : -k * 0.12);
    const hop = run ? 0.05 * Math.abs(Math.sin(g)) : 0, body = p => turn([p[0], p[1] + hop], [0.6, 0], a), back = Math.max(r.buck || 0, k);
    const leg = (hip, side, rear) => {
      const h = body(hip); let foot, knee;
      if (rear && back > 0.05) { foot = [h[0] - 0.35 - 0.75 * back, h[1] - 0.95 + 0.95 * back + side * 0.1]; knee = [h[0] - 0.12 - 0.3 * back, h[1] - 0.42 + 0.3 * back]; }
      else if (rear && k < 0) { foot = [h[0] + 0.25 * -k * 2, 0.02 + 0.3 * -k]; knee = [h[0] + 0.18, h[1] - 0.45]; }
      else {
        const f = g * 2 + side * 0.9 + (rear ? 2.4 : 0), sw = run ? Math.sin(f) * 0.5 : side * 0.07, up = run ? Math.max(0, Math.cos(f)) * 0.32 : 0;
        foot = [h[0] + sw, Math.max(0.02, up)]; knee = [h[0] + sw * 0.45 + (rear ? -0.08 : 0.08) * (1 + up * 2), h[1] * 0.5 + up * 0.4];
      }
      const p = [h, knee, foot]; tube(ctx, p, 0.13, o); ribs(ctx, p, 0.13, 0.09, 0.03, HAIR, px * 1.1); hoof(ctx, foot, px);
    };
    leg([-0.5, 1.0], -1, true); leg([0.48, 0.95], -1, false);
    const tail = []; for (let i = 0; i < 6; i++) tail.push(smooth([body([-0.78, 1.25]), body([-1.0 - i * 0.02, 1.2 + (run || back > 0.1 ? 0.12 : -0.1)]), body([-1.1 - rnd() * 0.12 - (run ? 0.2 : 0), 0.75 + i * 0.05 + (run ? 0.35 : 0) + back * 0.4])], 4)); lines(ctx, tail, px * 1.7, 0.8);
    const spine = [body([-0.58, 1.13]), body([0, 1.08]), body([0.5, 1.12])];
    tube(ctx, spine, 0.52, o); ribs(ctx, spine, 0.5, 0.1, 0.06, 'rgba(48,48,54,.33)', px * 1.2);
    const neck = [body([0.55, 1.2]), body([0.95, 1.68])], face = [body([0.98, 1.72]), body([1.32, 1.5])];
    tube(ctx, neck, 0.28, o); ribs(ctx, neck, 0.27, 0.09, 0.03, 'rgba(48,48,54,.33)', px * 1.1); tube(ctx, face, 0.19, o);
    lines(ctx, [[body([0.92, 1.8]), body([0.9, 1.97]), body([1.0, 1.84])]], px * 2, 0.9);
    const mane = []; for (let i = 0; i < 9; i++) { const t = i / 8, b = body([0.38 + t * 0.48, 1.35 + t * 0.5]); mane.push([b, [b[0] - 0.12 - rnd() * 0.07, b[1] + (run ? 0.05 : -0.13)]]); } lines(ctx, mane, px * 1.9, 0.85);
    const eye = body([1.08, 1.7]), nose = body([1.36, 1.5]); ctx.fillStyle = INK; for (const [q, w] of [[eye, 0.026], [nose, 0.016]]) { ctx.beginPath(); ctx.arc(q[0], q[1], w, 0, 7); ctx.fill(); }
    if (r.kind === 'horse') { const s = [body([-0.28, 1.37]), body([-0.05, 1.32]), body([0.2, 1.4])]; tube(ctx, s, 0.08, o, 'rgba(48,48,54,.6)'); lines(ctx, [[body([-0.04, 1.3]), body([0.0, 0.82])], [body([1.2, 1.56]), body([0.3, 1.5])]], px * 1.4, 0.7); }
    leg([-0.55, 1.0], 1, true); leg([0.52, 0.95], 1, false);
    ctx.restore();
  }

  /** Олень головой к человечку, между рогами резинка. hold: где сидит человечек, пока резинка натянута. */
  function deer(ctx, r, hold, px, boil, t) {
    begin(ctx);
    const D = R.DEER, o = { line: px }, rnd = rng(boil * 31 + 9), sway = ((r.now === undefined ? 0 : r.now) * 0.5 + (r.shake || 0) * 0.12), head = [D.x + 0.12, 1.5], q = p => turn(p, [D.x + 0.45, 1.1], sway);
    for (const [x, d] of [[-1.05, 0.05], [-0.28, -0.04], [-0.92, -0.03], [-0.16, 0.05]]) { const p = [[x, 0.95], [x + d, 0.5], [x, 0.03]]; tube(ctx, p, 0.08, o); ribs(ctx, p, 0.08, 0.08, 0.02, HAIR, px); hoof(ctx, p[2], px); }
    const body = [[-1.0, 1.05], [-0.6, 1.0], [-0.25, 1.06]]; tube(ctx, body, 0.4, o); ribs(ctx, body, 0.38, 0.09, 0.05, 'rgba(48,48,54,.33)', px * 1.1);
    const spots = []; for (let i = 0; i < 7; i++) { const x = -0.95 + i * 0.11, y = 1.1 + (i % 2) * 0.07; spots.push([[x, y], [x + 0.03, y + 0.01]]); } lines(ctx, spots, px * 3, 0.55);
    lines(ctx, [smooth([[-0.06, 1.18], [0.06, 1.24], [0.04, 1.08]], 3)], px * 2.2, 0.8);
    const neck = [[-1.12, 1.15], q([-1.45, 1.46])]; tube(ctx, neck, 0.19, o); ribs(ctx, neck, 0.18, 0.08, 0.02, HAIR, px);
    const tips = [];
    for (const [side, w] of [[-1, 1], [1, 1]]) { // рога
      const b = q([head[0] + 0.05 + side * 0.04, 1.6]), m = q([head[0] + 0.02 + side * 0.24, 1.85]), e = q([head[0] - 0.02 + side * 0.3, 2.3]); tips.push(e);
      tube(ctx, smooth([b, m, e], 4), 0.045 * w, o); for (const [k, l] of [[0.35, 0.2], [0.68, 0.22]]) { const c = [m[0] + (e[0] - m[0]) * k, m[1] + (e[1] - m[1]) * k]; tube(ctx, [c, [c[0] + side * l, c[1] + 0.1]], 0.035, o); }
    }
    const face = [q([head[0] + 0.1, 1.55]), q([head[0] - 0.2, 1.42])]; tube(ctx, face, 0.16, o); lines(ctx, [[q([head[0] + 0.18, 1.62]), q([head[0] + 0.34, 1.7]), q([head[0] + 0.2, 1.54])]], px * 1.8, 0.9);
    ctx.fillStyle = INK; for (const [p, w] of [[q([head[0] + 0.02, 1.57]), 0.022], [q([head[0] - 0.27, 1.41]), 0.034]]) { ctx.beginPath(); ctx.arc(p[0], p[1], w, 0, 7); ctx.fill(); }
    const mid = hold || [(tips[0][0] + tips[1][0]) / 2, (tips[0][1] + tips[1][1]) / 2 - 0.12 + (r.shake || 0) * 0.15];
    lines(ctx, [[tips[0], mid], [tips[1], mid]], px * 2.6, 0.95);
  }

  /** Рельсы на деревянных опорах, обрываются над пропастью. */
  function rails(ctx, r, px) {
    begin(ctx);
    const o = { line: px }, x0 = Math.min(-6.5, r.x0 - 1.1), y = x => R.rail(x, r.ramp), top = [], low = [];
    for (let x = Math.ceil(x0); x < 0; x += 1.3) { const h = y(x); if (h > 0.45) { tube(ctx, [[x, 0], [x, h - 0.1]], 0.1, o); if (h > 1.6) lines(ctx, [[[x, 0.1], [x + 1.3, Math.min(h, y(x + 1.3)) - 0.2]], [[x + 1.3, 0.1], [x, h - 0.2]]], px * 1.4, 0.5); } }
    for (let x = x0; x <= 0.001; x += 0.12) { top.push([x, y(x)]); low.push([x, y(x) - 0.12]); }
    const ties = []; for (let i = 0; i < top.length; i += 3) ties.push([[top[i][0] - 0.02, top[i][1] - 0.05], [low[i][0] + 0.02, low[i][1] - 0.05]]);
    lines(ctx, ties, px * 4, 0.7); lines(ctx, [top], px * 2.6, 0.95); lines(ctx, [low], px * 1.5, 0.7);
    const e = top[top.length - 1]; lines(ctx, [[e, [0.16, e[1] + 0.1], [0.2, e[1] - 0.02]], [[0, low[low.length - 1][1]], [0.18, low[low.length - 1][1] - 0.2]]], px * 2.4, 0.9);
  }
  function cart(ctx, r, px) {
    begin(ctx); ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(r.tilt);
    const o = { line: px }, tub = [[-0.62, 0.95], [-0.45, 0.28], [0.45, 0.28], [0.62, 0.95]];
    ctx.beginPath(); tub.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = PAPER; ctx.fill(); ctx.fillStyle = 'rgba(70,70,76,.3)'; ctx.fill(); ctx.lineWidth = px * 2.4; ctx.strokeStyle = INK; ctx.stroke();
    const h = []; for (let i = 0; i < 12; i++) h.push([[-0.42 + i * 0.09, 0.88], [-0.5 + i * 0.085, 0.36]]); lines(ctx, h, px * 1.4, 0.5);
    tube(ctx, [[-0.66, 0.95], [0.66, 0.95]], 0.06, o);
    for (const x of [-0.3, 0.3]) { ctx.beginPath(); ctx.arc(x, 0.17, 0.17, 0, 7); ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = px * 2.4; ctx.strokeStyle = INK; ctx.stroke(); const a = -r.x / 0.17; lines(ctx, [0, 1].map(k => [[x - Math.cos(a + k * 1.57) * 0.15, 0.17 - Math.sin(a + k * 1.57) * 0.15], [x + Math.cos(a + k * 1.57) * 0.15, 0.17 + Math.sin(a + k * 1.57) * 0.15]]), px * 1.4, 0.8); }
    ctx.restore();
  }

  /** Согнутое дерево. crack от 0 до 1: насколько ствол трещит от натяжения. */
  function tree(ctx, r, crack, px, boil) {
    begin(ctx);
    const T = R.TREE, o = { line: px }, rnd = rng(boil * 13 + 77), base = [T.x, 0], tip = [T.x + Math.cos(r.phi) * T.len, 0.1 + Math.sin(r.phi) * T.len], knee = [T.x + Math.cos(r.phi) * T.len * 0.18, T.len * 0.52];
    const pts = r.broken ? [base, [T.x - 0.06, 1.15]] : smooth([base, [T.x, 0.7], knee, tip], 6);
    tube(ctx, pts, 0.17, o); ribs(ctx, pts, 0.16, 0.1, 0.05, 'rgba(48,48,54,.5)', px * 1.2);
    lines(ctx, [[[T.x - 0.3, 0], [T.x - 0.08, 0.16]], [[T.x + 0.32, 0], [T.x + 0.08, 0.18]]], px * 2.4, 0.9);
    const from = r.broken ? [T.x - 0.15, 1.0] : knee;
    if (r.broken) { const s = []; for (let i = 0; i < 5; i++) s.push([[T.x - 0.12 + i * 0.05, 1.1], [T.x - 0.1 + i * 0.05, 1.32 + rnd() * 0.15]]); lines(ctx, s, px * 1.8, 0.9); tube(ctx, [from, tip], 0.13, o); ribs(ctx, [from, tip], 0.12, 0.1, 0.05, 'rgba(48,48,54,.5)', px); }
    const leaf = [], twig = [];
    for (let i = 0; i < 16; i++) { const t = 0.45 + i / 28, c = [from[0] + (tip[0] - from[0]) * t, from[1] + (tip[1] - from[1]) * t], a = r.phi + (i % 2 ? 0.9 : -0.9), l = 0.25 + (i % 5) * 0.07, e = [c[0] + Math.cos(a) * l, c[1] + Math.sin(a) * l]; if (e[1] < 0.05) continue; twig.push([c, e]); leaf.push(smooth([e, [e[0] + 0.05, e[1] + 0.07], [e[0] + 0.14, e[1] + 0.02 + rnd() * 0.02], [e[0] + 0.05, e[1] - 0.05], e], 2)); }
    lines(ctx, twig, px * 1.4, 0.75); lines(ctx, leaf, px * 1.2, 0.65);
    if (crack > 0 && !r.broken) { const s = []; for (let i = 0; i < 2 + crack * 5; i++) { const y = 0.75 + i * 0.13, d = i % 2 ? 1 : -1; s.push([[T.x + d * 0.1, y], [T.x + d * 0.2, y + 0.09], [T.x + d * 0.24, y + 0.02], [T.x + d * (0.3 + crack * 0.12), y + 0.12]]); } lines(ctx, s, px * 1.8, 0.9); }
  }

  /** Рисует снаряд в сцене. body: точки человечка, чтобы резинка держалась за него. */
  function scene(ctx, sim, px, boil, t) {
    const r = sim.rig, waiting = sim.phase === 'load';
    if (r.kind === 'horse') horse(ctx, r.x, 1, r, px, boil);
    if (r.kind === 'kick') horse(ctx, r.x, -1, r, px, boil);
    if (r.kind === 'tree') { const over = (sim.setup.pull - r.limit + 12) / 12; tree(ctx, r, Math.max(0, Math.min(1, over)), px, boil); }
    if (r.kind === 'deer') { r.now = waiting ? (r.angle - sim.setup.angle) * Math.PI / 180 : 0; deer(ctx, r, waiting ? [sim.x + 0.05, sim.y] : null, px, boil, t); }
    if (r.kind === 'cart') { if (r.x0 === undefined) r.x0 = r.x; rails(ctx, r, px); }
  }
  /** Цирковая пушка: ствол со звёздами на колёсах, на казённике горит фитиль. */
  function cannon(ctx, r, px, boil) {
    begin(ctx);
    const C = R.CANNON, a = r.angle * Math.PI / 180, o = { line: px }, x = C.x - (r.back || 0), at = (d, h) => [x + Math.cos(a) * d - Math.sin(a) * h, C.y + Math.sin(a) * d + Math.cos(a) * h];
    tube(ctx, [[x - 0.95, 0.1], [x, C.y * 0.75], [x + 0.5, 0.3]], 0.14, o);
    const L = C.len, w = 0.36, shape = [...smooth([at(-0.35, 0.3), at(-0.62, 0), at(-0.35, -0.3)], 5), at(L - 0.12, -w), at(L, -w - 0.07), at(L, w + 0.07), at(L - 0.12, w)];
    ctx.beginPath(); shape.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = PAPER; ctx.fill(); ctx.fillStyle = 'rgba(70,70,76,.16)'; ctx.fill(); ctx.lineWidth = px * 2.5; ctx.strokeStyle = INK; ctx.stroke();
    const shade = []; for (let d = -0.4; d < L - 0.15; d += 0.075) shade.push([at(d, -0.33), at(d + 0.09, -0.08)]); lines(ctx, shade, px * 1.4, 0.55);
    lines(ctx, [0.15, 0.27, L - 0.24].map(d => [at(d, w), at(d, -w)]), px * 2.2, 0.85);
    for (const d of [0.72, 1.35]) { const s = []; for (let i = 0; i <= 10; i++) { const k = i * Math.PI / 5 + a, q = i % 2 ? 0.07 : 0.17, c = at(d, 0.06); s.push([c[0] + Math.cos(k) * q, c[1] + Math.sin(k) * q]); } ctx.beginPath(); s.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.fillStyle = 'rgba(48,48,54,.75)'; ctx.fill(); }
    ctx.beginPath(); ctx.arc(x, 0.5, 0.5, 0, 7); ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = px * 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.arc(x, 0.5, 0.4, 0, 7); ctx.lineWidth = px * 1.4; ctx.stroke();
    const spin = -(r.back || 0) * 2; lines(ctx, [0, 1, 2, 3].map(i => { const k = spin + i * Math.PI / 4; return [[x - Math.cos(k) * 0.4, 0.5 - Math.sin(k) * 0.4], [x + Math.cos(k) * 0.4, 0.5 + Math.sin(k) * 0.4]]; }), px * 2, 0.8);
    if (r.fuse > 0) { // фитиль укорачивается, на конце искры
      const f = smooth([at(-0.35, 0.3), at(-0.5, 0.52), at(-0.75, 0.5)], 6), n = Math.max(2, Math.ceil(f.length * r.fuse)), e = f[n - 1], rnd = rng(boil * 7 + 3); lines(ctx, [f.slice(0, n)], px * 2.4, 0.9);
      if (r.fuse < 1) lines(ctx, Array.from({ length: 8 }, (_, i) => { const k = i * 0.785 + rnd(), l = 0.1 + rnd() * 0.14; return [[e[0] + Math.cos(k) * 0.04, e[1] + Math.sin(k) * 0.04], [e[0] + Math.cos(k) * l, e[1] + Math.sin(k) * l]]; }), px * 1.8, 0.9);
    }
  }

  const blob = (ctx, pts, px, tint, w) => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = PAPER; ctx.fill(); if (tint) { ctx.fillStyle = tint; ctx.fill(); } ctx.lineWidth = px * (w || 2.4); ctx.strokeStyle = INK; ctx.stroke(); };
  const HAZARD = {
    hoop(ctx, h, t, px, boil) {
      const o = { line: px }, ring = k => { const p = []; for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2; p.push([h.x + Math.cos(a) * h.r * 0.3 * k, h.y + Math.sin(a) * h.r * k]); } return p; }, rnd = rng(boil * 11 + 2);
      tube(ctx, [[h.x, h.floor], [h.x, h.y - h.r]], 0.11, o); ribs(ctx, [[h.x, h.y - h.r - 6], [h.x, h.y - h.r]], 0.11, 0.24, 0.05, HAIR, px * 1.4);
      tube(ctx, ring(1), 0.1, o); ribs(ctx, ring(1), 0.1, 0.16, 0.02, 'rgba(48,48,54,.7)', px * 1.6);
      lines(ctx, Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2, x = h.x + Math.cos(a) * h.r * 0.34, y = h.y + Math.sin(a) * h.r * 1.06, l = 0.12 + rnd() * 0.16; return [[x, y], [x + Math.cos(a) * 0.06 - 0.03, y + l * 0.6], [x + 0.03, y + l]]; }), px * 1.5, 0.6);
    },
    trapeze(ctx, h, t, px, boil, held) {
      const b = Z.bob(h, t, held), c = Math.cos(b.a) * 0.5, s = Math.sin(b.a) * 0.5, o = { line: px };
      lines(ctx, [[[h.x - 9, h.y + 1.3], [h.x - 0.5, h.y], [h.x + 0.5, h.y], [h.x + 11, h.y + 1.6]]], px * 1.8, 0.7);
      lines(ctx, [[[h.x - 0.5, h.y], [b.x - c, b.y - s]], [[h.x + 0.5, h.y], [b.x + c, b.y + s]]], px * 1.8, 0.85); tube(ctx, [[b.x - c * 1.2, b.y - s * 1.2], [b.x + c * 1.2, b.y + s * 1.2]], 0.13, o, 'rgba(48,48,54,.45)');
    },
    fang(ctx, h, t, px) {
      const r = rng(Math.round(h.x * 13)), up = h.y1 > h.y0 ? 1 : -1, len = Math.abs(h.y1 - h.y0), side = d => { const p = []; for (let i = 0; i <= 9; i++) { const k = i / 9; p.push([h.x + d * (0.05 + h.w * (1 - k)) * (0.93 + r() * 0.1), h.y0 + (h.y1 - h.y0) * k]); } return p; };
      const L = side(-1), Q = side(1); blob(ctx, [...L, ...Q.slice().reverse()], px, 'rgba(70,70,76,.1)', 2.8);
      const m = [], n = Math.round(Math.min(len, 9) * 9); for (let i = 0; i < n; i++) { const y = h.y1 - up * (0.25 + r() * Math.min(len, 9)), k = Math.abs(y - h.y1) / len, w = h.w * k * 0.85, x = h.x + (r() * 1.6 - 0.6) * w, l = Math.min(0.4, w * 0.6); if (x + l * 0.5 < h.x + w) m.push([[x + l * 0.45, y + l * 0.5], [x, y - l * 0.5]]); } lines(ctx, m, px * 1.5, 0.5);
    },
    roof(ctx, h, t, px) {
      const r = rng(41), low = []; for (let x = -34; x <= 60; x += 0.8) low.push([x, h.y + 0.02 + r() * 0.3]); blob(ctx, [...low, [60, h.y + 14], [-34, h.y + 14]], px, 'rgba(70,70,76,.14)', 2.8);
      const m = []; for (let i = 0; i < 260; i++) { const x = -20 + r() * 56, y = h.y + 0.45 + r() * r() * 6; m.push([[x + 0.25, y + 0.42], [x, y]]); } lines(ctx, m, px * 1.6, 0.45);
    },
    mill(ctx, h, t, px) {
      const f = h.floor, o = { line: px }, tower = [[h.x - 0.85, f], [h.x - 0.5, h.y + 0.1], [h.x, h.y + 0.85], [h.x + 0.5, h.y + 0.1], [h.x + 0.85, f]]; blob(ctx, tower, px, 'rgba(70,70,76,.08)');
      const m = []; for (let y = f + 0.3; y < h.y; y += 0.32) { const w = 0.85 - 0.35 * (y - f) / (h.y - f); m.push([[h.x + w * 0.2, y + 0.18], [h.x + w * 0.9, y + 0.3]], [[h.x - w, y], [h.x + w, y]]); } lines(ctx, m, px * 1.2, 0.35); lines(ctx, [[[h.x - 0.25, f], [h.x - 0.25, f + 0.9], [h.x + 0.2, f + 0.9], [h.x + 0.2, f]]], px * 2, 0.8);
      const a0 = Z.turn(h, t); for (let i = 0; i < 4; i++) { const a = a0 + i * Math.PI / 2, u = [Math.cos(a), Math.sin(a)], at = (d, q) => [h.x + u[0] * d - u[1] * q, h.y + u[1] * d + u[0] * q], S = [at(0.6, 0.06), at(0.6, 0.5), at(h.len, 0.5), at(h.len, 0.06)]; const g = []; for (let d = 0.6; d < h.len; d += 0.3) g.push([at(d, 0), at(d, 0.5)]); lines(ctx, [S, [at(0.6, 0.28), at(h.len, 0.28)], ...g], px * 1.4, 0.6); tube(ctx, [[h.x, h.y], at(h.len, 0)], 0.14, o); }
      ctx.beginPath(); ctx.arc(h.x, h.y, 0.17, 0, 7); ctx.fillStyle = INK; ctx.fill();
    },
    balloon(ctx, h, t, px) {
      const y = h.y + Z.wave(h, t) * h.bob, p = [], b = y - h.r - 0.75; for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI * 2; p.push([h.x + Math.cos(a) * h.r, y + Math.sin(a) * h.r]); }
      lines(ctx, [[[h.x - 0.55, y - h.r * 0.85], [h.x - 0.3, b + 0.2]], [[h.x + 0.55, y - h.r * 0.85], [h.x + 0.3, b + 0.2]]], px * 1.5, 0.8); blob(ctx, p, px, 'rgba(70,70,76,.08)');
      lines(ctx, [-0.62, -0.22, 0.22, 0.62].map(k => { const q = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * (i / 12 - 0.5); q.push([h.x + Math.cos(a) * h.r * k, y + Math.sin(a) * h.r]); } return q; }), px * 1.5, 0.6);
      const m = []; for (let i = 0; i < 16; i++) { const q = -0.75 + i * 0.1, w = Math.sqrt(1 - q * q); m.push([[h.x + w * h.r * 0.93, y + q * h.r], [h.x + w * h.r * 0.64, y + q * h.r - 0.28]]); } lines(ctx, m, px * 1.4, 0.5);
      blob(ctx, [[h.x - 0.35, b + 0.2], [h.x + 0.35, b + 0.2], [h.x + 0.28, b - 0.2], [h.x - 0.28, b - 0.2]], px, 'rgba(70,70,76,.35)');
    },
  };
  /** Препятствия уровня в момент t. */
  function hazards(ctx, level, t, px, boil, held, run) { begin(ctx); for (const h of level.hazards) HAZARD[h.kind](ctx, h, t, px, boil, held, run); }

  /** Борт вагонетки и ствол пушки закрывают тело, поэтому рисуются после человечка. */
  function front(ctx, sim, px, boil) { if (sim.rig.kind === 'cart') cart(ctx, sim.rig, px); if (sim.rig.kind === 'cannon') cannon(ctx, sim.rig, px, boil); }

  /** Значок снаряда для инвентаря, view задаёт масштаб и центр. */
  function icon(ctx, kind, view) {
    if (kind === 'cannon') cannon(ctx, { angle: 38, fuse: 0.99 }, view(26, -2.05, 1.05), 1);
    if (kind === 'horse') horse(ctx, 0, 1, { kind, buck: 0.55, v: 0 }, view(21, 0.1, 1.15), 1);
    if (kind === 'kick') horse(ctx, 0, -1, { kind, k: 1 }, view(20, 0.2, 1.05), 1);
    if (kind === 'deer') { const px = view(21, -1.0, 1.2); deer(ctx, { shake: 0 }, [-2.3, 1.55], px, 1, 0); }
    if (kind === 'tree') tree(ctx, { phi: 2.2, limit: 90 }, 0, view(17, -3.0, 1.45), 1);
    if (kind === 'cart') { const px = view(36, 0, 0.5); lines(ctx, [[[-0.85, 0], [0.85, 0]]], px * 2.4, 0.9); cart(ctx, { x: 0, y: 0, tilt: 0 }, px); }
  }

  Object.assign(root.Art, { rigScene: scene, rigFront: front, rigIcon: icon, hazards, HAZARD, blob });
})(globalThis);
