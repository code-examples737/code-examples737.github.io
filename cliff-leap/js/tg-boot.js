// Запуск: Telegram, сохранения из облака, потом файлы игры по порядку.
(async function (root) {
  'use strict';
  const config = root.TG_CONFIG, tg = root.TgShell.app();
  let saves = null;
  if (tg) {
    root.TgShell.screen(tg);
    let local = null; try { local = root.localStorage; } catch (e) { /* хватит облака */ }
    const user = tg.initDataUnsafe.user || {};
    saves = root.TgCloud.create({ cloud: root.TgShell.has(tg, '6.9') ? tg.CloudStorage : null, user: String(user.id || ''), local, key: 'cliff-leap-v1' });
    await saves.hydrate();
    root.GameStorage = saves;
  }
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = ok; s.onerror = () => no(new Error(src)); document.body.append(s); });
  try {
    await Promise.all(config.scripts.map(src => load(src).then(() => {
      if (!tg || !/\/lang\.js/.test(src)) return;
      const NOTHING = { en: 'No purchase found on this Telegram account', uk: 'На цьому акаунті Telegram покупки немає', ru: 'На этом аккаунте Telegram покупки нет', pl: 'Na tym koncie Telegram nie ma zakupu', de: 'Kein Kauf auf diesem Telegram-Konto gefunden', es: 'No hay ninguna compra en esta cuenta de Telegram' };
      for (const code in NOTHING) if (root.Lang.TEXT[code]) root.Lang.TEXT[code].shop.nothing = NOTHING[code];
    })));
    if (tg) root.TgShell.start(tg, saves, config);
  } catch (e) {
    console.error(e);
    const p = document.createElement('p'); p.id = 'tgError'; p.textContent = 'Could not load the game. Close it and open it again. / Игра не загрузилась. Закрой её и открой ещё раз.'; document.body.append(p);
  }
})(globalThis);
