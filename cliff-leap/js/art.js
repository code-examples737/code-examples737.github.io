// Что рисуем: скалы, человечек, жердь, катапульта, медкарта.
(function (root) {
  'use strict';
  const { PAPER, STYLE, color, rng, wobble, trace, smooth, Sketch } = root.Pencil;
  const PH = root.Physics, P = PH.P;
  const INK = 'rgba(42,42,46,0.88)';
  const RED = a => `rgba(188,24,24,${a})`;
  const SLANT = -2.05; // общий наклон штриховки

  // ---- Декорации
  function backdrop(level) {
    const s = new Sketch(11), r = s.rnd;
    const ridge = (x0, x1, base, high, step) => {
      const p = [];
      for (let x = x0, k = 0; x <= x1; x += step * (0.7 + r() * 0.6), k++) p.push([x, base + (k % 2 ? high * (0.55 + r() * 0.45) : high * r() * 0.35)]);
      return p;
    };
    if (level.scene === 'cave') { // стена пещеры, без неба
      for (let i = 0; i < 420; i++) { const y = -8 + r() * 19; s.hatch(-22 + r() * 60, y, 0.9, 0.17, 5, SLANT, r() < 0.25 ? 'hatchL' : 'faint'); }
      for (let i = 0; i < 26; i++) { const x = -18 + r() * 52, y = -4 + r() * 12; s.line([[x, y], [x + 0.6 + r(), y - 0.3 - r() * 0.4], [x + 1.5 + r(), y - 0.2]], 'light', 0.03); }
      return s;
    }
    if (level.scene === 'sea') skyline(s, -9.5);
    else if (level.scene === 'balcony' || level.scene === 'tower') city(s, level);
    else for (const [base, high, step, tone] of [[2.3, 3.0, 3.1, 'faint'], [1.0, 2.1, 2.0, 'hatchL']]) {
      const p = ridge(-27, 31, base, high, step);
      s.fill([...p, [31, -4], [-27, -4]]);
      s.line(p, tone === 'faint' ? 'faint' : 'light', 0.05);
      for (let i = 1; i < p.length - 1; i++) {
        if (p[i][1] < p[i - 1][1]) continue;
        const [x0, y0] = p[i], [x1, y1] = p[i + 1], n = Math.round((x1 - x0) / 0.12);
        for (let k = 0; k < n; k++) { // теневой склон
          const t = (k + 0.4) / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, l = (0.35 + r() * 0.5) * (1.3 - t * 0.7);
          s.line([[x, y - 0.05], [x - l * 0.42, y - l]], tone, 0.015);
        }
      }
    }
    for (const [x, y, w] of [[-5.2, 5.6, 1.5], [3.4, 6.9, 1.9], [9.5, 5.4, 1.4], [-13, 6.5, 1.8], [16, 7, 1.6]]) {
      const c = [];
      for (let i = 0; i <= 26; i++) {
        const a = Math.PI * 2 * i / 26, b = 1 + 0.16 * Math.abs(Math.sin(a * 3.5));
        c.push([x + Math.cos(a) * w * b * 0.62, y + Math.sin(a) * w * 0.26 * b]);
      }
      s.line(smooth(c, 2), 'light', 0.025, 0.4);
      s.hatch(x + w * 0.12, y - w * 0.13, w * 0.34, 0.09, 7, SLANT, 'hatchL');
    }
    for (const [x, y] of [[0.4, 5.1], [1.1, 5.5], [1.6, 5.0]]) {
      s.line(smooth([[x - 0.22, y + 0.1], [x - 0.08, y + 0.13], [x, y]], 4), 'mid', 0.004);
      s.line(smooth([[x, y], [x + 0.09, y + 0.14], [x + 0.24, y + 0.07]], 4), 'mid', 0.004);
    }
    return s;
  }

  /** Горизонт моря и парус вдали. */
  function skyline(s, y) {
    const r = s.rnd;
    s.line([[-26, y], [60, y]], 'mid', 0.01, 2);
    for (let i = 0; i < 90; i++) { const x = -5 + r() * 60, d = r(), w = 0.4 + d * 1.6; s.line([[x, y - 0.3 - d * 6], [x + w, y - 0.3 - d * 6]], d < 0.5 ? 'faint' : 'light', 0.02, 0.4); }
    s.line([[13, y + 0.1], [13.3, y - 0.2], [14.7, y - 0.2], [15, y + 0.1], [13, y + 0.1]], 'mid', 0.01);
    s.line([[14, y + 0.1], [14, y + 2], [15, y + 0.4], [14, y + 0.4]], 'mid', 0.01); s.line([[13.9, y + 1.7], [13.2, y + 0.4], [13.9, y + 0.4]], 'mid', 0.01);
    s.hatch(14.35, y + 0.8, 0.5, 0.1, 4, SLANT, 'hatchL');
  }

  /** Дома на заднем плане. */
  function city(s, level) {
    const r = s.rnd, ground = level.target.y, tall = -ground;
    for (let x = -2; x < 50;) {
      const w = 3 + r() * 3.5, h = Math.min(tall * (0.35 + r() * 0.5), 26) + 2, y = ground + h, box = [[x, ground], [x, y], [x + w, y], [x + w, ground]];
      s.fill(box); s.line(box, 'light', 0.03, 1.5);
      for (let k = 0; k < h * 1.6; k++) { const t = ground + 0.4 + r() * (h - 0.8); s.line([[x + w - 0.08, t], [x + w - 0.55 - r() * 0.5, t - 0.9]], 'hatchL', 0.02); }
      for (let q = ground + 1.6; q < y - 0.9; q += 2.4) for (let c = x + 0.6; c < x + w - 0.9; c += 1.15) if (r() < 0.75) s.line([[c, q], [c + 0.5, q], [c + 0.5, q + 0.9], [c, q + 0.9], [c, q]], 'faint', 0.012, 0.6);
      x += w + r() * 2.2;
    }
  }

  function pine(s, x, y, h) {
    const r = s.rnd;
    s.line([[x - 0.05, y], [x, y + h]], 'mid', 0.015); s.line([[x + 0.06, y], [x, y + h]], 'mid', 0.015);
    for (let k = 0.2; k < 0.97; k += 0.32 / h) {
      const w = (1 - k) * h * 0.34 + 0.08, yy = y + h * k;
      for (const d of [-1, 1]) {
        s.line(smooth([[x, yy + 0.12], [x + d * w * 0.6, yy - 0.04], [x + d * w * (0.9 + r() * 0.2), yy - 0.16]], 3), 'mid', 0.02);
        s.line([[x + d * w * 0.15, yy + 0.04], [x + d * w * 0.7, yy - 0.22]], d > 0 ? 'hatchD' : 'hatchM', 0.02);
        if (d > 0) s.line([[x + w * 0.05, yy], [x + w * 0.45, yy - 0.25]], 'hatchD', 0.02);
      }
    }
  }

  function tuft(s, x, y, big) {
    const r = s.rnd;
    for (let i = 0; i < 4; i++) {
      const a = (i - 1.5) * 0.28 + (r() - 0.5) * 0.2, h = (0.1 + r() * 0.12) * (big || 1);
      s.line(smooth([[x + i * 0.035, y], [x + i * 0.035 + Math.sin(a) * h * 0.4, y + h * 0.6], [x + i * 0.035 + Math.sin(a) * h * 1.2, y + h]], 3), 'mid', 0.003);
    }
  }

  /** Земля и скалы по блокам уровня, от нижних к верхним. */
  function terrain(level) {
    const s = new Sketch(23), r = s.rnd, all = level.blocks, REACH = 32;
    const deep = Math.min(...all.map(b => b.top)) - 9;
    const list = all.map((b, i) => ({ b, L: all[i - 1], R: all[i + 1] })).filter(q => q.b.kind !== 'fence').sort((p, q) => p.b.top - q.b.top);
    for (const { b, L, R } of list) {
      const x0 = Math.max(b.x0, -REACH), x1 = Math.min(b.x1, 58), w = x1 - x0, y = b.top;
      const dl = L && L.kind !== 'fence' ? L.top - y : 0, dr = R && R.kind !== 'fence' ? R.top - y : 0;
      const pit = dl > 2 && dr > 1 && b.surface === 'stone' && w < 30;
      if (pit) { // дальняя стена и темнота в глубине
        const rim = Math.min(L.top, R.top), h = rim - y;
        s.fill([[x0 - 0.35, rim], [x0 + w / 2, rim + 0.12], [x1 + 0.35, rim], [x1 + 0.35, y], [x0 - 0.35, y]]);
        s.line([[x0, rim], [x0 + w / 2, rim + 0.12], [x1, rim]], 'light', 0.03);
        for (let k = 0; k < 34; k++) { const q = rim - h * (0.05 + 0.85 * k / 34); s.fill([[x0 - 0.35, q], [x1 + 0.35, q], [x1 + 0.35, y], [x0 - 0.35, y]], 'rgba(50,50,56,0.026)'); }
        const big = Math.max(1, Math.sqrt(w * h / 40)), inside = q => q[0] > x0 + 0.05 && q[0] < x1 - 0.05 && q[1] > y;
        for (let q = rim - 1.4; q > y; q -= 0.5 * big) {
          const dark = (rim - q) / h;
          for (let x = x0 + 0.3; x < x1 - 0.1; x += 0.45 * big) if (r() < 0.35 + dark) s.hatch(x, q, 0.62 * big, 0.11 * big, 4, SLANT, dark > 0.55 ? 'hatchD' : dark > 0.25 ? 'hatchM' : 'hatchL', inside);
          if (dark > 0.6) s.hatch(x0 + w / 2, q, w * 0.8, 0.12 * big, 3, -1.1, 'hatchM', inside);
        }
      }
      if (b.kind === 'house') { house(s, level, x0, L, R ? R.top : deep); continue; }
      const cutL = L && L.kind !== 'fence' && L.top < y, cutR = R && R.kind !== 'fence' && R.top < y;
      const wall = (x, dir, low) => { // стена неровная, но не выступает за границу столкновений
        const p = [[x, y]];
        for (let q = y - 0.35; q > low - 0.2; q -= 0.35 + r() * 0.6) p.push([x + dir * r() * 0.3, q]);
        p.push([x + dir * 0.1, low]);
        return p;
      };
      const wl = cutL ? wall(x0, 1, L.top) : [[x0, y]], wr = cutR ? wall(x1, -1, R.top) : [[x1, y]];
      const line = [[x0, y]];
      for (let x = x0 + 0.9 + r() * 0.8; x < x1 - 0.5; x += 0.9 + r() * 0.8) line.push([x, y - r() * 0.035]);
      line.push([x1, y]);
      s.fill([...line, ...wr, [x1, deep], [x0, deep], ...wl.slice().reverse()]);
      if (b.kind === 'sea') continue;
      s.outline(line, 'dark', 0.015);
      const at = (p, q) => { for (let i = 1; i < p.length; i++) if (q >= p[i][1]) { const t = (p[i - 1][1] - q) / (p[i - 1][1] - p[i][1] || 1); return p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t; } return p[p.length - 1][0]; };
      const keep = q => q[1] < y - 0.08 && q[0] > (cutL ? at(wl, q[1]) + 0.03 : x0) && q[0] < (cutR ? at(wr, q[1]) - 0.03 : x1);
      for (const [cut, p, dir, other] of [[cutL, wl, 1, L], [cutR, wr, -1, R]]) {
        if (!cut) continue;
        s.outline(p, 'heavy', 0.03);
        const X = dir > 0 ? x0 : x1, h = y - other.top;
        for (let q = y - 0.35; q > other.top - 1; q -= 0.42) { // край скалы темнее всего
          s.hatch(X + dir * 0.55, q, 0.75, 0.1, 6, SLANT, 'hatchD', keep);
          if (r() < 0.8) s.hatch(X + dir * (1.2 + r() * 0.5), q - 0.1, 0.85, 0.13, 6, SLANT, 'hatchM', keep);
        }
        for (let i = 0; i < Math.min(120, h * 7); i++) {
          const u = r(), d = 1.6 + u * u * Math.min(15, w);
          s.hatch(X + dir * d, y - 0.45 - r() * (d < 6 ? h : 4.5), 0.5 + r() * 0.5, 0.13, 3 + Math.floor(r() * 5), SLANT, 'hatchL', keep);
        }
        for (let i = 0; i < Math.min(26, h * 1.3); i++) { // трещины и пласты
          const q = y - 0.8 - r() * Math.max(0.1, h - 1.2), x = at(p, q), l = Math.min(0.5 + r() * 1.1, w * 0.35);
          s.line([[x + dir * 0.02, q], [x + dir * l * 0.4, q - 0.12 - r() * 0.15], [x + dir * l * 0.65, q + 0.03], [x + dir * l, q - 0.18]], i % 3 ? 'mid' : 'dark', 0.02, 0.2);
        }
      }
      const near = Math.min(x1, x0 + REACH);
      for (let x = Math.max(x0, near - w) + 0.4; x < near; x += 0.55 + r() * 0.5) s.hatch(x, y - 0.24, 0.26, 0.09, 5, SLANT, r() < 0.4 ? 'hatchM' : 'hatchL', keep);
      for (let i = 0; i < Math.min(34, w * 1.2); i++) s.hatch(x0 + r() * (near - x0), y - 1 - r() * 5, 0.6, 0.13, 4, SLANT, 'hatchL', keep);
      if (b.surface === 'grass' || !b.kind) for (let i = 0; i < Math.min(9, w); i++) { // камни в толще
        const x = x0 + 1.2 + r() * Math.min(12, Math.max(0, w - 2.4)), q = y - 0.9 - r() * 3, k = 0.16 + r() * 0.2;
        s.line(smooth([[x - k, q], [x - k * 0.6, q + k * 0.7], [x + k * 0.5, q + k * 0.75], [x + k, q], [x + k * 0.3, q - k * 0.4], [x - k, q]], 2), 'light', 0.012);
      }
      if (b.kind === 'street') for (let x = x0 + 0.5; x < near; x += 1.5) s.line([[x, y - 0.02], [x - 0.12, y - 0.2]], 'mid', 0.005);
      if (b.surface === 'grass') for (let x = x0 + 0.08; x < near - 0.1; x += 0.35 + r() * 0.9) tuft(s, x, y - 0.01, r() < 0.2 ? 1.7 : 1);
      else if (b.surface === 'ice') { // блики на льду и сугробы по краю
        for (let i = 0; i < Math.min(40, w * 3); i++) { const x = x0 + r() * (near - x0 - 0.9), q = y - 0.08 - r() * r() * 1.3; s.line([[x, q], [x + 0.3 + r() * 0.6, q + 0.02]], r() < 0.3 ? 'mid' : 'light', 0.008); }
        for (let i = 0; i < Math.min(8, w / 2); i++) { const x = near - 1.6 - r() * (near - x0 - 2.4), k = 0.3 + r() * 0.35, p = smooth([[x - k, y], [x - k * 0.4, y + k * 0.32], [x + k * 0.3, y + k * 0.3], [x + k, y]], 3); if (Math.abs(x) < 9 && x < 0) continue; s.fill(p); s.line(p, 'light', 0.01); }
      }
      else if (!b.kind) for (let i = 0; i < Math.min(16, w * 2); i++) { // обломки на дне
        const x = x0 + 0.3 + r() * Math.max(0, Math.min(w, 24) - 0.6), k = 0.14 + r() * 0.16, p = [[x - k, y], [x - k * 0.5, y + k * 0.8], [x + k * 0.4, y + k * 0.7], [x + k, y]];
        s.fill(p); s.outline(p, 'mid', 0.01);
      }
    }
    return s;
  }

  /** Дом: фасад под балконом, стена с дверью за спиной, перила. */
  function house(s, level, x0, L, low) {
    const r = s.rnd, tower = level.scene === 'tower';
    s.fill([[x0, 0], [0, 0], [0, low], [x0, low]]);
    const face = -0.9; // балкон выступает над стеной
    s.line([[face, -0.25], [face, low]], 'heavy', 0.015); s.line([[face - 0.03, -0.25], [face - 0.03, low]], 'light', 0.03);
    s.fill([[face + 0.03, -0.27], [0.4, -0.27], [0.4, low], [face + 0.03, low]]);
    for (let y = -0.9; y > low + 0.4; y -= 0.5) {
      s.hatch(face - 0.45, y, 0.62, 0.1, 5, SLANT, 'hatchM', q => q[0] < face - 0.03);
      if (r() < 0.5) { const x = face - 1 - r() * 9; s.line([[x, y], [x + 0.4, y], [x + 0.4, y - 0.18], [x, y - 0.18], [x, y]], 'faint', 0.008); }
    }
    for (let y = -3.1; y > low + 0.8; y -= 2.75) for (let x = face - 2.3; x > face - 17; x -= 2.5) {
      const f = [[x, y], [x + 1.1, y], [x + 1.1, y + 1.5], [x, y + 1.5], [x, y]];
      s.fill(f); s.outline(f, 'mid', 0.012); s.line([[x + 0.55, y], [x + 0.55, y + 1.5]], 'light', 0.01); s.line([[x - 0.1, y - 0.06], [x + 1.2, y - 0.06]], 'dark', 0.01);
      s.hatch(x + 0.3, y + 1, 0.8, 0.12, 4, SLANT, 'hatchL', q => q[0] > x && q[0] < x + 0.55 && q[1] < y + 1.5);
    }
    if (!tower) { // стена верхнего этажа с дверью
      const w = [[-2.7, 0], [-2.7, 7], [x0, 7], [x0, 0]];
      s.fill(w); s.outline([[-2.7, 0], [-2.7, 7]], 'dark', 0.015);
      for (let y = 0.6; y < 7; y += 0.6) s.hatch(-3.1, y, 0.6, 0.11, 4, SLANT, 'hatchM', q => q[0] < -2.72);
      const d = [[-5, 0], [-5, 2.3], [-3.8, 2.3], [-3.8, 0]]; s.outline(d, 'mid', 0.012); s.line([[-4.05, 1.1], [-3.95, 1.1]], 'dark', 0.003);
      s.hatch(-4.4, 1.5, 0.9, 0.14, 5, SLANT, 'hatchL', q => q[0] > -4.95 && q[0] < -3.85 && q[1] < 2.25 && q[1] > 0.1);
    } else {
      s.outline([[-7, 0], [-6.9, 6]], 'dark', 0.015); for (let y = 1.4; y < 6; y += 0.9) s.line([[-7.5 + y * 0.05, y], [-6.4 - y * 0.05, y]], 'mid', 0.01);
      const c = [[-5.4, 0], [-5.4, 1.1], [-4.1, 1.1], [-4.1, 0]]; s.fill(c); s.outline(c, 'mid', 0.012); s.hatch(-4.5, 0.55, 0.6, 0.1, 6, SLANT, 'hatchM', q => q[0] > -5.3 && q[0] < -4.15 && q[1] > 0.06 && q[1] < 1.05);
    }
    const slab = [[x0, 0], [0, 0], [0, -0.26], [x0, -0.26]];
    s.fill(slab); s.outline([[x0, 0], [0, 0], [0, -0.26], [face, -0.26]], 'dark', 0.01);
    s.hatch(-1.2, -0.13, 0.2, 0.09, 26, SLANT, 'hatchM', q => q[1] < -0.02 && q[1] > -0.24);
    if (!tower) { // перила на заднем плане
      s.outline([[-2.7, 0.95], [-0.05, 0.95]], 'mid', 0.008);
      for (let x = -2.5; x < 0; x += 0.24) s.line([[x, 0], [x, 0.95]], 'light', 0.005);
    }
  }

  /** Сарай и изгородь за спиной. */
  function farm(s) {
    const x = -12.6, b = [[x, 0], [x, 2.6], [x + 1.9, 4.3], [x + 3.8, 2.6], [x + 3.8, 0]];
    s.fill(b); s.outline(b, 'dark', 0.015); s.outline([[x - 0.35, 2.3], [x + 1.9, 4.5], [x + 4.15, 2.3]], 'dark', 0.015);
    for (let k = x + 0.35; k < x + 3.7; k += 0.38) s.line([[k, 0.05], [k, 2.55]], 'light', 0.01);
    const d = [[x + 1.1, 0], [x + 1.1, 1.8], [x + 2.7, 1.8], [x + 2.7, 0]]; s.fill(d); s.outline(d, 'mid', 0.012); s.line([[x + 1.1, 0], [x + 2.7, 1.8]], 'mid', 0.01); s.line([[x + 2.7, 0], [x + 1.1, 1.8]], 'mid', 0.01);
    s.hatch(x + 3, 3, 1.4, 0.13, 8, SLANT, 'hatchM', q => q[1] > 2.6 && q[1] < 4.4 - Math.abs(q[0] - x - 1.9) * 0.9);
    for (let k = -8.2; k < -3; k += 1.3) { s.line([[k, 0], [k, 0.95]], 'mid', 0.01); s.line([[k + 0.07, 0], [k + 0.07, 0.95]], 'mid', 0.01); }
    for (const y of [0.42, 0.78]) { s.line([[-8.3, y], [-2.9, y + 0.03]], 'mid', 0.015); s.line([[-8.3, y + 0.08], [-2.9, y + 0.1]], 'light', 0.015); }
  }
  /** Шатёр цирка и гирлянда флажков. */
  function circus(s) {
    const x = -10.6, top = [[x - 3.6, 2.9], [x - 1.7, 4], [x, 6.4], [x + 1.7, 4], [x + 3.6, 2.9]], body = [[x - 3.2, 0], [x - 3.6, 2.9], [x + 3.6, 2.9], [x + 3.2, 0]];
    s.fill(body); s.outline(body, 'dark', 0.015); const roof = smooth(top, 4); s.fill(roof); s.outline(roof, 'dark', 0.015); s.outline([[x - 3.6, 2.9], [x + 3.6, 2.9]], 'dark', 0.015);
    for (let i = 0; i < 9; i++) { const a = -3.6 + i * 0.8, m = a + 0.4; s.line(smooth([[x + a, 2.9], [x + m, 2.45], [x + a + 0.8, 2.9]], 4), 'mid', 0.01); s.line([[x + a * 0.9, 0.05], [x + a, 2.6]], 'mid', 0.012); s.line([[x + a, 2.95], [x + a * 0.42, 4.3], [x, 6.3]], 'light', 0.02); if (i % 2) for (const y of [0.5, 1.1, 1.7, 2.2]) s.hatch(x + m * 0.94, y, 0.5, 0.09, 6, SLANT, 'hatchM', q => q[0] > x + a * 0.93 && q[0] < x + (a + 0.8) * 0.93); }
    const door = smooth([[x - 0.75, 0], [x - 0.5, 1.5], [x, 2.1], [x + 0.5, 1.5], [x + 0.75, 0]], 3); s.fill(door); s.outline(door, 'mid', 0.012); for (const y of [0.4, 0.8, 1.2]) s.hatch(x, y, 0.8, 0.07, 9, SLANT, 'hatchD', q => Math.abs(q[0] - x) < 0.6 - y * 0.1);
    s.outline([[x, 6.4], [x, 7.2]], 'dark', 0.006); s.outline([[x, 7.2], [x + 0.7, 7], [x, 6.8]], 'dark', 0.01);
    const rope = []; for (let i = 0; i <= 14; i++) { const k = i / 14; rope.push([x + 3.6 + k * 4.4, 2.9 - Math.sin(Math.PI * k) * 0.45]); } s.line(rope, 'mid', 0.006); for (let i = 1; i < 14; i++) s.outline([[rope[i][0] - 0.11, rope[i][1]], [rope[i][0], rope[i][1] - 0.28], [rope[i][0] + 0.11, rope[i][1]]], 'mid', 0.006); s.outline([[x + 8, 0], [x + 8, 3]], 'dark', 0.01);
  }
  /** Вход в шахту и крепь. */
  function mine(s) {
    const r = s.rnd, hill = smooth([[-30, 0], [-29, 9], [-25, 12], [-21.5, 9.5], [-20, 4], [-19.4, 0]], 4);
    s.fill(hill); s.outline(hill, 'dark', 0.04);
    for (let i = 0; i < 50; i++) s.hatch(-28 + r() * 8, 0.8 + r() * 8, 0.8, 0.14, 5, SLANT, 'hatchM', q => q[0] < -20.4 && q[1] > 0.1);
    for (const x of [-9.6, -5.4]) { s.outline([[x, 0], [x, 3.1]], 'dark', 0.01); s.outline([[x + 0.16, 0], [x + 0.16, 3.1]], 'mid', 0.01); s.line([[x + 0.1, 2.5], [x + 0.7, 3.1]], 'mid', 0.01); s.line([[x, 3.1], [x + 1, 3.1]], 'dark', 0.01); s.outline([[x + 0.8, 3.1], [x + 0.8, 2.8]], 'mid', 0.005); s.outline([[x + 0.68, 2.8], [x + 0.92, 2.8], [x + 0.88, 2.5], [x + 0.72, 2.5], [x + 0.68, 2.8]], 'dark', 0.006); }
  }

  function props(level) {
    const s = new Sketch(37), t = level.target, land = level.blocks.find(b => b.x0 >= t.x0 - 0.01) || level.blocks[level.blocks.length - 1];
    const home = level.blocks[0].kind === 'house', wild = ['farm', 'forest', 'mine', 'lake', 'circus', 'cave', 'mill', 'bridge', 'gate', 'yard', 'mirror'].includes(level.scene);
    if (level.scene === 'farm' || level.scene === 'mill') farm(s);
    if (level.scene === 'circus') circus(s);
    if (level.scene === 'forest') for (const [x, h] of [[-7.4, 4.4], [-8.8, 3.2], [-10, 5], [-12, 3.8], [-13.6, 5.2]]) pine(s, x, 0, h);
    if (level.scene === 'mine') mine(s);
    if (level.scene === 'bridge') { pine(s, -13.4, 0, 3.6); pine(s, -15.6, 0, 4.6); pine(s, -17.4, 0, 3); }
    if (level.scene === 'yard' || level.scene === 'mirror') { pine(s, -7.4, 0, 3.8); pine(s, -9.8, 0, 4.8); }
    if (level.scene === 'gate') { pine(s, -6.4, 0, 3.4); pine(s, -8.6, 0, 4.4); pine(s, -10.6, 0, 3); }
    if (level.scene === 'lake') { pine(s, -9.4, 0, 3.4); pine(s, -12, 0, 4.4); }
    if (!home && !wild) {
      pine(s, -9.2, 0, 3.6); pine(s, -11.4, 0, 2.7); pine(s, -14, 0, 4);
      // табличка у края
      if (!level.fire) s.outline([[-1.05, 0], [-1.02, 1.0]], 'dark', 0.008);
      const b = [[-1.42, 0.72], [-0.7, 0.68], [-0.66, 1.1], [-1.4, 1.14], [-1.42, 0.72]];
      if (!level.fire) { s.fill(b); s.outline(b, 'mid', 0.008); s.line([[-1.05, 1.06], [-1.05, 0.88]], 'heavy', 0.003); s.line([[-1.05, 0.79], [-1.04, 0.77]], 'heavy', 0.002); }
    }
    if (land.surface === 'grass' && land.x1 - land.x0 > 12 && level.scene !== 'cave') {
      const y = land.top, g = t.x0 + (level.gear.length ? 9 : 1.5);
      pine(s, g + 4.1, y, 3.1); pine(s, g + 6.1, y, 4.2); pine(s, g + 8.9, y, 3); pine(s, g + 14, y, 4.4); pine(s, g + 18, y, 3.4);
      if (!level.gear.length) {
        const x = g + 2.6, k = smooth([[x - 0.45, y], [x - 0.4, y + 0.3], [x - 0.05, y + 0.48], [x + 0.35, y + 0.34], [x + 0.5, y]], 3);
        s.fill(k); s.outline(k, 'dark', 0.012); s.hatch(x + 0.2, y + 0.17, 0.26, 0.07, 6, SLANT, 'hatchD');
      }
    }
    for (const b of level.blocks) if (b.kind === 'fence') { // забор вид с торца, доски уходят назад
      const y = b.top, low = level.blocks[1].top, w = [[b.x0, low], [b.x0, y], [b.x1, y], [b.x1, low]];
      s.fill(w); s.outline(w, 'dark', 0.012); s.hatch((b.x0 + b.x1) / 2, (y + low) / 2, 0.3, 0.1, 15, SLANT, 'hatchD', q => q[0] > b.x0 && q[0] < b.x1 && q[1] < y && q[1] > low);
    }
    if (home) for (const x of [t.x0 + 8, t.x0 + 17]) { // фонари
      const y = t.y; s.outline([[x, y], [x, y + 3.6], [x - 0.7, y + 3.9]], 'dark', 0.012); s.outline([[x - 1, y + 3.75], [x - 0.6, y + 3.95], [x - 0.5, y + 3.7], [x - 1, y + 3.75]], 'mid', 0.01);
    }
    return s;
  }

  // ---- Живые части сцены
  const lines = (ctx, pts, w, a) => { ctx.beginPath(); for (const p of pts) p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.lineWidth = w; ctx.strokeStyle = `rgba(46,46,50,${a})`; ctx.stroke(); };

  /** Стог; left: сколько сена осталось, от 0 до 1. */
  function hay(ctx, x, y, px, boil, left) {
    const size = 0.45 + 0.55 * (left === undefined ? 1 : left), rnd = rng(boil * 17 + 400), H = PH.HAY.height * size, W = PH.HAY.half * size, dome = u => Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.6));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 10 - 1; ctx.lineTo(x + u * W, y + dome(u) * H + (rnd() - 0.5) * 0.06); } ctx.closePath();
    ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = px * 1.8; ctx.strokeStyle = INK; ctx.stroke();
    const a = [], b = [];
    for (let i = 0; i < 90 * size; i++) { const u = rnd() * 1.9 - 0.95, v = rnd() * dome(u) * 0.95, t = (rnd() - 0.5) * 2.4 + 1.57, l = 0.14 + rnd() * 0.2; (i % 3 ? a : b).push([[x + u * W, y + v * H], [x + u * W + Math.cos(t) * l, Math.max(y, y + v * H + Math.sin(t) * l * 0.7)]]); }
    lines(ctx, a, px * 1.1, 0.5); lines(ctx, b, px * 1.6, 0.75);
  }

  function water(ctx, s, floor, px, t, x0, x1) {
    ctx.lineCap = 'round';
    ctx.fillStyle = 'rgba(60,62,70,0.1)'; ctx.fillRect(s.x0, floor - 9, 70, s.top - floor + 9);
    const a = Math.max(s.x0, x0 - 1), b = Math.min(s.x1, x1 + 1), wave = [];
    for (let x = a; x <= b; x += 0.18) wave.push([x, s.top + Math.sin(x * 2.1 + t * 1.7) * 0.05 + Math.sin(x * 0.9 - t) * 0.05]);
    if (wave.length > 1) lines(ctx, [wave], px * 2.2, 0.85);
    const rnd = rng(77), l = [], d = [];
    for (let i = 0; i < 260; i++) { const x = s.x0 + rnd() * 40, k = rnd(), y = s.top - 0.25 - k * 9, w = 0.3 + rnd() * 1.1, o = Math.sin(t + i) * 0.12; if (x + w < a || x > b) continue; (k < 0.35 ? d : l).push([[Math.max(s.x0, x + o), y], [x + w * 0.5 + o, y + 0.05], [x + w + o, y]]); }
    lines(ctx, l, px * 1.2, 0.4); lines(ctx, d, px * 1.5, 0.6);
  }

  function fire(ctx, f, px, boil, t) {
    const rnd = rng(boil * 71 + 5), w = f.x1 - f.x0; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let i = 0; i < 7; i++) { const x = f.x0 + w * (i + 0.5) / 7; tube(ctx, [[x - 0.4, 0.05 + (i % 2) * 0.1], [x + 0.4, 0.16 - (i % 2) * 0.1]], 0.12, { line: px }, 'rgba(50,50,56,.6)'); }
    for (const [n, k, al] of [[6, 1, 0.85], [5, 0.66, 0.7], [4, 0.36, 0.6]]) for (let i = 0; i < n; i++) {
      const x = f.x0 + w * (i + 0.5) / n, h = f.top * k * (0.72 + 0.34 * Math.sin(i * 2.4 + t * 7) * 0.5 + rnd() * 0.24), b = w / n * 0.8, lean = Math.sin(t * 5 + i) * 0.14;
      const p = smooth([[x - b, 0.1], [x - b * 0.85, h * 0.35], [x - b * 0.1 + lean, h * 0.62], [x + lean * 1.8, h], [x + b * 0.5 + lean, h * 0.5], [x + b * 0.9, h * 0.28], [x + b, 0.1]], 4);
      ctx.beginPath(); trace(ctx, p); ctx.fillStyle = k === 1 ? 'rgba(243,240,231,.75)' : 'rgba(70,70,76,.13)'; ctx.fill();
      stroke(ctx, p, px * (k === 1 ? 2 : 1.4), `rgba(46,46,50,${al})`);
    }
    const smoke = [];
    for (let i = 0; i < 9; i++) { const u = (t * 0.35 + i / 9) % 1, x = f.x0 + w * ((i * 0.37) % 1) + Math.sin(u * 7 + i) * 0.3, y = f.top + u * 2.6, r = 0.12 + u * 0.2; smoke.push(Array.from({ length: 9 }, (_, k) => [x + Math.cos(k * 0.75) * r, y + Math.sin(k * 0.75) * r])); }
    lines(ctx, smoke, px * 1.1, 0.3);
  }

  function windLines(ctx, wind, drift, px, box) {
    const rnd = rng(55), w = box[1] - box[0], out = []; ctx.lineCap = 'round';
    for (let i = 0; i < Math.round(4 + Math.min(26, Math.abs(wind) * 1.7)); i++) { const len = 0.8 + rnd() * 1.6, y = box[2] + rnd() * (box[3] - box[2]), x = box[0] + (((rnd() * w + drift) % w) + w) % w, d = Math.sign(wind); out.push(smooth([[x, y], [x + d * len * 0.6, y + 0.06], [x + d * len, y], ...(i % 3 ? [] : [[x + d * (len + 0.2), y + 0.16], [x + d * len, y + 0.22]])], 3)); }
    lines(ctx, out, px * 1.3, 0.34);
  }

  function seesaw(ctx, board, rock, px, boil) {
    const B = PH.PLANK, y = B.pivot, c = Math.cos(board.tilt), sn = Math.sin(board.tilt), o = { line: px }, x = board.x; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    tube(ctx, [[x - 0.35, 0.06], [x, y - 0.08], [x + 0.35, 0.06], [x - 0.35, 0.06]], 0.09, o);
    const p = [[x - c * (B.rockArm + 0.3), y - sn * (B.rockArm + 0.3)], [x + c * (board.len + 0.25), y + sn * (board.len + 0.25)]];
    tube(ctx, p, 0.1, o); ribs(ctx, p, 0.1, 0.17, 0.05, 'rgba(48,48,54,.5)', px);
    const rx = x - c * B.rockArm, rnd = rng(boil * 3 + 60), ring = [];
    for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI * 2, k = 0.4 * (1 + 0.1 * Math.sin(i * 2.7) + (rnd() - 0.5) * 0.04); ring.push([rx + Math.cos(a) * k, rock.y + Math.sin(a) * k]); }
    if (!rock.down) { const top = rock.y + 2.4; lines(ctx, [[[rx, rock.y + 0.4], [rx, top]]], px * 1.6, 0.7); }
    ctx.beginPath(); trace(ctx, ring); ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = px * 2.3; ctx.strokeStyle = INK; ctx.stroke();
    const h = []; for (let i = 0; i < 9; i++) { const q = -0.1 + i * 0.045; h.push([[rx + q + 0.04, rock.y + 0.18 - i * 0.02], [rx + q - 0.1, rock.y - 0.2 - (i < 5 ? 0.06 : -0.04)]]); } lines(ctx, h, px * 1.5, 0.6);
  }

  /** Купол над человечком: dir единичный вектор от рук к куполу. */
  function canopy(ctx, c, from, dir, px, boil, t) {
    const rnd = rng(boil * 29 + 8), o = Math.max(0.12, c.open), side = [dir[1], -dir[0]], K = c.kind;
    const [reach, half, high] = K === 'umbrella' ? [0.75, 0.75, 0.42] : K === 'sheet' ? [1.25, 1.15, 0.62] : [2.3, 1.75, 1.0];
    const flap = c.torn ? Math.sin(t * 34) * 0.12 : Math.sin(t * 9) * 0.025, w = half * (c.tangled ? 0.35 : o);
    const P0 = (u, v) => [from[0] + dir[0] * v + side[0] * (u + flap * v * 0.4), from[1] + dir[1] * v + side[1] * (u + flap * v * 0.4)];
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const up = K === 'umbrella' && c.torn, edge = [];
    for (let i = 0; i <= 14; i++) { const u = i / 7 - 1, arch = (1 - u * u) * high * (up ? -1 : 1) * (0.5 + o / 2); edge.push(P0(u * w, reach * (0.55 + o * 0.45) + (up ? high : 0) + arch + (rnd() - 0.5) * 0.03)); }
    if (K === 'umbrella') { lines(ctx, [[P0(0, -0.15), P0(0, reach + (up ? 0 : high * 0.9))]], px * 2.6, 0.85); }
    else lines(ctx, [0, 4, 10, 14].map(i => [P0(i < 7 ? -0.1 : 0.1, 0), edge[i]]), px * 1.2, 0.7);
    const n = K === 'chute' ? 7 : K === 'umbrella' ? 5 : 4, hem = [];
    for (let i = 0; i < n; i++) { const a = -1 + 2 * i / n, b = a + 2 / n, y = reach * (0.55 + o * 0.45) + (up ? high : 0); hem.push(P0(a * w, y), P0((a + b) / 2 * w, y + (up ? -0.1 : 0.13)), P0(b * w, y)); }
    ctx.beginPath(); edge.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); hem.slice().reverse().forEach(q => ctx.lineTo(q[0], q[1])); ctx.closePath();
    ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = px * 2; ctx.strokeStyle = INK; ctx.stroke();
    const seams = []; for (let i = 1; i < n; i++) seams.push([edge[Math.round(i / n * 14)], hem[i * 3]]); lines(ctx, seams, px * 1.2, 0.6);
    const sh = []; for (let i = 8; i < 14; i++) { const q = edge[i], z = hem[Math.min(hem.length - 1, Math.floor(i / 14 * hem.length))]; for (const f of [0.15, 0.4, 0.65]) sh.push([mid(q, z, f), mid(edge[i + 1], z, f + 0.25)]); } lines(ctx, sh, px * 1.3, 0.45);
    const holes = K === 'chute' ? [[-0.45, 0.4], [0.2, 0.62], [0.55, 0.2]] : c.torn ? [[0, 0.4], [0.35, 0.5]] : [];
    for (const [u, v] of holes) { const q = P0(u * w, reach * (0.55 + o * 0.45) + v * high), z = (c.torn ? 0.3 : 0.13) * o; ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k * 0.785, g = z * (k % 2 ? 0.65 : 1.1); ctx.lineTo(q[0] + Math.cos(a) * g, q[1] + Math.sin(a) * g); } ctx.closePath(); ctx.fillStyle = 'rgba(70,70,76,.55)'; ctx.fill(); ctx.lineWidth = px * 1.4; ctx.stroke(); }
  }

  /** Свёрнутый купол или закрытый зонт за спиной. */
  function pack(ctx, at, u, kind, px) {
    const long = kind === 'umbrella' ? 0.42 : 0.2, w = kind === 'umbrella' ? 0.07 : 0.2, p = [[at[0] - u[0] * 0.05, at[1] - u[1] * 0.05], [at[0] + u[0] * long, at[1] + u[1] * long]];
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; tube(ctx, p, w, { line: px * 1.1 }, 'rgba(70,70,76,.25)'); ribs(ctx, p, w, 0.09, 0.05, 'rgba(48,48,54,.6)', px * 1.1);
  }

  function jetpack(ctx, chest, pel, j, px, boil, t) {
    const l = Math.hypot(chest[0] - pel[0], chest[1] - pel[1]) || 1, u = [(chest[0] - pel[0]) / l, (chest[1] - pel[1]) / l], b = [-u[1], u[0]], o = { line: px * 1.1 }, rnd = rng(boil + Math.floor(t * 30));
    const at = (k, v) => [pel[0] + b[0] * k + u[0] * v, pel[1] + b[1] * k + u[1] * v]; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    tube(ctx, [at(0.2, 0.1), at(0.2, 0.5)], 0.17, o, 'rgba(70,70,76,.35)'); ribs(ctx, [at(0.2, 0.12), at(0.2, 0.5)], 0.17, 0.13, 0, 'rgba(48,48,54,.7)', px * 1.2);
    tube(ctx, [at(0.2, 0.02), at(0.21, -0.05)], 0.1, o, 'rgba(48,48,54,.7)');
    if (j && j.gas) for (let i = 0; i < 3; i++) stroke(ctx, smooth([at(0.13, -0.08), at(0.1 + rnd() * 0.1, -0.35), at(0.2 + (rnd() - 0.5) * 0.16, -0.6 - rnd() * 0.35), at(0.27 + rnd() * 0.05, -0.32), at(0.27, -0.08)], 3), px * 1.8, `rgba(46,46,50,${0.85 - i * 0.2})`);
    if (j && (j.on || j.dead)) { const sm = []; for (let i = 0; i < 4; i++) { const q = at(0.2 + (rnd() - 0.5) * 0.4, (j.dead ? 0.6 : -0.7) - rnd() * 0.7), r = 0.08 + rnd() * 0.1; sm.push(Array.from({ length: 9 }, (_, k) => [q[0] + Math.cos(k * 0.8) * r, q[1] + Math.sin(k * 0.8) * r])); } lines(ctx, sm, px * 1.1, 0.4); }
  }

  /** Самодельные крылья: рейка и перья. beat 1 крылья вверху, 0 внизу; без взмахов остаются голые рейки. */
  function wings(ctx, chest, pel, w, px, both) {
    const l = Math.hypot(chest[0] - pel[0], chest[1] - pel[1]) || 1, u = [(chest[0] - pel[0]) / l, (chest[1] - pel[1]) / l], b = [-u[1], u[0]], o = { line: px };
    const lift = -0.25 + 1.15 * w.beat;
    for (const side of [1, -1]) {
      const a = lift + (side < 0 && !both ? 0.18 : 0), at = (r, d) => { const x = side * (Math.cos(a) * r + Math.sin(a) * d), y = Math.sin(a) * r - Math.cos(a) * d; return [chest[0] + b[0] * x + u[0] * (y - 0.02), chest[1] + b[1] * x + u[1] * (y - 0.02)]; };
      const bone = [at(0, 0), at(0.55, -0.12), at(1.15, 0)], edge = [];
      if (w.left > 0) {
        for (let i = 0; i <= 7; i++) { const r = 1.18 - i * 0.15; edge.push(at(r + 0.04, 0.3 + 0.24 * Math.sin(i / 7 * 2.6)), at(r - 0.07, 0.24 + 0.2 * Math.sin(i / 7 * 2.6))); }
        ctx.beginPath(); bone.concat(edge).forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = px * 1.6; ctx.strokeStyle = INK; ctx.stroke();
        lines(ctx, edge.filter((_, i) => i % 2 === 0).map((e, i) => [at(1.1 - i * 0.14, -0.03), e]), px * 1.2, 0.6);
      }
      tube(ctx, bone, 0.04, o);
    }
  }
  /** Перепонки вингсьюта между руками, боками и ногами. */
  function suitSkin(ctx, q, o) {
    const skin = c => {
      ctx.beginPath(); c.forEach((v, i) => i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1])); ctx.closePath();
      ctx.fillStyle = PAPER; ctx.fill(); ctx.fillStyle = 'rgba(70,70,76,.3)'; ctx.fill(); ctx.lineWidth = o.line * 1.5; ctx.strokeStyle = INK; ctx.stroke();
      lines(ctx, [0.2, 0.4, 0.6, 0.8].map(k => [mid(c[0], c[1], k), mid(c[c.length - 1], c[c.length - 2], k)]), o.line * 1.2, 0.5);
    };
    for (const [e, h] of [[P.ELB_L, P.HAND_L], [P.ELB_R, P.HAND_R]]) skin([q[P.CHEST], q[e], q[h], mid(q[P.PELVIS], q[h], 0.35), q[P.PELVIS]]);
    skin([q[P.PELVIS], q[P.KNEE_L], q[P.FOOT_L], q[P.FOOT_R], q[P.KNEE_R]]);
  }

  /** Значок предмета для инвентаря. */
  function icon(canvas, kind) {
    const w = 64, dpr = Math.min(2, root.devicePixelRatio || 1); canvas.width = canvas.height = w * dpr;
    const ctx = canvas.getContext('2d'), view = (s, x, y) => { ctx.setTransform(dpr * s, 0, 0, -dpr * s, dpr * (w / 2 - x * s), dpr * (w / 2 + y * s)); return 1 / s; };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (kind === 'pole') { const px = view(17, 0, 0); pole(ctx, [-1.4, -1.4], [1.4, 1.4], 0.06, px, 1); }
    if (kind === 'catapult') catapult(ctx, 2.5, view(17, -2.6, 1.1), 1);
    if (kind === 'plank') seesaw(ctx, { x: 0, tilt: -0.4, len: 1.5 }, { y: 1.75, down: true }, view(17, 0, 1.1), 1);
    if (root.Rigs.RIGS[kind]) root.Art.rigIcon(ctx, kind, view);
    root.Art.gadgetIcon(ctx, kind, view);
    if (kind === 'jump') man(ctx, PH.posePoints(runShape), { boil: 1, px: view(31, 0, 0), t: 0 });
    if (kind === 'hay') hay(ctx, 0, 0, view(19, 0, 0.6), 1);
    if (kind === 'pot') potShape(ctx, [0, 0], [0, 1], view(100, 0, 0.09), 0.2);
    if (kind === 'wet') { const px = view(28, 0, 0); tube(ctx, [[-0.45, 0.4], [-0.32, -0.6], [0.32, -0.6], [0.45, 0.4], [-0.45, 0.4]], 0.06, { line: px }); lines(ctx, [smooth([[-0.45, 0.45], [0, 1], [0.45, 0.45]], 5)], px * 2, 0.8); lines(ctx, [0.1, 0.2, 0.3].map(x => [[x + 0.08, 0.3], [x - 0.08, -0.5]]), px * 1.5, 0.55); lines(ctx, [smooth([[-0.4, 0.4], [-0.2, 0.5], [0, 0.4], [0.2, 0.5], [0.4, 0.4]], 3)], px * 1.4, 0.7); }
    if (kind === 'umbrella') canopy(ctx, { kind, open: 1 }, [0, 0], [0, 1], view(34, 0, 0.45), 1, 0);
    if (kind === 'sheet') canopy(ctx, { kind, open: 1 }, [0, 0], [0, 1], view(22, 0, 0.95), 1, 0);
    if (kind === 'chute') canopy(ctx, { kind, open: 1 }, [0, 0], [0, 1], view(15, 0, 1.65), 1, 0);
    if (kind === 'jet') jetpack(ctx, [0, 0.5], [0, 0], { gas: true }, view(44, -0.2, 0.05), 1, 0);
    if (kind === 'elbows' || kind === 'knees') {
      const px = view(62, 0, 0), leg = kind === 'knees', w = leg ? 0.16 : 0.12, x = leg ? -1 : 1, j = [0.1 * x, 0], a = [-0.12 * x, 0.36], b = [-0.12 * x, -0.36];
      tube(ctx, [a, j, b], w, { line: px }); ribs(ctx, [a, j, b], w, 0.06, 0.02, 'rgba(48,48,54,.4)', px);
      const g = [mid(j, a, 0.38), j, mid(j, b, 0.38)]; tube(ctx, g, w * 1.7, { line: px }, 'rgba(70,70,76,.35)'); ribs(ctx, g, w * 1.7, 0.07, 0.03, 'rgba(48,48,54,.75)', px * 1.3);
    }
    if (kind === 'collar') { const px = view(72, 0, 0.02); const g = [[0, -0.13], [0, 0.17]]; tube(ctx, g, 0.52, { line: px }, 'rgba(70,70,76,.2)'); ribs(ctx, g, 0.52, 0.075, 0, 'rgba(48,48,54,.65)', px * 1.4); lines(ctx, [smooth([[-0.24, 0.17], [0, 0.09], [0.24, 0.17]], 5)], px * 2, 0.8); }
    if (kind === 'wings') wings(ctx, [0, 0.25], [0, -0.25], { left: 1, beat: 0.45 }, view(23, 0, 0.3), true);
    if (kind === 'suit') { const px = view(33, 0, -0.02), v = (x, y) => ({ x, y }); man(ctx, [v(0, 0.62), v(0, 0.33), v(0, -0.15), v(-0.27, 0.36), v(-0.55, 0.3), v(0.27, 0.36), v(0.55, 0.3), v(-0.16, -0.5), v(-0.34, -0.8), v(0.16, -0.5), v(0.34, -0.8)], { gear: new Set(['suit']), boil: 1, px: px * 0.8, t: 0, front: true }); }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = ctx.createPattern(root.Pencil.grain, 'repeat'); ctx.globalAlpha = 0.6; ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  const runShape = [0.18, 0.12, -0.5, 0.5, 0.9, 2.1, -0.6, -1.5, 1.0, 0.1];

  function potShape(ctx, c, up, px, R) {
    const f = [up[1], -up[0]], at = (a, b) => [c[0] + f[0] * a + up[0] * b, c[1] + f[1] * a + up[1] * b];
    const p = [at(-R * 1.12, R * 0.3), at(-R * 1.05, R * 1.25), at(-R * 0.8, R * 1.45), at(R * 0.8, R * 1.45), at(R * 1.05, R * 1.25), at(R * 1.12, R * 0.3)];
    ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fillStyle = PAPER; ctx.fill(); ctx.fillStyle = 'rgba(60,60,66,.3)'; ctx.fill(); ctx.lineWidth = px * 1.8; ctx.strokeStyle = INK; ctx.stroke();
    stroke(ctx, [at(-R * 1.25, R * 0.3), at(R * 1.25, R * 0.3)], px * 2.4, INK);
    for (let i = 0; i < 5; i++) stroke(ctx, [at(R * (0.1 + i * 0.2), R * 1.35), at(R * (i * 0.2 - 0.05), R * 0.45)], px * 1.3, 'rgba(46,46,50,.6)');
    stroke(ctx, smooth([at(-R * 1.1, R), at(-R * 1.5, R * 0.95), at(-R * 1.1, R * 0.6)], 4), px * 1.7, INK);
  }

  // ---- Человечек
  const mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

  function stroke(ctx, pts, width, paint) {
    ctx.beginPath(); trace(ctx, pts); ctx.lineWidth = width; ctx.strokeStyle = paint; ctx.stroke();
  }

  /** Трубка: контур и заливка бумагой. */
  function tube(ctx, pts, w, o, fill) {
    ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.lineWidth = w + o.line * 2; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = w; ctx.strokeStyle = PAPER; ctx.stroke();
    if (fill) { ctx.strokeStyle = fill; ctx.stroke(); }
  }

  /** Штрихи поперёк трубки. */
  function ribs(ctx, pts, w, gap, lean, paint, width) {
    ctx.beginPath();
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], l = Math.hypot(x1 - x0, y1 - y0) || 1;
      const dx = (x1 - x0) / l, dy = (y1 - y0) / l;
      for (let d = gap / 2; d < l; d += gap) {
        const x = x0 + dx * d, y = y0 + dy * d, h = w / 2 * 0.94;
        ctx.moveTo(x - dy * h - dx * lean, y + dx * h - dy * lean); ctx.lineTo(x + dy * h + dx * lean, y - dx * h + dy * lean);
      }
    }
    ctx.lineWidth = width; ctx.strokeStyle = paint; ctx.stroke();
  }

  /** Красная метка травмы. */
  function wound(ctx, x, y, size, level, o, rnd) {
    const n = level === 1 ? 4 : level === 2 ? 7 : 11;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const a = (i / n - 0.5) * size * 1.5, l = size * (0.5 + rnd() * 0.5);
      ctx.moveTo(x + a - l * 0.35, y - l * 0.6); ctx.lineTo(x + a + l * 0.35, y + l * 0.6);
    }
    ctx.lineWidth = o.line * (level === 1 ? 0.9 : 1.3); ctx.strokeStyle = RED(level === 1 ? 0.6 : 0.85); ctx.stroke();
    if (level === 3) {
      ctx.beginPath();
      for (let i = 0; i <= 14; i++) {
        const a = i / 14 * Math.PI * 5, k = size * (0.25 + i / 14 * 0.45);
        const px = x + Math.cos(a) * k, py = y + Math.sin(a) * k; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.lineWidth = o.line * 1.6; ctx.strokeStyle = RED(0.85); ctx.stroke();
    }
  }

  /** Конечность. Сломанная кость заметно выгибается в месте перелома. */
  function limb(ctx, a, j, b, w, kind, inj, o, rnd, part) {
    o.part = part;
    let pts = [a, j, b], brk = null, tip = b;
    if (inj && inj.level >= 2) {
      const up = inj.segment === 'upper', s = up ? a : j, e = up ? j : b;
      const dx = e[0] - s[0], dy = e[1] - s[1], bend = inj.level === 3 ? 0.42 : 0.3;
      brk = [s[0] + dx * 0.5 - dy * bend, s[1] + dy * 0.5 + dx * bend];
      pts = up ? [a, brk, j, b] : [a, j, brk, b];
    }
    tube(ctx, pts, w, o);
    if (kind === 'leg') { ribs(ctx, pts, w, 0.045, 0.03, 'rgba(48,48,54,0.62)', o.line * 1.3); ribs(ctx, pts, w, 0.07, -0.02, 'rgba(48,48,54,0.35)', o.line); }
    else ribs(ctx, pts.slice(0, -1), w, 0.085, 0, 'rgba(48,48,54,0.7)', o.line * 1.5);
    const from = pts[pts.length - 2], l = Math.hypot(tip[0] - from[0], tip[1] - from[1]) || 1;
    const dx = (tip[0] - from[0]) / l, dy = (tip[1] - from[1]) / l;
    if (kind === 'leg') {
      const f = o.front ? [dx, dy] : [-dy, dx], h = [tip[0] - f[0] * 0.03, tip[1] - f[1] * 0.03], t = [tip[0] + f[0] * 0.14, tip[1] + f[1] * 0.14];
      tube(ctx, [h, t], 0.105, o, 'rgba(48,48,54,0.72)');
    } else {
      tube(ctx, [tip, [tip[0] + dx * 0.02, tip[1] + dy * 0.02]], 0.095, o);
      stroke(ctx, [[tip[0] + dx * 0.02, tip[1] + dy * 0.02], [tip[0] + dx * 0.085, tip[1] + dy * 0.085]], o.line * 1.5, INK);
      stroke(ctx, [[tip[0] - dy * 0.02, tip[1] + dx * 0.02], [tip[0] + dx * 0.06 - dy * 0.055, tip[1] + dy * 0.06 + dx * 0.055]], o.line * 1.4, INK);
    }
    if (o.cast && o.cast[o.part]) { // гипс
      const g = [mid(j, b, 0.08), mid(j, b, 0.92)]; tube(ctx, g, w * 1.45, o); ribs(ctx, g, w * 1.45, 0.1, 0.05, 'rgba(48,48,54,.35)', o.line); ribs(ctx, g, w * 1.45, 0.14, -0.06, 'rgba(48,48,54,.28)', o.line);
    }
    const pad = o.gear && o.gear.has(kind === 'leg' ? 'knees' : 'elbows');
    if (pad) { const g = [mid(j, pts[0], 0.3), j, mid(j, b, 0.35)]; tube(ctx, g, w * 1.75, o, 'rgba(70,70,76,.28)'); ribs(ctx, g, w * 1.75, 0.07, 0.03, 'rgba(48,48,54,.7)', o.line * 1.3); }
    if (!inj) return;
    const spot = brk || (inj.segment === 'upper' ? j : mid(j, b, 0.7));
    wound(ctx, spot[0], spot[1], w * 0.75, inj.level, o, rnd);
    if (inj.level === 3) { // осколок кости
      const s = inj.segment === 'upper' ? a : j, ex = spot[0] - s[0], ey = spot[1] - s[1], q = Math.hypot(ex, ey) || 1;
      const bone = [spot, [spot[0] + ex / q * 0.15, spot[1] + ey / q * 0.15]];
      stroke(ctx, bone, 0.045 + o.line * 2, RED(0.95)); stroke(ctx, bone, 0.045, PAPER);
    }
  }

  function headShape(ctx, c, up, face, inj, o, rnd) {
    const f = [up[1], -up[0]], R = 0.2;
    const at = (a, b) => [c[0] + f[0] * a + up[0] * b, c[1] + f[1] * a + up[1] * b];
    const ring = [];
    for (let i = 0; i <= 18; i++) { const a = i / 18 * Math.PI * 2; ring.push(at(Math.cos(a) * R * (1 + (rnd() - 0.5) * 0.04), Math.sin(a) * R * 1.03 * (1 + (rnd() - 0.5) * 0.04))); }
    ctx.beginPath(); ring.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath();
    ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = o.line * 1.7; ctx.strokeStyle = INK; ctx.stroke();
    const L = (pts, w) => stroke(ctx, pts.map(p => at(p[0], p[1])), o.line * (w || 1.5), INK);
    const front = o.front, e1 = front ? -0.075 : 0.05, e2 = front ? 0.075 : 0.145, m = front ? 0 : 0.1;
    // волосы
    for (let i = 0; i < 9; i++) { const a = (front ? 0.25 : 1.15) + i * (front ? 0.33 : 0.24), h = R + 0.035 + rnd() * 0.035; L([[Math.cos(a) * R * 0.86, Math.sin(a) * R * 0.9], [Math.cos(a + 0.16) * h, Math.sin(a + 0.16) * h]], 1.7); }
    if (!front) L([[R * 0.97, 0.03], [R * 1.24, -0.015], [R * 0.95, -0.04]], 1.5);
    const dot = (x, y, r) => { const p = at(x, y); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fillStyle = INK; ctx.fill(); };
    if (face === 'dead') for (const x of [e1, e2]) { L([[x - 0.03, 0.07], [x + 0.03, 0.01]]); L([[x - 0.03, 0.01], [x + 0.03, 0.07]]); }
    else if (face === 'hurt') for (const x of [e1, e2]) { L([[x - 0.03, 0.07], [x + 0.025, 0.04], [x - 0.03, 0.01]]); }
    else if (face === 'scream') for (const x of [e1, e2]) {
      const p = at(x, 0.05); ctx.beginPath(); ctx.arc(p[0], p[1], 0.036, 0, 7); ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = o.line * 1.2; ctx.strokeStyle = INK; ctx.stroke(); dot(x + 0.01, 0.05, 0.012);
    } else {
      dot(e1, 0.04, 0.02); dot(e2, 0.04, 0.02);
      if (face === 'strain') { L([[e1 - 0.04, 0.11], [e1 + 0.035, 0.08]]); L([[e2 - 0.03, 0.08], [e2 + 0.035, 0.1]]); }
    }
    if (face === 'scream') { const p = at(m, -0.085); ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.045, 0.06, Math.atan2(up[1], up[0]) - Math.PI / 2, 0, 7); ctx.fillStyle = 'rgba(48,48,54,.8)'; ctx.fill(); }
    else if (face === 'happy') L([[m - 0.07, -0.06], [m - 0.02, -0.115], [m + 0.05, -0.1], [m + 0.075, -0.05]], 1.6);
    else if (face === 'hurt') L([[m - 0.06, -0.1], [m - 0.03, -0.07], [m, -0.1], [m + 0.03, -0.07], [m + 0.06, -0.1]], 1.4);
    else if (face === 'dead') L([[m - 0.05, -0.1], [m + 0.05, -0.085]], 1.4);
    else L([[m - 0.045, -0.09], [m + 0.05, -0.08]], 1.5);
    if (inj) {
      const p = at(-0.03, R * 0.8);
      if (inj.level === 1) { stroke(ctx, smooth([at(-0.1, R * 0.86), at(-0.06, R * 1.3), at(0.01, R * 1.28), at(0.03, R * 0.95)], 4), o.line * 2, RED(0.8)); }
      else wound(ctx, p[0], p[1], 0.085, inj.level, o, rnd);
      if (inj.level === 3) for (const x of [-0.08, 0.01, 0.07]) stroke(ctx, [at(x, R * 0.7), at(x + 0.01, -0.02 - rnd() * 0.08)], o.line * 1.8, RED(0.85));
      if (inj.level === 2 && !front) for (let i = 0; i < 3; i++) { // звёздочки
        const a = o.t * 3 + i * 2.1, q = [c[0] + Math.cos(a) * 0.3, c[1] + 0.3 + Math.sin(a) * 0.07], z = 0.035;
        for (let k = 0; k < 3; k++) { const g = k * Math.PI / 3; stroke(ctx, [[q[0] - Math.cos(g) * z, q[1] - Math.sin(g) * z], [q[0] + Math.cos(g) * z, q[1] + Math.sin(g) * z]], o.line * 1.3, INK); }
      }
    }
  }

  /** pts точки Physics; o: { injuries, face, boil, px, t, front } */
  function man(ctx, pts, o) {
    const rnd = rng(o.boil * 131 + 17), inj = o.injuries || {};
    o.line = Math.max(0.013, o.px * 1.05);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const j = 0.007, q = pts.map(p => [p.x + (rnd() - 0.5) * 2 * j, p.y + (rnd() - 0.5) * 2 * j]);
    const chest = q[P.CHEST], pel = q[P.PELVIS], hd = q[P.HEAD];
    if (o.wings) wings(ctx, chest, pel, o.wings, o.line, !!o.front);
    limb(ctx, chest, q[P.ELB_L], q[P.HAND_L], 0.085, 'arm', inj.armL, o, rnd, 'armL');
    limb(ctx, pel, q[P.KNEE_L], q[P.FOOT_L], 0.12, 'leg', inj.legL, o, rnd, 'legL');
    if (o.front) limb(ctx, chest, q[P.ELB_R], q[P.HAND_R], 0.085, 'arm', inj.armR, o, rnd, 'armR');
    limb(ctx, pel, q[P.KNEE_R], q[P.FOOT_R], 0.12, 'leg', inj.legR, o, rnd, 'legR');
    tube(ctx, [chest, hd], 0.08, o);
    if (o.gear && o.gear.has('suit')) suitSkin(ctx, q, o);
    tube(ctx, [mid(chest, pel, -0.02), pel], 0.23, o);
    ribs(ctx, [mid(chest, pel, 0), mid(chest, pel, 0.8)], 0.24, 0.085, 0, 'rgba(48,48,54,0.72)', o.line * 1.9);
    ribs(ctx, [mid(chest, pel, 0.86), mid(chest, pel, 1.2)], 0.23, 0.035, 0.04, 'rgba(48,48,54,0.6)', o.line * 1.4);
    if (inj.burn) { // копоть и ожоги
      const n = 6 + inj.burn.level * 7; ctx.beginPath();
      for (let i = 0; i < n; i++) { const a = q[1 + (i % 10)], x = a[0] + (rnd() - 0.5) * 0.2, y = a[1] + (rnd() - 0.5) * 0.2; ctx.moveTo(x - 0.03, y - 0.05); ctx.lineTo(x + 0.03, y + 0.05); }
      ctx.lineWidth = o.line * 1.7; ctx.strokeStyle = inj.burn.level > 1 ? RED(0.75) : 'rgba(40,40,44,.7)'; ctx.stroke();
    }
    if (o.gear && o.gear.has('collar')) { const g = [mid(chest, hd, 0.12), mid(chest, hd, 0.52)]; tube(ctx, g, 0.23, o, 'rgba(70,70,76,.18)'); ribs(ctx, g, 0.23, 0.06, 0, 'rgba(48,48,54,.6)', o.line * 1.2); }
    if (inj.neck) { const m = mid(chest, hd, 0.3); wound(ctx, m[0], m[1], 0.1, inj.neck.level, o, rnd); }
    if (inj.ribs) { const m = mid(chest, pel, 0.3); wound(ctx, m[0], m[1], 0.12, inj.ribs.level, o, rnd); }
    if (inj.pelvis) { const m = mid(chest, pel, 1); wound(ctx, m[0], m[1], 0.12, inj.pelvis.level, o, rnd); }
    const l = Math.hypot(hd[0] - chest[0], hd[1] - chest[1]) || 1;
    headShape(ctx, hd, [(hd[0] - chest[0]) / l, (hd[1] - chest[1]) / l], o.face || 'calm', inj.head, o, rnd);
    if (o.pot) potShape(ctx, hd, [(hd[0] - chest[0]) / l, (hd[1] - chest[1]) / l], o.line, 0.2);
    if (!o.front) limb(ctx, chest, q[P.ELB_R], q[P.HAND_R], 0.085, 'arm', inj.armR, o, rnd, 'armR');
    ctx.restore();
  }

  /** Бледный силуэт: где закончилась прошлая попытка. */
  function ghost(ctx, pts, px) {
    ctx.lineCap = 'round';
    for (const c of [[P.HEAD, P.CHEST, P.PELVIS], [P.HAND_L, P.ELB_L, P.CHEST, P.ELB_R, P.HAND_R], [P.FOOT_L, P.KNEE_L, P.PELVIS, P.KNEE_R, P.FOOT_R]]) {
      ctx.beginPath(); c.forEach((i, k) => k ? ctx.lineTo(pts[i].x, pts[i].y) : ctx.moveTo(pts[i].x, pts[i].y));
      ctx.lineWidth = px * 1.8; ctx.strokeStyle = 'rgba(46,46,50,.38)'; ctx.stroke();
    }
    ctx.beginPath(); ctx.arc(pts[0].x, pts[0].y, 0.17, 0, 7); ctx.stroke();
  }

  /** Жердь от a к b с прогибом bend поперёк. */
  function pole(ctx, a, b, bend, px, boil) {
    const rnd = rng(boil * 7 + 3), dx = b[0] - a[0], dy = b[1] - a[1], pts = [];
    for (let i = 0; i <= 10; i++) { const t = i / 10, k = Math.sin(Math.PI * t) * bend; pts.push([a[0] + dx * t - dy * k + (rnd() - 0.5) * 0.012, a[1] + dy * t + dx * k + (rnd() - 0.5) * 0.012]); }
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    stroke(ctx, pts, 0.065 + px * 2.4, INK); stroke(ctx, pts, 0.065, PAPER);
    ribs(ctx, pts, 0.065, 0.16, 0.03, 'rgba(48,48,54,.55)', px * 1.1);
  }

  // ---- Катапульта из заставки
  const CAT = { x: -2.2, y: 0.85, arm: 1.9, rest: 2.95, fire: 1.676 };
  function bucket(angle) { return [CAT.x + Math.cos(angle) * CAT.arm, CAT.y + Math.sin(angle) * CAT.arm]; }
  function catapult(ctx, angle, px, boil) {
    const rnd = rng(boil * 5 + 9), w = (p, a) => wobble(p, a || 0.01, 0.4, rnd), o = { line: px };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const beam = (p, t) => { tube(ctx, w(p), t, o); ribs(ctx, p, t, 0.11, 0.04, 'rgba(48,48,54,.45)', px); };
    beam([[-3.7, 0.36], [-1.3, 0.36]], 0.13);
    beam([[-2.9, 0.4], [CAT.x, CAT.y]], 0.09); beam([[-1.5, 0.4], [CAT.x, CAT.y]], 0.09);
    const b = bucket(angle), back = [CAT.x - Math.cos(angle) * 0.4, CAT.y - Math.sin(angle) * 0.4];
    beam([back, b], 0.09);
    const u = [Math.cos(angle), Math.sin(angle)], n = [u[1], -u[0]]; // чаша открыта в сторону броска
    const at = (k, m) => [b[0] + u[0] * k + n[0] * m, b[1] + u[1] * k + n[1] * m];
    const cup = smooth([at(-0.27, 0.2), at(-0.2, 0.05), at(0, 0), at(0.2, 0.05), at(0.27, 0.2)], 4);
    stroke(ctx, cup, 0.06, INK);
    for (const x of [-3.35, -1.65]) {
      const c = []; for (let i = 0; i <= 16; i++) c.push([x + Math.cos(i / 8 * Math.PI) * 0.29, 0.3 + Math.sin(i / 8 * Math.PI) * 0.29]);
      ctx.beginPath(); trace(ctx, w(c, 0.006)); ctx.fillStyle = PAPER; ctx.fill(); ctx.lineWidth = px * 2.2; ctx.strokeStyle = INK; ctx.stroke();
      for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3 + 0.3; stroke(ctx, [[x - Math.cos(a) * 0.27, 0.3 - Math.sin(a) * 0.27], [x + Math.cos(a) * 0.27, 0.3 + Math.sin(a) * 0.27]], px * 1.4, INK); }
    }
  }

  /** Карандаш, который рисует заставку. x, y кончик грифеля в пикселях. */
  function pencilSprite(ctx, x, y, size) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.95); ctx.scale(size / 100, size / 100);
    ctx.lineJoin = 'round'; ctx.lineWidth = 2; ctx.strokeStyle = INK;
    const poly = (p, f) => { ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fillStyle = PAPER; ctx.fill(); if (f) { ctx.fillStyle = f; ctx.fill(); } ctx.stroke(); };
    poly([[0, 0], [24, -9], [24, 9]]); poly([[0, 0], [9, -3.4], [9, 3.4]], INK);
    poly([[24, -9], [150, -9], [150, -3], [24, -3]], 'rgba(60,60,66,.55)'); poly([[24, -3], [150, -3], [150, 4], [24, 4]], 'rgba(60,60,66,.2)'); poly([[24, 4], [150, 4], [150, 9], [24, 9]], 'rgba(60,60,66,.68)');
    poly([[150, -9], [164, -9], [164, 9], [150, 9]]);
    ctx.restore();
  }

  /** Схема тела для медкарты, лицом к зрителю: левая рука справа. */
  function chart(canvas, injuries, dead, cast) {
    const w = canvas.clientWidth || 130, h = canvas.clientHeight || 190, dpr = Math.min(2, root.devicePixelRatio || 1);
    canvas.width = w * dpr; canvas.height = h * dpr;
    const ctx = canvas.getContext('2d'), s = Math.min(h / 2.0, w / 1.3);
    ctx.setTransform(dpr * s, 0, 0, -dpr * s, dpr * w / 2, dpr * (h / 2 + 0.93 * s));
    const v = (x, y) => ({ x, y }), p = [];
    p[P.HEAD] = v(0, 1.66); p[P.CHEST] = v(0, 1.36); p[P.PELVIS] = v(0, 0.92);
    p[P.ELB_L] = v(0.27, 1.16); p[P.HAND_L] = v(0.43, 0.9); p[P.ELB_R] = v(-0.27, 1.16); p[P.HAND_R] = v(-0.43, 0.9);
    p[P.KNEE_L] = v(0.13, 0.52); p[P.FOOT_L] = v(0.17, 0.12); p[P.KNEE_R] = v(-0.13, 0.52); p[P.FOOT_R] = v(-0.17, 0.12);
    man(ctx, p, { injuries, cast, face: dead ? 'dead' : Object.keys(injuries).length ? 'hurt' : 'happy', boil: 1, px: 1 / s, t: 0, front: true });
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = ctx.createPattern(root.Pencil.grain, 'repeat'); ctx.globalAlpha = 0.7; ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  root.Art = { tube, ribs, lines, backdrop, terrain, props, hay, water, fire, windLines, seesaw, canopy, pack, jetpack, icon, man, ghost, pole, catapult, bucket, CAT, pencilSprite, chart, INK, RED };
})(globalThis);
