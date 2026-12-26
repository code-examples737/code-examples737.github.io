// Прицел касанием: игрок тянет снаряд прямо на рисунке, отсюда получаются сила и угол. Без DOM, всё в пикселях экрана.
(function (root) {
  'use strict';
  const RAD = Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // Катапульту оттягивают назад, как рогатку; ствол пушки тянут вперёд за дуло. Длина натяжки в пикселях: от near до near + span.
  const PULL = { catapult: { back: true, near: 34, span: 105 }, cannon: { back: false, near: 60, span: 130 } };
  const can = launcher => launcher === 'plank' || !!PULL[launcher];
  const of = (list, key) => list.find(s => s.key === key);

  /** Начало: запоминает нынешние настройки, чтобы от касания ничего не прыгало. list: ползунки уровня, scale: пикселей в метре. */
  function start(launcher, list, values, scale) {
    if (launcher === 'plank') return { launcher, list, scale, height: values.height, arm: values.arm };
    const p = PULL[launcher], w = of(list, 'power'), l = p.near + p.span * (values.power - w.min) / (w.max - w.min), a = values.angle * RAD, k = p.back ? -1 : 1;
    return { launcher, list, x: k * Math.cos(a) * l, y: k * Math.sin(a) * l };
  }
  /** Палец сдвинулся от начала на dx вправо и dy вверх: новые значения ползунков. */
  function drag(g, dx, dy) {
    const snap = (key, v) => { const s = of(g.list, key); return +(s.min + Math.round((clamp(v, s.min, s.max) - s.min) / s.step) * s.step).toFixed(2); };
    if (g.launcher === 'plank') return { height: snap('height', g.height + dy / g.scale), arm: snap('arm', g.arm - dx / g.scale) }; // валун идёт за пальцем
    const p = PULL[g.launcher], w = of(g.list, 'power'), k = p.back ? -1 : 1, x = (g.x + dx) * k, y = (g.y + dy) * k;
    let a = Math.atan2(y, x) / RAD; if (a < -90) a = 180; // перетянул за спину: круче некуда
    return { power: snap('power', w.min + (Math.hypot(x, y) - p.near) / p.span * (w.max - w.min)), angle: snap('angle', a) };
  }
  /** Расстояние от точки до отрезка. */
  function near(x, y, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t);
  }
  const api = { can, start, drag, near };
  root.Aim = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
