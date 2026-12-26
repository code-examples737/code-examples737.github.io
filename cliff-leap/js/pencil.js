// Карандаш: дрожащие линии, зерно бумаги и буквы, нарисованные штрихами.
(function (root) {
  'use strict';
  const PAPER = '#f3f0e7';
  const BOIL = 3; // сколько вариантов дрожания у каждой линии

  function rng(seed) {
    let a = seed >>> 0 || 1;
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // width в пикселях экрана, a: нажим
  const STYLE = {
    faint: { w: 1.0, a: 0.30 }, light: { w: 1.1, a: 0.46 }, mid: { w: 1.4, a: 0.66 },
    dark: { w: 1.9, a: 0.82 }, heavy: { w: 2.7, a: 0.9 },
    hatchL: { w: 1.2, a: 0.27 }, hatchM: { w: 1.4, a: 0.42 }, hatchD: { w: 1.8, a: 0.62 },
    red: { w: 1.8, a: 0.85, c: '190,28,28' },
  };
  const color = (st, k) => `rgba(${st.c || '46,46,50'},${st.a * (k === undefined ? 1 : k)})`;

  /** Ломаная с дрожанием: точки каждые step, смещение до amp. */
  function wobble(pts, amp, step, rnd) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / step));
      for (let k = i ? 1 : 0; k <= n; k++) {
        const t = k / n;
        out.push([x0 + (x1 - x0) * t + (rnd() - 0.5) * 2 * amp, y0 + (y1 - y0) * t + (rnd() - 0.5) * 2 * amp]);
      }
    }
    return out;
  }

  function trace(path, p) {
    path.moveTo(p[0][0], p[0][1]);
    if (p.length === 2) { path.lineTo(p[1][0], p[1][1]); return; }
    for (let i = 1; i < p.length - 1; i++) {
      path.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
    }
    const l = p[p.length - 1];
    path.lineTo(l[0], l[1]);
  }

  /** Плавная кривая через точки. */
  function smooth(pts, n) {
    if (pts.length < 3) return pts;
    const out = [], at = i => pts[Math.max(0, Math.min(pts.length - 1, i))];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t +
          (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3)));
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  /** Набор линий сцены: готовые Path2D в координатах мира, рисуются по порядку. */
  class Sketch {
    constructor(seed) { this.rnd = rng(seed); this.ops = []; }

    line(pts, style, amp, step) {
      amp = amp === undefined ? 0.02 : amp; step = step || 0.35;
      let op = this.ops[this.ops.length - 1];
      if (!op || op.style !== style || op.raw.length >= 14) {
        op = { style, paths: [], raw: [] };
        for (let i = 0; i < BOIL; i++) op.paths.push(new Path2D());
        this.ops.push(op);
      }
      op.raw.push(pts);
      for (const path of op.paths) trace(path, wobble(pts, amp, step, this.rnd));
      return this;
    }

    /** Контур: две неровные линии одна по другой. */
    outline(pts, style, amp) {
      this.line(pts, style, amp === undefined ? 0.025 : amp);
      this.line(pts, 'light', (amp === undefined ? 0.025 : amp) * 1.8);
      return this;
    }

    fill(pts, paint) {
      const path = new Path2D();
      pts.forEach((p, i) => i ? path.lineTo(p[0], p[1]) : path.moveTo(p[0], p[1]));
      path.closePath();
      this.ops.push({ fill: paint || PAPER, path });
      return this;
    }

    /** Пятно штриховки: несколько параллельных линий с центром в x, y. */
    hatch(x, y, len, gap, count, angle, style, keep) {
      const r = this.rnd, dx = Math.cos(angle), dy = Math.sin(angle);
      for (let i = 0; i < count; i++) {
        const o = (i - count / 2) * gap, l = len * (0.7 + r() * 0.5), s = (r() - 0.5) * len * 0.25;
        const cx = x - dy * o + dx * s, cy = y + dx * o + dy * s;
        const a = [cx - dx * l / 2, cy - dy * l / 2], b = [cx + dx * l / 2, cy + dy * l / 2];
        if (keep && !(keep(a) && keep(b))) continue;
        this.line([a, b], style, 0.012, 0.5);
      }
    }

    /** part: какую долю рисунка показать (для заставки). Возвращает кончик карандаша. */
    draw(ctx, boil, scale, part) {
      const thick = Math.pow(scale / 46, 0.45) / scale, shown = part === undefined ? this.ops.length : part * this.ops.length;
      let tip = null;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let i = 0; i < this.ops.length && i < shown; i++) {
        const op = this.ops[i];
        if (op.fill) {
          ctx.fillStyle = op.fill; ctx.globalAlpha = Math.min(1, shown - i); ctx.fill(op.path); ctx.globalAlpha = 1;
          continue;
        }
        const st = STYLE[op.style];
        ctx.strokeStyle = color(st); ctx.lineWidth = st.w * thick;
        if (shown - i >= 1) ctx.stroke(op.paths[boil % BOIL]);
        else {
          const at = (shown - i) * op.raw.length;
          ctx.beginPath();
          for (let k = 0; k < at; k++) {
            const cut = head(op.raw[k], Math.min(1, at - k));
            cut.forEach((p, j) => j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
            tip = cut[cut.length - 1];
          }
          ctx.stroke();
        }
      }
      return tip;
    }
  }

  /** Начало ломаной: доля t её длины. */
  function head(pts, t) {
    if (t >= 1) return pts;
    let total = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); total += l; }
    let left = total * t; const out = [pts[0]];
    for (let i = 0; i < seg.length; i++) {
      if (left >= seg[i]) { out.push(pts[i + 1]); left -= seg[i]; continue; }
      const k = left / (seg[i] || 1);
      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]);
      break;
    }
    return out;
  }

  // ---- Буквы. Клетка 10 единиц в высоту, «~» перед штрихом значит кривая.
  const RAW = {
    'А': '0,10 4,0 8,10|1.5,6.5 6.5,6.5', 'Б': '7,0 1,0 1,10|~1,4.5 5,4.3 7.5,7 5.5,9.8 1,10',
    'В': '1,0 1,10|~1,0 5.5,.2 6,3.5 1,4.7|~1,4.7 6.5,5 7.3,9 1,10', 'Г': '1,10 1,0 7,0',
    'Д': '1.5,8.3 3.5,0 6.5,0 7,8.3|0,10 .3,8.3 8.4,8.3 8.6,10', 'Е': '7,0 1,0 1,10 7,10|1,4.8 6,4.8',
    'Ё': '7,0 1,0 1,10 7,10|1,4.8 6,4.8|2.6,-2.2 2.8,-1.8|5.2,-2.2 5.4,-1.8', 'Ж': '5,0 5,10|0,0 5,5 10,0|0,10 5,5 10,10',
    'З': '~1,1.2 4,0 6.5,2.3 3,4.7|~3,4.7 7.3,6.5 5,10 .7,8.8', 'И': '1,0 1,10 7,0 7,10',
    'Й': '1,0 1,10 7,0 7,10|~2.5,-2.3 4,-1.3 5.5,-2.3', 'К': '1,0 1,10|7,0 1,5.3 7.3,10',
    'Л': '0,10 1.5,9 3.5,0 7,0 7,10', 'М': '0,10 1,0 4.5,6.5 8,0 9,10', 'Н': '1,0 1,10|7,0 7,10|1,5 7,5',
    'О': '~4,0 .7,2.4 .7,7.6 4,10 7.5,7.6 7.5,2.4 4.3,-.1', 'П': '1,10 1,0 7,0 7,10', 'Р': '1,10 1,0|~1,0 6,0 7,3.2 5,5.6 1,5.6',
    'С': '~7,1.6 4,0 .8,2.8 .8,7.2 4,10 7.2,8.4', 'Т': '0,0 8,0|4,0 4,10', 'У': '0,0 4,5.6|8,0 2.6,10 .9,9.7',
    'Ф': '4.5,-.6 4.5,10.6|~4.5,2 .5,3.2 .5,6 4.5,7.4 8.5,6 8.5,3.2 4.5,2', 'Х': '0,0 7.5,10|7.5,0 0,10',
    'Ц': '1,0 1,8.8 7,8.8|7,0 7,8.8 8.5,8.8 8.3,10.8', 'Ч': '~1,0 1,4 3,5.6 7,4.8|7,0 7,10',
    'Ш': '0,0 0,10 9,10 9,0|4.5,0 4.5,10', 'Щ': '0,0 0,9 9,9 9,0|4.5,0 4.5,9|9,9 10.3,9 10.1,10.8',
    'Ъ': '0,0 2.5,0 2.5,10|~2.5,4.8 7,5 7.5,8.5 2.5,10', 'Ы': '1,0 1,10|~1,4.8 5,5 5.5,8.5 1,10|8,0 8,10',
    'Ь': '1,0 1,10|~1,4.8 6.5,5 7,8.5 1,10', 'Э': '~.8,1.5 4,0 7.2,3 7.2,7 4,10 .8,8.5|3,5 7.2,5',
    'Ю': '0,0 0,10|0,5 2.8,5|~6,0 2.9,2.4 2.9,7.6 6,10 9.2,7.6 9.2,2.4 6.2,-.1', 'Я': '7,10 7,0|~7,0 2,0 1,2.8 3,5.4 7,5.4|4,5.4 .8,10',
    'І': '1.5,0 1.5,10', 'Ї': '2.2,0 2.2,10|.6,-2.2 .8,-1.8|3.4,-2.2 3.6,-1.8', 'Є': '~7.2,1.6 4,0 .8,2.8 .8,7.2 4,10 7.4,8.4|.9,5 5,5', 'Ґ': '1,10 1,0 7,0 7,-2.2',
    'D': '1,0 1,10|~1,0 5,.4 7.4,3 7.4,7 5,9.6 1,10', 'F': '7,0 1,0 1,10|1,4.8 5.6,4.8', 'G': '~7,1.8 4,0 .8,2.8 .8,7.2 4,10 7.2,8.2|7.2,8.4 7.2,5.4 4.6,5.4',
    'J': '~5.4,0 5.4,7.4 3.4,10 .7,8.2', 'L': '1,0 1,10 6.6,10', 'N': '1,10 1,0 7,10 7,0', 'Q': '~4,0 .7,2.4 .7,7.6 4,10 7.5,7.6 7.5,2.4 4.3,-.1|5,7.4 8,10.8',
    'R': '1,10 1,0|~1,0 6,0 7,2.9 5,5.2 1,5.2|3.6,5.2 7.4,10', 'S': '~6.6,1.5 3.8,0 1.2,2.2 3.8,4.8 6.9,7.4 4,10 .7,8.6', 'U': '~1,0 1,7 4,10 7,7 7,0',
    'V': '0,0 4,10 8,0', 'W': '0,0 2.4,10 5,3 7.6,10 10,0', 'Y': '0,0 4,5 8,0|4,5 4,10', 'Z': '.6,0 7,0 .6,10 7.3,10', '’': '1.2,-.4 .6,1.8',
    '0': '~3.5,0 .7,2.6 .7,7.4 3.5,10 6.5,7.4 6.5,2.6 3.7,-.1', '1': '1,2.5 4,0 4,10', '2': '~.8,2 3.5,0 6.4,2.4 4,6 .6,10|.6,10 7,10',
    '3': '~1,1.2 4,0 6.3,2.3 3,4.7|~3,4.7 7,6.5 5,10 .7,8.8', '4': '5,10 5,0 .5,7 7.5,7', '5': '6.5,0 1.5,0 1.2,4.4|~1.2,4.4 5,3.8 7,7 4.6,10 .8,9',
    '6': '~5.8,.3 2,3 .8,7.4 3.6,10 6.6,7.6 4.2,5 1,6.6', '7': '.5,0 7,0 3,10', '8': '~3.8,4.7 1,2.6 3.8,0 6.4,2.4 3.8,4.7 .7,7.4 3.8,10 7,7.4 3.8,4.7',
    '9': '~6.4,3.2 3.6,5 1,2.7 3.6,0 6.4,2.5 5.6,7 2.4,10', '!': '1.4,0 1,6.8|.9,9.4 1.1,10', '?': '~.8,2 3.5,0 6,2.4 3.4,5 3.3,6.9|3.2,9.4 3.4,10',
    '.': '.8,9.6 1.1,10', ',': '1.2,9.3 .6,11', '-': '.5,5.3 4.5,5.3', '—': '.5,5.3 8,5.3', ':': '.8,3.6 1,4|.8,9 1,9.4', '/': '0,10.5 5,-.5',
  };
  const SAME = { A: 'А', B: 'В', C: 'С', E: 'Е', H: 'Н', I: 'І', K: 'К', M: 'М', O: 'О', P: 'Р', T: 'Т', X: 'Х' }; // латинские буквы, которые пишутся как кириллица
  for (const k in SAME) RAW[k] = RAW[SAME[k]];
  // Буквы со значками: основа и штрихи над ней или под ней.
  const ACUTE = x => `${x},-1.2 ${x + 1.7},-2.7`, DOTS = x => `${x},-2.2 ${x + .2},-1.8|${x + 2.6},-2.2 ${x + 2.8},-1.8`;
  const MARKED = {
    'Á': ['A', ACUTE(4)], 'É': ['E', ACUTE(3.4)], 'Í': ['I', ACUTE(1.2)], 'Ó': ['O', ACUTE(3.6)], 'Ú': ['U', ACUTE(3.4)], 'Ć': ['C', ACUTE(3.6)], 'Ń': ['N', ACUTE(3.4)], 'Ś': ['S', ACUTE(3.4)], 'Ź': ['Z', ACUTE(3.4)],
    'Ä': ['A', DOTS(2.7)], 'Ö': ['O', DOTS(2.7)], 'Ü': ['U', DOTS(2.6)], 'Ñ': ['N', '~1.8,-1.4 3,-2.5 4.6,-1.5 5.9,-2.6'], 'Ż': ['Z', '3.7,-2.1 3.9,-1.7'],
    'Ą': ['A', '~7.6,10 6.6,11.4 8.2,12'], 'Ę': ['E', '~6.2,10 5.2,11.4 6.8,12'], 'Ł': ['L', '-.6,6.4 3.6,3.8'],
    '¡': ['', '1.1,.4 1.3,-.2|1.2,3.2 .9,10'], '¿': ['', '3.3,.4 3.5,-.2|~3.4,3 3.3,5 .8,7.6 3.5,10 6.2,8'],
  };
  for (const k in MARKED) RAW[k] = (MARKED[k][0] ? RAW[MARKED[k][0]] + '|' : '') + MARKED[k][1];
  const GLYPH = {};
  for (const ch in RAW) {
    GLYPH[ch] = RAW[ch].split('|').map(s => {
      const curve = s[0] === '~', pts = (curve ? s.slice(1) : s).trim().split(/\s+/).map(p => p.split(',').map(Number));
      return curve ? smooth(pts, 5) : pts;
    });
  }

  /** Штрихи слова: { strokes, width } при высоте 10. */
  function letters(text) {
    const strokes = []; let x = 0;
    for (const ch of text.toUpperCase()) {
      if (ch === ' ') { x += 5; continue; }
      const g = GLYPH[ch]; if (!g) continue;
      let w = 0;
      for (const s of g) { strokes.push(s.map(p => [p[0] + x, p[1]])); for (const p of s) w = Math.max(w, p[0]); }
      x += w + 2.6;
    }
    return { strokes, width: Math.max(1, x - 2.6) };
  }

  /** Слово на холсте карандашом: size высота в пикселях, part доля для прорисовки. */
  function word(ctx, text, x, y, size, opt) {
    opt = opt || {};
    const { strokes, width } = letters(text), k = size / 10, rnd = rng(opt.seed || 7), part = opt.part === undefined ? 1 : opt.part;
    const passes = opt.passes || 3, w = opt.weight || size / 11;
    let tip = null;
    ctx.save();
    ctx.translate(x, y); if (opt.angle) ctx.rotate(opt.angle);
    ctx.translate(-width * k / 2, -size / 2);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (opt.halo) {
      ctx.strokeStyle = PAPER; ctx.lineWidth = w * 3.6; ctx.beginPath();
      for (const s of strokes) s.forEach((p, i) => i ? ctx.lineTo(p[0] * k, p[1] * k) : ctx.moveTo(p[0] * k, p[1] * k));
      ctx.stroke();
    }
    ctx.strokeStyle = `rgba(40,40,44,${opt.alpha || 0.62})`;
    const at = part * strokes.length;
    for (let n = 0; n < passes; n++) {
      ctx.lineWidth = w * (n ? 0.62 : 1);
      ctx.beginPath();
      for (let i = 0; i < strokes.length && i < at; i++) {
        const cut = head(strokes[i], Math.min(1, at - i)), pts = cut.map(p => [p[0] * k, p[1] * k]);
        if (pts.length > 1) trace(ctx, wobble(pts, size * 0.011 * (n + 0.8), size * 0.26, rnd));
        const e = cut[cut.length - 1]; tip = [e[0] * k, e[1] * k];
      }
      ctx.stroke();
    }
    ctx.restore();
    return tip && { x: x - width * k / 2 + tip[0], y: y - size / 2 + tip[1] };
  }

  /** То же слово как SVG для кнопок и заголовков. */
  function svgWord(text, seed) {
    const { strokes, width } = letters(text), rnd = rng(seed || text.length * 97 + text.charCodeAt(0));
    let d = '';
    for (let n = 0; n < 2; n++) {
      for (const s of strokes) d += wobble(s, 0.16 + n * 0.14, 2.6, rnd).map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
    }
    return `<svg aria-hidden="true" class="word" viewBox="-1 -3 ${(width + 2).toFixed(1)} 14.4" style="width:${((width + 2) / 14.4).toFixed(2)}em"><path d="${d}"/></svg>`;
  }

  /** Рамка от руки, тянется под размер элемента. */
  function svgFrame(seed) {
    const r = rng(seed); let d = '';
    const j = () => (r() - 0.5) * 1.1;
    for (let n = 0; n < 2; n++) {
      const c = [[1, 2], [99, 2], [99, 98], [1, 98]];
      for (let i = 0; i < 4; i++) {
        const a = c[i], b = c[(i + 1) % 4], ox = (b[0] - a[0]) * 0.008, oy = (b[1] - a[1]) * 0.012;
        d += `M${a[0] - ox + j()} ${a[1] - oy + j()}Q${(a[0] + b[0]) / 2 + j()} ${(a[1] + b[1]) / 2 + j()} ${b[0] + ox + j()} ${b[1] + oy + j()}`;
      }
    }
    return `<svg aria-hidden="true" class="frame" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${d}"/></svg>`;
  }

  /** Плитка зерна: стирает часть графита там, где у бумаги впадинки. */
  function grainTile() {
    const n = 256, c = document.createElement('canvas'); c.width = c.height = n;
    const g = c.getContext('2d'), im = g.createImageData(n, n), r = rng(99), a = new Float32Array(n * n);
    for (let i = 0; i < a.length; i++) a[i] = r();
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const at = (dx, dy) => a[((y + dy + n) % n) * n + (x + dx + n) % n];
      const v = (at(0, 0) * 2 + at(1, 0) + at(0, 1) + at(-1, 0) + at(0, -1)) / 6;
      im.data[(y * n + x) * 4 + 3] = Math.max(0, Math.min(1, (v - 0.4) * 3.1)) * 175;
    }
    g.putImageData(im, 0, 0);
    return c;
  }

  /** Бумага: едва заметный шум и ворсинки. */
  function paperTile() {
    const n = 384, c = document.createElement('canvas'); c.width = c.height = n;
    const g = c.getContext('2d'), r = rng(5);
    g.fillStyle = PAPER; g.fillRect(0, 0, n, n);
    const im = g.getImageData(0, 0, n, n);
    for (let i = 0; i < im.data.length; i += 4) { const v = (r() - 0.5) * 11; im.data[i] += v; im.data[i + 1] += v; im.data[i + 2] += v; }
    g.putImageData(im, 0, 0);
    for (let i = 0; i < 70; i++) {
      const x = 12 + r() * (n - 24), y = 12 + r() * (n - 24), t = r() * 7;
      g.strokeStyle = `rgba(90,85,70,${0.04 + r() * 0.06})`; g.lineWidth = 0.7;
      g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(t) * 5, y + Math.sin(t) * 5, x + Math.cos(t + 0.6) * 11, y + Math.sin(t + 0.6) * 11); g.stroke();
    }
    return c;
  }

  root.Pencil = { PAPER, BOIL, STYLE, color, rng, wobble, trace, smooth, Sketch, word, svgWord, svgFrame, grainTile, paperTile, letters, hasGlyph: ch => !!GLYPH[ch] };
})(globalThis);
