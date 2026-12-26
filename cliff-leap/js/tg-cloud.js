// Сохранения в CloudStorage Telegram: идут за игроком на любое устройство. Копия лежит в localStorage.
// Пределы Telegram: ключ до 128 знаков A-Z a-z 0-9 _ -, значение до 4096 знаков.
// Длинное сохранение режем на части. Части пишем в свободный из двух рядов (a или b), и только потом
// заголовок с именем ряда: оборванная запись не портит прошлое сохранение.
(function (root) {
  'use strict';
  const PART = 4000, HEAD = 'save_head';
  const ascii = s => s.replace(/[\u007f-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')); // JSON остаётся тем же
  const call = (f, ms) => new Promise((ok, no) => {
    const timer = setTimeout(() => no(new Error('CloudStorage молчит')), ms);
    const end = g => { clearTimeout(timer); g(); };
    try { f((e, r) => end(() => e ? no(new Error(String(e))) : ok(r))); } catch (e) { end(() => no(e)); }
  });
  const obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};

  /** Сохранение этого устройства, не дошедшее до облака, встречает облачное: достижения складываем, остальное берём своё. */
  function merge(mine, cloud) {
    let a, b;
    try { b = JSON.parse(cloud); } catch (e) { return mine; }
    try { a = JSON.parse(mine); } catch (e) { return cloud; }
    const out = Object.assign({}, b, a);
    out.best = Object.assign({}, obj(b.best));
    for (const k in obj(a.best)) out.best[k] = Math.max(a.best[k] || 0, out.best[k] || 0);
    out.score = Object.assign({}, obj(b.score));
    for (const k in obj(a.score)) {
      const x = a.score[k], y = out.score[k];
      if (!y) { out.score[k] = x; continue; }
      out.score[k] = Object.assign({}, y, x, { base: Math.max(x.base || 0, y.base || 0), tools: [...new Set([...(y.tools || []), ...(x.tools || [])])] });
      if (x.fate || y.fate) out.score[k].fate = Math.max(x.fate || 0, y.fate || 0);
    }
    const at = Math.max((a.ads && a.ads.lastAt) || 0, (b.ads && b.ads.lastAt) || 0);
    const wins = Math.max((a.ads && a.ads.wins) || 0, (b.ads && b.ads.wins) || 0);
    if (at || wins) out.ads = { lastAt: at, wins };
    if (b.tapHelp) out.tapHelp = true;
    // Свои уровни: одинаковые номера на двух устройствах могут быть разными уровнями, тогда оставляем оба
    const maps = Array.isArray(a.maps) ? a.maps.slice() : [], num = m => +String(m && m.id).slice(1) || 0;
    let n = Math.max(a.mapN || 0, b.mapN || 0, ...maps.map(num));
    const body = m => JSON.stringify(Object.assign({}, m, { id: 0, best: 0 }));
    for (const m of Array.isArray(b.maps) ? b.maps : []) {
      if (!m || maps.some(x => x && body(x) === body(m))) continue;
      maps.push(maps.some(x => x && x.id === m.id) ? Object.assign({}, m, { id: 'm' + ++n }) : m);
      n = Math.max(n, num(maps[maps.length - 1]));
    }
    out.maps = maps; out.mapN = n;
    return JSON.stringify(out);
  }

  /** user: на одном телефоне бывает несколько аккаунтов Telegram, у каждого своя копия. key: ключ сохранения игры. */
  function create({ cloud, user, local, key, delay = 1200, wait = 5000 }) {
    const space = `cliff-leap/tg${user}/`;
    const read = k => { try { return local.getItem(space + k); } catch (e) { return null; } };
    const write = (k, v) => { try { local.setItem(space + k, v); } catch (e) { /* есть облако */ } };
    let save = read('save'), noAds = read('noads') === '1', dirty = read('dirty') === '1', noAdsSent = false;
    let head = null, online = false, timer = 0, queue = Promise.resolve();

    async function send() {
      if (!noAdsSent && noAds) { await call(cb => cloud.setItem('noads', '1', cb), wait); noAdsSent = true; }
      if (!dirty || save === null) return;
      const value = save, text = ascii(value), row = head && head.row === 'a' ? 'b' : 'a', n = Math.ceil(text.length / PART);
      for (let i = 0; i < n; i++) await call(cb => cloud.setItem(`save_${row}_${i}`, text.slice(i * PART, (i + 1) * PART), cb), wait);
      const next = { row, n };
      await call(cb => cloud.setItem(HEAD, JSON.stringify(next), cb), wait);
      head = next;
      if (save === value) { dirty = false; write('dirty', '0'); }
    }
    function flush() {
      clearTimeout(timer);
      if (!online) return Promise.resolve();
      return queue = queue.then(send).catch(e => console.warn('[tg] сохранение пока не в облаке:', e.message));
    }
    async function hydrate() {
      if (!cloud) return;
      try {
        const first = await call(cb => cloud.getItems([HEAD, 'noads'], cb), wait) || {};
        let text = null;
        if (first[HEAD]) {
          head = JSON.parse(first[HEAD]);
          const keys = Array.from({ length: head.n }, (_, i) => `save_${head.row}_${i}`);
          const got = await call(cb => cloud.getItems(keys, cb), wait) || {};
          text = keys.map(k => got[k] || '').join('');
          JSON.parse(text);
        }
        if (first.noads === '1') { noAds = noAdsSent = true; write('noads', '1'); }
        online = true;
        if (text !== null) {
          if (save !== null && dirty) save = merge(save, text); else save = text;
          write('save', save);
        } else if (save !== null) dirty = true;
        flush();
      } catch (e) { console.warn('[tg] играем без облака:', e.message); } // не прочитали, значит и не пишем поверх
    }
    return {
      hydrate, flush, merge,
      getItem: k => k === key ? save : null,
      setItem(k, v) {
        if (k !== key || v === save) return;
        save = v; dirty = true; write('save', v); write('dirty', '1');
        clearTimeout(timer); timer = setTimeout(flush, delay);
      },
      get noAds() { return noAds; }, get online() { return online; },
      buyNoAds() { noAds = true; write('noads', '1'); return flush(); },
      // Счёт открыли, а ответа могли не дождаться: при следующем запуске спросим сервер
      get asked() { return read('asked') === '1'; }, set asked(v) { write('asked', v ? '1' : '0'); },
    };
  }
  const api = { create, merge };
  root.TgCloud = api;
  if (typeof module !== 'undefined') module.exports = api;
})(globalThis);
