// Голос подруги: записи voice/<ключ>.mp3. Список записей в voice-files.js, его обновляет node tools/voice.js.
(function (root) {
  'use strict';
  const files = root.VoiceFiles || [], cache = {}, count = {};
  let on = true, muted = false, ctx = null, out = null, now = null, turn = 0;

  function attach(c, dest) { ctx = c; out = dest; }
  const quiet = v => root.Music.duck(v ? 0.25 : 1); // на время реплики музыка тише
  function stop() {
    turn++;
    if (now) { const n = now; now = null; n.stop(); }
    quiet(false);
  }
  const load = key => cache[key] = cache[key] || fetch(`voice/${key}.mp3`).then(r => { if (!r.ok) throw new Error(key); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b));
  /** Говорит реплику, прошлую обрывает. Без записи молчит. */
  function say(key) {
    stop();
    const my = turn;
    if (!on || muted || !ctx || document.hidden || !files.includes(key)) return;
    load(key).then(buf => {
      if (my !== turn) return;
      now = ctx.createBufferSource(); now.buffer = buf; now.connect(out); now.onended = () => { if (my === turn) { now = null; quiet(false); } };
      quiet(true); now.start();
    }).catch(() => { delete cache[key]; });
  }
  /** Следующая реплика группы по кругу: any('dead') это dead1, dead2, ... */
  function any(group) {
    const keys = files.filter(k => k.replace(/\d+$/, '') === group);
    if (!keys.length) return;
    if (count[group] === undefined) count[group] = Math.floor(Math.random() * keys.length);
    say(keys[count[group]++ % keys.length]);
  }
  const enable = v => { on = v; if (!v) stop(); };
  const mute = v => { muted = v; if (v) stop(); };
  root.Voice = { attach, say, any, stop, enable, mute, get speaking() { return !!now; } };
})(globalThis);
