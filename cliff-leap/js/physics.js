// Физика «Обрыва». Никакого DOM: файл одинаково работает в браузере и в Node.
// Единицы СИ, ось y вверх, шаг фиксированный 1/240 с. Человечек смотрит вправо,
// угол растёт против часовой стрелки, поэтому сальто вперёд это отрицательный угол.
(function (root) {
  'use strict';
  const { RIGS } = root.Rigs || require('./rigs.js');
  const Hazards = root.Hazards || require('./hazards.js');

  const DT = 1 / 240;
  const G = 9.81;
  const AIR = 1.2;

  // Точки тела
  const HEAD = 0, CHEST = 1, PELVIS = 2, ELB_L = 3, HAND_L = 4, ELB_R = 5, HAND_R = 6,
    KNEE_L = 7, FOOT_L = 8, KNEE_R = 9, FOOT_R = 10;
  const N = 11;
  const MASS = [5, 22, 18, 2, 1.5, 2, 1.5, 5.5, 3.5, 5.5, 3.5];
  const RADIUS = [0.17, 0.13, 0.13, 0.05, 0.05, 0.05, 0.05, 0.07, 0.06, 0.07, 0.06];
  const TOTAL = MASS.reduce((a, b) => a + b, 0);
  const PART = ['head', 'ribs', 'pelvis', 'armL', 'armL', 'armR', 'armR', 'legL', 'legL', 'legR', 'legR'];
  const LEN = { neck: 0.29, torso: 0.5, arm: 0.28, leg: 0.43 };
  const BONES = [
    [HEAD, CHEST, LEN.neck], [CHEST, PELVIS, LEN.torso],
    [CHEST, ELB_L, LEN.arm], [ELB_L, HAND_L, LEN.arm],
    [CHEST, ELB_R, LEN.arm], [ELB_R, HAND_R, LEN.arm],
    [PELVIS, KNEE_L, LEN.leg], [KNEE_L, FOOT_L, LEN.leg],
    [PELVIS, KNEE_R, LEN.leg], [KNEE_R, FOOT_R, LEN.leg],
  ];
  // Минимальные расстояния: тело не складывается само в себя.
  const SPREAD = [
    [HEAD, PELVIS, 0.66], [HAND_L, CHEST, 0.16], [HAND_R, CHEST, 0.16],
    [FOOT_L, PELVIS, 0.24], [FOOT_R, PELVIS, 0.24],
    [KNEE_L, CHEST, 0.3], [KNEE_R, CHEST, 0.3],
    [HAND_L, HEAD, 0.2], [HAND_R, HEAD, 0.2],
  ];
  // Суставы: в какую сторону сгибается (локоть вперёд, колено назад).
  const JOINTS = [
    [CHEST, ELB_L, HAND_L, 1, 'armL'], [CHEST, ELB_R, HAND_R, 1, 'armR'],
    [PELVIS, KNEE_L, FOOT_L, -1, 'legL'], [PELVIS, KNEE_R, FOOT_R, -1, 'legR'],
  ];

  // Поза это углы: торс, голова (от вертикали вверх, + вперёд);
  // плечо/предплечье Л, П, бедро/голень Л, П (от вертикали вниз, + вперёд).
  const POSES = {
    stand: [0.05, 0.08, -0.25, 0.1, 0.3, 0.65, -0.12, -0.16, 0.14, 0.05],
    open: [0.1, 0.05, -1.7, -1.3, 1.75, 2.1, 0.18, -0.25, 0.5, -0.05],
    tuck: [0.75, 1.25, 0.65, 1.55, 0.55, 1.45, 2.15, -0.25, 2.05, -0.35],
    canopy: [0.02, 0, 2.75, 3.0, 2.95, 3.25, 0.12, -0.3, 0.42, -0.1],
    ride: [0.12, 0.05, 0.9, 1.5, 0.8, 1.4, 1.05, -0.15, 0.95, -0.25],
    hang: [-0.05, 0.15, 2.1, 2.45, 2.3, 2.75, 0.35, -0.75, 0.95, -0.35],
  };

  // Что за поверхность: путь торможения (м), трение, отскок.
  const SURFACE = {
    grass: { d: 0.045, mu: 0.75, bounce: 0.12 },
    stone: { d: 0.008, mu: 0.55, bounce: 0.22 },
    iron: { d: 0.006, mu: 0.4, bounce: 0.2 },
    ice: { d: 0.012, mu: 0.05, bounce: 0.15 },
    wood: { d: 0.02, mu: 0.4, bounce: 0.25 },
    cloth: { d: 0.3, mu: 0.3, bounce: 0.6 },
    hay: { d: 0.36, mu: 1.2, bounce: 0 }, // полный стог, раздутый ветром тормозит слабее
    water: { d: 0.2, mu: 0, bounce: 0 },
  };

  // tissue: мягкие ткани, м; couple: какая доля остального тела давит на эту часть,
  // если центр масс прямо над ней; limits: пороги трёх степеней травмы в кг.
  const PARTS = {
    head:   { tissue: 0.022, couple: 0.16, limits: [110, 230, 480], pain: [6, 25, 75] },
    // шея получает удар через голову: сама она до земли не достаёт
    neck:   { tissue: 0.03,  couple: 0.16, limits: [70, 145, 290],  pain: [6, 26, 75] },
    ribs:   { tissue: 0.05,  couple: 0.40, limits: [170, 330, 680], pain: [5, 24, 60] },
    pelvis: { tissue: 0.085, couple: 0.45, limits: [230, 460, 900], pain: [5, 28, 60] },
    armL:   { tissue: 0.03,  couple: 0.20, limits: [80, 165, 340],  pain: [3, 14, 30] },
    armR:   { tissue: 0.03,  couple: 0.20, limits: [80, 165, 340],  pain: [3, 14, 30] },
    legL:   { tissue: 0.03,  couple: 0.48, limits: [240, 430, 850], pain: [4, 20, 40] },
    legR:   { tissue: 0.03,  couple: 0.48, limits: [240, 430, 850], pain: [4, 20, 40] },
  };
  // Ожоги считаем не силой, а временем в огне (секунды).
  const BURN = { limits: [0.05, 0.2, 0.45], pain: [6, 26, 70], fatal: 1.1 };
  // Точный тап: window: за сколько секунд до касания, gap: пауза после прошлого тапа, last: сколько секунд действует, soft: во сколько раз длиннее путь торможения
  const BRACE = { window: 0.45, gap: 0.5, last: 0.7, soft: 1.7 };
  const FLEX = { arm: 0.09, leg: 0.36 }; // насколько конечность пружинит, если выпрямлена навстречу удару
  const DEATH = 100;

  const POLE = { grip: 2.6, length: 4.3, plantX: -0.2, keep: 0.86, run: 4.2 };
  const CAT = { x: -2.2, y: 0.85, arm: 1.9, rest: 2.95 };
  const PLANK = { pivot: 0.85, end: -0.55, rockArm: 1.2, rock: 220, spring: 1.35 };
  // fade: как быстро ветер раздувает стог (доля в секунду при ветре 10 м/с), least: сколько остаётся всегда
  const HAY = { half: 1.3, height: 1.3, fade: 0.045, least: 0.2 };
  // Защита: сколько сантиметров мягкого слоя добавляет своей части тела.
  const PADS = { pot: { parts: ['head'], d: 0.03 }, elbows: { parts: ['armL', 'armR'], d: 0.07 }, knees: { parts: ['legL', 'legR'], d: 0.1 }, collar: { parts: ['neck'], d: 0.05 } };
  // Крылья: взмах подбрасывает, взмахов мало. Вингсьют: несёт, пока тело раскрыто и летит головой вперёд.
  const WINGS = { flaps: 5, gap: 0.32, up: 1.7, ahead: 0.35, area: 0.6 };
  const SUIT = { lift: 1.7, drag: 0.5, turn: 11 };
  // area: сопротивление купола, м²; tear: на какой скорости ломается; open: время раскрытия, с
  const CANOPY = {
    umbrella: { area: 5.5, tear: 12, open: 0.1, left: 0.12 },
    sheet: { area: 16, tear: 14, open: 0.22, left: 0.1 },
    chute: { area: 34, tear: 26, open: 0.9, left: 0.2 },
  };
  // see: откуда тянет руки к трапеции, arm: на сколько достаёт от груди, reach: от кисти, hang: от перекладины до центра масс, off: угол, на котором отпускает
  const TRAPEZE = { see: 2.4, arm: 1.05, reach: 0.42, hang: 0.95, off: 0.65, push: 0.9 };
  // Крюк: reach достаёт до кольца, near ближе не цепляется, long сколько держится верёвка. Шар: растёт за grow, держит life секунд, lift ускорение вверх.
  const HOOK = { reach: 6.2, near: 1.3, wait: 0.35 };
  // Магнитные ботинки: reach с какого расстояния тянет к балке, walk скорость шага по ней, spin с каким вращением срывается вниз головой, hop подскок сверху.
  const BOOTS = { reach: 2.3, walk: 2.6, spin: 2.4, hop: 1.6, wait: 0.6 };
  const FLOAT = { grow: 0.35, life: 2.4, lift: 8.6, area: 1.3 };
  const JET = { fuel: 3.4, push: 24, heat: 1.3, spin: 5 };

  // Карты судьбы: случайное правило на одну попытку. bad: мешает, такую можно один раз перетянуть; bonus: какая доля очков за оценку добавляется.
  const CARDS = {
    moon: { g: 0.6 },                                   // лунная гравитация
    rubber: { keep: 0.62 },                              // первый удар без переломов, но человечек отскакивает
    glass: { bad: true, bonus: 1, bone: 0.82 },          // кости слабее, очки вдвое
    rust: { bad: true, bonus: 0.5, spread: 0.1 },        // сила броска гуляет
    sneeze: { bad: true, bonus: 0.5, from: 0.25, to: 0.95, spin: 3.2 }, // чих закручивает в случайный момент
    bird: { bad: true, bonus: 0.5, weight: 1.2, rock: 5, beat: 4.2 },    // птица раскачивает и замедляет вращение
  };

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const toKg = newtons => newtons / G;

  /** Сила удара в ньютонах: F = m·v² / (2d). */
  function impactForce(m, v, d) { return m * v * v / (2 * d); }

  /** Сколько сена осталось после dt секунд ветра. */
  function hayAfter(left, wind, dt) { return Math.max(HAY.least, left - HAY.fade * (wind / 10) ** 2 * dt); }

  /** Точки тела по углам позы, относительно центра масс, без поворота. */
  function posePoints(a) {
    const p = new Array(N);
    const down = (o, ang, l) => ({ x: o.x + Math.sin(ang) * l, y: o.y - Math.cos(ang) * l });
    const up = (o, ang, l) => ({ x: o.x + Math.sin(ang) * l, y: o.y + Math.cos(ang) * l });
    p[PELVIS] = { x: 0, y: 0 };
    p[CHEST] = up(p[PELVIS], a[0], LEN.torso);
    p[HEAD] = up(p[CHEST], a[1], LEN.neck);
    p[ELB_L] = down(p[CHEST], a[2], LEN.arm); p[HAND_L] = down(p[ELB_L], a[3], LEN.arm);
    p[ELB_R] = down(p[CHEST], a[4], LEN.arm); p[HAND_R] = down(p[ELB_R], a[5], LEN.arm);
    p[KNEE_L] = down(p[PELVIS], a[6], LEN.leg); p[FOOT_L] = down(p[KNEE_L], a[7], LEN.leg);
    p[KNEE_R] = down(p[PELVIS], a[8], LEN.leg); p[FOOT_R] = down(p[KNEE_R], a[9], LEN.leg);
    let cx = 0, cy = 0;
    for (let i = 0; i < N; i++) { cx += p[i].x * MASS[i]; cy += p[i].y * MASS[i]; }
    cx /= TOTAL; cy /= TOTAL;
    for (const q of p) { q.x -= cx; q.y -= cy; }
    return p;
  }

  /** Момент инерции позы. */
  function inertia(local) {
    let I = 0;
    for (let i = 0; i < N; i++) I += MASS[i] * (local[i].x ** 2 + local[i].y ** 2 + 0.4 * RADIUS[i] ** 2);
    return I;
  }

  const STAND_H = -Math.min(...posePoints(POSES.stand).map(p => p.y)) + RADIUS[FOOT_L];

  function runPose(phase) {
    const s = Math.sin(phase), c = Math.cos(phase);
    return [0.18, 0.12, 0.7 - s * 0.12, 1.75, 0.2 + s * 0.12, 1.35,
      s * 0.85, s * 0.85 - 0.55 - 0.65 * Math.max(0, c),
      -s * 0.85, -s * 0.85 - 0.55 - 0.65 * Math.max(0, -c)];
  }

  /** Ближайший блок, в который вошёл круг. Возвращает нормаль, глубину и материал. */
  function hitBlock(blocks, x, y, r) {
    let best = null;
    for (const b of blocks) {
      if (x < b.x0 - r || x > b.x1 + r || y > b.top + r) continue;
      let nx, ny, depth;
      const inside = x > b.x0 && x < b.x1 && y < b.top;
      if (inside) {
        const dt = b.top - y, dl = x - b.x0, dr = b.x1 - x;
        if (dt <= dl && dt <= dr) { nx = 0; ny = 1; depth = dt + r; }
        else if (dl < dr) { nx = -1; ny = 0; depth = dl + r; }
        else { nx = 1; ny = 0; depth = dr + r; }
      } else {
        const qx = clamp(x, b.x0, b.x1), qy = Math.min(y, b.top);
        const dx = x - qx, dy = y - qy, dist = Math.hypot(dx, dy);
        if (dist >= r || dist === 0) continue;
        nx = dx / dist; ny = dy / dist; depth = r - dist;
      }
      if (!best || depth > best.depth) {
        best = { nx, ny, depth, material: ny > 0.7 ? b.surface : b.side || 'stone', block: b };
      }
    }
    return best;
  }

  class Sim {
    /**
     * level: описание из levels.js.
     * setup: { speed, angle } для жерди либо { launch: {x, y, vx, vy, theta, omega} }
     * для запуска сразу в полёт (так сделана заставка).
     */
    constructor(level, setup) {
      this.level = level;
      this.setup = setup;
      this.t = 0;
      this.phaseT = 0;
      this.pose = POSES.stand.slice();
      this.theta = 0; this.omega = 0; this.L = 0;
      this.tuck = 0;
      this.tapT = -9; this.tapClean = false; this.braced = -9; // точный тап перед землёй смягчает удар
      this.injuries = {};
      this.impacts = [];   // все удары по порядку
      this.events = [];    // очередь для рисовальщика, он сам её очищает
      this.trace = [];     // след полёта
      this.cool = {};
      this.calm = 0;
      this.pole = null;
      this.pts = null;
      this.cast = setup.cast || {};
      this.card = setup.card || ''; this.luck = setup.luck; // luck: жребий 0..1, без него (в прицеле) карта своих сюрпризов не выдаёт
      this.g = G * (level.gravity || 1) * (this.card === 'moon' ? CARDS.moon.g : 1); this.bounced = false;
      this.gear = new Set(setup.gear || []);
      this.used = new Set();   // чем игрок правда воспользовался
      this.broken = new Set(); // что сломалось
      this.held = null; this.aim = null; this.flip = null; this.canopy = null; this.jet = null; this.wings = null; this.float = null; this.rope = null; this.boots = null; this.clung = null; this.gliding = 0; this.burn = 0; this.grace = 0; this.wasDevice = false;
      for (const k of this.gear) {
        if (CANOPY[k]) this.canopy = { kind: k, open: 0, on: false, torn: false };
        if (k === 'wings') this.wings = { left: WINGS.flaps, wait: 0, beat: 0 };
        if (k === 'balloon') this.float = { size: 0, left: FLOAT.life, on: false, dead: false };
        if (k === 'boots') this.boots = { n: 0 };
        if (k === 'hook') this.rope = { n: 0 };
        if (k === 'jet') this.jet = { fuel: JET.fuel, heat: 0, on: false, dead: false };
      }
      this.caps = this.oldCaps = Hazards.shapes(level, setup.wind0 || 0, null, null, this.run);
      this.soft = (level.soft || []).slice();
      if (this.gear.has('hay')) {
        const x = setup.hay, floor = level.blocks.find(b => x >= b.x0 && x <= b.x1).top;
        this.hay = { kind: 'hay', x, floor, left: setup.hayLeft === undefined ? 1 : setup.hayLeft };
        this.soft.push(this.hay); this.shapeHay();
      }
      if (setup.launch) {
        const l = setup.launch;
        this.x = l.x; this.y = l.y; this.vx = l.vx; this.vy = l.vy;
        this.theta = l.theta || 0; this.omega = l.omega || 0;
        this.pose = POSES.open.slice();
        this.L = this.omega * inertia(posePoints(this.pose));
        this.phase = 'flight';
      } else this.prepare(setup);
      this.place();
    }

    /** Часы попытки для бочки и ворот. */
    get run() { return { t: this.t, delay: this.setup.delay || 0, tilt: this.setup.tilt }; }

    /** Касание земли или препятствия в воздухе. */
    touch(x, y, r) {
      const b = hitBlock(this.level.blocks, x, y, r);
      if (!this.caps.length) return b;
      const h = Hazards.hit(this.caps, this.oldCaps, x, y, r, DT);
      return h && (!b || h.depth > b.depth) ? h : b;
    }

    /** Размер стога по остатку сена. */
    shapeHay() {
      const h = this.hay, k = 0.45 + 0.55 * h.left;
      h.x0 = h.x - HAY.half * k; h.x1 = h.x + HAY.half * k; h.top = h.floor + HAY.height * k;
    }

    /** Исходное положение для каждого снаряда. */
    prepare(setup) {
      const arms = (this.cast.armL ? 1 : 0) + (this.cast.armR ? 1 : 0), legs = (this.cast.legL ? 1 : 0) + (this.cast.legR ? 1 : 0);
      this.launcher = setup.launcher || 'pole';
      this.used.add(this.launcher);
      this.asks = false; this.rig = null; this.poses = POSES; this.running = runPose; this.standH = STAND_H; this.legs = 1 - 0.12 * legs;
      this.vx = 0; this.vy = 0; this.y = STAND_H; this.gait = 0;
      // в гипсе бежать и держать жердь труднее
      this.speed = (setup.speed || 0) * (1 - 0.05 * legs);
      this.grip = 1 - 0.07 * arms;
      if (this.launcher === 'pole') {
        this.phi0 = Math.asin(STAND_H / POLE.grip);
        this.plantCom = POLE.plantX - POLE.grip * Math.cos(this.phi0);
        this.runLen = POLE.run;
        this.pole = { phi: this.phi0, rate: 0, held: true };
      } else if (this.launcher === 'jump') {
        this.plantCom = -0.12; this.runLen = this.level.run || 4;
      } else if (RIGS[this.launcher]) {
        this.phase = 'load'; RIGS[this.launcher].start(this, setup);
        return;
      } else if (this.launcher === 'catapult') {
        this.arm = CAT.rest; this.pose = POSES.tuck.slice();
        this.phase = 'load'; this.sit();
        return;
      } else {
        const tilt = -Math.asin(PLANK.pivot / setup.arm);
        this.board = { x: PLANK.end - setup.arm * Math.cos(tilt), tilt, rest: tilt, len: setup.arm };
        this.rock = { y: this.rockSeat() + setup.height, vy: 0, down: false };
        this.x = PLANK.end; this.y = STAND_H + 0.03;
        this.phase = 'load';
        return;
      }
      this.x = this.plantCom - this.runLen;
      this.phase = 'run';
    }

    sit() { // человечек сидит в чаше катапульты
      this.x = CAT.x + Math.cos(this.arm) * CAT.arm; this.y = CAT.y + Math.sin(this.arm) * CAT.arm + 0.4;
    }
    rockSeat() { return PLANK.pivot - Math.sin(this.board.tilt) * PLANK.rockArm + 0.42; }

    bodyInertia() { return inertia(posePoints(POSES.open)); }

    stepLoad(press) {
      if (this.rig) { RIGS[this.launcher].step(this, this.setup, press && this.asks, DT); this.place(); return; }
      if (this.launcher === 'catapult') {
        const fire = this.setup.angle * Math.PI / 180 + Math.PI / 2, wait = 0.45, swing = 0.16;
        const k = clamp((this.phaseT - wait) / swing, 0, 1);
        this.arm = CAT.rest + (Math.min(fire, CAT.rest - 0.1) - CAT.rest) * k * k;
        this.sit(); this.place();
        if (k < 1) return;
        const v = 4 + 0.13 * this.setup.power, a = this.setup.angle * Math.PI / 180;
        this.vx = v * Math.cos(a); this.vy = v * Math.sin(a);
        this.L = -0.2 * v * inertia(posePoints(POSES.open));
        this.takeOff();
        return;
      }
      const r = this.rock;
      r.vy -= G * DT; r.y += r.vy * DT; this.place();
      if (r.y > this.rockSeat()) return;
      r.y = this.rockSeat(); r.down = true;
      const b = this.board, c = Math.cos(b.tilt);
      // удар валуна раскручивает доску, моменты инерции валуна и человека складываются
      const w = PLANK.rock * -r.vy * PLANK.rockArm * c / (PLANK.rock * PLANK.rockArm ** 2 + TOTAL * b.len ** 2);
      const v = w * b.len * PLANK.spring;
      this.vx = -v * Math.sin(b.tilt); this.vy = v * c;
      this.L = -0.75 * w * inertia(posePoints(POSES.open)) * 0.6;
      this.takeOff();
    }

    takeOff() { this.grace = 0.25; this.rusty(); this.setPhase('flight'); this.place(); }

    /** Ржавый механизм: бросок сильнее или слабее, чем настроено. */
    rusty() { if (this.card === 'rust' && this.luck !== undefined) { const k = 1 + CARDS.rust.spread * (2 * this.luck - 1); this.vx *= k; this.vy *= k; } }

    dropBoard() {
      const b = this.board, r = this.rock, end = Math.asin((PLANK.pivot - 0.05) / PLANK.rockArm);
      b.tilt = Math.min(b.tilt + 5 * DT, end);
      r.y = this.rockSeat();
    }

    place() {
      const local = posePoints(this.pose), c = Math.cos(this.theta), s = Math.sin(this.theta);
      this.local = local;
      this.pts = local.map((p, i) => {
        const rx = p.x * c - p.y * s, ry = p.x * s + p.y * c;
        return { x: this.x + rx, y: this.y + ry, vx: this.vx - this.omega * ry, vy: this.vy + this.omega * rx };
      });
    }

    bend(target, rate) { this.blend(target, rate); }
    blend(target, rate) {
      const k = 1 - Math.exp(-rate * DT);
      for (let i = 0; i < target.length; i++) this.pose[i] += (target[i] - this.pose[i]) * k;
    }

    setPhase(p) { this.phase = p; this.phaseT = 0; this.events.push({ type: 'phase', phase: p }); }

    /** Один шаг 1/240 с. input.tuck: держит ли игрок группировку. */
    step(input) {
      if (this.phase === 'done') return;
      if (this.level.hazards) {
        const c = this.held, at = (this.setup.wind0 || 0) + this.t + DT;
        if (c && this.phase !== 'swing') { c.w -= (G / c.h.len * Math.sin(c.a) + 0.4 * c.w) * DT; c.a += c.w * DT; }
        const b = this.clung, skip = c && (this.phase === 'swing' || this.t < c.off + 0.7) ? c.h : b && (this.phase === 'cling' || this.t < b.off + 0.4) ? b.h : null;
        const next = Hazards.shapes(this.level, at, c, skip, this.run);
        this.oldCaps = next.length === this.caps.length ? this.caps : next; this.caps = next;
      }
      const press = !!(input && input.tuck) && !this.wasTuck;
      this.wasTuck = !!(input && input.tuck);
      if (press && this.phase === 'flight') { this.tapClean = this.t - this.tapT > BRACE.gap; this.tapT = this.t; } // частые тапы наугад не считаются
      this.t += DT; this.phaseT += DT;
      if (this.hay && this.level.wind && !this.inside) { this.hay.left = hayAfter(this.hay.left, this.wind, DT); this.shapeHay(); }
      if (this.phase === 'run') this.stepRun();
      else if (this.phase === 'load') this.stepLoad(press);
      else if (this.phase === 'swing') this.stepSwing(press, !!(input && input.device));
      else if (this.phase === 'cling') this.stepCling(!!(input && input.device));
      else if (this.phase === 'vault') this.stepVault();
      else if (this.phase === 'flight') this.stepFlight(!!(input && input.tuck), !!(input && input.device));
      else if (this.phase === 'stand') this.stepStand();
      else if (this.phase === 'ragdoll') this.stepRagdoll();
      if (this.pole && !this.pole.held) this.dropPole();
      if (this.rig && this.phase !== 'load') RIGS[this.launcher].after(this, DT);
      if (this.rock && this.rock.down) this.dropBoard();
      if (this.level.fire && this.phase !== 'run' && this.phase !== 'load') this.scorch();
    }

    stepRun() {
      const done = 1 - (this.plantCom - this.x) / this.runLen;
      this.vx = Math.max(1, this.speed * Math.min(1, 0.4 + done));
      this.x += this.vx * DT;
      this.gait += this.vx * DT * 3.1;
      this.y = STAND_H - 0.02 + 0.045 * Math.abs(Math.cos(this.gait));
      this.blend(runPose(this.gait), 40);
      if (this.x >= this.plantCom) {
        this.x = this.plantCom;
        if (this.launcher === 'jump' && this.level.slip && this.speed > this.level.slip) { // поскользнулся: ноги вперёд, толчка нет
          this.vx = this.speed * 1.1; this.vy = 0.9; this.slipped = true;
          this.L = 2.6 * this.bodyInertia();
          this.events.push({ type: 'slip', x: this.x, y: this.y });
          this.takeOff();
          return;
        }
        if (this.launcher === 'jump') {
          this.vx = this.speed; this.vy = 3.9 * this.setup.push / 100 * this.legs;
          this.L = -(0.25 + 0.16 * this.speed) * inertia(posePoints(this.pose));
          this.takeOff();
          return;
        }
        this.pole.rate = Math.sqrt(POLE.keep) * this.grip * this.speed / POLE.grip;
        this.setPhase('vault');
      }
      this.place();
    }

    // Жердь: разбег превращается в подъём по дуге вокруг точки упора.
    stepVault() {
      const p = this.pole;
      p.rate -= G / POLE.grip * Math.cos(p.phi) * DT;
      p.phi += p.rate * DT;
      const u = p.rate * POLE.grip;
      this.x = POLE.plantX - POLE.grip * Math.cos(p.phi);
      this.y = POLE.grip * Math.sin(p.phi);
      this.vx = u * Math.sin(p.phi); this.vy = u * Math.cos(p.phi);
      this.theta = -(p.phi - this.phi0);
      this.omega = -p.rate;
      this.blend(POSES.hang, 14);
      const stalled = p.rate <= 0;
      if (stalled || p.phi >= this.setup.angle * Math.PI / 180) {
        p.held = false; p.rate *= 0.35;
        this.L = this.omega * inertia(posePoints(this.pose));
        this.stalled = stalled; this.rusty();
        this.setPhase('flight');
      }
      this.place();
    }

    /** След полёта и падения, точка раз в 1/60 с. */
    mark(tuck) {
      const l = this.trace[this.trace.length - 1];
      if (!l || this.t - l.t > 1 / 60) this.trace.push({ x: this.x, y: this.y, t: this.t, tuck });
    }

    dropPole() {
      const p = this.pole;
      p.rate -= 1.5 * G / POLE.length * Math.cos(p.phi) * DT;
      p.phi += p.rate * DT;
      if (p.phi < 0.03) { p.phi = 0.03; p.rate *= -0.25; }
      if (p.phi > Math.PI - 0.03) { p.phi = Math.PI - 0.03; p.rate *= -0.25; }
    }

    /** Скорость ветра сейчас: минус дует в лицо, плюс в спину. */
    get wind() { return windAt(this.level, (this.setup.wind0 || 0) + this.t); }

    /** Раскинутые руки рядом с перекладиной трапеции: хватается. В группировке пролетает мимо. */
    grab(tuck) {
      this.aim = null;
      if (this.held && !this.held.h.rope || !this.level.hazards || tuck || this.tuck > 0.4 || this.canopy && this.canopy.on) return false;
      const at = (this.setup.wind0 || 0) + this.t;
      for (const h of this.level.hazards) {
        if (h.kind !== 'trapeze') continue;
        const b = Hazards.bob(h, at), chest = this.pts[CHEST], cx = b.x - chest.x, cy = b.y - chest.y, far = Math.hypot(cx, cy);
        if (far < TRAPEZE.see) this.aim = wrap(Math.atan2(cx, -cy) - this.theta);
        for (const [i, part] of [[HAND_L, 'armL'], [HAND_R, 'armR']]) {
          if (this.level_(part) >= 2 || far > TRAPEZE.arm && Math.hypot(this.pts[i].x - b.x, this.pts[i].y - b.y) > TRAPEZE.reach) continue;
          const hang = h.len + TRAPEZE.hang, dx = this.x - h.x, dy = this.y - h.y, r2 = Math.max(dx * dx + dy * dy, hang * hang);
          // момент импульса вокруг подвеса сохраняется, скорость вдоль верёвок гасят руки
          const c = this.held = { h, a: b.a, w: (dx * this.vy - dy * this.vx) / r2, off: Infinity };
          c.dx = this.x - h.x - Math.sin(c.a) * hang; c.dy = this.y - h.y + Math.cos(c.a) * hang; c.turn = wrap(this.theta - c.a);
          this.flip = null; this.asks = true;
          this.events.push({ type: 'grab', x: b.x, y: b.y });
          this.setPhase('swing');
          return true;
        }
      }
      return false;
    }

    /** Крюк: пока кнопка нажата, ищет кольцо выше человечка и повисает на верёвке. */
    ringNear() {
      let best = null, far = HOOK.reach;
      for (const h of this.level.hazards || []) {
        if (h.kind !== 'ring') continue;
        const dx = h.x - this.x, dy = h.y - this.y, d = Math.hypot(dx, dy);
        if (d > far || d < HOOK.near || dy < 0.6 || dx < -0.3 || this.held && this.held.ring === h && this.t < this.held.off + 1) continue;
        best = h; far = d;
      }
      return best;
    }
    throwHook() {
      const best = this.ringNear(); if (!best) return false;
      const far = Math.hypot(best.x - this.x, best.y - this.y), len = far - TRAPEZE.hang, dx = this.x - best.x, dy = this.y - best.y, a = Math.atan2(dx, -dy);
      this.held = { ring: best, h: { x: best.x, y: best.y, len, rope: true }, a, w: (dx * this.vy - dy * this.vx) / (far * far), off: Infinity, dx: 0, dy: 0, turn: wrap(this.theta - a) };
      this.flip = null; this.rope.n++; this.used.add('hook'); this.events.push({ type: 'hook', x: best.x, y: best.y });
      this.setPhase('swing'); return true;
    }

    /** Магнит: ближайшая балка в пределах reach. */
    beamNear() {
      let best = null, far = BOOTS.reach;
      for (const h of this.level.hazards || []) {
        if (h.kind !== 'beam' || this.clung && this.clung.h === h && this.t < this.clung.off + BOOTS.wait) continue;
        const d = Math.hypot(clamp(this.x, h.x0, h.x1) - this.x, h.y - this.y); if (d < far) { best = h; far = d; }
      }
      return best;
    }
    /** Прилипает подошвами: снизу висит вниз головой, сверху стоит. */
    stick() {
      const h = this.beamNear(); if (!h) return;
      const side = this.y > h.y ? 1 : -1, x = clamp(this.x, h.x0, h.x1), y = h.y + side * (0.1 + STAND_H), face = side > 0 ? 0 : Math.PI;
      this.clung = { h, side, x, y, dx: this.x - x, dy: this.y - y, turn: wrap(this.theta - face), face, v: clamp(this.vx, 0, 5), gait: 0, off: Infinity };
      this.flip = null; this.boots.n++; this.used.add('boots'); this.events.push({ type: 'clang', x, y: h.y }); this.setPhase('cling');
    }
    // Идёт по балке, пока держат кнопку и балка не кончилась.
    stepCling(device) {
      const c = this.clung, k = Math.exp(-9 * DT), was = Math.floor(c.gait / Math.PI);
      c.v += (BOOTS.walk - c.v) * 2.5 * DT; c.x += c.v * DT; c.gait += c.v * DT * 3.1; c.dx *= k; c.dy *= k; c.turn *= k;
      if (Math.floor(c.gait / Math.PI) !== was) this.events.push({ type: 'clink' });
      this.x = c.x + c.dx; this.y = c.y + c.dy; this.vx = c.v; this.vy = 0; this.theta = c.face + c.turn; this.omega = 0; this.tuck *= k;
      this.blend(runPose(c.gait * c.side), 25); this.mark(false); this.place();
      for (let i = 0; i < N; i++) { const h = this.touch(this.pts[i].x, this.pts[i].y, RADIUS[i]); if (h) { c.off = this.t; this.touchDown(h, i); return; } }
      const end = c.x > c.h.x1; if (device && !end) return;
      c.off = this.t; this.wasDevice = device; this.events.push({ type: 'letgo' });
      if (c.side > 0) this.vy = end ? 0 : BOOTS.hop;
      this.L = c.side > 0 ? 0 : BOOTS.spin * inertia(posePoints(this.pose));
      this.setPhase('flight');
    }

    /** Портал: скорость, поворот и место поворачиваются на угол между входом и выходом. */
    warp(ox, oy) {
      for (const h of this.level.hazards || []) {
        if (h.kind !== 'portal') continue;
        const [a, b] = Hazards.ends(h, this.run), nx = Math.cos(a.a), ny = Math.sin(a.a), was = (ox - a.x) * nx + (oy - a.y) * ny, now = (this.x - a.x) * nx + (this.y - a.y) * ny, off = (this.y - a.y) * nx - (this.x - a.x) * ny;
        if (!(was > 0 && now <= 0 && Math.abs(off) < a.r)) continue;
        const f = b.a - a.a + Math.PI, c = Math.cos(f), s = Math.sin(f), rx = this.x - a.x, ry = this.y - a.y, vx = this.vx, vy = this.vy;
        const from = { x: this.x, y: this.y };
        this.x = b.x + rx * c - ry * s; this.y = b.y + rx * s + ry * c; this.vx = vx * c - vy * s; this.vy = vx * s + vy * c; this.theta = wrap(this.theta + f);
        this.grace = 0; this.warps = (this.warps || 0) + 1; this.events.push({ type: 'warp', from, x: this.x, y: this.y });
        this.trace.push({ x: this.x, y: this.y, t: this.t, tuck: false, cut: true });
        return;
      }
    }

    /** Раскрытая поза, руки вытянуты к перекладине. */
    toBar(a) { const p = POSES.open.slice(), near = (v, c) => c + wrap(v - c); p[2] = p[3] = near(a - 0.1, this.pose[2]); p[4] = p[5] = near(a + 0.1, this.pose[4]); return p; }

    // Качается на трапеции и отпускает её на подъёме вперёд. Нажатие отпускает раньше.
    stepSwing(press, device) {
      const c = this.held, R = c.h.len + TRAPEZE.hang, k = Math.exp(-9 * DT);
      c.w -= this.g / R * Math.sin(c.a) * DT; c.a += c.w * DT;
      c.dx *= k; c.dy *= k; c.turn *= k;
      this.x = c.h.x + Math.sin(c.a) * R + c.dx; this.y = c.h.y - Math.cos(c.a) * R + c.dy;
      this.vx = Math.cos(c.a) * c.w * R; this.vy = Math.sin(c.a) * c.w * R;
      this.theta = c.a + c.turn; this.omega = c.w; this.tuck *= k;
      this.blend(POSES.canopy, 12);
      this.mark(false); this.place();
      for (let i = 0; i < N; i++) { const h = this.touch(this.pts[i].x, this.pts[i].y, RADIUS[i]); if (h) { this.letGo(); this.touchDown(h, i); return; } }
      if (c.h.rope) { // верёвку отпускает сам игрок
        if (device && this.phaseT < 8) return;
        this.letGo(); this.wasDevice = false; this.L = 0.6 * c.w * inertia(posePoints(this.pose)); this.setPhase('flight');
        return;
      }
      if (press && this.phaseT > 0.12 || this.phaseT > 0.25 && c.a > 0.05 && (c.a > TRAPEZE.off || c.w <= 0.05) || this.phaseT > 3) {
        this.letGo();
        this.vx += TRAPEZE.push * Math.cos(c.a); this.vy += TRAPEZE.push; // толкается руками
        // сальто назад: скручивается так, чтобы к земле прийти ногами
        const h = this.y - STAND_H - this.level.target.y, T = (this.vy + Math.sqrt(Math.max(0, this.vy ** 2 + 2 * this.g * h))) / this.g, turn = 2 * Math.PI - this.theta;
        this.flip = { end: this.theta + turn, open: 0.4, T };
        this.L = clamp(turn / Math.max(0.3, T - 0.25), 3, 11) * inertia(posePoints(POSES.tuck));
        this.setPhase('flight');
      }
    }
    letGo() { this.held.off = this.t; this.asks = false; this.events.push({ type: 'letgo' }); }

    stepFlight(tuck, device) {
      if (this.grab(tuck)) return;
      const f = this.flip;
      if (f) { // держит группировку, пока сальто почти не закончено
        if (this.phaseT > f.T - f.open || this.theta + this.omega * f.open * 0.4 > f.end) this.flip = null; else tuck = true;
      }
      if (this.card === 'sneeze' && !this.sneezed && this.luck !== undefined && this.phaseT > CARDS.sneeze.from + this.luck * (CARDS.sneeze.to - CARDS.sneeze.from)) {
        this.sneezed = true; this.L += (this.luck * 7919 % 1 < 0.5 ? -1 : 1) * CARDS.sneeze.spin * this.bodyInertia();
        this.events.push({ type: 'sneeze', x: this.x, y: this.y });
      }
      const wind = this.wind, rx = this.vx - wind, ry = this.vy, v = Math.hypot(rx, ry);
      this.useDevice(device, v);
      if (this.phase !== 'flight') return;
      const held = this.canopy && this.canopy.on, air = this.float && this.float.on;
      if (held || air) tuck = false;
      this.blend(held || air ? POSES.canopy : tuck ? POSES.tuck : this.aim === null ? POSES.open : this.toBar(this.aim), 13);
      this.tuck = clamp((this.pose[6] - POSES.open[6]) / (POSES.tuck[6] - POSES.open[6]), 0, 1);
      const I = inertia(posePoints(this.pose)) * (this.card === 'bird' ? CARDS.bird.weight : 1);
      if (this.card === 'bird') this.L += CARDS.bird.rock * Math.sin(this.t * CARDS.bird.beat + 6 * (this.luck || 0)) * I * DT; // машет крыльями и качает
      let area = 0.75 - 0.42 * this.tuck;
      if (held) {
        const c = this.canopy, spec = CANOPY[c.kind];
        c.open = Math.min(1, c.open + DT / spec.open);
        const sail = spec.area * c.open * c.open * (c.torn ? spec.left : c.tangled ? 0.3 : 1);
        area += sail;
        if (!c.torn && c.open > 0.5 && v > spec.tear) { c.torn = true; this.broken.add(c.kind); this.events.push({ type: 'tear', kind: c.kind }); }
        // купол тянет вверх по потоку и выравнивает тело
        const lean = Math.atan2(-rx, Math.max(0.5, -ry)) * -0.5;
        this.L -= (Math.sin(this.theta - lean) * 16 * Math.min(1, sail / 5) + this.omega * 3.2 * Math.min(1, sail / 4)) * I * DT;
      }
      if (air) { // шар раздувается, тянет вверх и лопается
        const f = this.float; f.size = Math.min(1, f.size + DT / FLOAT.grow); f.left -= DT; area += FLOAT.area * f.size;
        this.vy += FLOAT.lift * f.size * DT; this.L -= (Math.sin(this.theta) * 12 + this.omega * 3) * f.size * I * DT;
        if (f.left <= 0) this.pop();
      }
      if (this.wings) { // крылья: взмах вверх вдоль тела, между взмахами держат воздух
        const w = this.wings; w.wait -= DT; w.beat = Math.max(0, w.beat - DT / WINGS.gap);
        if (device && w.left > 0 && w.wait <= 0) {
          const c = Math.max(0, Math.cos(this.theta));
          w.left--; w.wait = WINGS.gap; w.beat = 1; this.used.add('wings');
          this.vy += WINGS.up * c; this.vx += WINGS.up * WINGS.ahead * c; this.L *= 0.6;
          this.events.push({ type: 'flap', left: w.left });
          if (!w.left) { this.broken.add('wings'); this.events.push({ type: 'tear', kind: 'wings' }); }
        }
        if (w.left > 0 && !tuck) { area += WINGS.area * Math.max(0, Math.cos(this.theta)); this.L -= (Math.sin(this.theta) * 5 + this.omega * 1.2) * I * DT; }
      }
      const suit = this.gear.has('suit') && !held ? clamp(1 - 1.6 * this.tuck, 0, 1) : 0;
      this.gliding = 0;
      if (suit > 0 && v > 5) {
        const want = Math.atan2(ry, rx) - Math.PI / 2, off = wrap(this.theta - want), k = Math.max(0, Math.cos(off)) ** 2 * suit;
        this.gliding = k * clamp(v / 14, 0, 1);
        if (this.gliding > 0.3) this.used.add('suit');
        area += SUIT.drag * suit;
        const lift = 0.5 * AIR * SUIT.lift * k * v / TOTAL; // поперёк потока, вверх
        const s = rx >= 0 ? 1 : -1;
        this.vx += -ry * s * lift * DT; this.vy += rx * s * lift * DT;
        this.L -= (Math.sin(off) * SUIT.turn + this.omega * 2.4) * Math.min(1, v / 9) * suit * I * DT;
      }
      if (this.jet && this.jet.on) {
        const push = this.jet.gas ? JET.push : 0;
        this.vx += -Math.sin(this.theta) * push * DT; this.vy += Math.cos(this.theta) * push * DT;
        this.L -= JET.spin * (this.jet.gas ? 1 : 0) * DT * 2.4;
      }
      // Без купола и джетпака момент импульса постоянен: меньше инерция, быстрее вращение.
      this.omega = this.L / I;
      this.theta += this.omega * DT;
      const k = Math.min(0.5 * AIR * area * v / TOTAL, 60);
      this.vx -= k * rx * DT;
      this.vy -= (this.g + k * ry) * DT;
      const ox = this.x, oy = this.y;
      this.x += this.vx * DT; this.y += this.vy * DT;
      if (this.level.hazards) this.warp(ox, oy);
      this.mark(tuck);
      this.place();
      for (const s of this.soft) {
        const i = this.pts.findIndex(q => q.x > s.x0 && q.x < s.x1 && q.y < s.top);
        if (i >= 0) { this.plunge(s); return; }
      }
      let first = null, at = -1;
      const leaving = this.phaseT < this.grace && this.vy > -2.2;
      for (let i = 0; i < N; i++) {
        if (leaving && this.pts[i].x < 0.35) continue;
        const h = this.touch(this.pts[i].x, this.pts[i].y, RADIUS[i]);
        if (h && (!first || h.depth > first.depth)) { first = h; at = i; }
      }
      if (first) this.touchDown(first, at);
      else if (this.y < -60) this.setPhase('done');
    }

    /** Кнопка снаряжения: купол раскрывается один раз, джетпак тянет, пока держишь. */
    useDevice(on, v) {
      const press = on && !this.wasDevice;
      this.wasDevice = on;
      const c = this.canopy, j = this.jet, f = this.float;
      if (f && press && !f.on && !f.dead) { f.on = true; this.used.add('balloon'); this.events.push({ type: 'puff' }); }
      if (this.rope && on && this.throwHook()) return;
      if (this.boots && on) { this.stick(); if (this.phase !== 'flight') return; }
      if (c && press && !c.on) {
        c.on = true; this.used.add(c.kind);
        c.tangled = Math.abs(this.omega) > 6.5; // раскрыл в быстром вращении: запутался
        this.events.push({ type: 'canopy', kind: c.kind, tangled: c.tangled });
      }
      if (!j) return;
      const was = j.on;
      j.on = on && j.fuel > 0 && !j.dead;
      if (j.on) {
        this.used.add('jet');
        j.fuel -= DT; j.heat += DT;
        j.gas = Math.sin(this.t * 31) + Math.sin(this.t * 13.7) > -0.75; // чихает
        if (j.heat > JET.heat) {
          j.dead = true; j.on = false; this.broken.add('jet'); this.burn += 0.1;
          this.vx += -Math.sin(this.theta) * 3; this.vy += Math.cos(this.theta) * 3; this.L -= 25;
          this.events.push({ type: 'boom' });
          this.setBurn();
        }
      } else { j.heat = Math.max(0, j.heat - 2 * DT); j.gas = false; }
      if (was !== j.on) this.events.push({ type: 'jet', on: j.on });
    }

    pop() { const f = this.float; f.on = false; f.dead = true; this.broken.add('balloon'); this.events.push({ type: 'pop', x: this.x, y: this.y + 1.6 }); }

    /** Через сколько секунд тело коснётся земли, сена или воды под собой, если лететь как сейчас. */
    groundIn() {
      let best = Infinity;
      const fall = top => { const h = this.y - 0.55 - top, d = this.vy * this.vy + 2 * this.g * h; return h < 0 || d < 0 ? Infinity : (this.vy + Math.sqrt(d)) / this.g; };
      for (const b of this.level.blocks.concat(this.soft)) { const t = fall(b.top), x = this.x + this.vx * t; if (t < best && x > b.x0 && x < b.x1) best = t; }
      return best;
    }

    /** Тапнул прямо перед касанием: тело мягко складывается, путь торможения длиннее. */
    cushion() {
      if (!this.tapClean || this.t - this.tapT > BRACE.window) return;
      this.braced = this.t; this.events.push({ type: 'brace', x: this.x, y: this.y });
    }

    /** Вошёл в сено или воду. */
    plunge(s) {
      if (this.card === 'rubber') this.shield = !this.bounced;
      this.cushion();
      const c = Math.cos(this.theta), v = Math.hypot(this.vx * 0.5, this.vy), up = Math.abs(c);
      const hit = { nx: 0, ny: 1, material: s.kind };
      let d = SURFACE[s.kind].d * (s.kind === 'hay' ? 0.3 + 0.7 * s.left : 1);
      // в воду мягко входит только вытянутое по вертикали тело
      if (s.kind === 'water') d = 0.2 + 2.1 * up ** 9 * (1 - 0.65 * this.tuck);
      this.landing = { lean: wrap(this.theta), soft: s.kind };
      this.inside = s;
      if (s.kind === 'hay') { this.used.add('hay'); this.broken.add('hay'); } // стог разлетелся, новый соберут не сразу
      this.events.push({ type: 'splash', kind: s.kind, x: this.x, y: s.top, v });
      if (up < 0.75) for (const i of [CHEST, PELVIS, HEAD]) this.strike(i, hit, v * (i === HEAD ? 0.7 : 1), d);
      else if (c > 0) { if (this.tuck > 0.5) this.strike(PELVIS, hit, v, d); else { this.strike(FOOT_L, hit, v, d); this.strike(FOOT_R, hit, v, d); } }
      else { this.strike(HAND_L, hit, v * 0.7, d); this.strike(HAND_R, hit, v * 0.7, d); this.strike(HEAD, hit, v * 0.8, d); }
      if (this.shield) { this.shield = false; this.bounced = true; }
      this.setPhase('ragdoll');
    }

    scorch() {
      const f = this.level.fire;
      let n = 0;
      for (const q of this.pts) if (q.x > f.x0 && q.x < f.x1 && q.y < f.top * (0.86 + 0.14 * Math.sin(q.x * 5 + this.t * 11))) n++;
      if (!n) return;
      if (this.gear.has('wet')) this.used.add('wet');
      this.burn += DT * n / N * (this.gear.has('wet') ? 0.3 : 1) * (1 - 0.3 * this.tuck);
      this.setBurn();
    }
    setBurn() {
      let level = 0;
      for (const l of BURN.limits) if (this.burn >= l) level++;
      if (!level) return;
      const old = this.level_('burn');
      this.injuries.burn = { level, burn: this.burn };
      if (level > old) this.events.push({ type: 'burn', level, x: this.x, y: this.y });
    }

    /** Резиновые кости: первый удар превращается в отскок, полёт продолжается. */
    bounce(hit) {
      const k = CARDS.rubber.keep, ox = hit.vx || 0, oy = hit.vy || 0, vn = (this.vx - ox) * hit.nx + (this.vy - oy) * hit.ny;
      this.bounced = true;
      if (vn < 0) { this.vx -= (1 + k) * vn * hit.nx; this.vy -= (1 + k) * vn * hit.ny; }
      this.x += hit.nx * hit.depth; this.y += hit.ny * hit.depth;
      this.L *= -0.5; this.flip = null;
      this.events.push({ type: 'boing', x: this.x, y: this.y, v: Math.abs(vn) });
      this.setPhase('flight'); this.place();
    }

    touchDown(hit, at) {
      if (this.float && this.float.on) this.pop();
      if (this.card === 'rubber' && !this.bounced) { this.bounce(hit); return; }
      this.cushion();
      const lean = wrap(this.theta), ok = this.braced === this.t, foot = at === FOOT_L || at === FOOT_R || ok && Math.abs(lean) < 0.6;
      this.landing = { lean, part: PART[at] };
      if (!hit.block) this.snag = true; // задел препятствие
      if (foot && hit.block && hit.ny > 0.95 && Math.abs(lean) < 0.6 && (ok || this.tuck < 0.55) && Math.abs(this.omega) < (ok ? 9 : 6)) {
        // Приземление на обе ноги: каждая берёт свою долю.
        this.strike(FOOT_L, hit, -this.vy); this.strike(FOOT_R, hit, -this.vy);
        const worst = Math.max(this.level_('legL'), this.level_('legR'));
        if (worst < 2) {
          this.feet = { x: (this.pts[FOOT_L].x + this.pts[FOOT_R].x) / 2 - this.x, y: hit.block.top, block: hit.block };
          this.theta = lean;
          this.setPhase('stand');
          return;
        }
      }
      this.setPhase('ragdoll');
    }

    level_(part) { return this.injuries[part] ? this.injuries[part].level : 0; }

    // Удачное приземление: присел, проехал по траве, выпрямился.
    stepStand() {
      const H = STAND_H + this.feet.y;
      this.vy += (-62 * (this.y - H) - 15 * this.vy) * DT;
      this.y = Math.max(this.y + this.vy * DT, this.feet.y + 0.5);
      const slow = (this.feet.block.surface === 'ice' ? 1.7 : 9) * DT; // по льду долго несёт
      this.vx = Math.abs(this.vx) < slow ? 0 : this.vx - Math.sign(this.vx) * slow;
      this.x += this.vx * DT;
      this.mark(false);
      const k = Math.exp(-5 * DT);
      this.theta *= k; this.feet.x *= k; this.omega = 0;
      this.blend(this.phaseT < 0.35 ? POSES.open : POSES.stand, 7);
      this.place();
      const fx = this.x + this.feet.x;
      this.reach(PELVIS, KNEE_L, FOOT_L, fx - 0.12, this.feet.y + RADIUS[FOOT_L]);
      this.reach(PELVIS, KNEE_R, FOOT_R, fx + 0.14, this.feet.y + RADIUS[FOOT_R]);
      const b = this.feet.block;
      if (fx < b.x0 || fx > b.x1) this.setPhase('ragdoll');
      else if (this.phaseT > 1.3 && this.vx === 0) this.setPhase('done');
    }

    reach(a, k, f, x, y) {
      const p = this.pts, dx = x - p[a].x, dy = y - p[a].y;
      const full = LEN.leg * 2 - 0.004, d0 = Math.hypot(dx, dy), d = Math.min(d0, full);
      const ux = dx / d0, uy = dy / d0, h = Math.sqrt(LEN.leg ** 2 - d * d / 4);
      p[f].x = p[a].x + ux * d; p[f].y = p[a].y + uy * d;
      p[k].x = p[a].x + ux * d / 2 - uy * h; p[k].y = p[a].y + uy * d / 2 + ux * h;
    }

    com() {
      let x = 0, y = 0;
      for (let i = 0; i < N; i++) { x += this.pts[i].x * MASS[i]; y += this.pts[i].y * MASS[i]; }
      return { x: x / TOTAL, y: y / TOTAL };
    }

    /** Удар точкой i со скоростью v вдоль нормали. */
    strike(i, hit, v, path) {
      const part = PART[i], spec = PARTS[part];
      if (v < 0.8 || this.cool[part] > this.t) return;
      const p = this.pts[i], c = this.com();
      const dx = c.x - p.x, dy = c.y - p.y, dist = Math.hypot(dx, dy) || 1;
      const over = Math.max(0, (dx * hit.nx + dy * hit.ny) / dist); // тело стоит прямо за ударом?
      const own = spec === PARTS.head ? 5 : MASS[i];
      const m = own + spec.couple * (TOTAL - own) * over * over;
      let flex = 0; const bent = this.t - this.braced < BRACE.last ? 0 : this.tuck; // при точном тапе ноги и руки пружинят
      if (i === FOOT_L || i === FOOT_R) flex = FLEX.leg * (1 - bent) * over ** 4;
      if (i === HAND_L || i === HAND_R) flex = FLEX.arm * (1 - bent) * over;
      if (this.level_(part) >= 2) flex = 0; // сломанная конечность не держит
      const soft = (path || SURFACE[hit.material].d) + this.pad(part, 0);
      this.hurt(part, i, hit, m, v, soft + spec.tissue + flex);
      if (part === 'head') this.hurt('neck', i, hit, PARTS.neck.couple * (TOTAL - own) * (0.5 + 0.5 * over * over), v, soft + spec.tissue + PARTS.neck.tissue + this.pad('neck', 0));
    }

    /** Мягкий слой защиты на этой части тела, м. С kg отмечает, что защита сработала или лопнула. */
    pad(part, kg) {
      let d = 0;
      for (const k in PADS) if (this.gear.has(k) && PADS[k].parts.includes(part)) {
        d += PADS[k].d;
        if (kg > 20) this.used.add(k);
        if (kg > PARTS[part].limits[1]) this.broken.add(k);
      }
      return d;
    }

    /** Записывает удар по части тела: масса m, скорость v, путь торможения d. */
    hurt(part, i, hit, m, v, d) {
      const p = this.pts[i], spec = PARTS[part];
      if (this.t - this.braced < BRACE.last) d *= BRACE.soft;
      const force = impactForce(m, v, d), kg = toKg(force), bone = (this.cast[part] ? 0.7 : 1) * (this.card === 'glass' ? CARDS.glass.bone : 1); // кость в гипсе слабее
      let level = 0;
      for (const lim of spec.limits) if (kg >= lim * bone) level++;
      if (this.shield || this.card === 'rubber' && !this.bounced) level = Math.min(level, 1);
      this.cool[part] = this.t + 0.12;
      this.pad(part, kg);
      const old = this.injuries[part];
      const segment = i === ELB_L || i === ELB_R || i === KNEE_L || i === KNEE_R ? 'upper' : 'lower';
      const worse = level > (old ? old.level : 0);
      const rec = { type: 'impact', part, point: i, level, worse, kg, force, m, v, d, t: this.t,
        x: p.x - hit.nx * RADIUS[i], y: p.y - hit.ny * RADIUS[i], nx: hit.nx, ny: hit.ny, material: hit.material };
      this.impacts.push(rec); this.events.push(rec);
      if (level > 0 && (!old || kg > old.kg)) {
        this.injuries[part] = { level, kg, segment: old && old.level >= 2 ? old.segment : segment, material: hit.material };
      }
    }

    // Тряпичная кукла: точки со связями, положения правим, скорости выводим.
    stepRagdoll() {
      const p = this.pts, blocks = this.level.blocks, prev = [], incoming = [];
      this.tuck *= Math.exp(-3 * DT);
      // пока кувыркается в воздухе, ветер сносит и его
      const rx = this.wind - this.vx, blow = this.level.wind && this.loose && !this.inside ? 0.5 * AIR * 0.5 * Math.abs(rx) * rx / TOTAL : 0;
      for (let i = 0; i < N; i++) {
        const q = p[i];
        q.vy -= this.g * DT; q.vx += blow * DT;
        for (const s of this.soft) {
          if (q.x < s.x0 || q.x > s.x1 || q.y > s.top) continue;
          const water = s.kind === 'water', k = Math.exp(-(water ? 3.2 : 11) * DT);
          this.inside = s;
          if (!water) this.used.add('hay');
          q.vy += (water ? 1.12 : 0.55) * this.g * DT;
          q.vx *= k; q.vy *= k;
        }
        prev.push({ x: q.x, y: q.y });
        incoming.push({ vx: q.vx, vy: q.vy });
        q.x += q.vx * DT; q.y += q.vy * DT;
      }
      const contact = new Array(N).fill(null);
      for (let i = 0; i < N; i++) {
        const h = this.touch(p[i].x, p[i].y, RADIUS[i]);
        if (!h) continue;
        contact[i] = h;
        this.strike(i, h, -((p[i].vx - (h.vx || 0)) * h.nx + (p[i].vy - (h.vy || 0)) * h.ny));
      }
      for (let it = 0; it < 10; it++) {
        for (const [a, b, len] of BONES) this.link(a, b, len, 0);
        for (const [a, b, len] of SPREAD) this.link(a, b, len, 1);
        for (const [a, j, b, dir, part] of JOINTS) if (this.level_(part) < 2) this.hinge(a, j, b, dir);
        for (let i = 0; i < N; i++) {
          const h = this.touch(p[i].x, p[i].y, RADIUS[i]);
          if (h) { p[i].x += h.nx * h.depth; p[i].y += h.ny * h.depth; contact[i] = h; }
        }
        for (const [a, b] of BONES) { this.edge(a, b, blocks); if (this.caps.length) this.fence(a, b); }
      }
      let top = 0;
      const c = { vx: 0, vy: 0 };
      for (let i = 0; i < N; i++) {
        const q = p[i], h = contact[i];
        q.vx = (q.x - prev[i].x) / DT; q.vy = (q.y - prev[i].y) / DT;
        if (h) {
          const s = SURFACE[h.material], hx = h.vx || 0, hy = h.vy || 0; // препятствие само движется
          q.vx -= hx; q.vy -= hy;
          const vin = Math.min(0, (incoming[i].vx - hx) * h.nx + (incoming[i].vy - hy) * h.ny);
          let vn = q.vx * h.nx + q.vy * h.ny;
          let tx = q.vx - vn * h.nx, ty = q.vy - vn * h.ny;
          vn = clamp(vn, -1, vin < -0.8 ? -vin * s.bounce : 0.02);
          const vt = Math.hypot(tx, ty), grip = s.mu * (vn - vin + G * DT);
          const f = vt > grip ? 1 - grip / vt : 0;
          q.vx = vn * h.nx + tx * f + hx; q.vy = vn * h.ny + ty * f + hy;
        }
        c.vx += q.vx * MASS[i] / TOTAL; c.vy += q.vy * MASS[i] / TOTAL;
      }
      const damp = Math.exp(-2.2 * DT);
      for (const q of p) {
        q.vx = c.vx + (q.vx - c.vx) * damp; q.vy = c.vy + (q.vy - c.vy) * damp;
        const s = Math.hypot(q.vx, q.vy);
        if (s > 45) { q.vx *= 45 / s; q.vy *= 45 / s; }
        top = Math.max(top, s);
      }
      this.loose = !contact.some(Boolean);
      this.brace(contact);
      const m = this.com();
      this.x = m.x; this.y = m.y; this.vx = c.vx; this.vy = c.vy;
      this.mark(false);
      this.calm = top < 0.35 ? this.calm + DT : 0;
      if (this.calm > 0.35 || (this.inside && this.phaseT > 2.6) || this.phaseT > 7 || this.y < -60) this.setPhase('done');
    }

    // Пока человечек в сознании, целые ноги и руки в упоре гасят падение.
    brace(contact) {
      if (this.level_('head') >= 2) return;
      for (const [root, tip, part, rate] of [[PELVIS, FOOT_L, 'legL', 9], [PELVIS, FOOT_R, 'legR', 9],
        [CHEST, HAND_L, 'armL', 5], [CHEST, HAND_R, 'armR', 5]]) {
        if (!contact[tip] || this.level_(part) >= 2) continue;
        const a = this.pts[root], b = this.pts[tip];
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1;
        const v = (a.vx * dx + a.vy * dy) / d;
        if (v >= 0) continue;
        const k = v * (1 - Math.exp(-rate * DT)) / d;
        a.vx -= dx * k; a.vy -= dy * k;
      }
    }

    link(a, b, len, minOnly) {
      const p = this.pts[a], q = this.pts[b], dx = q.x - p.x, dy = q.y - p.y;
      const d = Math.hypot(dx, dy) || 1e-6;
      if (minOnly && d >= len) return;
      const wa = 1 / MASS[a], wb = 1 / MASS[b], k = (d - len) / d / (wa + wb) * (minOnly ? 0.5 : 1);
      p.x += dx * k * wa; p.y += dy * k * wa; q.x -= dx * k * wb; q.y -= dy * k * wb;
    }

    // Локоть и колено не выгибаются назад, пока кость цела.
    hinge(a, j, b, dir) {
      const p = this.pts, A = p[a], J = p[j], B = p[b];
      const cross = (J.x - A.x) * (B.y - J.y) - (J.y - A.y) * (B.x - J.x);
      if (cross * dir >= 0) return;
      const mx = (A.x + B.x) / 2 - J.x, my = (A.y + B.y) / 2 - J.y;
      J.x += mx * 0.4; J.y += my * 0.4;
      A.x -= mx * 0.4 * MASS[j] / MASS[a] * 0.5; A.y -= my * 0.4 * MASS[j] / MASS[a] * 0.5;
      B.x -= mx * 0.2; B.y -= my * 0.2;
    }

    // Середина кости не проходит сквозь тонкие препятствия.
    fence(a, b) {
      const p = this.pts[a], q = this.pts[b], h = Hazards.hit(this.caps, this.oldCaps, (p.x + q.x) / 2, (p.y + q.y) / 2, 0.06, DT);
      if (!h) return;
      p.x += h.nx * h.depth; p.y += h.ny * h.depth; q.x += h.nx * h.depth; q.y += h.ny * h.depth;
    }

    // Кость против угла обрыва: углы не должны проходить между точками.
    edge(a, b, blocks) {
      const p = this.pts[a], q = this.pts[b], r = 0.05;
      const dx = q.x - p.x, dy = q.y - p.y, l2 = dx * dx + dy * dy || 1e-6;
      for (const k of blocks) {
        for (const cx of [k.x0, k.x1]) {
          const t = ((cx - p.x) * dx + (k.top - p.y) * dy) / l2;
          if (t <= 0.02 || t >= 0.98) continue;
          const ex = p.x + dx * t - cx, ey = p.y + dy * t - k.top, d = Math.hypot(ex, ey);
          if (d >= r || d === 0) continue;
          const wa = (1 - t) / MASS[a], wb = t / MASS[b], w = (1 - t) * wa + t * wb;
          const s = (r - d) / d / w;
          p.x += ex * s * wa; p.y += ey * s * wa; q.x += ex * s * wb; q.y += ey * s * wb;
        }
      }
    }

    /** Итог попытки для медкарты. */
    result() {
      let trauma = 0, worst = 0;
      for (const k in this.injuries) {
        const j = this.injuries[k];
        trauma += (PARTS[k] || BURN).pain[j.level - 1]; worst = Math.max(worst, j.level);
      }
      const c = this.com(), g = this.level.target;
      // без сознания в воде не выплыть
      const drowned = !!(this.inside && this.inside.kind === 'water') && this.level_('head') >= 2;
      const dead = trauma >= DEATH || drowned || this.burn > BURN.fatal;
      const crossed = c.x > g.x0 && c.x < g.x1 && c.y > g.y - 0.3;
      const grade = dead || !crossed ? 2 : worst <= 1 && trauma <= 8 ? 5 : worst <= 2 && trauma <= 45 ? 4 : 3;
      return { dead, drowned, crossed, trauma, grade, passed: crossed && !dead, stood: !!this.feet && this.phase === 'done', snag: !!this.snag,
        stalled: !!this.stalled, injuries: this.injuries };
    }
  }

  /** Начало траектории: только отрыв от жерди и короткий кусок дуги, без воздуха и ветра. */
  function preview(level, setup, seconds) {
    const s = new Sim(level, setup), rig = s.rig, aim = () => rig && s.asks && (rig.kind === 'horse' ? rig.t > 0.36 : rig.kind === 'cart' ? rig.x > -0.25 : rig.kind === 'bridge' ? s.x > -0.35 : s.phaseT > 0.7);
    while (s.phase === 'run') s.step();
    const arc = [];
    let n = 0;
    while (s.phase !== 'flight') { if (n++ % 6 === 0 && s.phase === 'vault') arc.push({ x: s.x, y: s.y }); s.step({ tuck: aim() }); }
    arc.push({ x: s.x, y: s.y });
    const free = [];
    for (let t = 0; t <= seconds; t += 0.025) {
      free.push({ x: s.x + s.vx * t, y: s.y + s.vy * t - s.g * t * t / 2 });
    }
    return { arc, free, stalled: !!s.stalled };
  }

  /**
   * Ветер порывами: level.wind = { lull, peak, period }, м/с и секунды. Скорость плавно ходит
   * от затишья к порыву и обратно, порывы разной силы, но всегда одинаковые для одного t.
   */
  function gust(level, t) {
    const n = Math.floor(t / level.wind.period), f = t / level.wind.period - n, h = Math.sin(n * 127.1 + 3.7) * 43758.5453;
    return { f, force: 0.75 + 0.25 * (h - Math.floor(h)) };
  }
  function windAt(level, t) {
    const w = level.wind; if (!w) return 0;
    const g = gust(level, t);
    return w.lull + (w.peak - w.lull) * g.force * ((1 - Math.cos(2 * Math.PI * g.f)) / 2) ** 1.5;
  }
  /** Что ветер делает: lull затишье, up усиливается, gust порыв, down слабеет, calm ветра нет. */
  function windTrend(level, t) {
    if (!level.wind) return 'calm';
    const f = gust(level, t).f;
    return f < 0.12 || f > 0.88 ? 'lull' : f < 0.42 ? 'up' : f < 0.58 ? 'gust' : 'down';
  }

  const Physics = { DT, BRACE, G, N, TOTAL, MASS, RADIUS, PART, PARTS, BURN, POSES, POLE, CAT, PLANK, CANOPY, CARDS, JET, BOOTS, HOOK, FLOAT, HAY, PADS, WINGS, hayAfter, SURFACE, STAND_H, Sim, preview, windAt, windTrend,
    impactForce, toKg, posePoints, inertia,
    P: { HEAD, CHEST, PELVIS, ELB_L, HAND_L, ELB_R, HAND_R, KNEE_L, FOOT_L, KNEE_R, FOOT_R } };
  root.Physics = Physics;
  if (typeof module !== 'undefined') module.exports = Physics;
})(typeof globalThis !== 'undefined' ? globalThis : this);
