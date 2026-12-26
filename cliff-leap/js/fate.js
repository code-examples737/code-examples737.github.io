// Карты судьбы: когда выпадают и как нарисованы. Что карта делает с полётом, решает physics.js (CARDS).
(function (root) {
  'use strict';
  const { CARDS } = root.Physics || require('./physics.js');
  // from: с какого по счёту уровня; chance: примерно каждая третья попытка
  const RULE = { from: 4, chance: 1 / 3 };
  const KINDS = Object.keys(CARDS);

  const pick = (list, r) => list[Math.min(list.length - 1, Math.floor(r() * list.length))];
  /** Жребий на попытку: { level, kind } или kind '' без карты. was: прошлая карта, две одинаковые подряд не выпадают. */
  function deal(level, place, was, r) {
    const kind = place >= RULE.from && r() < RULE.chance ? pick(KINDS.filter(k => k !== was), r) : '';
    return { level, kind, swapped: false };
  }
  /** Мешающую карту можно заменить один раз, другой картой. */
  const canSwap = f => !!(f && f.kind && CARDS[f.kind].bad && !f.swapped);
  const swap = (f, r) => canSwap(f) ? { level: f.level, kind: pick(KINDS.filter(k => k !== f.kind), r), swapped: true } : f;
  /** Сколько очков карта добавляет к очкам за оценку. */
  const bonus = (kind, base) => Math.round((CARDS[kind] && CARDS[kind].bonus || 0) * base);

  // Рисунки в клетке 40 на 40, «~» значит кривая
  const PICTURE = {
    moon: ['~27,5 15,6 8,16 10,28 20,35 31,32', '~27,5 21,12 20,21 24,29 31,32', '~14,17 16,15 18,17 16,19 14,17', '~15,27 17,26 18,28 16,29 15,27', '33,9 33,14', '30.5,11.5 35.5,11.5', '35,20 35,23', '33.5,21.5 36.5,21.5'],
    rubber: ['~9,12 6,9 9,6 12,8 14,6 17,9 15,12', '~15,12 21,15 17,20 25,24', '~9,12 15,17 12,22 21,28', '~21,28 19,32 23,34 25,31 29,32 30,28 25,24', '~30,8 33,11 33,15', '~27,10 29,13 29,16', '~6,28 8,32 12,34'],
    glass: ['~9,12 6,9 9,6 12,8 14,6 17,9 15,12', '15,12 27,24', '12,15 24,27', '~24,27 22,31 26,34 28,31 32,31 33,27 27,24', '~9,12 9,14 12,15', '18,15 17,19 21,20 19,24', '30,7 27,13', '35,11 30,15', '9,27 6,32'],
    rust: ['~20,10 13,13 10,20 13,27 20,30 27,27 30,20 27,13 20,10', '~20,16 16,20 20,24 24,20 20,16', '20,10 20,5', '27,13 31,9', '30,20 35,20', '27,27 31,31', '20,30 20,35', '13,27 9,31', '10,20 5,20', '13,13 9,9', '14,22 16,25', '24,13 27,17', '25,24 22,27'],
    sneeze: ['~16,5 7,9 5,20 11,31 18,34', '~16,5 21,8 20,14 25,19 20,21', '20,21 21,24 17,25', '~12,14 14,12 16,14', '21,26 24,31', '26,22 36,19', '26,25 37,26', '25,28 35,33', '~30,13 32,11 34,13'],
    bird: ['~8,20 13,13 22,14 28,20 34,18', '~8,20 11,28 20,30 28,20', '8,20 3,21 9,23', '~15,19 21,18 25,24 17,25 15,19', '17,30 16,35 13,35', '21,29 21,35 18,35', '11.5,18 12.2,18.4', '~12,13 10,8 14,9 15,6 18,13'],
  };
  const strokes = kind => PICTURE[kind].map(s => { const curve = s[0] === '~', p = (curve ? s.slice(1) : s).split(' ').map(q => q.split(',').map(Number)); return curve ? root.Pencil.smooth(p, 5) : p; });

  /** Карандаш рисует карточку: part доля готового рисунка. */
  function draw(canvas, kind, part, boil) {
    const px = Math.min(3, root.devicePixelRatio || 1), size = canvas.clientWidth || 60, ctx = canvas.getContext('2d'), k = size / 40;
    if (canvas.width !== Math.round(size * px)) canvas.width = canvas.height = Math.round(size * px);
    ctx.setTransform(px * k, 0, 0, px * k, 0, 0); ctx.clearRect(0, 0, 40, 40); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const list = strokes(kind), at = part * list.length; let tip = null;
    for (let pass = 0; pass < 2; pass++) {
      const r = root.Pencil.rng(boil * 17 + pass * 5 + 3); ctx.beginPath();
      list.forEach((s, i) => {
        if (i >= at) return;
        const cut = s.slice(0, Math.max(2, Math.ceil(s.length * Math.min(1, at - i)))); root.Pencil.trace(ctx, root.Pencil.wobble(cut, 0.35, 4, r)); tip = cut[cut.length - 1];
      });
      ctx.lineWidth = pass ? 0.9 : 1.6; ctx.strokeStyle = 'rgba(42,42,46,.78)'; ctx.stroke();
    }
    if (part < 1 && tip) root.Art.pencilSprite(ctx, tip[0], tip[1], 20);
  }

  /** Птица на голове: c голова, up куда смотрит макушка, away сколько секунд назад улетела. */
  function bird(ctx, c, up, high, px, t, away) {
    const f = [up[1], -up[0]], k = 0.017, fly = away > 0, dx = fly ? -away * 2.2 : 0, dy = fly ? away * 1.8 : 0, wing = Math.sin(t * (fly ? 26 : 11)) * (fly ? 0.16 : 0.09);
    const at = (a, b) => [c[0] + dx + (fly ? a : f[0] * a + up[0] * (b + high)) , c[1] + dy + (fly ? b + high : f[1] * a + up[1] * (b + high))];
    const body = [[-0.17, 0.11], [-0.08, 0.17], [0.05, 0.17], [0.09, 0.25], [0.17, 0.24], [0.17, 0.14], [0.08, 0.04], [-0.06, 0.03], [-0.17, 0.11]], P = root.Pencil;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const line = (p, w) => { ctx.beginPath(); p.forEach((q, i) => { const z = at(q[0], q[1]); i ? ctx.lineTo(z[0], z[1]) : ctx.moveTo(z[0], z[1]); }); ctx.lineWidth = Math.max(k, px * w); ctx.strokeStyle = root.Art.INK; ctx.stroke(); };
    ctx.beginPath(); P.smooth(body, 4).forEach((q, i) => { const z = at(q[0], q[1]); i ? ctx.lineTo(z[0], z[1]) : ctx.moveTo(z[0], z[1]); }); ctx.closePath(); ctx.fillStyle = P.PAPER; ctx.fill(); ctx.fillStyle = 'rgba(70,70,76,.3)'; ctx.fill();
    line(P.smooth(body, 4), 1.7); line([[0.17, 0.22], [0.25, 0.19], [0.17, 0.18]], 1.6); line([[-0.16, 0.11], [-0.27, 0.13], [-0.16, 0.08]], 1.6);
    line([[-0.1, 0.11], [-0.08, 0.16 + wing], [0.01, 0.2 + wing * 1.6], [0.05, 0.11]], 1.7); line([[0.125, 0.2], [0.13, 0.205]], 2.6);
    if (!fly) { line([[-0.02, 0.03], [-0.03, -0.02]], 1.5); line([[0.04, 0.03], [0.04, -0.02]], 1.5); }
  }

  const api = { RULE, KINDS, deal, canSwap, swap, bonus, draw, bird };
  root.Fate = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
