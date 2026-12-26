// Редактор своих уровней: список карт, панель с ползунками, предметы таскают прямо по рисунку.
// host даёт игра: t(), maps() (сохранённые карты), save(), show(...), stage(map, fresh) (показать карту на холсте), play(map), levels(), word(), frame(), sfx(), toScreen, toWorld, scale().
(function (root) {
  'use strict';
  const W = root.Workshop, $ = id => document.getElementById(id);
  const TABS = ['things', 'land', 'air', 'level'];

  function create(host) {
    let map = null, tab = 'things', pick = -1, drag = null, sure = false;
    const chosen = () => map && map.things[pick] || null;
    const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
    const button = (text, f, cls) => { const b = el('button', cls || 'chip', text); b.type = 'button'; b.addEventListener('click', () => { host.sfx('ui'); f(b); }); return b; };
    const note = s => { $('editNote').textContent = s || ''; };
    const nameOf = m => m.name || `${host.t().maker.level} ${m.id.slice(1)}`;

    // ---- Список карт
    function list() {
      const t = host.t(), maps = host.maps(), box = $('mineList'); box.textContent = ''; map = null; drag = null;
      for (const m of maps) {
        const b = el('button', 'tool row'), n = el('span', '', nameOf(m)), s = el('small', '', m.best ? `${t.grade} ${m.best}` : t.notPassed);
        b.type = 'button'; b.append(n, s); host.frame(b, +m.id.slice(1) * 17); b.addEventListener('click', () => { host.sfx('ui'); open(m); }); box.append(b);
      }
      $('mineHint').textContent = maps.length >= W.MAX_MAPS ? t.maker.full : t.maker.about; $('mineNew').disabled = $('mineAdd').disabled = maps.length >= W.MAX_MAPS;
      $('mineText').value = ''; host.show('mine'); $('mineBack').focus({ preventScroll: true });
    }
    function keep(m) { // новая карта получает свой номер, номера не повторяются
      m.id = 'm' + host.number(); host.maps().push(m); host.save(); return m;
    }
    const fresh = () => { if (host.maps().length < W.MAX_MAPS) open(keep(W.clean({}))); };
    function paste() {
      const m = W.fromText($('mineText').value.trim());
      if (!m) { $('mineHint').textContent = host.t().maker.wrong; $('mineHint').scrollIntoView({ block: 'nearest' }); return; }
      if (host.maps().length < W.MAX_MAPS) open(keep(m));
    }

    // ---- Панель
    function open(m, keepTab) { map = m; pick = -1; drag = null; if (!keepTab) tab = 'things'; host.show('edit', 'top'); host.stage(map, true); paint(); }
    /** land: изменилась земля, скалы нужно нарисовать заново. */
    function changed(land) { delete map.best; host.save(); host.stage(map, false, land); }
    function slider(box, key, name, d, get, set) {
      const wrap = el('div'), label = el('label'), out = el('output'), i = el('input'); i.type = 'range'; i.id = label.htmlFor = 'e-' + key; i.min = d.min; i.max = d.max; i.step = d.step; i.value = get();
      const say = () => { const t = host.t(); out.textContent = key === 'shelf' && !+get() ? t.maker.none : String(+get()).replace('.', t.point).replace('-', '−') + t.units[d.unit]; i.setAttribute('aria-valuetext', out.textContent); };
      i.addEventListener('input', () => { set(+i.value); say(); }); say(); label.append(el('span', '', name), out); wrap.append(label, i); box.append(wrap);
    }
    function paint() {
      const t = host.t(), s = t.maker, box = $('editBody'), tabs = $('editTabs'); box.textContent = ''; tabs.textContent = ''; note(''); sure = false;
      host.word($('levelName'), nameOf(map));
      for (const k of TABS) { const b = button(s.tabs[k], () => { tab = k; pick = -1; paint(); $('editTabs').children[TABS.indexOf(k)].focus({ preventScroll: true }); }); b.setAttribute('aria-pressed', String(tab === k)); tabs.append(b); }
      const q = chosen(); box.className = tab === 'things' && !q ? 'palette' : 'rows';
      if (tab === 'things' && q) {
        const d = W.THINGS[q.kind], head = el('p', 'what'); head.append(el('b', '', s.things[q.kind]), el('span', '', s.drag)); box.append(head);
        if (d.size) slider(box, 'size', q.kind === 'portal' ? s.turn : q.kind === 'spike' || q.kind === 'beam' ? s.width : s.size, d.size, () => q.size, v => { q.size = v; changed(); });
        const row = el('div', 'pair'); row.append(button(s.remove, () => { map.things.splice(pick, 1); pick = -1; changed(); paint(); }), button(t.done, () => { pick = -1; paint(); })); box.append(row);
      } else if (tab === 'things') {
        for (const k in W.THINGS) {
          const b = button('', () => { const made = W.add(map, k); if (!made) { note(W.THINGS[k].one && map.things.length < W.MAX_THINGS ? s.oneOnly : s.tooMany); return; } pick = map.things.indexOf(made); changed(); paint(); }, 'tool'), c = el('canvas');
          b.append(c, el('span', '', s.things[k])); box.append(b); icon(c, k);
        }
      } else if (tab === 'level') {
        const label = el('label', 'name', s.name), i = el('input'); i.type = 'text'; i.maxLength = W.NAME; i.value = map.name; i.placeholder = nameOf(map); i.autocomplete = 'off'; label.append(i); box.append(label);
        i.addEventListener('input', () => { map.name = W.clean({ name: i.value }).name; host.save(); host.word($('levelName'), nameOf(map)); });
        const row = el('div', 'pair'); row.append(button(s.copy, copy), button(s.erase, b => { if (!sure) { sure = true; b.textContent = s.sure; return; } const maps = host.maps(); maps.splice(maps.indexOf(map), 1); host.forget(map.id); host.save(); list(); })); box.append(row);
      } else {
        const defs = tab === 'land' ? W.LAND : W.AIR;
        for (const k in defs) slider(box, k, s[k], defs[k], () => map[k], v => {
          map[k] = v; const id = map.id, was = W.clean(map); was.id = id; Object.assign(map, was); // пределы зависят друг от друга, предметы не должны уйти под землю
          changed(tab === 'land'); for (const n in defs) if (n !== k && +$('e-' + n).value !== map[n]) paint();
        });
        if (tab === 'land') { const b = button('', () => { map.ground = W.GROUND[(W.GROUND.indexOf(map.ground) + 1) % W.GROUND.length]; name(); changed(true); }), name = () => { b.textContent = `${s.ground}: ${t.surfaces[map.ground]}`; }; name(); box.append(b); }
      }
    }
    function copy() {
      const s = host.t().maker, text = W.toText(map), area = el('textarea', 'code'); area.readOnly = true; area.value = text; area.setAttribute('aria-label', s.copy);
      const old = $('editBody').querySelector('.code'); if (old) old.remove();
      $('editBody').append(area); area.focus({ preventScroll: true }); area.select();
      const ok = () => note(s.copied), no = () => { let done = false; try { done = document.execCommand('copy'); } catch (e) { /* скопирует сам */ } note(done ? s.copied : s.byHand); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, no); else no();
    }
    function icon(c, kind) {
      const N = 44, k = Math.min(3, root.devicePixelRatio || 1), g = c.getContext('2d'); c.width = c.height = N * k;
      const m = { gap: 20, depth: 3, far: 0, shelf: 0 }, q = { kind, x: 5, y: 0, size: { beam: 3, hoop: 1.2, trapeze: 2.6, balloon: 1.2, mill: 2, spike: 1.1, portal: 90 }[kind], ox: 7, oy: 1.6 }, box = { ring: [5, 0.5, 2.4], beam: [5, 0.8, 3.6], hoop: [5, -0.8, 5], trapeze: [5, -1.2, 3.8], balloon: [5, -0.4, 4.6], mill: [5, -0.5, 5.4], spike: [5, -1.3, 3.8], portal: [6, 0.4, 5] }[kind];
      const z = N / box[2]; g.setTransform(k * z, 0, 0, -k * z, k * (N / 2 - box[0] * z), k * (N / 2 + box[1] * z));
      root.Art.HAZARD[W.hazard(m, q).kind](g, W.hazard(m, q), 0.6, 1.1 / z, 1, null, { t: 0, tilt: 45 });
    }

    // ---- Предметы на рисунке
    const grips = () => map.things.flatMap((q, i) => q.kind === 'portal' ? [{ i, x: q.x, y: q.y }, { i, x: q.ox, y: q.oy, out: true }] : [{ i, x: q.x, y: q.y }]);
    function down(e) {
      if (!map || $('edit').hidden) return;
      let best = null, far = 34; for (const g of grips()) { const [x, y] = host.toScreen(g.x, g.y), d = Math.hypot(e.clientX - x, e.clientY - y); if (d < far) { far = d; best = g; } }
      if (!best) { if (pick >= 0) { pick = -1; paint(); } return; }
      const q = map.things[best.i], at = host.toWorld(e.clientX, e.clientY); drag = { id: e.pointerId, q, out: best.out, dx: best.x - at[0], dy: best.y - at[1] };
      if (pick !== best.i || tab !== 'things') { pick = best.i; tab = 'things'; host.sfx('ui'); paint(); }
    }
    function move(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const at = host.toWorld(e.clientX, e.clientY); shift(drag.q, drag.out, at[0] + drag.dx, at[1] + drag.dy);
    }
    function shift(q, out, x, y) { if (out) { q.ox = x; q.oy = y; } else { q.x = x; q.y = y; } W.place(map, q); changed(); }
    const up = () => { drag = null; };
    /** Клавиши: N следующий предмет, стрелки двигают, Delete убирает. */
    function key(e) {
      if ($('edit').hidden || e.target.matches && e.target.matches('input, textarea')) return false;
      const q = chosen(), step = { ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.code];
      if (e.code === 'KeyN' && map.things.length) { tab = 'things'; pick = (pick + 1) % map.things.length; paint(); return true; }
      if (q && step) { const out = e.shiftKey && q.kind === 'portal'; shift(q, out, (out ? q.ox : q.x) + step[0], (out ? q.oy : q.y) + step[1]); return true; }
      if (q && (e.code === 'Delete' || e.code === 'Backspace')) { map.things.splice(pick, 1); pick = -1; changed(); paint(); return true; }
      if (e.code === 'Escape') { if (q) { pick = -1; paint(); } else list(); return true; }
      return false;
    }
    /** Кружки вокруг предметов: за них тянут. Выбранный обведён жирно. */
    function draw(ctx) {
      if (!map) return;
      for (const g of grips()) {
        const [x, y] = host.toScreen(g.x, g.y), on = g.i === pick; ctx.beginPath(); ctx.arc(x, y, on ? 21 : 17, 0, 7); ctx.setLineDash(on ? [] : [5, 5]); ctx.lineWidth = on ? 2.8 : 1.7; ctx.strokeStyle = `rgba(46,46,50,${on ? 0.95 : 0.7})`; ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    $('mineNew').addEventListener('click', () => { host.sfx('ui'); fresh(); }); $('mineAdd').addEventListener('click', () => { host.sfx('ui'); paste(); }); $('mineBack').addEventListener('click', () => { host.sfx('ui'); host.levels(); });
    $('editBack').addEventListener('click', () => { host.sfx('ui'); list(); }); $('editPlay').addEventListener('click', () => { host.sfx('ui'); host.play(map); });
    return { list, open, down, move, up, key, draw, nameOf, get map() { return map; }, get dragging() { return !!drag; } };
  }
  root.Editor = { create };
})(globalThis);
