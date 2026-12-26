// Живые и катящиеся снаряды: дерево, вагонетка, лошадь, удар копытом, олень с рогаткой. Без DOM.
// Каждый снаряд: start готовит человечка, step двигает снаряд до броска и вызывает throwOff, after двигает его после.
// asks: сейчас ждём нажатия игрока, best: лучший момент (для линии прицела), from и to: когда нажатие что-то меняет.
(function (root) {
  'use strict';
  const G = 9.81, RAD = Math.PI / 180, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Путь вагонетки: горка, прямой участок, подъём и обрыв рельсов в точке x = 0.
  const RAIL = { bed: 0.3, flat: -4.5, lift: -1.7, slope: 0.7 };
  function rail(x, ramp) {
    if (x > RAIL.lift) return RAIL.bed + Math.tan(ramp * RAD) * (x - RAIL.lift) ** 2 / (2 * -RAIL.lift);
    const d = RAIL.flat - x;
    return RAIL.bed + (d <= 0 ? 0 : d < 1.4 ? d * d * 0.25 : 0.49 + (d - 1.4) * RAIL.slope);
  }
  /** Сколько можно тянуть дерево, чтобы не сломалось: чем ниже бросок, тем сильнее гнётся ствол. */
  const treeLimit = angle => Math.round(92 - (75 - angle) * 0.5);

  const TREE = { x: -2.2, len: 3.3 }, DEER = { x: -1.7, y: 2.05, swing: 16, period: 1.5, wait: 4.5 };
  const HORSE = { stop: -1.5, seat: 1.72, start: -7.5, buck: 0.75, count: 3 }, KICK = { x: -1.05, wind: 0.55, hit: 0.1 };

  // Цирковая пушка: ствол len на колёсах, фитиль горит fuse секунд, человечек лежит внутри головой к выходу.
  const CANNON = { x: -2.5, y: 0.8, len: 2.1, seat: 1.75, fuse: 0.9 };

  // Старый мост: доски шириной plank от from до 0. Обвал стартует через wait секунд после первого шага и идёт со скоростью wave.
  const BRIDGE = { from: -9, plank: 0.75, wait: 0.5, wave: 4.3, start: -12, heavy: 7.2 };
  const plankAt = x => Math.floor((x - BRIDGE.from) / BRIDGE.plank);

  function throwOff(s, vx, vy, spin) { s.vx = vx; s.vy = vy; s.asks = false; s.L = spin * s.bodyInertia(); s.takeOff(); }

  const RIGS = {
    bridge: {
      start(s) {
        s.rig = { kind: 'bridge', fell: Array(Math.round(-BRIDGE.from / BRIDGE.plank)).fill(null), t: 0 };
        s.x = BRIDGE.start; s.asks = false; s.pose = s.running(0);
      },
      /** Доска ломается: запоминаем, когда, дальше её падение только рисуется. */
      snap(s, i, loud, jump) { const r = s.rig; if (i < 0 || i >= r.fell.length || r.fell[i] !== null) return; r.fell[i] = s.t; if (loud) s.events.push({ type: 'snap', x: BRIDGE.from + (i + 0.5) * BRIDGE.plank, y: 0, jump }); else s.events.push({ type: 'plank' }); },
      wave(s, dt) { const r = s.rig; if (r.go === undefined) return; r.go += dt; const front = BRIDGE.from + Math.max(0, r.go - BRIDGE.wait) * BRIDGE.wave; for (let i = 0; i < r.fell.length && BRIDGE.from + (i + 0.6) * BRIDGE.plank < front; i++) this.snap(s, i); },
      step(s, set, press, dt) {
        const r = s.rig, done = (s.x - BRIDGE.start) / 3;
        s.vx = Math.max(1, s.speed * Math.min(1, 0.4 + done)); s.x += s.vx * dt; s.gait += s.vx * dt * 3.1;
        const i = plankAt(s.x), on = i >= 0;
        s.y = s.standH - 0.02 + 0.045 * Math.abs(Math.cos(s.gait)); s.bend(s.running(s.gait), 40);
        if (on && r.go === undefined) r.go = 0;
        s.asks = on; this.wave(s, dt);
        if (on && i < r.fell.length && s.level.rotten.includes(i) && s.vx > BRIDGE.heavy) this.snap(s, i, true); // тяжёлый шаг по гнилой доске
        const gone = on && i < r.fell.length && r.fell[i] !== null, end = s.x >= 0;
        if (gone) { r.fallen = true; throwOff(s, s.vx * 0.55, 0, -1.6); s.grace = 0; }
        else if (press && on) { this.snap(s, i, true, true); throwOff(s, s.vx, 3.9 * set.push / 100 * s.legs, -(0.25 + 0.16 * s.vx) * 0.6); }
        else if (end) throwOff(s, s.vx, 0, -1.2);
      },
      after(s, dt) { this.wave(s, dt); },
    },

    tree: {
      start(s, set) {
        s.rig = { kind: 'tree', phi: 95 * RAD + set.pull / 100 * 62 * RAD, limit: treeLimit(set.angle), sway: 0 };
        s.rig.rest = s.rig.phi; s.pose = s.poses.ride.slice(); this.sit(s);
      },
      sit(s) { const r = s.rig; s.x = TREE.x + Math.cos(r.phi) * TREE.len; s.y = 0.1 + Math.sin(r.phi) * TREE.len + 0.55; },
      step(s, set) {
        const r = s.rig, k = clamp((s.phaseT - 0.6) / 0.15, 0, 1), snap = set.pull > r.limit;
        if (snap && s.phaseT > 0.5 && !r.broken) { r.broken = true; s.events.push({ type: 'snap', x: TREE.x, y: 1.2 }); }
        r.phi = r.rest + (85 * RAD - r.rest) * k * k; this.sit(s);
        if (k < 1) return;
        const v = (4 + 0.155 * set.pull) * (snap ? 0.35 : 1);
        r.off = s.phaseT = 0;
        throwOff(s, v * Math.cos(set.angle * RAD), v * Math.sin(set.angle * RAD), 0.17 * v); // ствол подбивает под ноги: сальто назад
      },
      after(s, dt) { const r = s.rig; r.off += dt; r.sway = r.broken ? 0 : Math.exp(-2.2 * r.off) * Math.sin(r.off * 14) * 0.3; r.phi = 85 * RAD - r.sway; if (r.broken) r.phi = Math.min(170 * RAD, 85 * RAD + r.off * 4); },
    },

    cart: {
      start(s, set) {
        let x = -20; while (rail(x, set.ramp) > RAIL.bed + set.height) x += 0.02;
        s.rig = { kind: 'cart', x, ramp: set.ramp, top: rail(x, set.ramp), v: 0.6, spin: 0, tilt: 0 };
        s.pose = s.poses.ride.slice(); this.sit(s); s.asks = true;
      },
      sit(s) {
        const r = s.rig; r.y = rail(r.x, r.ramp); r.tilt = Math.atan2(rail(r.x + 0.02, r.ramp) - rail(r.x - 0.02, r.ramp), 0.04);
        s.theta = r.tilt; s.x = r.x - Math.sin(r.tilt) * 1.15; s.y = r.y + Math.cos(r.tilt) * 1.15;
      },
      roll(s, dt) { const r = s.rig; r.v = Math.sqrt(0.4 + 2 * G * 0.86 * Math.max(0, r.top - rail(r.x, r.ramp))); r.x += r.v * Math.cos(r.tilt) * dt; },
      step(s, set, press, dt) {
        const r = s.rig;
        this.roll(s, dt); this.sit(s);
        const end = r.x >= 0; if (!press && !end) return;
        const vx = r.v * Math.cos(r.tilt), vy = r.v * Math.sin(r.tilt);
        if (end) { r.fly = true; r.vx = vx; r.vy = vy; }
        // выпрыгнул: толчок вверх; не успел: вылетел вместе с вагонеткой и перекувырнулся
        if (press) throwOff(s, vx + 0.6, vy + 4, -0.5); else throwOff(s, vx, vy + 0.6, -2.2);
      },
      after(s, dt) {
        const r = s.rig; if (r.down) return;
        if (!r.fly) { this.roll(s, dt); r.y = rail(r.x, r.ramp); r.tilt = Math.atan2(rail(r.x + 0.02, r.ramp) - rail(r.x - 0.02, r.ramp), 0.04); if (r.x >= 0) { r.fly = true; r.vx = r.v * Math.cos(r.tilt); r.vy = r.v * Math.sin(r.tilt); } return; }
        r.vy -= G * dt; r.x += r.vx * dt; r.y += r.vy * dt; r.tilt -= 1.1 * dt;
        const b = s.level.blocks.find(q => r.x >= q.x0 && r.x <= q.x1);
        if (b && r.y < b.top) { if (r.y > b.top - 0.6) r.y = b.top; r.down = true; s.events.push({ type: 'crash', x: r.x, y: r.y }); }
      },
    },

    horse: {
      start(s, set) { s.rig = { kind: 'horse', x: HORSE.start, v: set.speed, gait: 0, buck: 0, t: 0, n: 0 }; s.pose = s.poses.ride.slice(); this.sit(s); },
      sit(s) { const r = s.rig, a = r.buck * 0.5, c = Math.cos(a), q = Math.sin(a); s.theta = -a; s.x = r.x + 0.6 - 0.7 * c + HORSE.seat * q; s.y = 0.7 * q + HORSE.seat * c + 0.05 * Math.abs(Math.sin(r.gait)); }, // вместе с седлом вокруг передних копыт
      /** Сила рывка: лошадь трижды вскидывает зад, каждый раз слабее. */
      power(t) { const n = Math.floor(t / HORSE.buck); return n >= HORSE.count ? 0 : Math.max(0, Math.sin(Math.PI * (t / HORSE.buck - n))) * 0.78 ** n; },
      step(s, set, press, dt) {
        const r = s.rig, left = HORSE.stop - r.x;
        if (left > 0.01) {
          r.v = left < 1.6 ? Math.max(1, set.speed * Math.sqrt(left / 1.6)) : set.speed;
          r.x = Math.min(HORSE.stop, r.x + r.v * dt); r.gait += r.v * dt * 1.5;
          if (r.x >= HORSE.stop - 0.01) { r.x = HORSE.stop; s.asks = true; r.v = 0; s.events.push({ type: 'neigh' }); }
          this.sit(s); return;
        }
        r.t += dt; const p = this.power(r.t), late = r.t >= HORSE.buck * HORSE.count;
        r.buck = p; this.sit(s);
        if (!press && !late) return;
        const keep = 0.78 ** Math.floor(r.t / HORSE.buck);
        throwOff(s, set.speed * 0.95 * (late ? 0.45 : keep), 1.6 + 7.4 * p, -0.4 - 1.6 * p);
      },
      after(s, dt) { const r = s.rig; r.t += dt; r.buck *= Math.exp(-6 * dt); },
    },

    kick: {
      start(s, set) { s.rig = { kind: 'kick', x: KICK.x - 1.35, k: 0 }; s.x = KICK.x; s.pose = s.poses.stand.slice(); },
      step(s, set) {
        const r = s.rig, t = s.phaseT; r.k = t < KICK.wind ? -0.5 * t / KICK.wind : Math.min(1, -0.5 + 1.5 * (t - KICK.wind) / KICK.hit);
        if (r.k < 1) return;
        const v = 7 + 0.14 * set.power, a = set.angle * RAD; r.off = 0;
        s.place();
        // копыта бьют в спину ещё до полёта
        s.hurt('ribs', 1, { nx: 1, ny: 0, material: 'hoof' }, 10, v * 0.5, 0.1);
        throwOff(s, v * Math.cos(a), v * Math.sin(a), -0.13 * v);
      },
      after(s, dt) { s.rig.k *= Math.exp(-5 * dt); },
    },

    cannon: {
      start(s, set) { s.rig = { kind: 'cannon', angle: set.angle, d: CANNON.seat, fuse: 1, back: 0 }; s.pose = s.poses.stand.slice(); this.sit(s); },
      sit(s) { const r = s.rig, a = r.angle * RAD; s.theta = a - Math.PI / 2; s.x = CANNON.x + Math.cos(a) * r.d; s.y = CANNON.y + Math.sin(a) * r.d; },
      step(s, set, press, dt) {
        const r = s.rig, v = 7 + 0.15 * set.power; r.fuse = Math.max(0, 1 - s.phaseT / CANNON.fuse);
        if (r.fuse > 0) return;
        if (!r.fired) { r.fired = true; s.events.push({ type: 'cannon', x: CANNON.x + Math.cos(r.angle * RAD) * CANNON.len, y: CANNON.y + Math.sin(r.angle * RAD) * CANNON.len }); }
        r.d += v * dt; this.sit(s);
        if (r.d < CANNON.len + 0.7) return;
        r.off = 0; throwOff(s, v * Math.cos(r.angle * RAD), v * Math.sin(r.angle * RAD), 0.55); // вылетает головой вперёд и медленно садится на ноги
      },
      after(s, dt) { const r = s.rig; r.off += dt; r.back = 0.45 * Math.min(1, r.off * 9) * Math.exp(-1.5 * r.off); },
    },

    deer: {
      start(s, set) { s.rig = { kind: 'deer', angle: set.angle, pull: set.tension / 100, shot: 0 }; s.pose = s.poses.tuck.slice(); s.asks = true; this.sit(s); },
      sit(s) { const r = s.rig, a = r.angle * RAD, d = (0.35 + 0.95 * r.pull) * (1 - r.shot); s.x = DEER.x - Math.cos(a) * d; s.y = DEER.y - Math.sin(a) * d + 0.1; },
      step(s, set, press, dt) {
        const r = s.rig, t = s.phaseT;
        if (!r.go) {
          r.angle = set.angle + DEER.swing * Math.sin(2 * Math.PI * t / DEER.period);
          if (press || t > DEER.wait) { r.go = true; s.asks = false; s.events.push({ type: 'twang' }); }
        } else r.shot = Math.min(1, r.shot + dt / 0.07);
        this.sit(s);
        if (r.shot < 1) return;
        const v = 5 + 0.13 * set.tension, a = r.angle * RAD; r.off = 0;
        throwOff(s, v * Math.cos(a), v * Math.sin(a), -0.35); // рогатка почти не закручивает
      },
      after(s, dt) { const r = s.rig; r.off += dt; r.shake = Math.exp(-5 * r.off) * Math.sin(r.off * 40); },
    },
  };

  const api = { RIGS, RAIL, TREE, DEER, HORSE, KICK, CANNON, BRIDGE, rail, treeLimit };
  root.Rigs = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
