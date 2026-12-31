// Telegram вокруг игры: полный экран, кнопка «Назад», пауза, реклама Adsgram, покупка за Stars.
// Правило показа живёт в js/ads.js, общее с iPhone.
(function (root) {
  'use strict';
  const PAPER = '#f3f0e7', SDK = 'https://sad.adsgram.ai/js/sad.min.js', RETRY = 2500;
  const doc = root.document;
  /** null: страница открыта в обычном браузере, без подписанных данных запуска. */
  const app = () => { const a = root.Telegram && root.Telegram.WebApp; return a && a.initData ? a : null; };
  const has = (tg, v) => { try { return tg.isVersionAtLeast(v); } catch (e) { return false; } };
  const quiet = f => { try { f(); } catch (e) { console.warn('[tg]', e); } };

  /** Экран: на телефоне полный, просим снова при касании, потому что первую просьбу Telegram может пропустить. */
  function screen(tg) {
    quiet(() => tg.ready()); quiet(() => tg.expand());
    if (has(tg, '7.7')) quiet(() => tg.disableVerticalSwipes()); // человечка тянут вниз, игра не должна закрываться
    if (has(tg, '6.1')) quiet(() => { tg.setHeaderColor(PAPER); tg.setBackgroundColor(PAPER); });
    if (has(tg, '7.10')) quiet(() => tg.setBottomBarColor(PAPER));
    if (!has(tg, '8.0') || !['ios', 'android'].includes(tg.platform)) return;
    let at = -Infinity, never = false;
    const ask = () => { if (never || tg.isFullscreen || Date.now() - at < RETRY) return; at = Date.now(); quiet(() => tg.requestFullscreen()); };
    tg.onEvent('fullscreenFailed', e => { if (e && e.error === 'UNSUPPORTED') never = true; });
    tg.onEvent('activated', ask); doc.addEventListener('pointerdown', ask, true); ask();
  }

  /** Размер окна в Telegram меняется и без события resize: сверяем сами. */
  function watchSize(tg) {
    const size = () => `${root.innerWidth}x${root.innerHeight}`;
    let was = size();
    const look = () => { if (size() !== was) { was = size(); root.dispatchEvent(new Event('resize')); } };
    root.addEventListener('resize', () => { was = size(); });
    for (const e of ['viewportChanged', 'fullscreenChanged']) tg.onEvent(e, look);
    setInterval(look, 500);
  }

  let lastAd = 'ещё не просили';
  const loadSdk = () => root.Adsgram ? Promise.resolve(root.Adsgram) : new Promise(ok => {
    const s = doc.createElement('script'); s.src = SDK; s.async = true;
    s.onload = () => ok(root.Adsgram || null); s.onerror = () => ok(null); doc.head.append(s);
  });
  /** Игрок ролик видел: в том числе если закрыл раньше, тогда Adsgram отвечает отказом без ошибки. */
  const wasSeen = r => !!r && r.error === false && (!!r.done || r.state === 'playing' || r.state === 'destroy');

  function platform(tg, saves, config, onChange) {
    async function ask(path, more) {
      const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 20000);
      try {
        const r = await fetch(config.api + path, { method: 'POST', signal: stop.signal, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...more, initData: tg.initData }) });
        return r.ok ? await r.json() : null;
      } catch (e) { return null; } finally { clearTimeout(timer); }
    }
    /** О неоплаченных покупках Telegram боту не говорит: пишем строку в журнал сервера. Игрок этого не ждёт. */
    const unpaid = (result, why) => { ask('/api/purchase-log', { result, why }); return result; };
    const paid = () => { saves.asked = false; saves.buyNoAds(); onChange(); };
    let block = null;
    async function restore() {
      const r = await ask('/api/restore');
      if (!r) return 'failed';
      saves.asked = false;
      if (r.paid !== true) return 'nothing';
      paid(); return 'restored';
    }
    const base = { policy: config.policy };
    if (!config.adBlock) return Object.assign(base, { noAds: () => true }); // рекламы ещё нет, и убирать нечего
    return Object.assign(base, {
      noAds: () => saves.noAds,
      price: () => `${config.stars} ⭐`,
      async showInterstitial(onSeen) {
        let r = null, why = '';
        try {
          if (!block) {
            const sdk = await loadSdk();
            if (sdk) { block = sdk.init({ blockId: config.adBlock, debug: !!config.adTest }); if (block.addEventListener) block.addEventListener('onStart', () => onSeenNow()); }
          }
          onSeenNow = onSeen;
          if (block) r = await block.show(); else why = 'скрипт не загрузился';
        } catch (e) { if (e && typeof e === 'object') r = e; why = (r && r.description) || String(e); }
        const seen = wasSeen(r);
        lastAd = `${new Date().toLocaleTimeString()} ${seen ? 'показан' : 'нет'} ${why || (r && r.description) || ''}`;
        return seen;
      },
      async buyNoAds() {
        if (!tg.openInvoice || !has(tg, '6.1')) return unpaid('failed', 'old-telegram');
        const r = await ask('/api/invoice');
        if (!r || typeof r.link !== 'string') return unpaid('failed', 'no-invoice');
        saves.asked = true;
        const status = await new Promise(ok => { try { tg.openInvoice(r.link, ok); } catch (e) { ok('failed'); } });
        if (status === 'paid') { paid(); return 'bought'; }
        if (status === 'cancelled') saves.asked = false;
        return unpaid(status === 'cancelled' || status === 'pending' ? status : 'failed', 'sheet');
      },
      restore,
      /** Прошлый счёт остался без ответа: тихо спрашиваем сервер. */
      check() { if (saves.asked && !saves.noAds) restore(); },
    });
  }
  let onSeenNow = () => {};

  /** Кнопка «Назад» в шапке Telegram: закрывает то, что открыто, потом ведёт на первый экран, а с него выходит из игры. */
  function back(game, close) {
    const open = id => !doc.getElementById(id).hidden;
    const esc = () => root.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', key: 'Escape' }));
    if (game.state === 'intro') return esc();
    if (['bag', 'levels', 'mine', 'edit', 'film'].some(open)) return esc();
    if (game.state === 'title') return close();
    doc.getElementById('home').click();
  }

  /** Запасное правило, включает adAfterWins в config.json: первый ролик после стольких побед на любых уровнях, дальше паузу держит js/ads.js.
   *  Игра спрашивает win один раз за победу. Счёт лежит в сохранении рядом со временем последнего ролика. */
  function countWins(game, saves, need) {
    const rule = game.ads.win;
    game.ads.config.fromLevel = 1;
    game.ads.win = level => {
      const s = Object.assign({ lastAt: 0, wins: 0 }, game.save.ads);
      s.wins = Math.min(need, s.wins + 1); game.save.ads = s;
      saves.setItem('cliff-leap-v1', JSON.stringify(game.save));
      return s.wins >= need && rule(level);
    };
  }

  /** После загрузки игры. */
  function start(tg, saves, config) {
    const game = root.Game, shop = platform(tg, saves, config, game.paintShop);
    if (config.adAfterWins) countWins(game, saves, config.adAfterWins); // 0: правило как на iPhone, с 3-го уровня
    game.ads.use(shop); game.paintShop(); if (shop.check) shop.check();
    watchSize(tg);
    // Свернули: звук и голос молчат, сохранение уходит сразу. Старый Telegram сообщает об этом только через visibilitychange
    const away = () => { saves.flush(); root.Voice.stop(); root.Sound.sleep(true); };
    if (has(tg, '8.0')) { tg.onEvent('deactivated', away); tg.onEvent('activated', () => { if (!doc.hidden) root.Sound.sleep(false); }); }
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) saves.flush(); });
    const close = () => Promise.race([saves.flush(), new Promise(r => setTimeout(r, 1500))]).then(() => tg.close());
    if (has(tg, '6.1')) quiet(() => { tg.BackButton.onClick(() => back(game, close)); tg.BackButton.show(); });
    doc.getElementById('policy').addEventListener('click', e => { if (tg.openLink) { e.preventDefault(); tg.openLink(config.policy); } });
    if (tg.initDataUnsafe.start_param === 'debug') {
      const box = doc.createElement('pre'); box.id = 'tgDebug'; doc.body.append(box);
      setInterval(() => { box.textContent = `Telegram ${tg.version} ${tg.platform}, ${root.innerWidth}x${root.innerHeight}, fullscreen ${!!tg.isFullscreen}\nинсеты ${JSON.stringify([tg.safeAreaInset, tg.contentSafeAreaInset])}\nблок ${config.adBlock || 'нет'}, ролик: ${lastAd}\nоблако ${saves.online}, без рекламы ${saves.noAds}`; }, 500);
    }
  }
  root.TgShell = { app, has, screen, start, wasSeen };
})(globalThis);
