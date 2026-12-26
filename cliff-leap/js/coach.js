// Подсказка после неудачи: что случилось и какой один опыт попробовать. Без DOM.
// Опыт не выдуман: та же попытка с теми же нажатиями проигрывается заново с одной изменённой настройкой.
(function (root) {
  'use strict';
  const P = root.Physics || require('./physics.js'), { slidersFor } = root.Levels || require('./levels.js');

  /** Запись нажатий: до вылета время от начала попытки, в полёте от вылета. */
  class Tape {
    constructor() { this.list = []; this.off = null; this.last = ''; }
    add(sim, input) {
      if (this.off === null && sim.phase === 'flight') this.off = sim.t;
      const key = `${!!input.tuck}${!!input.device}`; if (key === this.last) return;
      this.last = key; this.list.push({ air: this.off !== null, t: sim.t - (this.off || 0), tuck: !!input.tuck, device: !!input.device });
    }
  }
  /** Проигрыватель записи: по состоянию физики говорит, что сейчас нажато. */
  function player(tape, tuckFor) {
    let i = 0, off = null, now = { tuck: false, device: false };
    return s => {
      if (off === null && s.phase === 'flight') off = s.t;
      while (i < tape.list.length && (tape.list[i].air ? off !== null && s.t - off >= tape.list[i].t - 1e-9 : s.t >= tape.list[i].t - 1e-9)) now = tape.list[i++];
      if (tuckFor === 'tap') return { tuck: s.phase === 'flight' && s.groundIn() < 0.25 || now.tuck && !(s.phase === 'flight' && s.groundIn() < 0.8), device: now.device };
      return tuckFor === undefined || off === null ? now : { tuck: tuckFor > 0 && s.t - off < tuckFor, device: now.device };
    };
  }
  /** Проигрывает попытку с записью. tuckFor: сколько секунд группироваться вместо записанного, 'tap': записанное и точный тап перед землёй. steps отдаёт управление каждые 40 шагов. */
  function replay(level, setup, tape, tuckFor) { const g = steps(level, setup, tape, tuckFor); let q; do q = g.next(); while (!q.done); return q.value; }
  function* steps(level, setup, tape, tuckFor) {
    const s = new P.Sim(level, setup), press = player(tape, tuckFor); let n = 0;
    while (s.phase !== 'done' && s.t < 25) { if (++n % 40 === 0) yield; s.step(press(s)); }
    return s;
  }
  /** На сколько метров промахнулся: минус не долетел, плюс перелетел, 0 попал. */
  function miss(level, trace, end) {
    const g = level.target; let p = null;
    for (let i = trace.findLastIndex(q => q.cut) + 1 || 1; i < trace.length; i++) if (trace[i].y < g.y + 0.9 && trace[i - 1].y >= g.y + 0.9) { p = trace[i]; break; }
    const x = p ? p.x : end.x; return x < g.x0 ? x - g.x0 : x > g.x1 ? x - g.x1 : 0;
  }
  function why(level, sim) {
    const r = sim.result(), m = miss(level, sim.trace, sim);
    if (r.passed) return null;
    if (sim.rig && sim.rig.fallen) return { kind: sim.setup.speed > root.Rigs.BRIDGE.heavy ? 'rotten' : 'slow' };
    if (sim.slipped) return { kind: 'slipped' };
    if (r.snag) return { kind: 'snag' };
    if (!r.crossed && m < -0.05) return { kind: 'short', m: Math.max(0.1, -m) };
    if (!r.crossed && m > 0.05) return { kind: 'far', m: Math.max(0.1, m) };
    if (r.drowned || !r.crossed) return { kind: 'edge' };
    const lean = sim.landing ? Math.abs(sim.landing.lean) : 0;
    return { kind: lean > 2.1 ? 'head' : lean > 0.6 ? 'flat' : 'hard' };
  }
  const value = (level, s) => { const r = s.result(); return r.passed ? 1000 + r.grade * 100 - r.trauma : -Math.abs(miss(level, s.trace, s)) * 20 - r.trauma * 0.1 - (r.snag ? 15 : 0); };

  /** Ищет один опыт. Генератор: считает мелкими порциями, чтобы не подвесить экран. */
  function* search(level, setup, tape) {
    const clean = Object.assign({}, setup, { card: '', luck: undefined }), first = yield* steps(level, clean, tape);
    if (setup.card && first.result().passed) return { kind: 'card' };
    if (first.rig && first.rig.fallen) return { kind: setup.speed > root.Rigs.BRIDGE.heavy ? 'less' : 'more', key: 'speed' }; // на мосту решает разбег
    if (first.braced < 0 && !first.asks) { const s = yield* steps(level, clean, tape, 'tap'); if (s.result().passed && !first.result().passed) return { kind: 'tap' }; yield; }
    let best = null, top = value(level, first) + 4;
    const look = (s, what) => { const v = value(level, s); if (v > top) { top = v; best = what; } return v > 1000; };
    yield;
    const list = slidersFor(level, setup.launcher);
    for (const part of [0.06, 0.13, 0.22]) { // сначала самые маленькие изменения
      let win = false;
      for (const d of list) for (const side of [1, -1]) {
        const v = +(setup[d.key] + side * Math.max(d.step, part * (d.max - d.min))).toFixed(2); if (v > d.max || v < d.min) continue;
        win = look(yield* steps(level, Object.assign({}, clean, { [d.key]: v }), tape), { kind: side > 0 ? 'more' : 'less', key: d.key }) || win; yield;
      }
      if (win) return best;
      if (part === 0.06) { const held = tape.list.some(q => q.air && q.tuck); for (const len of [0, 0.35, 0.7, 1.05]) { win = look(yield* steps(level, clean, tape, len), { kind: len ? held ? 'retuck' : 'tuck' : 'open' }) || win; yield; } if (win) return best; }
    }
    return best;
  }
  const api = { Tape, player, replay, miss, why, search };
  root.Coach = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
