// Снаряды, снаряжение и уровни. Метры, ось y вверх, человечек стартует у края в точке (0, 0). Названия и подсказки лежат в lang.js.
(function (root) {
  'use strict';

  const LAUNCHERS = {
    pole: { sliders: [
      { key: 'speed', unit: 'ms', min: 3, max: 9.5, step: 0.1, value: 6 },
      { key: 'angle', unit: 'deg', min: 30, max: 90, step: 1, value: 70 }] },
    catapult: { sliders: [
      { key: 'power', unit: 'pct', min: 10, max: 100, step: 1, value: 40 },
      { key: 'angle', unit: 'deg', min: 15, max: 80, step: 1, value: 60 }] },
    plank: { sliders: [
      { key: 'height', unit: 'm', min: 1, max: 7, step: 0.1, value: 2.5 },
      { key: 'arm', unit: 'm', min: 1.2, max: 3.6, step: 0.1, value: 1.4 }] },
    jump: { sliders: [
      { key: 'speed', unit: 'ms', min: 1, max: 8.5, step: 0.1, value: 4 },
      { key: 'push', unit: 'pct', min: 0, max: 100, step: 1, value: 50 }] },
    tree: { sliders: [
      { key: 'pull', unit: 'pct', min: 20, max: 100, step: 1, value: 55 },
      { key: 'angle', unit: 'deg', min: 25, max: 75, step: 1, value: 55 }] },
    cart: { sliders: [
      { key: 'height', unit: 'm', min: 1.5, max: 9, step: 0.1, value: 4 },
      { key: 'ramp', unit: 'deg', min: 0, max: 45, step: 1, value: 20 }] },
    horse: { sliders: [
      { key: 'speed', unit: 'ms', min: 4, max: 12, step: 0.1, value: 7 }] },
    kick: { sliders: [
      { key: 'power', unit: 'pct', min: 10, max: 100, step: 1, value: 40 },
      { key: 'angle', unit: 'deg', min: 20, max: 70, step: 1, value: 45 }] },
    cannon: { sliders: [
      { key: 'power', unit: 'pct', min: 5, max: 100, step: 1, value: 40 },
      { key: 'angle', unit: 'deg', min: 15, max: 75, step: 1, value: 50 }] },
    bridge: { sliders: [
      { key: 'speed', unit: 'ms', min: 3, max: 9, step: 0.1, value: 5 },
      { key: 'push', unit: 'pct', min: 0, max: 100, step: 1, value: 60 }] },
    deer: { sliders: [
      { key: 'tension', unit: 'pct', min: 10, max: 100, step: 1, value: 45 },
      { key: 'angle', unit: 'deg', min: 25, max: 70, step: 1, value: 50 }] },
  };

  // device: включается в полёте отдельной кнопкой, такой предмет можно взять только один.
  // open: сколько очков нужно набрать, чтобы предмет появился. LEAST: сколько очков точно есть у того, кто дошёл до места place.
  const GEAR = {
    pot: { open: 0 },
    knees: { open: 250 },
    elbows: { open: 500 },
    sheet: { open: 750, device: 'canopy' },
    umbrella: { open: 1000, device: 'canopy' },
    collar: { open: 1250 },
    hay: { open: 1500 },
    chute: { open: 1500, device: 'canopy' },
    boots: { open: 1500, device: 'boots' },
    hook: { open: 1250, device: 'hook' },
    wings: { open: 1750, device: 'wings' },
    balloon: { open: 2000, device: 'balloon' },
    wet: { open: 2000 },
    jet: { open: 2250, device: 'jet' },
    suit: { open: 2500 },
  };
  const LEAST = place => 250 * (place - 1);

  // wind: порывы, м/с. Минус дует в лицо, плюс в спину; lull затишье, peak самый сильный порыв, period секунд между затишьями.
  // always: предметы, которые на этом уровне не уходят в ремонт, чтобы он оставался проходимым.
  const FAR = 60;
  const near = (side, kind) => ({ x0: -FAR, x1: 0, top: 0, surface: kind ? 'stone' : 'grass', side: side || 'stone', kind });

  // id не меняется никогда: по нему лежат сохранения, тексты и голос. Номер, который видит игрок, это место уровня в ORDER.
  const LEVELS = [
    { id: 1,
      launchers: ['pole'], gear: [], slots: 0, wind: 0,
      blocks: [near(), { x0: 0, x1: 2.8, top: -9, surface: 'stone' }, { x0: 2.8, x1: FAR, top: 0, surface: 'grass' }],
      target: { x0: 2.8, x1: FAR, y: 0 } },

    { id: 2,
      launchers: ['catapult'], gear: ['pot', 'knees', 'elbows', 'collar', 'hay'], slots: 1, wind: 0,
      blocks: [near(), { x0: 0, x1: 8, top: -7, surface: 'grass' }, { x0: 8, x1: FAR, top: 0, surface: 'grass' }],
      hay: [8.5, 20, 13], target: { x0: 8, x1: FAR, y: 0 } },

    { id: 3,
      launchers: ['plank'], gear: ['pot', 'knees', 'collar', 'hay'], slots: 1, wind: 0,
      blocks: [near(), { x0: 0, x1: 3.2, top: -8, surface: 'stone' }, { x0: 3.2, x1: FAR, top: 2.2, surface: 'grass' }],
      hay: [4.5, 11, 8], target: { x0: 3.2, x1: FAR, y: 2.2 } },

    { id: 4,
      launchers: ['catapult', 'pole'], gear: ['pot', 'sheet', 'elbows', 'hay', 'suit', 'balloon'], slots: 1, wind: { lull: -6, peak: -17, period: 6 },
      blocks: [near(), { x0: 0, x1: 6, top: -10, surface: 'stone' }, { x0: 6, x1: FAR, top: 0, surface: 'grass' }],
      hay: [7, 16, 11], target: { x0: 6, x1: FAR, y: 0 } },

    { id: 5, always: ['umbrella'],
      launchers: ['pole', 'catapult', 'jump'], gear: ['pot', 'knees', 'sheet', 'umbrella', 'wings', 'hay'], slots: 1, wind: 0,
      blocks: [near(), { x0: 0, x1: 4, top: -16, surface: 'stone' }, { x0: 4, x1: 8, top: -4, surface: 'grass' }, { x0: 8, x1: FAR, top: -16, surface: 'stone' }],
      hay: [5, 7, 6], target: { x0: 4, x1: 8, y: -4 } },

    { id: 6, always: ['sheet'],
      launchers: ['catapult', 'pole'], gear: ['sheet', 'umbrella', 'pot', 'collar', 'hay', 'wings', 'suit'], slots: 2, wind: { lull: -1, peak: -6, period: 6 },
      blocks: [near(), { x0: 0, x1: 7, top: -26, surface: 'stone' }, { x0: 7, x1: FAR, top: -14, surface: 'grass' }],
      hay: [8.5, 22, 14], target: { x0: 7, x1: FAR, y: -14 } },

    { id: 7, scene: 'balcony', always: ['chute'],
      launchers: ['jump'], gear: ['sheet', 'umbrella', 'chute', 'pot', 'knees', 'hay', 'wings'], slots: 2, wind: { lull: 1, peak: 6, period: 6 }, run: 2.2,
      limits: { speed: { max: 5.5, value: 3 } },
      blocks: [near('stone', 'house'), { x0: 0, x1: 4.6, top: -11, surface: 'grass' }, { x0: 4.6, x1: 4.9, top: -9.4, surface: 'stone', kind: 'fence' }, { x0: 4.9, x1: FAR, top: -11, surface: 'stone', kind: 'street' }],
      hay: [6.3, 11, 9], target: { x0: 4.9, x1: FAR, y: -11 } },

    { id: 8, scene: 'sea',
      launchers: ['jump'], gear: ['pot', 'umbrella', 'collar', 'suit'], slots: 1, wind: { lull: -1, peak: -7, period: 5 },
      blocks: [near(), { x0: 0, x1: 6, top: -15.4, surface: 'stone' }, { x0: 6, x1: FAR, top: -23, surface: 'stone', kind: 'sea' }],
      soft: [{ kind: 'water', x0: 6, x1: FAR, top: -16 }], target: { x0: 6, x1: FAR, y: -23 } },

    { id: 9,
      launchers: ['jump', 'pole'], gear: ['wet', 'pot', 'elbows', 'knees', 'hay'], slots: 1, wind: 0,
      blocks: [near(), { x0: 0, x1: FAR, top: 0, surface: 'grass' }],
      fire: { x0: 1.6, x1: 4.4, top: 1.9 }, hay: [6.2, 11, 8], target: { x0: 4.4, x1: FAR, y: 0 } },

    { id: 10, always: ['jet'],
      launchers: ['jump', 'catapult'], gear: ['jet', 'umbrella', 'wings', 'balloon', 'suit', 'pot', 'hay'], slots: 2, wind: { lull: 1, peak: 7, period: 7 },
      blocks: [near(), { x0: 0, x1: 19, top: -22, surface: 'stone' }, { x0: 19, x1: FAR, top: -3, surface: 'grass' }],
      hay: [20.5, 33, 25], target: { x0: 19, x1: FAR, y: -3 } },

    { id: 11, scene: 'tower', always: ['chute'],
      launchers: ['jump'], gear: ['chute', 'sheet', 'umbrella', 'jet', 'wings', 'suit', 'collar', 'hay'], slots: 2, wind: { lull: 2, peak: 9, period: 7 }, run: 2.2,
      limits: { speed: { max: 5.5, value: 3 } },
      blocks: [near('stone', 'house'), { x0: 0, x1: 12, top: -40, surface: 'stone', kind: 'street' }, { x0: 12, x1: 21, top: -40, surface: 'grass', kind: 'lawn' }, { x0: 21, x1: FAR, top: -40, surface: 'stone', kind: 'street' }],
      hay: [13.5, 19.5, 16.5], target: { x0: 12, x1: 21, y: -40 } },

    { id: 12, scene: 'farm',
      launchers: ['horse', 'kick'], gear: ['pot', 'knees', 'elbows', 'collar', 'hay'], slots: 1, wind: 0,
      blocks: [near(), { x0: 0, x1: 7.5, top: -8, surface: 'stone' }, { x0: 7.5, x1: FAR, top: 0, surface: 'grass' }],
      hay: [8.5, 18, 11], target: { x0: 7.5, x1: FAR, y: 0 } },

    { id: 13, scene: 'forest',
      launchers: ['tree', 'deer'], gear: ['pot', 'sheet', 'umbrella', 'elbows', 'balloon', 'suit', 'hay'], slots: 1, wind: { lull: -1, peak: -8, period: 6 },
      blocks: [near(), { x0: 0, x1: 10, top: -12, surface: 'stone' }, { x0: 10, x1: FAR, top: 1.5, surface: 'grass' }],
      hay: [11.5, 21, 15], target: { x0: 10, x1: FAR, y: 1.5 } },

    { id: 14, scene: 'mine',
      launchers: ['cart'], gear: ['pot', 'knees', 'umbrella', 'jet', 'collar', 'hay'], slots: 1, wind: 0,
      blocks: [near('stone', 'mine'), { x0: 0, x1: 9, top: -20, surface: 'stone' }, { x0: 9, x1: FAR, top: -3, surface: 'grass' }],
      hay: [10.5, 21, 14], target: { x0: 9, x1: FAR, y: -3 } },

    { id: 15, scene: 'lake', always: ['umbrella'], slip: 6.2,
      launchers: ['jump', 'deer'], gear: ['pot', 'knees', 'elbows', 'sheet', 'umbrella', 'wings'], slots: 1, wind: 0,
      blocks: [Object.assign(near(), { surface: 'ice' }), { x0: 0, x1: 4.5, top: -11, surface: 'stone' }, { x0: 4.5, x1: 15, top: -1.2, surface: 'ice' }, { x0: 15, x1: FAR, top: -14, surface: 'stone' }],
      target: { x0: 4.5, x1: 15, y: -1.2 } },

    // hazards: препятствия в воздухе, виды описаны в hazards.js; view: верхний край кадра на подготовке
    { id: 16, scene: 'circus', view: 9.6,
      launchers: ['cannon'], gear: ['pot', 'knees', 'collar', 'sheet', 'wings', 'hay'], slots: 1, wind: 0,
      blocks: [near(), { x0: 0, x1: 12, top: -9, surface: 'stone' }, { x0: 12, x1: FAR, top: 0, surface: 'grass' }],
      hazards: [{ kind: 'hoop', x: 4, y: 4.4, r: 1.15, floor: -9 }, { kind: 'trapeze', x: 8.5, y: 9.4, len: 4.5, swing: 0.9, period: 3.4 }],
      hay: [13.5, 24, 17], target: { x0: 12, x1: FAR, y: 0 } },

    { id: 17, scene: 'cave', always: ['wings'], view: 9.4,
      launchers: ['cannon'], gear: ['wings', 'hook', 'jet', 'pot', 'knees', 'umbrella', 'hay'], slots: 2, wind: 0,
      blocks: [near('stone', 'cave'), { x0: 0, x1: 15, top: -20, surface: 'stone' }, { x0: 15, x1: FAR, top: -2, surface: 'grass' }],
      hazards: [{ kind: 'roof', y: 9 }, { kind: 'fang', x: 4, y0: 9, y1: 5, w: 0.8 }, { kind: 'fang', x: 8, y0: -20, y1: 1.5, w: 1.5 }, { kind: 'fang', x: 12, y0: 9, y1: 4, w: 0.9 }, { kind: 'ring', x: 9.8, y: 7.6, up: 9, cave: true }],
      hay: [16.5, 26, 20], target: { x0: 15, x1: FAR, y: -2 } },

    { id: 18, scene: 'mill', always: ['wings'], view: 10,
      launchers: ['cannon', 'deer'], gear: ['wings', 'pot', 'elbows', 'sheet', 'suit', 'hay'], slots: 2, wind: { lull: 1, peak: 5, period: 6 },
      blocks: [near(), { x0: 0, x1: 7, top: -14, surface: 'stone' }, { x0: 7, x1: 9, top: -2, surface: 'grass' }, { x0: 9, x1: 16, top: -14, surface: 'stone' }, { x0: 16, x1: FAR, top: 1, surface: 'grass' }],
      hazards: [{ kind: 'mill', x: 8, y: 3, len: 3, period: 5, floor: -2 }, { kind: 'balloon', x: 13, y: 7, r: 1.2, bob: 1.6, period: 5.5 }],
      hay: [17.5, 28, 21], target: { x0: 16, x1: FAR, y: 1 } },

    // мост висит над пропастью от -9 до 0, доски сыплются вслед за бегущим; rotten: гнилые доски, быстрый бег их ломает
    { id: 19, scene: 'bridge', rotten: [4, 8],
      launchers: ['bridge'], gear: ['pot', 'knees', 'elbows', 'umbrella', 'balloon', 'hay'], slots: 1, wind: 0,
      blocks: [{ x0: -FAR, x1: -9, top: 0, surface: 'grass', side: 'stone' }, { x0: -9, x1: 3.5, top: -12, surface: 'stone' }, { x0: 3.5, x1: FAR, top: -0.8, surface: 'grass' }],
      hay: [5, 13, 7], target: { x0: 3.5, x1: FAR, y: -0.8 } },

    // extra: ползунки самого уровня. Бочка катится по жёлобу, давит плиту, ворота ненадолго открываются
    { id: 20, scene: 'gate', view: 5.4, extra: [{ key: 'delay', unit: 's', min: 0, max: 2.5, step: 0.05, value: 1.5 }], limits: { angle: { max: 60, value: 35 } },
      launchers: ['catapult'], gear: ['pot', 'knees', 'elbows', 'collar', 'suit'], slots: 1, wind: 0,
      blocks: [near(), { x0: 0, x1: 7, top: -5, surface: 'stone' }, { x0: 7, x1: FAR, top: 0, surface: 'grass' }],
      hazards: [{ kind: 'chute', x0: 1, y0: -1.9, x1: 5.4, y1: -4.3 }, { kind: 'gate', x: 8.2, y: 0, open: 3.9, high: 12 }],
      target: { x0: 8.6, x1: FAR, y: 0 } },

    // за кольцо цепляются крюком и летят на верёвке, как на тарзанке
    { id: 21, scene: 'rings', always: ['hook'], view: 8,
      launchers: ['jump', 'pole'], gear: ['hook', 'pot', 'knees', 'elbows', 'balloon', 'hay'], slots: 2, wind: 0,
      blocks: [near(), { x0: 0, x1: 13, top: -15, surface: 'stone' }, { x0: 13, x1: FAR, top: -1.5, surface: 'grass' }],
      hazards: [{ kind: 'ring', x: 4.6, y: 6, up: 7.6 }, { kind: 'ring', x: 10.4, y: 6, up: 7.6 }],
      hay: [14.5, 22, 17], target: { x0: 13, x1: FAR, y: -1.5 } },

    // железные балки: магнитные ботинки держат и снизу, и сверху
    { id: 22, scene: 'yard', always: ['boots'], view: 6.4,
      launchers: ['jump', 'pole'], gear: ['boots', 'pot', 'knees', 'elbows', 'collar', 'hay'], slots: 2, wind: 0,
      blocks: [near(), { x0: 0, x1: 13, top: -13, surface: 'stone' }, { x0: 13, x1: FAR, top: -1, surface: 'grass' }],
      hazards: [{ kind: 'beam', x0: 2, x1: 5.8, y: 3.7 }, { kind: 'beam', x0: 8, x1: 11.4, y: 0.4 }],
      hay: [14.5, 22, 16], target: { x0: 13, x1: FAR, y: -1 } },

    // вход портала на дне, выход в воздухе: скорость падения становится броском, tilt поворачивает выход
    { id: 23, scene: 'mirror', view: 6.5, extra: [{ key: 'tilt', unit: 'deg', min: 5, max: 85, step: 1, value: 70 }],
      launchers: ['jump'], gear: ['sheet', 'umbrella', 'balloon', 'suit', 'pot', 'knees', 'hay'], slots: 1, wind: 0,
      blocks: [near(), { x0: 0, x1: 17, top: -10, surface: 'stone' }, { x0: 17, x1: FAR, top: 0, surface: 'grass' }],
      hazards: [{ kind: 'portal', x: 4, y: -7, a: 90, r: 1.15, ox: 6, oy: 1.6 }],
      hay: [18, 30, 21], target: { x0: 17, x1: FAR, y: 0 } },
  ];

  // От лёгких к трудным, трудность меряет tools/order.js. Чтобы переставить уровни, меняй только эту строку.
  const ORDER = [1, 3, 21, 22, 9, 5, 12, 7, 8, 15, 13, 6, 14, 11, 16, 4, 10, 2, 18, 17, 23, 19, 20];
  LEVELS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  const placeOf = id => ORDER.indexOf(id) + 1;

  /** Ползунки снаряда с поправками уровня. */
  function slidersFor(level, launcher) {
    return LAUNCHERS[launcher].sliders.concat(level.extra || []).map(s => Object.assign({}, s, (level.limits || {})[s.key]));
  }

  const api = { LEVELS, LAUNCHERS, GEAR, LEAST, placeOf, slidersFor };
  root.Levels = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
