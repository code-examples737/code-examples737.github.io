// Игра: состояния, камера, ввод, медкарта.
(function (root) {
  'use strict';
  const { Sketch, word, svgWord, svgFrame, rng, BOIL } = root.Pencil;
  const PH = root.Physics, P = PH.P, Art = root.Art, Sound = root.Sound, { LEVELS, LAUNCHERS, GEAR, placeOf, slidersFor } = root.Levels, Lang = root.Lang, Fate = root.Fate, Aim = root.Aim, Coach = root.Coach, Hazards = root.Hazards, Workshop = root.Workshop;
  let t = Lang.t;
  const $ = id => document.getElementById(id);
  const canvas = $('stage'), ctx = canvas.getContext('2d');
  const calmMedia = matchMedia('(prefers-reduced-motion: reduce)');
  const calm = () => calmMedia.matches;

  root.Pencil.grain = root.Pencil.grainTile();
  document.body.style.backgroundImage = `url(${root.Pencil.paperTile().toDataURL()})`;

  // ---- Сохранение
  const KEY = 'cliff-leap-v1';
  let save = { best: {}, casts: {}, kit: {}, score: {}, repair: {}, level: 1, muted: false, music: true, voice: true, lang: '', ads: null, fate: null, lastCard: '', dragged: false, maps: [], mapN: 0 };
  try { save = Object.assign(save, JSON.parse((globalThis.GameStorage || localStorage).getItem(KEY)) || {}); } catch (e) { /* без сохранения тоже играем */ }
  if (save.carry && Object.keys(save.carry).length) save.casts[2] = save.carry; // переломы из первой версии игры
  delete save.carry; delete save.setup;
  save.maps = (Array.isArray(save.maps) ? save.maps : []).filter(m => m && /^m\d+$/.test(m.id)).map(m => Object.assign(Workshop.clean(m), { id: m.id }, m.best ? { best: m.best } : {}));
  const store = () => { try { (globalThis.GameStorage || localStorage).setItem(KEY, JSON.stringify(save)); } catch (e) { /* хранилище закрыто */ } };

  // ---- Надписи и рамки
  let seed = 3;
  const setWord = (el, text) => {
    el.setAttribute('aria-label', text);
    const old = el.querySelector('.word'); if (old) old.remove();
    el.insertAdjacentHTML('beforeend', svgWord(text));
  };
  document.querySelectorAll('.btn, .sheet, #prep, #hold, #fate, #tapHelp, #film, #edit').forEach(el => el.insertAdjacentHTML('afterbegin', svgFrame(seed += 11)));
  const holdText = document.createElement('span'); $('hold').append(holdText);

  // ---- Язык: по умолчанию английский, выбор игрока сохраняется
  function setLang(code) {
    Lang.set(code); t = Lang.t; windKey = '';
    document.documentElement.lang = Lang.code; document.title = t.title;
    document.querySelectorAll('[data-word]').forEach(el => { if (el.dataset.word) setWord(el, t[el.dataset.word]); });
    document.querySelectorAll('[data-text]').forEach(el => { el.textContent = t[el.dataset.text]; });
    document.querySelectorAll('[data-aria]').forEach(el => el.setAttribute('aria-label', t[el.dataset.aria]));
    for (const b of $('langs').children) b.setAttribute('aria-pressed', String(b.dataset.lang === Lang.code));
  }
  for (const code of Lang.codes) {
    const b = document.createElement('button');
    b.type = 'button'; b.lang = code; b.dataset.lang = code; b.textContent = Lang.TEXT[code].language;
    b.addEventListener('click', () => { Sound.sfx('ui'); setLang(code); save.lang = code; store(); paintSound(); titleTexts(); });
    $('langs').append(b);
  }

  // ---- Реклама: правило в ads.js, ролик показывает платформа, если она подключена
  const ads = root.Ads.create({ load: () => save.ads, save: s => { save.ads = s; store(); } }, () => Date.now());
  function paintShop() {
    $('noAds').hidden = !ads.canBuy(); $('noAds').setAttribute('aria-label', `${t.noAds} ${ads.price()}`); $('noAdsPrice').textContent = ads.price();
    $('restore').hidden = !ads.canRestore(); $('adPrivacy').hidden = !ads.canAskPrivacy(); $('policy').hidden = !ads.policy(); if (ads.policy()) $('policy').href = ads.policy();
    $('shop').hidden = $('noAds').hidden && $('restore').hidden && $('adPrivacy').hidden && $('policy').hidden;
  }
  const shopSay = result => { $('shopNote').textContent = t.shop[result] || ''; paintShop(); };

  // ---- Очки: за оценку и за каждый инструмент, с которым уровень пройден впервые
  const BASE = { 3: 100, 4: 200, 5: 300 }, NEW_TOOL = 150, REPAIR = 2;
  const RANKS = [0, 800, 2200, 4500, 9000, 17000];
  const scoreOf = id => save.score[id] || (save.best[id] ? { base: BASE[save.best[id]] || 0, tools: [] } : { base: 0, tools: [] });
  const total = () => LEVELS.reduce((n, l) => { const q = scoreOf(l.id); return n + q.base + q.tools.length * NEW_TOOL + (q.fate || 0); }, 0);
  const rank = () => t.ranks[RANKS.filter(r => r <= total()).length - 1];
  const toolName = k => t.tools[k][0];
  const locked = k => GEAR[k] && !level.custom && !(level.always || []).includes(k) && GEAR[k].open > total() ? GEAR[k].open : 0;
  const inRepair = k => !level.custom && !(level.always || []).includes(k) && save.repair[k] > 0 ? save.repair[k] : 0;

  // ---- Состояние
  const saved = () => LEVELS.find(l => l.id === save.level) || LEVELS[0];
  let level = saved(), stale = false; // stale: в редакторе поменяли землю, скалы пора перерисовать
  let kit = null, device = false, look = 0, bagTip = '';
  let state = '', time = 0, stateT = 0, boil = 0;
  let sim = null, prevPts = null, acc = 0, tuck = false, down = false, tapFrom = null, tapTill = 0, tapGap = false, slowT = 0, ending = { t: 0 }, last = null, preview = null, stepSide = 0, windT = 0, drift = 0, windKey = '', hayLeft = 1, base = null;
  const FOCUS = { time: 1.8, rate: 0.3 }; // замедление: сколько секунд длится и во сколько раз медленнее, один раз за прыжок
  let focus = 0, focused = false, tape = null, coach = null, gateWas = 0;
  let film = null, prior = null; // повтор и след предпоследней попытки
  let pull = null, fateT = 0; // pull: снаряд, который сейчас тянут пальцем
  let marks = [], stains = [], bits = [], shake = 0;
  let art = null, intro = null;
  let W = 0, H = 0, dpr = 1;
  const cam = { x: 0, y: 0, s: 40, cx: 0, cy: 0 };
  const INTRO = {
    wind: 0, target: { x0: 4.2, x1: 60, y: 0 }, gear: [],
    blocks: [{ x0: -60, x1: 0, top: 0, surface: 'grass' }, { x0: 0, x1: 4.2, top: -9, surface: 'stone' }, { x0: 4.2, x1: 60, top: 0, surface: 'grass' }],
    launch: { x: -2.4, y: 3.0, vx: 5.75, vy: 4, theta: -0.8, omega: -5.5 },
  };

  function show(...ids) {
    for (const id of ['top', 'title', 'prep', 'hold', 'device', 'focus', 'film', 'card', 'finish', 'bag', 'levels', 'mine', 'edit']) $(id).hidden = !ids.includes(id);
    $('fate').hidden = !ids.includes('prep') || !card();
    $('tapHelp').hidden = !ids.includes('prep') || !!save.tapHelp || !$('fate').hidden; // подсказка про тап висит, пока её не закроют
    $('aim').hidden = ids.includes('edit'); setWord($('home'), level.custom && !ids.includes('edit') ? t.edit : t.menu);
  }
  function go(s) { state = s; stateT = 0; }
  const clearMess = () => { marks = []; stains = []; bits = []; shake = 0; slowT = 0; acc = 0; ending = { t: 0 }; prevPts = null; };

  // ---- Карта судьбы: одна попытка, выпадает до прыжка
  const card = () => level && save.fate && save.fate.level === level.id ? save.fate.kind : '';
  function dealCard() {
    if (level.custom) return;
    if (!save.fate || save.fate.level !== level.id) save.fate = Fate.deal(level.id, placeOf(level.id), save.lastCard, Math.random);
    paintCard();
  }
  function paintCard() {
    const k = card(); fateT = 0;
    if (!k) return;
    $('fateName').textContent = t.cards[k][0]; $('fateText').textContent = t.cards[k][1]; $('fateSwap').hidden = !Fate.canSwap(save.fate);
  }
  function swapCard() { save.fate = Fate.swap(save.fate, Math.random); store(); paintCard(); sync(); $('fateSwap').hidden && $('go').focus({ preventScroll: true }); }

  // ---- Заставка
  const DRAW = 3.4, AIM = 0.7, FIRE = 0.22;
  function startIntro(skip) {
    clearMess(); last = null; if (level.custom) level = saved();
    art = { back: Art.backdrop(INTRO), cliffs: Art.terrain(INTRO) };
    sim = new PH.Sim(INTRO, { launch: INTRO.launch });
    intro = { t: 0, titleT: 0, fired: false };
    go('intro'); show(); Voice.stop(); Music.play('sneak');
    snapCamera();
    if (skip || calm()) finishIntro();
  }
  function finishIntro() {
    intro.t = DRAW + AIM + FIRE; intro.fired = true;
    while (sim.phase !== 'done') { sim.step({}); }
    drain(true); marks = []; slowT = 0; shake = 0; acc = 0; prevPts = null; intro.titleT = 9; Sound.wind(0);
    showTitle();
  }
  function showTitle() {
    if (state === 'title') return;
    go('title'); show('title'); titleTexts();
  }
  function titleTexts() {
    const n = total();
    setWord($('play'), n ? t.resume : t.play);
    $('best').textContent = n ? `${rank()}, ${t.points(n)}` : ''; shopSay();
  }

  // ---- Подготовка
  const told = new Set(); // о каких уровнях голос уже говорил
  function open(id) { level = LEVELS.find(l => l.id === id); save.level = id; last = null; store(); startPrep(true); }

  function loadKit() {
    const old = save.kit[level.id] || {};
    kit = { launcher: level.launchers.includes(old.launcher) ? old.launcher : level.launchers[0], gear: (old.gear || []).filter(g => level.gear.includes(g) && !inRepair(g) && !locked(g)).slice(0, level.slots), values: old.values || {}, hay: old.hay || (level.hay && level.hay[2]) };
  }
  function startPrep(fresh) {
    clearMess(); intro = null; tuck = false; device = false; hayLeft = 1;
    art = { back: Art.backdrop(level), cliffs: Art.terrain(level), props: Art.props(level) };
    loadKit(); dealCard();
    setWord($('levelName'), level.custom ? editor.nameOf(mapOf(level.id)) : `${placeOf(level.id)}. ${t.list[level.id - 1][0]}`);
    go('prep'); show('top', 'prep'); buildSliders(); say(); pulseBag();
    const nameEnd = $('levelName').getBoundingClientRect(); if (nameEnd.width) document.documentElement.style.setProperty('--name', Math.max(130, Math.ceil(nameEnd.right) + 8) + 'px'); // значок ветра на низком экране стоит правее названия
    Music.play(Music.themeOf(level)); Voice.stop();
    if (fresh === true && !level.custom && !told.has(level.id)) { told.add(level.id); Voice.say('l' + level.id); }
    look = fresh === true && !calm() && target().far ? 1.9 : 0;
    snapCamera();
  }
  function say(text) {
    const casts = Object.keys(save.casts[level.id] || {}).map(k => t.limbs[k]);
    const lesson = save.tapHelp && !save.tapped && !level.custom; // пока точный тап не удался ни разу, напоминаем про него
    $('tip').textContent = text || (last ? lesson ? t.tapTip : !save.dragged && Aim.can(kit.launcher) ? t.dragTip : t.traceTip : level.custom ? t.maker.free : t.list[level.id - 1][1] + '.' + (casts.length ? ' ' + t.inCast(casts.join(', ')) : lesson ? ' ' + t.tapTip : ''));
  }

  function buildSliders() {
    const box = $('sliders'); box.textContent = '';
    const list = slidersFor(level, kit.launcher).map(d => ({ d, get: () => (kit.values[kit.launcher] || {})[d.key], set: v => { (kit.values[kit.launcher] = kit.values[kit.launcher] || {})[d.key] = v; } }));
    if (kit.gear.includes('hay')) list.push({ d: { key: 'hay', unit: 'm', min: level.hay[0], max: level.hay[1], step: 0.1, value: level.hay[2] }, get: () => kit.hay, set: v => { kit.hay = v; if (state === 'prep') look = 1.6; } });
    for (const { d, get, set } of list) {
      const wrap = document.createElement('div'), label = document.createElement('label'), name = document.createElement('span'), out = document.createElement('output'), el = document.createElement('input');
      name.textContent = t.sliders[d.key] || t.sliders[kit.launcher + '.' + d.key]; label.htmlFor = 's-' + d.key; el.id = 's-' + d.key; el.type = 'range'; el.min = d.min; el.max = d.max; el.step = d.step;
      el.value = get() === undefined ? d.value : get(); set(+el.value);
      const paint = () => { out.textContent = String(+el.value).replace('.', t.point) + t.units[d.unit]; el.setAttribute('aria-valuetext', out.textContent); };
      el.addEventListener('input', () => { set(+el.value); paint(); sync(); });
      paint(); label.append(name, out); wrap.append(label, el); box.append(wrap);
    }
    look = 0; sync();
  }
  const setup = () => Object.assign({ wind0: windT, hayLeft, launcher: kit.launcher, gear: kit.gear, hay: kit.hay, cast: save.casts[level.id] || {}, card: card() }, kit.values[kit.launcher]);
  function sync() {
    save.kit[level.id] = kit; store();
    const s = setup();
    sim = new PH.Sim(level, s);
    preview = PH.preview(level, s, 0.35);
    base = sim.rig ? { x: Math.min(-4.9, sim.x - 1.3), y: Math.max(4.7, sim.y + (sim.rig.kind === 'cart' ? 2.6 : 1.5)), wide: sim.rig.kind === 'cart' || sim.rig.kind === 'bridge' || !!level.hazards } : null;
    $('kit').textContent = [kit.launcher, ...kit.gear].map(toolName).join(', ');
    const fresh = level.custom ? 0 : level.launchers.concat(level.gear).filter(k => !locked(k) && !scoreOf(level.id).tools.includes(k)).length;
    $('bagNew').textContent = fresh ? t.fresh(fresh) : ''; $('bagNew').hidden = !fresh;
  }

  // ---- Инвентарь
  function openBag() { bagTip = ''; show('top', 'bag'); paintBag(); $('bagDone').focus({ preventScroll: true }); }
  /** Первые 3 секунды подготовки кнопка пульсирует, чтобы про инвентарь вспомнили. */
  function pulseBag() { const b = $('bagOpen'); b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); }
  function closeBag() { show('top', 'prep'); buildSliders(); say(); $('bagOpen').focus({ preventScroll: true }); }
  function paintBag(focus) {
    const done = scoreOf(level.id).tools;
    $('bagHint').textContent = bagTip || (level.custom ? t.maker.free : t.bagHint(NEW_TOOL));
    $('gearTitle').textContent = level.slots ? t.gearTitle(level.slots) : t.noGear;
    for (const [id, list, on] of [['launchers', level.launchers, k => kit.launcher === k], ['gear', level.gear, k => kit.gear.includes(k)]]) {
      const box = $(id); box.textContent = '';
      for (const k of list) {
        const b = document.createElement('button'), c = document.createElement('canvas'), n = document.createElement('span'), note = document.createElement('small'), need = locked(k), wait = need || inRepair(k);
        b.type = 'button'; b.className = 'tool'; b.dataset.k = k; b.setAttribute('aria-pressed', String(on(k))); b.setAttribute('aria-disabled', String(!!wait));
        n.textContent = toolName(k);
        note.textContent = level.custom ? '' : need ? t.locked(need) : wait ? t.repairing(wait) : done.includes(k) ? t.tried : `+${NEW_TOOL}`;
        b.append(c, n, note); b.insertAdjacentHTML('afterbegin', svgFrame(k.length * 7 + k.charCodeAt(0))); box.append(b); Art.icon(c, k);
        b.addEventListener('click', () => pick(k));
        if (focus === k) b.focus({ preventScroll: true });
      }
    }
  }
  function pick(k) {
    Sound.sfx('ui');
    if (LAUNCHERS[k]) { kit.launcher = k; bagTip = t.tools[k][1] || ''; }
    else if (locked(k)) bagTip = `${t.tools[k][1]} ${t.lockedTip(locked(k), locked(k) - total())}`;
    else if (inRepair(k)) bagTip = t.brokenTip;
    else {
      bagTip = t.tools[k][1];
      if (kit.gear.includes(k)) kit.gear = kit.gear.filter(g => g !== k);
      else {
        if (GEAR[k].device) kit.gear = kit.gear.filter(g => !GEAR[g].device); // в руках только одно устройство
        kit.gear = kit.gear.concat(k).slice(-level.slots);
      }
    }
    paintBag(k);
  }

  // ---- Выбор уровня
  function openLevels() {
    const box = $('levelList'); box.textContent = '';
    for (const l of LEVELS) {
      const b = document.createElement('button'), n = document.createElement('span'), note = document.createElement('small'), all = l.launchers.concat(l.gear), q = scoreOf(l.id);
      b.type = 'button'; b.className = 'tool row'; n.textContent = `${placeOf(l.id)}. ${t.list[l.id - 1][0]}`;
      note.textContent = save.best[l.id] ? t.levelBest(save.best[l.id], q.tools.filter(k => all.includes(k)).length, all.length) : t.notPassed;
      b.append(n, note); b.insertAdjacentHTML('afterbegin', svgFrame(l.id * 31)); b.addEventListener('click', () => { Sound.sfx('ui'); open(l.id); }); box.append(b);
    }
    $('levelsTotal').textContent = `${rank()}, ${t.points(total())}`;
    show('levels'); $('levelsBack').focus({ preventScroll: true });
  }

  function jump() {
    if (state !== 'prep' || !$('bag').hidden) return;
    sim = new PH.Sim(level, Object.assign(setup(), { luck: Math.random() }));
    if (card()) save.lastCard = card();
    if (!level.custom) save.fate = null; store(); pull = null; // карта сыграна, на следующую попытку новый жребий
    clearMess(); tuck = false; down = false; tapFrom = null; tapTill = 0; tapGap = false; device = false; look = 0; focus = 0; focused = false; tape = new Coach.Tape(); coach = null; gateWas = 0;
    document.activeElement && document.activeElement.blur();
    go('play'); show();
    if (kit.launcher === 'catapult' || kit.launcher === 'tree') Sound.sfx('creak');
    if (kit.launcher === 'cannon') Sound.sfx('fuse');
    const d = kit.gear.find(g => GEAR[g].device); $('deviceText').textContent = d === 'jet' ? t.thrust : d === 'wings' ? t.flap : d === 'hook' ? t.hook : d === 'boots' ? t.stick : d === 'balloon' ? t.inflate : t.deploy;
  }

  // ---- Удары и события физики
  let wordN = 0;
  function impact(e) {
    const k = Math.min(1, e.kg / 900);
    if (e.kg > 45) Sound.sfx('thud', k);
    if (e.kg > 60 && !calm()) for (let i = 0; i < 5 + k * 9; i++) bits.push({ x: e.x, y: e.y + 0.02, vx: (Math.random() - 0.5) * 4 + e.nx, vy: Math.random() * 2.6 * (e.ny > 0.5 ? 1 : 0.3), life: 0.5 + Math.random() * 0.4, dust: true });
    if (!e.worse) return;
    if (e.part === 'head') Sound.sfx('skull');
    if (e.level >= 2) {
      if (e.part !== 'head' || e.level === 3) Sound.sfx('crack'); // сотрясение не перелом
      if (!sim.result().dead) Sound.sfx('ouch');
      if (e.level === 3) {
        Sound.sfx('blood');
        for (let i = 0; i < (calm() ? 6 : 22); i++) bits.push({ x: e.x, y: e.y + 0.1, vx: (Math.random() - 0.5) * 5, vy: 1 + Math.random() * 3.4, life: 3 });
      }
      slowT = calm() ? 0.25 : 0.6;
      shake = calm() ? 0 : 5 + k * 9;
    }
    const set = e.part === 'head' ? t.words.head[e.level - 1] : e.level >= 2 ? t.words.bone[wordN++ % 2] : t.words.soft[wordN++ % 2];
    // одна большая надпись на удар, остальные рядом поменьше
    const big = e.level >= 2;
    if (big) marks = marks.filter(m => m.big);
    else if (marks.some(m => m.big && m.t < 1) || marks.length > 1) return;
    // первая надпись над телом, вторая под ним, дальше остаются самые сильные удары
    let slot = [0, 1].find(i => !marks.some(m => m.slot === i));
    if (slot === undefined) {
      const weak = marks.reduce((a, m) => (m.kg || 0) < (a.kg || 0) ? m : a);
      if ((weak.kg || 0) > e.kg) return;
      slot = weak.slot; marks = marks.filter(m => m !== weak);
    }
    marks.push({ text: set, kg: Math.round(e.kg), x: e.x, y: e.y, t: 0, big, slot, seed: 1 + wordN * 13, angle: (slot % 2 ? 1 : -1) * (0.05 + Math.random() * 0.08) });
  }
  function shout(text, x, y, big) { if (big || !marks.some(m => m.big)) { marks = marks.filter(m => m.slot); marks.push({ text, x, y, t: 0, big, slot: 0, seed: 9, angle: -0.07 }); } }
  function drain(silent) {
    for (const e of sim.events) {
      if (silent) { if (e.type === 'impact' && e.level === 3) stains.push({ x: e.x, y: e.y, r: 0.2, seed: stains.length + 2 }); continue; }
      if (e.type === 'impact') impact(e);
      else if (e.type === 'canopy') Sound.sfx('flap');
      else if (e.type === 'neigh') { Sound.sfx('neigh'); shout(t.words.neigh, sim.x, sim.y + 0.6, false); }
      else if (e.type === 'snap') { Sound.sfx('timber'); shout(t.words.bone[1], e.x, e.y, !e.jump); shake = calm() || e.jump ? 0 : 8; }
      else if (e.type === 'crash') Sound.sfx('thud', 0.8);
      else if (e.type === 'cannon') {
        Sound.sfx('boom'); shout(t.words.boom, e.x, e.y + 0.4, false); shake = calm() ? 0 : 10;
        if (!calm()) for (let i = 0; i < 26; i++) bits.push({ x: e.x, y: e.y, vx: 1 + Math.random() * 5, vy: Math.random() * 5, life: 0.3 + Math.random() * 0.5, dust: true });
      }
      else if (e.type === 'grab') { Sound.sfx('grab'); shout(t.words.grab, e.x, e.y + 0.3, false); }
      else if (e.type === 'hook') { Sound.sfx('hook'); shout(t.words.grab, sim.x, sim.y + 0.8, false); }
      else if (e.type === 'clang') { Sound.sfx('clang'); shout(t.words.clang, e.x, e.y, false); }
      else if (e.type === 'clink') Sound.sfx('clink');
      else if (e.type === 'warp') { Sound.sfx('warp'); prevPts = null; if (state === 'play' || state === 'replay') { const c = target(); cam.x = c.x; cam.y = c.y; } }
      else if (e.type === 'puff') Sound.sfx('puff');
      else if (e.type === 'pop') { Sound.sfx('pop'); shout(t.words.pop, e.x, e.y, false); }
      else if (e.type === 'plank') Sound.sfx('plank');
      else if (e.type === 'letgo') Sound.sfx('twist', true);
      else if (e.type === 'twang') Sound.sfx('twang');
      else if (e.type === 'slip') { Sound.sfx('slip'); shout(t.words.slip, e.x, e.y + 0.6, false); }
      else if (e.type === 'sneeze') { Sound.sfx('sneeze'); shout(t.words.sneeze, e.x, e.y + 0.6, false); }
      else if (e.type === 'brace') { if (state === 'play' && !save.tapped) { save.tapped = true; store(); } Sound.sfx('grab'); shout(t.words.brace, e.x, e.y + 1, false); }
      else if (e.type === 'boing') { Sound.sfx('boing', Math.min(1, e.v / 14)); shout(t.words.boing, e.x, e.y, true); shake = calm() ? 0 : 4; }
      else if (e.type === 'flap') Sound.sfx('flap');
      else if (e.type === 'tear') { Sound.sfx('tear'); shout(t.words.tear, sim.x, sim.y + 1, false); }
      else if (e.type === 'jet') Sound.loop('jet', e.on ? 0.5 : 0);
      else if (e.type === 'boom') { Sound.loop('jet', 0); Sound.sfx('boom'); shout(t.words.boom, sim.x, sim.y, true); shake = calm() ? 0 : 14; }
      else if (e.type === 'burn') { Sound.sfx('burn'); shout(t.words.burn, e.x, e.y, false); }
      else if (e.type === 'splash') {
        Sound.sfx(e.kind === 'hay' ? 'rustle' : 'splash', Math.min(1, e.v / 16)); shout(e.kind === 'hay' ? t.words.hay : t.words.splash, e.x, e.y, false);
        for (let i = 0; i < (calm() ? 6 : 34); i++) bits.push({ x: e.x + (Math.random() - 0.5), y: e.y + 0.05, vx: (Math.random() - 0.5) * 5, vy: 1 + Math.random() * e.v * 0.45, life: 1.4, dust: true });
      }
      else if (e.phase === 'vault') Sound.sfx('plant');
      else if (e.phase === 'flight' && !sim.held) Sound.sfx((sim.launcher === 'catapult' || sim.launcher === 'plank' || sim.rig) ? 'fling' : 'jump');
      else if (e.phase === 'stand') Sound.sfx('thud', 0.15);
    }
    sim.events.length = 0;
  }

  // ---- Медкарта
  /** Считает итог и сохраняет его, возвращает функцию, которая показывает медкарту. */
  function settle() {
    const r = sim.result();
    prior = last; last = { level: level.id, trace: sim.trace, pts: sim.pts.map(p => ({ x: p.x, y: p.y })) };
    if (!level.custom) for (const k in save.repair) if (--save.repair[k] <= 0) delete save.repair[k];
    const broken = [...sim.broken].filter(k => !level.custom && !(level.always || []).includes(k));
    for (const k of broken) save.repair[k] = REPAIR;
    const gain = [], before = total();
    if (r.passed && level.custom) { const m = mapOf(level.id); m.best = Math.max(m.best || 0, r.grade); }
    else if (r.passed) {
      const q = scoreOf(level.id), base = Math.max(q.base, BASE[r.grade]), fresh = [...sim.used].filter(k => !q.tools.includes(k));
      const luck = Fate.bonus(sim.card, BASE[r.grade]), fate = Math.max(q.fate || 0, luck);
      if (base > q.base) gain.push(t.forGrade(base - q.base));
      if (fate > (q.fate || 0)) gain.push(t.forCard(t.cards[sim.card][0], fate - (q.fate || 0)));
      if (fresh.length) gain.push(t.forTools(fresh.length, fresh.map(toolName).join(', ').toLowerCase(), fresh.length * NEW_TOOL));
      save.score[level.id] = { base, tools: q.tools.concat(fresh), fate };
      save.best[level.id] = Math.max(save.best[level.id] || 0, r.grade);
      const after = LEVELS[placeOf(level.id)], cast = {};
      for (const k in r.injuries) if (r.injuries[k].level >= 2 && /^(arm|leg)/.test(k)) cast[k] = true;
      if (after) save.casts[after.id] = cast;
    }
    store();
    const now = total(), opened = Object.keys(GEAR).filter(k => GEAR[k].open > before && GEAR[k].open <= now);
    $('points').textContent = now > before ? t.gained(now - before, gain.join(', ')) : r.passed && !level.custom ? t.noGain : '';
    $('opened').textContent = opened.length ? t.opened(opened.map(toolName).join(', ').toLowerCase()) : '';
    $('repair').textContent = broken.length ? t.toRepair(REPAIR, broken.map(toolName).join(', ').toLowerCase()) : '';
    let v; const w = t.verdict;
    const wet = sim.inside && sim.inside.kind === 'water';
    if (r.drowned) v = w.drowned;
    else if (r.dead) v = r.crossed ? w.deadThere : w.dead;
    else if (!r.crossed) v = r.stalled ? w.stalled : sim.y < -1 ? w.wrong : level.fire ? w.fire : w.stayed;
    else if (r.grade === 5) v = r.trauma ? (wet ? w.wetBruised : w.bruised) : wet ? w.wetClean : w.clean;
    else v = r.grade === 4 ? w.four : w.three;
    if (r.snag) v += ' ' + t.snag;
    const cause = Coach.why(level, sim), say = t.why, tried = coach && coach.found;
    let hint = cause ? say[cause.kind] : ''; if (typeof hint === 'function') hint = hint(cause.m.toFixed(1).replace('.', t.point));
    if (cause && tried) hint += ' ' + (t.sliders[tried.key] || t.sliders[kit.launcher + '.' + tried.key] ? say.tryIt[tried.kind](t.sliders[tried.key] || t.sliders[kit.launcher + '.' + tried.key]) : say.tryIt[tried.kind]());
    $('verdict').textContent = v; $('hint').textContent = hint;
    setWord($('grade'), String(r.grade));
    const list = $('list'); list.textContent = '';
    const hurt = [...Object.keys(PH.PARTS), 'burn'].filter(k => r.injuries[k]).sort((a, b) => r.injuries[b].level - r.injuries[a].level);
    for (const k of hurt) {
      const j = r.injuries[k], li = document.createElement('li'), s = document.createElement('small'), b = document.createElement('span');
      b.className = 'hurt'; b.textContent = (t.injuries[k] || t.injuries.limb)[j.level - 1];
      s.textContent = k === 'burn' ? t.inFire(j.burn.toFixed(2).replace('.', t.point)) : (j.material === 'hoof' ? t.hitBy : t.hitOn)(Math.round(j.kg), t.surfaces[j.material]);
      li.append(t.parts[k] + ': ', b, s); list.append(li);
    }
    if (!hurt.length) { const li = document.createElement('li'); li.textContent = t.intact; list.append(li); }
    $('next').disabled = !r.passed && !level.custom; setWord($('next'), level.custom ? t.edit : t.next);
    $('live').textContent = `${v} ${hint} ${t.gradeSay(r.grade)} ${$('points').textContent} ${$('opened').textContent} ${$('repair').textContent}`;
    const quip = r.snag ? 'snag' : r.dead ? 'dead' : !r.crossed ? 'fell' : r.trauma ? 'hurt' : 'clean';
    return () => {
    setTimeout(() => { if (state === 'card') Voice.any(quip); }, 650);
    go('card'); show('top', 'card');
    Art.chart($('chart'), r.injuries, r.dead, save.casts[level.id]);
    Sound.sfx(r.passed ? 'good' : 'bad'); if (now > before) setTimeout(() => Sound.sfx('coin'), 500); Sound.loop('jet', 0);
    (r.passed && !level.custom ? $('next') : $('again')).focus({ preventScroll: true });
    };
  }
  /** Медкарта, а перед ней, если пора, ролик: только после победы и никогда по нажатию. */
  function finishRun() {
    const open = ending.open;
    ending.busy = true;
    if (!ending.ad) { open(); return; }
    hush(true); Sound.wind(0);
    ads.show().then(() => { hush(save.muted); Sound.wake(); paintShop(); open(); });
  }
  function next() {
    if (level.custom) { editor.open(mapOf(level.id)); return; }
    const n = LEVELS[placeOf(level.id)];
    if (n) { open(n.id); return; }
    const left = LEVELS.reduce((c, l) => c + l.launchers.concat(l.gear).filter(k => !scoreOf(l.id).tools.includes(k)).length, 0);
    $('finishText').textContent = t.finish(rank().toLowerCase(), t.points(total())) + ' ' + (left ? t.toolsLeft(left) : t.allTried);
    go('finish'); show('finish'); Voice.say('finish'); $('finishLevels').focus({ preventScroll: true });
  }

  // ---- Ветер: часы идут и на подготовке, поэтому можно дождаться затишья
  const windNow = () => PH.windAt(level, windT);
  function blowWind(dt) {
    const on = !intro && (state === 'prep' || state === 'play' || state === 'edit' && !$('edit').hidden) && $('bag').hidden && $('levels').hidden;
    $('wind').hidden = !on;
    if (intro || !level) return;
    if (state === 'play' || state === 'replay') windT = sim.setup.wind0 + sim.t; else windT += dt;
    if (state === 'prep' && sim.hay && level.wind) { hayLeft = PH.hayAfter(hayLeft, PH.windAt(level, windT), dt); sim.hay.left = hayLeft; sim.shapeHay(); }
    const w = windNow(); drift += w * 0.8 * dt;
    if (!on) return;
    if (state === 'prep') Sound.wind(document.hidden ? 0 : Math.abs(w) * 0.5);
    const trend = PH.windTrend(level, windT), n = Math.round(Math.abs(w)), key = trend + n;
    if (key === windKey) return;
    windKey = key;
    const el = $('wind'); el.className = trend;
    $('windArrow').innerHTML = arrow(w);
    $('windText').textContent = level.wind ? (w < 0 ? t.head : t.tail)(n) : t.still;
    $('windHint').textContent = t.trend[trend];
  }
  /** Стрелка: куда дует, длина и число хвостов растут с силой. */
  function arrow(w) {
    const v = Math.abs(w), len = 12 + Math.min(1, v / 16) * 30, x = 24 - len / 2, e = 24 + len / 2;
    if (!level.wind) return '<path d="M10 14q7 -4 14 0t14 0M14 21q5 -3 10 0t10 0"/>';
    let d = `M${x} 16.5Q24 15 ${e} 16M${e - 7} 9.5L${e + 1} 16 ${e - 7.5} 22`;
    if (v > 5) d += `M${x + 2} 10.5L${x + 2 + len * 0.42} 10`;
    if (v > 10) d += `M${x + 1} 22.5L${x + 1 + len * 0.46} 22`;
    return `<path${w < 0 ? ' transform="matrix(-1 0 0 1 48 0)"' : ''} d="${d}"/>`;
  }

  // ---- Время
  function update(dt) {
    blowWind(dt);
    if (state === 'prep' && !$('fate').hidden) { fateT += dt; Fate.draw($('fatePic'), card(), calm() ? 1 : Math.min(1, fateT / 1.1), boil); }
    time += dt; stateT += dt; look = Math.max(0, look - dt);
    Sound.loop('fire', !intro && level.fire && (state === 'prep' || state === 'play') && !document.hidden ? 0.05 : 0);
    boil = calm() ? 0 : Math.floor(time * 7) % BOIL;
    if (state === 'edit' && stale) { stale = false; art = { back: Art.backdrop(level), cliffs: Art.terrain(level), props: Art.props(level) }; }
    if (state === 'intro' || state === 'title') {
      intro.t += dt;
      if (intro.t < DRAW + AIM + FIRE) return;
      if (!intro.fired) { intro.fired = true; Sound.sfx('jump'); }
      run(dt, 0.8);
      if (sim.phase === 'done' || sim.phase === 'ragdoll' && sim.phaseT > 0.9) { intro.titleT += dt; if (intro.titleT > 1.7) showTitle(); }
    } else if (state === 'replay') stepFilm(dt);
    else if (state === 'play') {
      focus = sim.phase === 'flight' || sim.phase === 'swing' ? Math.max(0, focus - dt) : 0;
      $('focus').hidden = focused && !focus || !(sim.phase === 'flight' || sim.phase === 'swing'); $('focus').classList.toggle('on', focus > 0);
      const gate = level.scene === 'gate' ? Hazards.lifted(sim.run) : 0; if (gate > 0 && !gateWas) Sound.sfx('chain'); if (!gate && gateWas) Sound.sfx('slam'); gateWas = gate;
      run(dt, focus > 0 ? FOCUS.rate : sim.phase === 'flight' || sim.phase === 'swing' ? (sim.y > -16 && !(sim.canopy && sim.canopy.on) ? 0.5 : 0.8) : 1);
      const flying = sim.phase === 'flight' || !!sim.rope && sim.phase === 'swing' || sim.phase === 'cling';
      $('hold').hidden = !(flying || sim.phase === 'vault' || sim.asks) || !!(sim.canopy && sim.canopy.on) || !!(sim.float && sim.float.on) || !!sim.rope && sim.phase === 'swing' || sim.phase === 'cling';
      const gadget = sim.canopy || sim.jet || sim.wings || sim.float || sim.rope || sim.boots, idle = !gadget || !flying || (sim.rope || sim.boots ? false : sim.float ? sim.float.on || sim.float.dead : sim.canopy ? sim.canopy.on : sim.wings ? !sim.wings.left : sim.jet.dead || sim.jet.fuel <= 0);
      $('device').hidden = idle; $('hold').classList.toggle('side', !idle);
      if (sim.jet && !idle) $('fuel').style.width = 100 * sim.jet.fuel / PH.JET.fuel + '%', $('fuel').classList.toggle('hot', sim.jet.heat > PH.JET.heat * 0.6);
      if (sim.wings) $('fuel').style.width = 100 * sim.wings.left / PH.WINGS.flaps + '%', $('fuel').classList.toggle('hot', sim.wings.left === 1);
      $('fuelBox').hidden = !sim.jet && !sim.wings;
      if (sim.rope && !idle) { const s = sim.phase === 'swing' ? t.unhook : t.hook; if ($('deviceText').textContent !== s) $('deviceText').textContent = s; }
      if (sim.boots && !idle) { const s = sim.phase === 'cling' ? t.unhook : t.stick; if ($('deviceText').textContent !== s) $('deviceText').textContent = s; }
      if (!$('hold').hidden) { const now = sim.phase === 'flight' && !tuck && sim.t - sim.tapT > PH.BRACE.gap && sim.groundIn() < PH.BRACE.window; const s = sim.asks ? t.act[sim.phase === 'swing' ? 'trapeze' : sim.launcher] : tuck && !tapTill ? t.release : now ? t.tapNow : t.hold; $('hold').classList.toggle('now', now); if (holdText.textContent !== s) holdText.textContent = s; $('hold').classList.toggle('on', tuck); }
      if (sim.phase === 'done') {
        ending.t += dt;
        if (!coach) { coach = { found: null }; if (!sim.result().passed) coach.work = Coach.search(level, sim.setup, tape); }
        if (coach.work) { const until = performance.now() + 9; do { const q = coach.work.next(); if (q.done) { coach.found = q.value; coach.work = null; } } while (coach.work && performance.now() < until); }
        if (ending.t > 0.7 && (!coach.work || ending.t > 2) && !ending.open) { ending.open = settle(); ending.ad = !level.custom && sim.result().passed && ads.win(placeOf(level.id)); }
        if (ending.open && !ending.busy && (!ending.ad || ending.t > ads.config.delaySeconds)) finishRun();
      }
    }
  }
  function run(dt, rate) {
    slowT = Math.max(0, slowT - dt);
    const k = slowT > 0 ? 0.1 + 0.5 * Math.max(0, 1 - slowT / 0.2) : rate, before = sim.phase;
    acc += dt * k;
    while (acc >= PH.DT) {
      acc -= PH.DT;
      if (sim.phase === 'done') { acc = 0; break; }
      prevPts = sim.pts.map(p => ({ x: p.x, y: p.y }));
      if (state === 'replay') ({ tuck, device } = film.press(sim));
      else if (tapTill && (sim.t >= tapTill || sim.phase !== 'flight')) { tapTill = 0; tuck = false; }
      const held = tuck && !tapGap; tapGap = false; // повторный тап: на один шаг отпускаем, чтобы физика увидела новое нажатие
      if (tape && state === 'play') tape.add(sim, { tuck: held, device });
      sim.step({ tuck: held, device });
      if (sim.events.length) { drain(); if (slowT > 0) acc = Math.min(acc, PH.DT); }
    }
    const gait = sim.phase === 'run' ? sim.gait : sim.rig && sim.phase === 'load' ? sim.rig.kind === 'horse' ? sim.rig.gait * 1.5 : sim.rig.kind === 'cart' ? -sim.rig.x * 4 : sim.rig.kind === 'bridge' ? sim.gait : 0 : 0;
    if (gait) { const n = Math.floor(gait / Math.PI); if (n !== stepSide) { stepSide = n; Sound.sfx('step'); } }
    const air = sim.phase === 'flight' || sim.phase === 'swing' || sim.phase === 'ragdoll';
    Sound.wind(air ? Math.hypot(sim.vx - sim.wind, sim.vy) * (slowT > 0 || focus > 0 ? 0.3 : 1) : 0);
    if (air && state === 'play' && !sim.yelled && sim.y < -1.2 && sim.vy < -7 && !level.soft && !sim.result().dead) { sim.yelled = true; Sound.sfx('scream'); }
    if (before !== sim.phase && sim.phase === 'ragdoll') { tuck = false; tapTill = 0; device = false; Sound.loop('jet', 0); }
    const g = dt * k;
    // кровь капает из открытых переломов
    if (!calm() && Math.random() < dt * 14 && sim.phaseT < 5) for (const part in sim.injuries) if (sim.injuries[part].level === 3) {
      const i = part === 'neck' ? P.CHEST : PH.PART.lastIndexOf(part), q = sim.pts[i]; if (!(sim.inside && sim.inside.kind === 'water')) bits.push({ x: q.x, y: q.y, vx: sim.vx * 0.4, vy: 0.4, life: 3 });
    }
    for (const b of bits) {
      b.vy -= PH.G * g; b.x += b.vx * g; b.y += b.vy * g; b.life -= g;
      const lv = intro ? INTRO : level, bl = lv.blocks.find(q => b.x >= q.x0 && b.x <= q.x1), floor = bl ? (bl.kind === 'sea' ? lv.soft[0].top : bl.top) : -99;
      if (b.y < floor && b.y > floor - 0.5) { if (!b.dust && stains.length < 60 && bl && bl.kind !== 'sea') stains.push({ x: b.x, y: floor, r: 0.05 + Math.random() * 0.07, seed: stains.length + 1 }); b.life = 0; }
    }
    bits = bits.filter(b => b.life > 0).slice(-160);
    for (const m of marks) m.t += dt;
    marks = marks.filter(m => m.t < 1.5);
    shake *= Math.exp(-7 * dt);
  }

  // ---- Повтор: та же физика с теми же нажатиями. Назад перематывает, считая попытку заново до нужного места.
  const RATES = [0.5, 0.25, 1];
  function openFilm() {
    if (state !== 'card' || !tape) return;
    film = { sim, stains, end: sim.t, t: 0, play: true, rate: 0, wide: false, want: null };
    Voice.stop(); clearMess(); go('replay'); show('film'); $('filmTime').max = film.end; filmTo(0); paintFilm(); snapCamera(); $('filmPlay').focus({ preventScroll: true });
  }
  function filmTo(at) {
    if (!sim || at < sim.t || !film.press) { sim = new PH.Sim(level, film.sim.setup); film.press = Coach.player(tape); clearMess(); }
    marks = []; bits = []; slowT = 0; acc = 0;
    while (sim.t < at && sim.phase !== 'done') { ({ tuck, device } = film.press(sim)); sim.step({ tuck, device }); if (sim.events.length) drain(true); }
    sim.events.length = 0; prevPts = null; Sound.loop('jet', 0);
  }
  function stepFilm(dt) {
    if (film.want !== null) { filmTo(film.want); film.want = null; Sound.wind(0); return; }
    if (!film.play) { Sound.wind(0); return; }
    run(dt, RATES[film.rate]); $('filmTime').value = sim.t;
    if (sim.phase === 'done') { film.play = false; paintFilm(); Sound.wind(0); Sound.loop('jet', 0); }
  }
  function paintFilm() {
    $('filmPlay').querySelector('svg:not(.frame) path').setAttribute('d', film.play ? 'M6.5 5h3.4l.2 14H6.6zM14 5h3.5v14l-3.4.1z' : 'M7 4.6L19 12 7.2 19.5z');
    $('filmRate').textContent = ['½×', '¼×', '1×'][film.rate]; $('filmView').setAttribute('aria-pressed', String(film.wide));
  }
  const filmClicks = {
    filmPlay() { if (!film.play && sim.phase === 'done') filmTo(0); film.play = !film.play; if (!film.play) Sound.loop('jet', 0); },
    filmRate() { film.rate = (film.rate + 1) % RATES.length; },
    filmView() { film.wide = !film.wide; },
  };
  function seek(v) { film.play = false; film.want = Math.max(0, Math.min(film.end, v)); $('filmTime').value = film.want; paintFilm(); }
  function closeFilm() {
    const f = film; film = null; sim = f.sim; tuck = false; device = false; clearMess(); stains = f.stains;
    Sound.wind(0); Sound.loop('jet', 0); go('card'); show('top', 'card'); $('replay').focus({ preventScroll: true });
  }

  // ---- Свои уровни: песочница без очков, карт судьбы, ремонта и рекламы
  const mapOf = id => save.maps.find(m => m.id === id);
  const editor = root.Editor.create({
    t: () => t, maps: () => save.maps, save: store, show, number: () => ++save.mapN, forget: id => { delete save.kit[id]; }, sfx: k => Sound.sfx(k), word: setWord, frame: (el, n) => el.insertAdjacentHTML('afterbegin', svgFrame(n)),
    levels: openLevels, toScreen: (x, y) => toScreen(x, y), toWorld: (x, y) => [(x - cam.cx) / cam.s + cam.x, (cam.cy - y) / cam.s + cam.y],
    play(m) { level = Workshop.toLevel(m, m.id); startPrep(true); },
    stage(m, fresh, land) {
      level = Workshop.toLevel(m, m.id); windKey = ''; kit = null; base = null; preview = null; look = 0;
      if (fresh) { clearMess(); intro = null; if (last && last.level !== level.id) last = null; go('edit'); Music.play(Music.themeOf(level)); Voice.stop(); Sound.wind(0); art = { back: Art.backdrop(level), cliffs: Art.terrain(level), props: Art.props(level) }; stale = false; }
      else if (land) stale = true;
      sim = new PH.Sim(level, { launcher: 'jump', gear: [], speed: 4, push: 50 });
      if (fresh) requestAnimationFrame(snapCamera);
    },
  });

  // ---- Камера
  function target() {
    let top = 60, bottom = 12, box;
    if (state === 'prep' && !$('fate').hidden && (W <= 560 || H <= 460 && level.hazards)) top = $('fate').getBoundingClientRect().bottom + 4;
    if (intro) { box = { x0: -4.7, x1: 7.4, y0: -2.2, y1: 4.2 }; top = H > 460 ? H * 0.24 : 40; bottom = H > 460 ? 120 : 20; }
    else {
      const g = level.target, x0 = base ? base.x : kit && kit.launcher === 'pole' ? -7.2 : kit && kit.launcher === 'jump' ? -(level.run || 4) - 1.2 : kit && kit.launcher === 'catapult' && W <= 560 ? -6.6 : -4.9; // на телефоне слева нужно место, чтобы оттянуть катапульту
      box = { x0, x1: Math.min(g.x0 + 3.4, g.x1 + 0.6), y0: Math.min(-1.9, g.y - 1.4), y1: Math.max(level.view || 0, base ? base.y : kit && kit.launcher === 'plank' ? 6.2 : 4.7) };
      if (state === 'prep') bottom = $('prep').offsetHeight + 4;
      if (state === 'edit') { // в редакторе виден весь уровень, панель снизу или справа
        const all = editor.map ? editor.map.things.flatMap(q => q.ox === undefined ? [q] : [q, { x: q.ox, y: q.oy }]) : [], side = H <= 460 ? 330 : 0; bottom = side ? 10 : $('edit').offsetHeight + 4;
        const x0 = -4.6, x1 = Math.max(g.x0 + 3.4, Math.min(g.x1, g.x0 + 12) + 0.6 - (g.x1 > g.x0 + 12 ? 9 : 0), ...all.map(q => q.x + 2)), y0 = Math.min(-1.9, g.y - 1.4, ...all.map(q => q.y - 1.5)), y1 = Math.max(6, level.view + 0.6), w = W - side - 20, h = Math.max(80, H - top - bottom), s = Math.min(w / (x1 - x0), h / (y1 - y0), 70);
        return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, s, cx: 10 + w / 2, cy: top + h / 2 };
      }
      if (state === 'replay') { bottom = $('film').offsetHeight + 16; box.x0 = Math.min(box.x0, last.trace[0].x - 1); for (const p of last.trace) { box.x1 = Math.max(box.x1, p.x + 1); box.y0 = Math.min(box.y0, Math.max(p.y, -30) - 1.4); box.y1 = Math.max(box.y1, p.y + 1.5); } }
    }
    const w = W - 16, h = Math.max(80, H - top - bottom);
    const fit = Math.min(w / (box.x1 - box.x0), h / (box.y1 - box.y0), 95), s = Math.max(fit, state === 'replay' ? 0 : (base && base.wide || level.hazards) && state === 'prep' ? 13 : Math.min(26, w / 13)); // горка вагонетки высокая, нужен общий план
    const t = { x: (box.x0 + box.x1) / 2, y: (box.y0 + box.y1) / 2, s, cx: W / 2, cy: top + h / 2 };
    if (s > fit * 1.02) { // целиком не влезает: показываем старт, а цель по кнопке
      t.far = true; t.x = box.x0 + w / s / 2; t.y = box.y1 - h / s / 2;
      if (w / s > box.x1 - box.x0) t.x = (box.x0 + box.x1) / 2;
      if (h / s > box.y1 - box.y0) t.y = (box.y0 + box.y1) / 2;
      if (state === 'prep' && look > 0) { const g = level.target; t.x = kit.gear.includes('hay') ? kit.hay : Math.min(g.x0 + w / s * 0.3, (g.x0 + Math.min(g.x1, g.x0 + 12)) / 2); t.y = g.y + h / s * 0.28; }
    }
    if (intro && intro.fired && sim.phase === 'ragdoll' && !intro.titleT && !calm()) Object.assign(t, { x: sim.x, y: sim.y + 0.4, s: Math.min(s * 1.9, 150), cx: W / 2, cy: H * 0.55 });
    if (!intro && sim && (state === 'play' || state === 'card' || state === 'replay' && !film.wide) && !(calm() && sim.y > -1)) {
      const wide = sim.phase === 'run' || sim.phase === 'load';
      if (!wide) {
        t.s = Math.min(s * Math.max(1.75, Math.min(2.5, 72 / s)), 130) * (slowT > 0 ? 1.25 : 1); t.x = sim.x + 0.3; t.y = sim.y - 0.2; t.cx = W / 2; t.cy = H * 0.45;
        if (sim.phase === 'flight' || sim.phase === 'swing') { // чем выше летит, тем шире план
          const under = level.blocks.reduce((m, b) => sim.x + 1 >= b.x0 && sim.x + 1 <= b.x1 ? b.top : m, level.target.y), high = sim.y - Math.max(under, level.soft ? level.soft[0].top : -99);
          t.s = Math.max(Math.min(t.s, H * 0.46 / Math.max(1, high)), Math.min(30, W / 14));
        }
        if (level.hazards && (sim.phase === 'flight' || sim.phase === 'swing')) { t.s = Math.min(t.s, Math.max(W / 15, 24)); t.x += Math.min(3.4, W / t.s * 0.2); } // видно, что впереди
        if (state === 'card') { if (W >= 900 && H > 560) t.cx = W * 0.32; else if (H <= 460) t.cx = W * 0.17; else { t.cy = Math.max(70, (H - $('card').firstElementChild.offsetHeight) * 0.6); t.s = s * 1.2; } }
      }
    }
    return t;
  }
  function snapCamera() { Object.assign(cam, target()); }
  function moveCamera(dt) {
    if (state === 'edit' && editor.dragging) return; // пока тянут предмет, лист стоит на месте
    const t = target(), k = calm() ? 1 : 1 - Math.exp(-(slowT > 0 ? 9 : 5.5) * dt);
    for (const i of ['x', 'y', 's', 'cx', 'cy']) cam[i] += (t[i] - cam[i]) * k;
  }
  const toScreen = (x, y) => [(x - cam.x) * cam.s + cam.cx, cam.cy - (y - cam.y) * cam.s];

  // ---- Рисование
  function world(dx, dy) { ctx.setTransform(dpr * cam.s, 0, 0, -dpr * cam.s, dpr * (cam.cx - cam.x * cam.s + dx), dpr * (cam.cy + cam.y * cam.s + dy)); }
  const screen = () => ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  function manPts() {
    if (!prevPts || calm()) return sim.pts;
    const a = Math.min(1, acc / PH.DT);
    return sim.pts.map((p, i) => ({ x: prevPts[i].x + (p.x - prevPts[i].x) * a, y: prevPts[i].y + (p.y - prevPts[i].y) * a }));
  }
  function face() {
    if (sim.phase === 'run' || sim.phase === 'vault' || sim.phase === 'load') return state === 'prep' || state === 'edit' ? 'calm' : 'strain';
    if (sim.phase === 'flight' && sim.canopy && sim.canopy.on && !sim.canopy.torn && sim.vy > -10) return 'happy';
    if (sim.phase === 'swing' || sim.phase === 'cling' && sim.clung.side > 0 || sim.flip || sim.float && sim.float.on) return 'happy';
    if (sim.phase === 'cling') return 'scream';
    if (sim.phase === 'flight') return sim.vy < -2 || tuck ? 'scream' : 'strain';
    const r = sim.result();
    if (r.dead) return 'dead';
    if (sim.phase === 'stand' || r.stood) return r.crossed ? 'happy' : 'calm';
    return sim.phase === 'ragdoll' && sim.phaseT < 0.25 ? 'scream' : 'hurt';
  }

  /** Где сейчас жердь: конец у земли, дальний конец, прогиб. */
  function poleLine(pts) {
    const p = sim.pole, plant = [PH.POLE.plantX, 0.02], L = PH.POLE.length;
    if (sim.phase !== 'run') {
      const load = p.held ? 0.07 * Math.sin(Math.PI * Math.min(1, sim.phaseT / 0.5)) : 0;
      return { a: plant, b: [plant[0] - Math.cos(p.phi) * L, plant[1] + Math.sin(p.phi) * L], bend: load };
    }
    const hand = pts[P.HAND_R], left = sim.plantCom - sim.x, lift = state === 'prep' ? 1 : Math.max(0, 1 - sim.phaseT / 0.28);
    const aim = Math.max(0, 1 - left / 1.6) ** 2, far = Math.atan2(plant[1] - hand.y, plant[0] - hand.x);
    let g = 0.2 + lift * 1.32; g += (far - g) * aim;
    const front = 2.9 + (Math.hypot(plant[0] - hand.x, plant[1] - hand.y) - 2.9) * aim;
    const back = lift > 0 ? Math.min(L - front, hand.y / Math.sin(Math.max(0.3, g)) * 0.98) : L - front;
    return { a: [hand.x - Math.cos(g) * back, hand.y - Math.sin(g) * back], b: [hand.x + Math.cos(g) * (L - back), hand.y + Math.sin(g) * (L - back)], bend: 0, hand: back };
  }
  /** Кисти лежат на жерди, локти подстраиваются. */
  function holdPole(pts, line) {
    if (state === 'prep' || !sim.pole.held) return pts;
    const q = pts.slice(), L = PH.POLE.length, R = PH.POLE.grip;
    const at = d => ({ x: line.a[0] + (line.b[0] - line.a[0]) * d / L, y: line.a[1] + (line.b[1] - line.a[1]) * d / L });
    const spots = sim.phase === 'run' ? [[P.ELB_L, P.HAND_L, line.hand + 0.26], [P.ELB_R, P.HAND_R, line.hand]] : [[P.ELB_L, P.HAND_L, R + 0.62], [P.ELB_R, P.HAND_R, R + 0.3]];
    for (const [e, h, d] of spots) {
      const c = q[P.CHEST], t = at(d), dx = t.x - c.x, dy = t.y - c.y, l0 = Math.hypot(dx, dy) || 0.01, l = Math.min(l0, 0.555), ux = dx / l0, uy = dy / l0;
      const k = Math.sqrt(Math.max(0, 0.0784 - l * l / 4));
      q[h] = { x: c.x + ux * l, y: c.y + uy * l };
      q[e] = { x: c.x + ux * l / 2 + uy * k, y: c.y + uy * l / 2 - ux * k };
    }
    return q;
  }

  const view = () => [cam.x - cam.cx / cam.s, cam.x + (W - cam.cx) / cam.s, cam.y - (H - cam.cy) / cam.s, cam.y + cam.cy / cam.s];

  function drawThings(px) {
    if (sim.rig && sim.rig.kind === 'bridge') Art.bridge(ctx, sim, px, boil);
    else if (sim.rig) Art.rigScene(ctx, sim, px, boil, calm() ? 0 : time);
    if (sim.launcher === 'catapult') Art.catapult(ctx, sim.arm, px * 1.1, boil);
    if (sim.launcher === 'plank') Art.seesaw(ctx, sim.board, sim.rock, px, boil);
    for (const q of sim.soft) if (q.kind === 'hay') Art.hay(ctx, q.x, q.floor, px, boil, q.left);
  }
  /** Купол рисуем за человечком, сложенный зонт и узел простыни у руки. */
  function drawDevice(px, body) {
    const c = sim.canopy; if (!c) return null;
    const a = body[P.HAND_L], b = body[P.HAND_R], from = [(a.x + b.x) / 2, (a.y + b.y) / 2];
    if (c.on && (sim.phase === 'flight' || sim.phase === 'stand')) {
      let dx = sim.wind - sim.vx, dy = -sim.vy; if (sim.phase === 'stand' || dy < 0.5) { dx *= 0.3; dy = Math.max(dy, 1.5); }
      const l = Math.hypot(dx, dy) || 1, k = c.kind === 'umbrella' ? 0.35 : 0.8;
      const d = [dx / l * k - Math.sin(sim.theta) * (1 - k), dy / l * k + Math.cos(sim.theta) * (1 - k)], n = Math.hypot(d[0], d[1]) || 1;
      Art.canopy(ctx, c, from, [d[0] / n, d[1] / n], px, boil, calm() ? 0 : time);
      return null;
    }
    const s = body[P.CHEST], q = body[P.PELVIS]; // свёрнуто за спиной
    return () => { const l = Math.hypot(s.x - q.x, s.y - q.y) || 1, u = [(s.x - q.x) / l, (s.y - q.y) / l]; if (sim.phase === 'ragdoll' && c.on) return; Art.pack(ctx, [q.x - u[1] * 0.17, q.y + u[0] * 0.17], u, c.kind, px); };
  }
  function drawTarget(px) {
    const g = level.target, x = Math.min(g.x0 + 1.6, (g.x0 + g.x1) / 2), y = level.soft ? level.soft[0].top : g.y;
    const p = [{ x, y }, { x, y: y + 1.9 }]; dashes(p, px, 1000, 0, 2.2, 0.8);
    // флаг показывает ветер: в затишье обвисает, в порыв вытягивается
    const w = windNow(), d = w < 0 ? -1 : 1, f = level.wind ? Math.min(1, 0.45 + Math.abs(w) / 14) : 0.9, k = d * f, sag = (1 - f) * 0.9, wave = calm() ? 0 : Math.sin(time * (4 + Math.abs(w) * 0.6)) * 0.05;
    ctx.beginPath(); ctx.moveTo(x, y + 1.9); ctx.quadraticCurveTo(x + 0.4 * k, y + 2.05 + wave - sag * 0.3, x + 0.85 * k, y + 1.8 - sag); ctx.lineTo(x + 0.6 * k, y + 1.55 - sag * 0.8); ctx.lineTo(x + 0.85 * k, y + 1.3 - sag); ctx.quadraticCurveTo(x + 0.4 * k, y + 1.5 - wave - sag * 0.4, x, y + 1.35); ctx.closePath();
    ctx.fillStyle = root.Pencil.PAPER; ctx.fill(); ctx.fillStyle = 'rgba(46,46,50,.35)'; ctx.fill(); ctx.lineWidth = 2 * px; ctx.strokeStyle = Art.INK; ctx.stroke();
  }

  function dashes(pts, px, on, off, width, alpha) {
    ctx.beginPath(); pts.forEach((p, i) => i && !p.cut ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.setLineDash([on * px, off * px]); ctx.lineWidth = width * px; ctx.strokeStyle = `rgba(46,46,50,${alpha})`; ctx.stroke(); ctx.setLineDash([]);
  }
  function drawTrace(px) {
    if (!last || !last.trace.length) return;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    dashes(last.trace, px, 5, 6, 1.4, 0.5);
    let part = [];
    for (const p of last.trace) { if (p.tuck) part.push(p); else if (part.length) { dashes(part, px, 1000, 0, 3, 0.5); part = []; } }
    if (part.length) dashes(part, px, 1000, 0, 3, 0.5);
    Art.ghost(ctx, last.pts, px);
  }
  function drawPreview(px) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    dashes(preview.arc, px, 2, 5, 1.5, 0.55);
    dashes(preview.free, px, 8, 6, 2.6, 0.85);
    const n = preview.free.length, a = preview.free[n - 2], b = preview.free[n - 1], g = Math.atan2(b.y - a.y, b.x - a.x);
    ctx.beginPath();
    for (const d of [2.6, -2.6]) { ctx.moveTo(b.x, b.y); ctx.lineTo(b.x + Math.cos(g + d) * 10 * px, b.y + Math.sin(g + d) * 10 * px); }
    ctx.lineWidth = 2.4 * px; ctx.strokeStyle = 'rgba(46,46,50,.85)'; ctx.stroke();
  }
  /** Отрезок, за который тянут снаряд, в пикселях: от основания к концу. */
  function grip() {
    if (!sim || !Aim.can(kit.launcher)) return null;
    if (kit.launcher === 'catapult') return [toScreen(Art.CAT.x, Art.CAT.y), toScreen(...Art.bucket(sim.arm))];
    if (kit.launcher === 'cannon') { const C = root.Rigs.CANNON, a = sim.rig.angle * Math.PI / 180; return [toScreen(C.x, C.y), toScreen(C.x + Math.cos(a) * C.len, C.y + Math.sin(a) * C.len)]; }
    const b = sim.board, q = toScreen(b.x - Math.cos(b.tilt) * PH.PLANK.rockArm, sim.rock.y); return [q, q];
  }
  const canPull = (x, y) => { const g = state === 'prep' && grip(); return !!g && Aim.near(x, y, g[0], g[1]) < 46; };
  /** Кружок со стрелками у снаряда: за него можно тянуть. Пока тянут, рядом видны числа. */
  function drawGrip() {
    const g = grip(); if (!g) return;
    const plank = kit.launcher === 'plank', [x, y] = g[1], R = plank ? Math.max(20, cam.s * 0.4 + 7) : Math.max(17, cam.s * 0.42), rnd = rng(boil * 3 + 41), on = !!pull;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = `rgba(46,46,50,${on ? 0.95 : 0.7})`; ctx.lineWidth = on ? 2.6 : 1.8;
    const ring = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI * 2; ring.push([x + Math.cos(a) * R + (rnd() - 0.5) * 1.4, y + Math.sin(a) * R + (rnd() - 0.5) * 1.4]); }
    ctx.setLineDash(on ? [] : [5, 5]); ctx.beginPath(); ring.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath();
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, c = Math.cos(a), q = Math.sin(a), d = R + 10; ctx.moveTo(x + c * (d - 4) - q * 4, y + q * (d - 4) + c * 4); ctx.lineTo(x + c * d, y + q * d); ctx.lineTo(x + c * (d - 4) + q * 4, y + q * (d - 4) - c * 4); }
    ctx.stroke();
    if (!on) return;
    if (!plank) { ctx.setLineDash([3, 6]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(pull.at[0], pull.at[1]); ctx.stroke(); ctx.setLineDash([]); }
    const s = [...$('sliders').querySelectorAll('output')].slice(0, 2).map(o => o.textContent).join('   ');
    ctx.font = 'bold 18px Georgia, "Noto Serif", serif'; ctx.textAlign = 'left';
    const w = ctx.measureText(s).width, tx = Math.max(10, Math.min(W - w - 10, x - w / 2)), up = y - R - 22, ty = up < (H > 460 ? 130 : 80) ? y + R + 32 : up;
    ctx.lineWidth = 6; ctx.strokeStyle = root.Pencil.PAPER; ctx.strokeText(s, tx, ty); ctx.fillStyle = '#333338'; ctx.fillText(s, tx, ty);
  }
  function startPull(e) {
    if (!canPull(e.clientX, e.clientY)) return;
    look = 0; pull = { x: e.clientX, y: e.clientY, at: [e.clientX, e.clientY], id: e.pointerId, g: Aim.start(kit.launcher, slidersFor(level, kit.launcher), kit.values[kit.launcher], cam.s) };
    canvas.style.cursor = 'grabbing';
  }
  function movePull(e) {
    if (!pull) { canvas.style.cursor = canPull(e.clientX, e.clientY) ? 'grab' : ''; return; }
    if (e.pointerId !== pull.id || state !== 'prep') return;
    pull.at = [e.clientX, e.clientY];
    const v = Aim.drag(pull.g, e.clientX - pull.x, pull.y - e.clientY); let changed = false;
    for (const k in v) { const el = $('s-' + k); if (el && +el.value !== v[k]) { el.value = v[k]; el.dispatchEvent(new Event('input')); changed = true; } }
    if (changed && !save.dragged) { save.dragged = true; store(); }
  }
  const endPull = () => { if (pull) { pull = null; canvas.style.cursor = ''; say(); } };

  function drawBlood(px) {
    ctx.lineCap = 'round';
    for (const s of stains) {
      const r = rng(s.seed * 77); ctx.beginPath();
      for (let i = 0; i < 6; i++) { const x = s.x + (r() - 0.5) * s.r * 2.4, y = s.y - r() * 0.06; ctx.moveTo(x - s.r * 0.6, y); ctx.lineTo(x + s.r * 0.6, y - 0.02); }
      ctx.lineWidth = Math.max(0.02, px * 1.4); ctx.strokeStyle = Art.RED(0.75); ctx.stroke();
    }
    for (const dust of [true, false]) {
      ctx.beginPath();
      for (const b of bits) if (!!b.dust === dust) { ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.022, b.y - b.vy * 0.022 + 0.01); }
      ctx.lineWidth = Math.max(dust ? 0.02 : 0.035, px * 1.6); ctx.strokeStyle = dust ? 'rgba(46,46,50,.55)' : Art.RED(0.9); ctx.stroke();
    }
  }
  function drawMarks() {
    for (const m of marks) {
      const pop = calm() ? 1 : Math.min(1, 0.55 + m.t * 6), size = (m.big ? Math.min(62, W * 0.13) : Math.min(34, W * 0.075)) * pop;
      const half = root.Pencil.letters(m.text).width * size / 20 + 12;
      let [x, y] = toScreen(m.x, m.y);
      const up = m.slot ? [0.35, -1.2] : [0.2, 2.1];
      const crown = toScreen(0, Math.max(...sim.pts.map(p => p.y)) + 0.3)[1];
      if (m.big && !m.slot) y = Math.min(y, crown + 26 - size * 0.2);
      const under = !m.slot && sim.canopy && sim.canopy.on; // под куполом надпись встаёт сбоку от человечка
      if (under) x -= half + size * 1.1;
      x = Math.max(half, Math.min(W - half, x + up[0] * size * 1.6)); y = Math.max(size * 0.7 + (intro ? 20 : H > 460 ? 96 : 54), y - size * up[1] - (m.slot ? 0 : 40));
      ctx.globalAlpha = Math.min(1, (1.5 - m.t) * 4);
      word(ctx, m.text, x, y, size, { angle: m.angle, seed: m.seed + (calm() ? 0 : boil), halo: true, weight: size / 8, alpha: 0.72 });
      if (m.big && m.kg) {
        ctx.font = `italic ${Math.max(15, size * 0.34)}px Georgia, "Noto Serif", serif`; ctx.textAlign = 'center';
        const s = t.hit(m.kg); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = root.Pencil.PAPER; ctx.strokeText(s, x, y + size * 0.98); ctx.fillStyle = '#333338'; ctx.fillText(s, x, y + size * 0.98);
      }
      ctx.globalAlpha = 1;
    }
  }

  function render() {
    screen(); ctx.clearRect(0, 0, W, H);
    const sx = shake > 0.3 ? (Math.random() - 0.5) * shake : 0, sy = shake > 0.3 ? (Math.random() - 0.5) * shake : 0;
    world(sx, sy);
    const px = 1 / cam.s, pts = sim ? manPts() : null;
    if (intro) {
      const t = Math.min(1, intro.t / DRAW), a = Math.min(1, t / 0.72);
      let tip = art.back.draw(ctx, boil, cam.s, Math.min(1, t / 0.2));
      if (t > 0.2) tip = art.cliffs.draw(ctx, boil, cam.s, Math.min(1, (t - 0.2) / 0.55)) || tip;
      if (t > 0.75) {
        const fire = Math.max(0, Math.min(1, (intro.t - DRAW - AIM) / FIRE)), ang = Art.CAT.rest + (Art.CAT.fire - Art.CAT.rest) * fire * fire;
        const reveal = Math.min(1, (t - 0.75) / 0.23);
        ctx.save(); ctx.beginPath(); ctx.rect(-5, -0.1, 4.6 * reveal, 6); ctx.clip();
        Art.catapult(ctx, ang, px * 1.2, boil);
        if (!intro.fired) {
          const b = Art.bucket(ang), local = PH.posePoints(PH.POSES.tuck);
          Art.man(ctx, local.map(p => ({ x: b[0] + p.x, y: b[1] + 0.4 + p.y })), { face: fire ? 'scream' : 'strain', boil, px, t: time });
        }
        ctx.restore();
        if (reveal < 1) tip = [-5 + 4.6 * reveal, 1.2 + Math.sin(reveal * 60) * 0.9];
      }
      if (intro.fired) { drawBlood(px); Art.man(ctx, pts, { injuries: sim.injuries, face: face(), boil, px, t: time }); }
      screen();
      drawMarks();
      let pencil = t < 1 && tip ? toScreen(tip[0], tip[1]) : null;
      if (intro.titleT > 0) {
        const size = Math.min(W * 0.17, H * 0.17, 130, (W - 36) * 10 / root.Pencil.letters(Lang.t.title).width), part = Math.min(1, intro.titleT / 1.4);
        const under = $('sound').getBoundingClientRect().bottom + size * 0.6; // название шире экрана телефона, поэтому ниже кнопки звука
        const e = word(ctx, Lang.t.title, W / 2, H > 460 ? Math.max(size, H * 0.14, W < 560 ? under : 0) : size * 0.95, size, { part, seed: 5 + boil, weight: size / 15, passes: 7, alpha: 0.5, halo: H <= 460 });
        if (part < 1 && e) pencil = [e.x, e.y];
      }
      if (pencil && !calm()) Art.pencilSprite(ctx, pencil[0], pencil[1], Math.min(110, W * 0.24));
    } else if (art) {
      art.back.draw(ctx, boil, cam.s); art.cliffs.draw(ctx, boil, cam.s); art.props.draw(ctx, boil, cam.s);
      if (state === 'replay' && prior && prior.level === level.id) dashes(prior.trace, px, 2, 7, 1.3, 0.35); // прошлая попытка для сравнения
      if (state !== 'card') drawTrace(px);
      if (state === 'prep') drawPreview(px);
      if (level.hazards) Art.hazards(ctx, level, state === 'edit' ? calm() ? 0 : windT : state === 'prep' ? calm() && level.scene === 'mirror' ? 0 : windT : sim.setup.wind0 + sim.t, px, boil, sim.held, sim.run);
      if (sim.rope && state === 'play' && sim.phase === 'flight') { const q = sim.ringNear(); if (q) Art.reach(ctx, q, px); }
      drawBlood(px);
      drawThings(px);
      let body = pts;
      if (sim.pole) { const line = poleLine(pts); Art.pole(ctx, line.a, line.b, line.bend, px, boil); body = holdPole(pts, line); }
      const lift = drawDevice(px, body), mid = [(body[P.HAND_L].x + body[P.HAND_R].x) / 2, (body[P.HAND_L].y + body[P.HAND_R].y) / 2];
      if (sim.float && sim.float.on) Art.float(ctx, sim.float, mid, px, calm() ? 0 : time);
      if (sim.held && sim.held.h.rope && sim.phase === 'swing') Art.rope(ctx, mid, sim.held.ring, px);
      if (sim.jet) Art.jetpack(ctx, [body[P.CHEST].x, body[P.CHEST].y], [body[P.PELVIS].x, body[P.PELVIS].y], sim.jet, px, boil, time);
      Art.man(ctx, body, { cast: sim.cast, pot: sim.gear.has('pot'), gear: sim.gear, wings: sim.wings, injuries: sim.injuries, face: face(), boil, px, t: calm() ? 0 : time });
      if (lift) lift();
      if (sim.boots) Art.boots(ctx, [[P.KNEE_L, P.FOOT_L], [P.KNEE_R, P.FOOT_R]].map(q => q.map(i => [body[i].x, body[i].y])), px, sim.phase === 'cling' || device && !!sim.beamNear(), calm() ? 0 : time);
      if (sim.rope && !(sim.phase === 'swing')) Art.coil(ctx, [body[P.PELVIS].x - 0.12, body[P.PELVIS].y], px);
      if (sim.card === 'bird' && !(sim.phase === 'ragdoll' && sim.phaseT > 3) && sim.phase !== 'done') {
        const h = body[P.HEAD], c = body[P.CHEST], l = Math.hypot(h.x - c.x, h.y - c.y) || 1;
        Fate.bird(ctx, [h.x, h.y], [(h.x - c.x) / l, (h.y - c.y) / l], sim.gear.has('pot') ? 0.3 : 0.2, px, calm() ? 0 : time, sim.phase === 'ragdoll' || sim.phase === 'stand' ? sim.phaseT : 0);
      }
      if (sim.rig) Art.rigFront(ctx, sim, px, boil);
      for (const q of sim.soft) if (q.kind === 'hay' && sim.phase !== 'flight' && sim.inside === q) { ctx.save(); ctx.beginPath(); ctx.rect(q.x0 - 1, q.floor - 0.2, 5, 0.2 + 0.45 * (q.top - q.floor) / PH.HAY.height); ctx.clip(); Art.hay(ctx, q.x, q.floor, px, boil, q.left); ctx.restore(); }
      const v = view();
      if (level.soft) Art.water(ctx, level.soft[0], level.target.y, px, calm() ? 0 : time, v[0], v[1]);
      if (level.fire) Art.fire(ctx, level.fire, px, boil, calm() ? 0 : time);
      if (level.wind) Art.windLines(ctx, windNow(), calm() ? 0 : drift, px, v);
      if (state === 'prep' || state === 'edit') drawTarget(px);
      screen(); if (state === 'prep') drawGrip(); if (state === 'edit' && !$('edit').hidden) editor.draw(ctx); drawMarks();
    }
    // зерно бумаги проступает сквозь графит
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = grain; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalCompositeOperation = 'source-over';
  }

  // ---- Цикл и размеры
  let grain = null, then = 0;
  function resize() {
    W = root.innerWidth; H = root.innerHeight; dpr = Math.min(2, root.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    grain = ctx.createPattern(root.Pencil.grain, 'repeat');
    if (state) snapCamera();
  }
  function frame(now) {
    const dt = Math.min(0.05, (now - then) / 1000 || 0); then = now;
    update(dt); moveCamera(dt); render();
    requestAnimationFrame(frame);
  }

  // ---- Ввод
  // Короткий тап в полёте держит группировку ещё TAP.keep секунд, долгое нажатие держит, пока не отпустишь
  const TAP = { short: 0.2, keep: 0.35 };
  const hold = (v, gone) => {
    if (state !== 'play' || v === down) return;
    if (v) {
      if (sim.phase !== 'flight' && sim.phase !== 'vault' && !sim.asks) return;
      down = true; tapFrom = null;
      if (sim.phase === 'flight') { tapGap = tuck; tapFrom = sim.t; tapTill = 0; Sound.sfx('twist', true); }
      tuck = true; return;
    }
    down = false;
    if (!gone && tapFrom !== null && sim.phase === 'flight' && sim.t - tapFrom < TAP.short) tapTill = tapFrom + TAP.keep;
    else { if (sim.phase === 'flight') Sound.sfx('twist', false); tuck = false; }
  };
  const gadget = v => { device = v && state === 'play'; $('device').classList.toggle('on', device); };
  $('device').addEventListener('pointerdown', e => { e.preventDefault(); $('device').setPointerCapture(e.pointerId); gadget(true); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) $('device').addEventListener(n, () => gadget(false));
  const slow = () => { if (state !== 'play' || focused || sim.phase !== 'flight' && sim.phase !== 'swing') return; focused = true; focus = FOCUS.time; Sound.sfx('slow'); };
  $('focus').addEventListener('pointerdown', e => { e.preventDefault(); slow(); }); $('focus').addEventListener('contextmenu', e => e.preventDefault());
  $('device').addEventListener('contextmenu', e => e.preventDefault());
  canvas.addEventListener('pointerdown', e => { if (state === 'intro') { finishIntro(); return; } canvas.setPointerCapture(e.pointerId); if (state === 'prep') startPull(e); else if (state === 'edit') editor.down(e); else hold(true); });
  canvas.addEventListener('pointermove', e => { if (state === 'edit') editor.move(e); else movePull(e); });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { endPull(); editor.up(); hold(false); });
  root.addEventListener('blur', () => { endPull(); hold(false, true); gadget(false); });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  for (const n of ['pointerdown', 'pointerup', 'touchend', 'click']) root.addEventListener(n, () => Sound.wake(), true);
  root.addEventListener('keydown', e => {
    Sound.wake();
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.matches && e.target.matches('textarea, input[type=text]')) return;
    if (e.code === 'KeyM' && !e.repeat) { toggleSound(); return; }
    if (state === 'intro' && (e.code === 'Space' || e.code === 'Enter' || e.code === 'Escape')) { e.preventDefault(); finishIntro(); return; }
    if (state === 'play' && (e.code === 'Space' || e.code === 'ArrowDown')) { e.preventDefault(); hold(true); return; }
    if (state === 'play' && (e.code === 'KeyE' || e.code === 'ArrowUp')) { e.preventDefault(); gadget(true); return; }
    if (state === 'play' && (e.code === 'KeyQ' || e.code === 'ShiftLeft')) { e.preventDefault(); slow(); return; }
    if (state === 'replay') {
      const slider = e.target.type === 'range', step = d => { e.preventDefault(); seek((film.want === null ? sim.t : film.want) + d); };
      if (e.code === 'Escape') closeFilm(); else if (e.code === 'Space' && e.target.tagName !== 'BUTTON') { e.preventDefault(); filmClicks.filmPlay(); paintFilm(); }
      else if (!slider && e.code === 'ArrowLeft') step(-0.1); else if (!slider && e.code === 'ArrowRight') step(0.1);
      return;
    }
    if (state === 'card' && e.code === 'KeyV') { openFilm(); return; }
    if (e.code === 'Escape' && !$('mine').hidden) { openLevels(); return; }
    if (state === 'edit' && !$('edit').hidden) { if (editor.key(e)) e.preventDefault(); return; }
    if (e.code === 'Escape' && !$('bag').hidden) { closeBag(); return; }
    if (e.code === 'Escape' && !$('levels').hidden) { back(); return; }
    if (!$('bag').hidden || !$('levels').hidden) return;
    if (state === 'prep' && e.code === 'KeyI') { openBag(); return; }
    if (state === 'prep' && e.code === 'Escape' && !$('tapHelp').hidden) { closeHelp(); return; }
    if (state === 'card' && e.code === 'KeyR') { startPrep(); return; }
    if (state !== 'prep') return;
    const slider = e.target.type === 'range', bump = (i, d) => { e.preventDefault(); const el = $('sliders').querySelectorAll('input')[i]; el.value = +el.value + d * el.step; el.dispatchEvent(new Event('input')); };
    if (e.code === 'Enter' && e.target.tagName !== 'BUTTON') { e.preventDefault(); jump(); }
    else if (!slider && e.code === 'ArrowLeft') bump(0, -1);
    else if (!slider && e.code === 'ArrowRight') bump(0, 1);
    else if (!slider && e.code === 'ArrowUp') bump(1, 1);
    else if (!slider && e.code === 'ArrowDown') bump(1, -1);
  });
  root.addEventListener('keyup', e => { if (e.code === 'Space' || e.code === 'ArrowDown') hold(false); if (e.code === 'KeyE' || e.code === 'ArrowUp') gadget(false); });
  $('prep').addEventListener('submit', e => { e.preventDefault(); jump(); });
  const click = (id, f) => $(id).addEventListener('click', () => { Sound.sfx('ui'); f(); });
  const back = () => { if (state === 'title') { show('title'); $('levelsOpen').focus({ preventScroll: true }); } else startIntro(true); };
  const closeHelp = () => { save.tapHelp = true; store(); $('tapHelp').hidden = true; if (state === 'prep') say(); };
  click('tapHelpClose', () => { closeHelp(); $('go').focus({ preventScroll: true }); });
  click('play', () => startPrep(true)); click('again', startPrep); click('next', next);
  click('levelsOpen', openLevels); click('levelsBack', back); click('finishLevels', openLevels); click('finishHome', () => startIntro(true));
  click('noAds', () => ads.buy().then(shopSay)); click('restore', () => ads.restore().then(shopSay)); click('adPrivacy', () => ads.askPrivacy().then(paintShop)); click('home', () => { if (level.custom && state !== 'edit') editor.open(mapOf(level.id)); else startIntro(true); }); click('mineOpen', () => editor.list()); click('bagOpen', openBag); click('bagDone', closeBag); click('aim', () => { look = 2.6; }); click('fateSwap', swapCard);
  click('replay', openFilm); click('filmDone', closeFilm); for (const id in filmClicks) click(id, () => { filmClicks[id](); paintFilm(); });
  $('filmTime').addEventListener('input', e => seek(+e.target.value));
  function hush(v) { Sound.mute(v); Voice.mute(v); }
  function toggleSound() { save.muted = !save.muted; store(); paintSound(); }
  function paintSound() {
    hush(save.muted); Music.enable(save.music); Voice.enable(save.voice);
    for (const [id, on] of [['musicOn', save.music], ['voiceOn', save.voice]]) $(id).setAttribute('aria-pressed', String(on));
    const b = $('sound'), old = b.querySelector('.icon'); if (old) old.remove();
    b.setAttribute('aria-pressed', String(save.muted)); b.setAttribute('aria-label', t.mute);
    b.insertAdjacentHTML('beforeend', `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3.2 9.3l4 -.3 5.1-4.3.2 14.8-5-4-4.2.1z"/>${save.muted ? '<path d="M16 9.2l5.3 5.8M21.2 9l-5.4 6.3"/>' : '<path d="M15.6 9.3q1.9 2.7.1 5.5M18.3 7q3.4 4.9.2 10.1"/>'}</svg>`);
  }
  $('sound').addEventListener('click', toggleSound);
  click('musicOn', () => { save.music = !save.music; store(); paintSound(); });
  click('voiceOn', () => { save.voice = !save.voice; store(); paintSound(); if (save.voice) Voice.any('clean'); });
  document.addEventListener('visibilitychange', () => { Sound.sleep(document.hidden); if (document.hidden) { if (film) { film.play = false; paintFilm(); } Voice.stop(); hold(false); gadget(false); Sound.wind(0); Sound.loop('jet', 0); Sound.loop('fire', 0); } });
  root.addEventListener('resize', resize);

  // для проверки из консоли
  root.Game = { ads, grip, editor, get level() { return level; }, save, startPrep, paintShop, setLang, open, gadget, get kit() { return kit; }, get state() { return state; }, get sim() { return sim; }, get cam() { return cam; }, get coach() { return coach; }, get film() { return film; }, seek, get focus() { return focus; }, slow, update, render, moveCamera, hold };

  setLang(save.lang); paintSound(); resize(); startIntro(false); requestAnimationFrame(frame);
})(globalThis);
