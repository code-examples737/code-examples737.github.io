// Свои уровни: описание карты, проверка чужого JSON и превращение карты в обычный уровень. Без DOM.
(function (root) {
  'use strict';
  const { LAUNCHERS, GEAR } = root.Levels || require('./levels.js');
  const FAR = 60, MAX_THINGS = 12, MAX_MAPS = 30, MAX_TEXT = 8000, NAME = 14, GROUND = ['grass', 'stone', 'ice'];

  // Земля и воздух: пределы, шаг и начальное значение. depth: глубина дна, shelf: ширина полки, 0 без обрыва за ней.
  const LAND = {
    gap: { unit: 'm', min: 2, max: 24, step: 0.5, value: 7 },
    far: { unit: 'm', min: -14, max: 4, step: 0.5, value: 0 },
    depth: { unit: 'm', min: 4, max: 30, step: 1, value: 10 },
    shelf: { unit: 'm', min: 0, max: 12, step: 0.5, value: 0 },
  };
  const AIR = {
    wind: { unit: 'ms', min: -16, max: 16, step: 1, value: 0 },
    gravity: { unit: 'pct', min: 30, max: 200, step: 5, value: 100 },
  };
  // Предметы: size размер (у портала угол входа), y высота для нового предмета, one: только один на карте.
  const THINGS = {
    ring: { y: 5.5 },
    beam: { y: 3.6, size: { unit: 'm', min: 1.5, max: 8, step: 0.5, value: 3.5 } },
    hoop: { y: 3.6, size: { unit: 'm', min: 0.8, max: 2, step: 0.1, value: 1.2 } },
    trapeze: { y: 9, size: { unit: 'm', min: 2, max: 6, step: 0.5, value: 4.5 } },
    balloon: { y: 5, size: { unit: 'm', min: 0.8, max: 2, step: 0.1, value: 1.2 } },
    mill: { y: 2.5, size: { unit: 'm', min: 1.5, max: 4, step: 0.5, value: 2.5 } },
    spike: { y: 1, size: { unit: 'm', min: 0.4, max: 2, step: 0.1, value: 1 } },
    portal: { y: -4, one: true, size: { unit: 'deg', min: 0, max: 180, step: 15, value: 90 } },
  };

  const num = (v, d) => { v = typeof v === 'number' && isFinite(v) ? v : d.value; return +(Math.round(Math.max(d.min, Math.min(d.max, v)) / d.step) * d.step).toFixed(2) || 0; }; // || 0 убирает минус ноль
  const spot = (v, min, max) => +Math.max(min, Math.min(max, typeof v === 'number' && isFinite(v) ? v : min)).toFixed(1) || 0;
  const known = k => typeof k === 'string' && Object.prototype.hasOwnProperty.call(THINGS, k);

  /** Высота земли под точкой x. */
  function floorAt(m, x) { return x < 0 ? 0 : x < m.gap ? -m.depth : m.shelf && x > m.gap + m.shelf ? -m.depth : m.far; }
  /** Ставит предмет в разрешённое место: правее старта и выше земли. */
  function place(m, q) {
    const right = m.gap + 14, low = x => floorAt(m, x) + 0.4;
    q.x = spot(q.x, 1, right); q.y = spot(q.y, low(q.x), 14);
    if (q.kind === 'portal') { q.ox = spot(q.ox, 1, right); q.oy = spot(q.oy, low(q.ox) + 0.8, 14); }
    return q;
  }
  function thing(m, raw) {
    const q = { kind: raw.kind, x: raw.x, y: raw.y }, d = THINGS[raw.kind];
    if (d.size) q.size = num(raw.size, d.size);
    if (raw.kind === 'portal') { q.ox = raw.ox; q.oy = raw.oy; }
    return place(m, q);
  }
  /** Приводит что угодно к правильной карте. Чужой файл не доверенный: берём только известные поля и держим числа в пределах. */
  function clean(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const m = { v: 1, name: (typeof raw.name === 'string' ? raw.name : '').replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, NAME) };
    for (const k in LAND) m[k] = num(raw[k], LAND[k]);
    for (const k in AIR) m[k] = num(raw[k], AIR[k]);
    m.depth = Math.max(m.depth, Math.ceil(3 - m.far)); // дно всегда ниже дальнего края
    m.ground = GROUND.includes(raw.ground) ? raw.ground : 'grass';
    if (m.shelf) m.shelf = Math.max(2, m.shelf);
    m.things = []; let portal = false;
    for (const q of Array.isArray(raw.things) ? raw.things.slice(0, 100) : []) {
      if (m.things.length >= MAX_THINGS || !q || typeof q !== 'object' || !known(q.kind) || q.kind === 'portal' && portal) continue;
      portal = portal || q.kind === 'portal'; m.things.push(thing(m, q));
    }
    return m;
  }
  /** Новый предмет посреди пропасти, null если больше нельзя. */
  function add(m, kind) {
    if (m.things.length >= MAX_THINGS || !known(kind) || THINGS[kind].one && m.things.some(q => q.kind === kind)) return null;
    const n = m.things.length, q = { kind, x: m.gap / 2 + (n % 3 - 1) * Math.min(2, m.gap / 6), y: THINGS[kind].y };
    if (kind === 'portal') Object.assign(q, { x: m.gap * 0.35, y: Math.max(-m.depth + 2.5, q.y), ox: m.gap * 0.6, oy: 2 });
    const made = thing(m, q); m.things.push(made); return made;
  }

  /** Карта в тексте и обратно. */
  const FIELDS = ['name', ...Object.keys(LAND), ...Object.keys(AIR), 'ground', 'things'];
  function toText(m) { const o = { game: 'cliff-leap', v: 1 }; for (const k of FIELDS) o[k] = m[k]; return JSON.stringify(o); }
  function fromText(s) {
    if (typeof s !== 'string' || s.length > MAX_TEXT) return null;
    try { const o = JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); return o && o.game === 'cliff-leap' ? clean(o) : null; } catch (e) { return null; }
  }

  /** Предмет карты как препятствие из hazards.js. */
  function hazard(m, q) {
    const floor = floorAt(m, q.x), s = q.size;
    switch (q.kind) {
      case 'ring': return { kind: 'ring', x: q.x, y: q.y, up: q.y + 1.6 };
      case 'beam': return { kind: 'beam', x0: q.x - s / 2, x1: q.x + s / 2, y: q.y };
      case 'hoop': return { kind: 'hoop', x: q.x, y: q.y, r: s, floor };
      case 'trapeze': return { kind: 'trapeze', x: q.x, y: q.y, len: s, swing: 0.9, period: 3.4 };
      case 'balloon': return { kind: 'balloon', x: q.x, y: q.y, r: s, bob: 1.2, period: 5 };
      case 'mill': return { kind: 'mill', x: q.x, y: q.y, len: s, period: 5, floor };
      case 'spike': return { kind: 'fang', x: q.x, y0: floor, y1: q.y, w: s };
      default: return { kind: 'portal', x: q.x, y: q.y, a: s, r: 1.15, ox: q.ox, oy: q.oy, floor };
    }
  }
  /** Карта как уровень: открыты все снаряды и всё снаряжение, кроме моста, которому нужны свои доски. */
  function toLevel(m, id) {
    const blocks = [{ x0: -FAR, x1: 0, top: 0, surface: 'grass', side: 'stone' }, { x0: 0, x1: m.gap, top: -m.depth, surface: 'stone' }], end = m.shelf ? m.gap + m.shelf : FAR;
    blocks.push({ x0: m.gap, x1: end, top: m.far, surface: m.ground }); if (m.shelf) blocks.push({ x0: end, x1: FAR, top: -m.depth, surface: 'stone' });
    const last = Math.min(end - 0.9, m.gap + 14), level = {
      id, custom: true, launchers: Object.keys(LAUNCHERS).filter(k => k !== 'bridge'), gear: Object.keys(GEAR), slots: 2, gravity: m.gravity / 100,
      wind: m.wind ? { lull: +(m.wind * 0.3).toFixed(2), peak: m.wind, period: 6 } : 0,
      blocks, hay: [m.gap + 0.9, last, +((m.gap + 0.9 + Math.min(last, m.gap + 6)) / 2).toFixed(1)], target: { x0: m.gap, x1: end, y: m.far },
      view: Math.max(4.7, ...m.things.map(q => Math.max(q.y, q.oy || 0) + (q.kind === 'balloon' || q.kind === 'hoop' ? q.size + 1.3 : q.kind === 'mill' ? q.size : 0.8))),
    };
    if (m.things.length) level.hazards = m.things.map(q => hazard(m, q));
    if (m.things.some(q => q.kind === 'portal')) level.extra = [{ key: 'tilt', unit: 'deg', min: 5, max: 85, step: 1, value: 60 }];
    return level;
  }
  const api = { LAND, AIR, THINGS, GROUND, MAX_THINGS, MAX_MAPS, NAME, clean, add, place, floorAt, toText, fromText, hazard, toLevel };
  root.Workshop = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
