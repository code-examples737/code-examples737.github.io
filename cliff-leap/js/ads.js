// Реклама и «No Ads». Всё в игре бесплатно, покупка только убирает рекламу.
// Правило показа живёт здесь, платформа лишь показывает ролик. На обычной веб-странице платформы нет,
// поэтому нет ни рекламы, ни кнопки покупки.
(function (root) {
  'use strict';

  const CONFIG = {
    fromLevel: 3,       // победы на уровнях до этого всегда без рекламы
    minGapSeconds: 180, // не чаще раза в столько секунд
    delaySeconds: 1,    // пауза между победой и роликом
    giveUpSeconds: 120, // платформа молчит дольше: идём дальше, показа не было
  };

  /**
   * store: { load(), save(state) }, где state = { lastAt }: игра хранит его между запусками; now: время в мс.
   * Платформа: { showInterstitial(seen): Promise<boolean> (true, если игрок ролик увидел; seen() зовут, как только ролик открылся),
   *              noAds(): boolean, price?(): string,
   *              buyNoAds?(), restore?(): Promise<'bought'|'restored'|'nothing'|'pending'|'cancelled'|'failed'>,
   *              canAskPrivacy?(): boolean, askPrivacy?(): Promise, policy?: ссылка на политику конфиденциальности }.
   * buyNoAds есть только там, где есть покупка.
   */
  function create(store, now, config) {
    const c = Object.assign({}, CONFIG, config);
    let platform = null, busy = false;
    const read = () => Object.assign({ lastAt: 0 }, store.load());
    const paid = () => !!(platform && platform.noAds && platform.noAds());

    const mark = () => { const s = read(); s.lastAt = now(); store.save(s); };

    /** Пора ли показать ролик после победы на этом уровне. */
    function win(level) {
      if (!platform || busy || paid() || !(level >= c.fromLevel)) return false;
      const s = read(), gap = now() - s.lastAt;
      return !s.lastAt || gap < 0 || gap >= c.minGapSeconds * 1000; // gap < 0: часы перевели назад
    }

    /** Показывает ролик. Отсчёт паузы начинает только ролик, который игрок правда увидел: с открытия, чтобы закрытая посреди ролика игра паузу помнила, и заново с конца. */
    async function show() {
      if (!platform || busy) return false;
      busy = true;
      let shown = false, timer;
      try {
        const late = new Promise(r => { timer = setTimeout(() => r(false), c.giveUpSeconds * 1000); });
        shown = await Promise.race([Promise.resolve(platform.showInterstitial(mark)), late]) === true;
      } catch (e) { shown = false; }
      clearTimeout(timer);
      if (shown) mark();
      busy = false;
      return shown;
    }

    /** Просьба к магазину. Вторую, пока идёт первая, не посылаем; ошибка превращается в ответ 'failed'. */
    let asking = false;
    async function ask(what) {
      if (asking || !platform || !platform[what]) return 'cancelled';
      asking = true;
      try { return await platform[what]() || 'done'; } catch (e) { return 'failed'; } finally { asking = false; }
    }

    return {
      config: c, win, show,
      use(p) { platform = p || null; },
      /** Кнопка «No Ads» нужна только там, где есть что убирать и чем платить: без цены из магазина её нет. */
      canBuy: () => !!(platform && platform.buyNoAds && !paid() && (!platform.price || platform.price())),
      canRestore: () => !!(platform && platform.restore && !paid()),
      canAskPrivacy: () => !!(platform && platform.canAskPrivacy && platform.canAskPrivacy()),
      policy: () => (platform && platform.policy) || '',
      price: () => (platform && platform.price && platform.price()) || '',
      buy: () => ask('buyNoAds'), restore: () => ask('restore'), askPrivacy: () => ask('askPrivacy'),
    };
  }

  const api = { CONFIG, create };
  root.Ads = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
