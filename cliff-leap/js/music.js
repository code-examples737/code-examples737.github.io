// Музыка по локациям: темы записаны нотами, играет их Web Audio, файлов нет.
// Мелодии свои. Такты отделены |, нота*длина в долях u, «-» пауза. Аккорды по одному на такт, «A/B» делит такт пополам.
(function (root) {
  'use strict';
  const THEMES = {
    // крадётся на цыпочках
    sneak: { vol: 1.55, bpm: 112, beats: 4, u: 0.5, lead: 'pluck', beat: 'tiptoe', drum: 'tick', chords: 'Am Am Dm E7 Am F Dm E7/Am',
      tune: 'A4 - C5 - E5 D#5 E5 - | A4 - C5 - D5*2 -*2 | D5 - F5 - A5 G#5 A5 - | G#5 - F5 - E5*2 -*2 | E5 F5 E5 C5 A4*2 -*2 | F5 G5 F5 C5 A4*2 -*2 | D5 E5 F5 D5 B4 D5 F5 - | E5 D5 C5 B4 A4*2 -*2' },
    // ветер и каньон: свист и галоп
    canyon: { bpm: 126, beats: 4, u: 0.5, lead: 'whistle', beat: 'gallop', drum: 'hoof', chords: 'Em G C B Em Am C/B Em',
      tune: 'E5*3 F#5 G5*2 E5*2 | D5*3 E5 B4*4 | C5*3 D5 E5*2 G5*2 | F#5*6 -*2 | G5*3 A5 B5*2 G5*2 | A5*3 G5 E5*4 | C5*2 D5*2 E5*2 D#5*2 | E5*6 -*2' },
    // балкон и башня: шагающий бас
    city: { bpm: 126, beats: 4, u: 0.5, swing: 0.16, lead: 'vibes', beat: 'walk', drum: 'swing', chords: 'Dm7 G7 Cj7 A7 Dm7 G7 Cj7 Cj7',
      tune: 'F5 E5 D5 A4 C5*2 -*2 | B4 D5 F5 A5 G5*2 -*2 | E5*2 G5 E5 B4*2 C5*2 | C#5 E5 G5 A#5 A5*2 -*2 | F5 - F5 E5 D5 C5 A4 - | B4 C5 C#5 D5 F5*2 D5*2 | E5*4 -*2 G4 A4 | C5*2 -*6' },
    // море: матросская на шесть восьмых
    sea: { bpm: 230, beats: 6, u: 1, lead: 'reed', beat: 'jig', drum: 'stomp', chords: 'Am G Am Em Am G F/E7 Am',
      tune: 'A4*2 B4 C5*2 D5 | B4*2 G4 G4*3 | A4*2 B4 C5*2 E5 | E5*3 B4*3 | C5*2 D5 E5*2 A5 | G5*2 E5 D5*3 | C5*2 A4 B4*2 G#4 | A4*3 -*3' },
    farm: { vol: 1.4, bpm: 138, beats: 4, u: 0.5, lead: 'banjo', beat: 'oompah', drum: 'brush', chords: 'G G C D G Em C/D G',
      tune: 'G4 B4 D5 B4 G5*2 D5*2 | E5 D5 B4 A4 G4*2 -*2 | C5 E5 G5 E5 C5*2 E5*2 | D5 C5 A4 F#4 D4*2 -*2 | G4 B4 D5 B4 G5*2 D5*2 | E5 G5 E5 D5 B4*2 D5*2 | C5 B4 A4 G4 F#4 A4 D5 C5 | B4 G4 G4*2 G5*2 -*2' },
    forest: { bpm: 118, beats: 3, u: 1, lead: 'flute', beat: 'waltz', drum: '', chords: 'F F A# C Gm A# C F',
      tune: 'A5*2 G5 | F5*2 C5 | D5 F5 A5 | G5*3 | A#5*2 A5 | G5 F5 D5 | E5 G5 C5 | F5*3' },
    mine: { bpm: 92, beats: 4, u: 0.5, lead: 'brass', beat: 'march', drum: 'anvil', chords: 'Dm Dm Dm Gm Dm Gm Gm/A7 Dm',
      tune: 'D4*2 F4 G4 A4*4 | A4*2 G4 F4 D4*4 | D4*2 F4 G4 A4*2 C5*2 | A#4*2 A4*2 G4*4 | D5*3 C5 A4*4 | A#4*3 A4 G4*4 | F4*2 G4*2 E4*2 C#4*2 | D4*6 -*2' },
    // озеро: музыкальная шкатулка
    lake: { vol: 1.2, bpm: 88, beats: 3, u: 1, lead: 'box', beat: 'arp', drum: '', chords: 'E A F#m B E A B E',
      tune: 'E5 G#5 B5 | C#6*2 B5 | F#5 A5 C#6 | B5*3 | E5 G#5 B5 | E6*2 C#6 | A5 F#5 D#5 | E5*3' },
    // цирк: быстрый марш, паровой орган, ум-па
    circus: { vol: 1.25, bpm: 168, beats: 4, u: 0.5, lead: 'organ', beat: 'oompah', drum: 'parade', chords: 'C C G7 C C/F C G7 C F A# C7 F F A# C7 F',
      tune: 'G5 F#5 G5 G#5 A5*2 G5*2 | E5 D#5 E5 F5 G5*2 -*2 | F5 E5 F5 F#5 G5*2 D5*2 | E5 G5 C6 G5 E5*2 -*2 | G5 F#5 G5 G#5 A5*2 C6*2 | B5 A#5 A5 G#5 G5*2 E5*2 | D5 E5 F5 F#5 G5 A5 B5 D6 | C6*2 G5*2 C6*2 -*2 | A5*2 C6*2 F6*3 E6 | D6 C#6 D6 A5 C6*2 -*2 | A#5*2 G5*2 E6*3 D6 | C6 B5 C6 D6 A5*2 -*2 | A5*2 C6*2 F6*3 E6 | D6 E6 F6 E6 D6*2 A#5*2 | C6 A5 C6 A5 G5 A#5 E5 G5 | F5*2 A5 C6 F6*2 -*2' },
    cave: { bpm: 66, beats: 4, u: 0.5, lead: 'box', beat: 'drone', drum: 'drip', echo: 0.45, chords: 'Bm Bm F#m Em D Em F#7 Bm',
      tune: 'B4*2 -*2 F#5*2 -*2 | -*4 E5*2 D5*2 | C#5*4 -*4 | -*2 G5*2 F#5*4 | B4*2 D5*2 A5*4 | G5*2 -*2 E5*4 | C#5*2 D5*2 A#4*4 | B4*6 -*2' },
    mill: { vol: 1.35, bpm: 132, beats: 4, u: 0.5, lead: 'reed', beat: 'oompah', drum: 'stomp4', chords: 'Am E7 Dm E7/Am C G Dm/E7 Am',
      tune: 'A4 C5 E5 C5 A5*2 E5*2 | F5 E5 D5 C5 B4*2 E5*2 | D5 F5 A5 F5 D5*2 F5*2 | E5 D5 C5 B4 A4*4 | C5 E5 G5 E5 C6*2 G5*2 | A5 G5 F5 E5 D5*2 G5*2 | F5 E5 D5 F5 E5 D5 C5 B4 | A4*2 E5*2 A5*2 -*2' },
  };
  const BY_SCENE = { balcony: 'city', tower: 'city', sea: 'sea', farm: 'farm', forest: 'forest', mine: 'mine', lake: 'lake', circus: 'circus', cave: 'cave', yard: 'mine', mirror: 'cave', mill: 'mill' };
  /** Тема уровня: по локации, а в открытых местах по ветру. */
  const themeOf = level => BY_SCENE[level.scene] || (level.wind ? 'canyon' : 'sneak');

  const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const pitch = s => STEP[s[0]] + (s[1] === '#' ? 1 : 0);
  const midi = s => pitch(s) + 12 * (+s.slice(-1) + 1);
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  const KIND = { '': [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], j7: [0, 4, 7, 11] };
  function chord(s) { const r = s.match(/^([A-G]#?)(.*)$/), p = pitch(r[1]); return KIND[r[2]].map(i => p + i); }

  // Аккомпанемент: [доля, что: 0 бас, 1 бас на квинте, 2 аккорд, 3+ отдельные ноты аккорда, длина, громкость]
  const BEATS = {
    tiptoe: [[0, 0, 0.4, 1], [1, 2, 0.2, 0.7], [2, 1, 0.4, 0.8], [3, 2, 0.2, 0.7]],
    gallop: [[0, 0, 0.4, 1], [0.5, 0, 0.2, 0.6], [0.75, 0, 0.2, 0.6], [1, 2, 0.3, 0.6], [2, 1, 0.4, 0.9], [2.5, 1, 0.2, 0.6], [2.75, 1, 0.2, 0.6], [3, 2, 0.3, 0.6]],
    walk: [[0, 0, 0.9, 1], [1, 4, 0.9, 0.8], [2, 5, 0.9, 0.9], [3, 4, 0.9, 0.8], [1.5, 2, 0.2, 0.5], [3.5, 2, 0.2, 0.45]],
    jig: [[0, 0, 1.6, 1], [2, 2, 0.5, 0.5], [3, 1, 1.6, 0.9], [5, 2, 0.5, 0.5]],
    oompah: [[0, 0, 0.6, 1], [1, 2, 0.3, 0.7], [2, 1, 0.6, 0.9], [3, 2, 0.3, 0.7]],
    waltz: [[0, 0, 0.9, 0.9], [1, 2, 0.4, 0.5], [2, 2, 0.4, 0.5]],
    march: [[0, 0, 0.9, 1], [1, 0, 0.4, 0.6], [2, 1, 0.9, 1], [3, 0, 0.4, 0.6]],
    arp: [[0, 0, 2.5, 0.6], [0.5, 7, 0.5, 0.3], [1.5, 8, 0.5, 0.3], [2.5, 9, 0.5, 0.3]],
    drone: [[0, 0, 4, 0.8], [0, 6, 4, 0.5]],
  };
  const DRUMS = {
    tick: [[1, 'tick', 0.5], [3, 'tick', 0.5], [3.5, 'tick', 0.3]],
    hoof: [[0, 'clop', 0.8], [0.5, 'clop', 0.4], [0.75, 'clop', 0.5], [2, 'clop', 0.8], [2.5, 'clop', 0.4], [2.75, 'clop', 0.5]],
    swing: [[0, 'hat', 0.5], [1, 'hat', 0.7], [1.66, 'hat', 0.35], [2, 'hat', 0.5], [3, 'hat', 0.7], [3.66, 'hat', 0.35]],
    stomp: [[0, 'kick', 0.8], [3, 'kick', 0.5], [5, 'hat', 0.4]],
    stomp4: [[0, 'kick', 0.8], [1, 'hat', 0.4], [2, 'kick', 0.7], [3, 'hat', 0.4]],
    brush: [[1, 'snare', 0.4], [3, 'snare', 0.4], [3.5, 'snare', 0.2]],
    anvil: [[0, 'kick', 0.9], [1, 'clank', 0.7], [2, 'kick', 0.9], [3, 'clank', 0.7]],
    parade: [[0, 'kick', 0.8], [1, 'snare', 0.55], [2, 'kick', 0.7], [3, 'snare', 0.55], [3.5, 'snare', 0.35]],
    drip: [[1.5, 'drip', 0.6], [3.25, 'drip', 0.4]],
  };

  /** Один проход темы: ноты {at, len, m, v, who} и удары {at, drum, v}, время в секундах. pass меняет расклад, чтобы не надоедало. */
  function score(name, pass) {
    const T = THEMES[name], sec = 60 / T.bpm, out = [], bars = T.tune.split('|'), chords = T.chords.split(' ');
    const swing = b => T.swing && b % 1 === 0.5 ? b + T.swing : b;
    const turn = pass % 4, solo = turn !== 2 || bars.length > 8;
    bars.forEach((bar, i) => {
      const at = i * T.beats, pair = chords[i].split('/').map(chord), here = b => pair[pair.length > 1 && b >= T.beats / 2 ? 1 : 0];
      let b = 0;
      for (const tok of bar.trim().split(/\s+/)) {
        const [n, k] = tok.split('*'), len = (+k || 1) * T.u;
        if (n !== '-' && solo) {
          const m = midi(n) + (turn === 3 && bars.length <= 8 && T.lead !== 'box' ? -12 : 0);
          out.push({ at: at + swing(b), len, m, v: 1, who: T.lead });
          if (turn === 1 && len >= T.u * 2) { // второй голос: ближайшая нота аккорда снизу
            let d = m - 3; while (!here(b).some(p => (d - p) % 12 === 0)) d--;
            out.push({ at: at + swing(b), len, m: d, v: 0.5, who: T.lead });
          }
        }
        b += len;
      }
      for (const [q, what, len, v] of BEATS[T.beat]) {
        const c = here(q), low = 48 + (c[0] >= 5 ? c[0] - 12 : c[0]);
        if (what === 2) for (const p of c.slice(0, 3)) out.push({ at: at + swing(q), len, m: 55 + (p - 55 % 12 + 24) % 12, v: v * 0.55, who: 'chord' });
        else if (what === 6) for (const p of c.slice(0, 3)) out.push({ at: at + q, len, m: 48 + p % 12, v: v * 0.5, who: 'pad' });
        else if (what >= 7) out.push({ at: at + q, len, m: 60 + (c[(what - 7) % c.length]) % 12, v, who: 'box' });
        else out.push({ at: at + q, len, m: what === 0 ? low : what === 1 ? low + 7 - (low > 47 ? 12 : 0) : low + c[what - 3] - c[0], v, who: 'bass' });
      }
      for (const [q, drum, v] of DRUMS[T.drum] || []) out.push({ at: at + q, drum, v });
    });
    for (const n of out) { n.at *= sec; if (n.len) n.len *= sec; }
    return { notes: out.sort((a, b) => a.at - b.at), length: bars.length * T.beats * sec };
  }

  // ---- Инструменты. [форма волны, обертоны [множитель, доля], атака, удержание 0..1 (0: щипок), спад, фильтр, громкость]
  const VOICE = {
    pluck: ['triangle', [[1, 1], [2, 0.25]], 0.004, 0, 0.32, 2600, 0.34],
    banjo: ['sawtooth', [[1, 0.6], [2.01, 0.3]], 0.002, 0, 0.26, 2900, 0.2],
    vibes: ['sine', [[1, 1], [4, 0.14]], 0.003, 0, 0.7, 6000, 0.3],
    box: ['sine', [[1, 1], [3.01, 0.2], [5.4, 0.05]], 0.002, 0, 1.3, 7000, 0.22],
    whistle: ['sine', [[1, 1], [2, 0.04]], 0.05, 0.8, 0.12, 5000, 0.2, 5.5],
    flute: ['sine', [[1, 1], [2, 0.16], [3, 0.05]], 0.06, 0.8, 0.14, 4000, 0.22, 5],
    reed: ['sawtooth', [[1, 0.5], [1.006, 0.5]], 0.03, 0.75, 0.07, 1900, 0.13],
    organ: ['square', [[1, 0.5], [2.004, 0.3], [0.5, 0.15]], 0.012, 0.75, 0.06, 2700, 0.13, 6],
    brass: ['sawtooth', [[1, 0.6], [0.5, 0.4]], 0.04, 0.7, 0.1, 900, 0.24],
    chord: ['triangle', [[1, 1]], 0.006, 0, 0.18, 2200, 0.17],
    pad: ['triangle', [[1, 0.6], [1.004, 0.4]], 0.8, 0.8, 1.2, 700, 0.12],
    bass: ['triangle', [[1, 1], [2, 0.3]], 0.008, 0.45, 0.1, 900, 0.4],
  };
  function sing(ctx, dest, n, at) {
    const [type, parts, attack, hold, decay, cut, loud, vib] = VOICE[n.who], g = ctx.createGain(), f = ctx.createBiquadFilter(), top = loud * n.v;
    const stay = hold ? Math.max(attack + 0.02, n.len * 0.88) : attack, end = at + stay + decay;
    g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(top, at + attack);
    if (hold) { g.gain.linearRampToValueAtTime(top * hold, at + stay); }
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    f.type = 'lowpass'; f.frequency.value = cut; f.connect(g); g.connect(dest);
    let wob = null;
    if (vib && n.len > 0.25) { wob = ctx.createOscillator(); const k = ctx.createGain(); wob.frequency.value = vib; k.gain.value = hz(n.m) * 0.006; wob.connect(k); wob.k = k; wob.start(at + 0.12); wob.stop(end); }
    for (const [mul, a] of parts) {
      const o = ctx.createOscillator(), k = ctx.createGain(); o.type = type; o.frequency.value = hz(n.m) * mul; k.gain.value = a;
      if (wob) wob.k.connect(o.frequency);
      o.connect(k); k.connect(f); o.start(at); o.stop(end + 0.02);
    }
  }
  let noise = null;
  // [шум: фильтр, частота, длина, громкость] и [тон: от, до, длина, громкость]
  const HIT = {
    tick: [['bandpass', 2600, 0.03, 0.3]], clop: [['bandpass', 1100, 0.04, 0.28], [700, 420, 0.05, 0.16]], hat: [['highpass', 7000, 0.05, 0.12]],
    snare: [['bandpass', 2100, 0.1, 0.34], [210, 150, 0.06, 0.12]], kick: [[120, 45, 0.14, 0.5]],
    clank: [[1870, 1850, 0.3, 0.06], [2710, 2690, 0.2, 0.05], ['highpass', 5000, 0.03, 0.16]], drip: [[900, 1700, 0.07, 0.16]],
  };
  function knock(ctx, dest, n, at) {
    if (!noise || noise.sampleRate !== ctx.sampleRate) { noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    for (const [a, b, len, v] of HIT[n.drum]) {
      const g = ctx.createGain(); g.gain.setValueAtTime(v * n.v, at); g.gain.exponentialRampToValueAtTime(0.0001, at + len); g.connect(dest);
      if (typeof a === 'string') { const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(); s.buffer = noise; f.type = a; f.frequency.value = b; s.connect(f); f.connect(g); s.start(at, at * 7 % 0.8); s.stop(at + len + 0.01); }
      else { const o = ctx.createOscillator(); o.frequency.setValueAtTime(a, at); o.frequency.exponentialRampToValueAtTime(b, at + len); o.connect(g); o.start(at); o.stop(at + len + 0.01); }
    }
  }
  const emit = (ctx, dest, n, at) => n.drum ? knock(ctx, dest, n, at) : sing(ctx, dest, n, at);
  /** Шина темы: своя громкость и, где нужно, эхо. */
  function busFor(ctx, dest, name) {
    const g = ctx.createGain(), e = THEMES[name].echo; g.gain.value = THEMES[name].vol || 1; g.connect(dest);
    if (e) { const d = ctx.createDelay(1), k = ctx.createGain(); d.delayTime.value = 0.42; k.gain.value = e; g.connect(d); d.connect(k); k.connect(d); k.connect(dest); }
    return g;
  }

  // ---- Проигрыватель
  const LOUD = 0.5, AHEAD = 0.5;
  let ctx = null, master = null, on = true, low = 1, want = '', now = null;
  const level = () => { if (master) master.gain.setTargetAtTime(on ? LOUD * low : 0, ctx.currentTime, 0.12); };
  /** Подключается к звуку игры, когда браузер его разрешил. */
  function attach(c, dest) { if (ctx) return; ctx = c; master = ctx.createGain(); master.gain.value = 0; master.connect(dest); level(); setInterval(pump, 120); pump(); }
  function pump() {
    if (!ctx || ctx.state !== 'running') return;
    const t = ctx.currentTime, name = on ? want : '';
    if (now && now.name !== name) { now.bus.gain.setTargetAtTime(0, t, 0.15); const old = now.bus; setTimeout(() => old.disconnect(), 1500); now = null; }
    if (!name) return;
    if (!now) now = { name, bus: busFor(ctx, master, name), pass: 0, i: 0, t0: t + 0.15, part: score(name, 0) };
    for (;;) {
      const n = now.part.notes[now.i];
      if (!n) { now.t0 += now.part.length; now.pass++; now.i = 0; now.part = score(name, now.pass); continue; }
      const at = now.t0 + n.at;
      if (at > t + AHEAD) break;
      now.i++;
      if (at >= t - 0.02) emit(ctx, now.bus, n, Math.max(at, t));
    }
  }
  const play = name => { want = name || ''; pump(); };
  const enable = v => { on = v; level(); pump(); };
  /** Делает тише на время реплики или удара. */
  const duck = v => { if (low !== v) { low = v; level(); } };

  const api = { THEMES, themeOf, score, emit, busFor, attach, play, enable, duck, LOUD, get playing() { return now ? now.name : ''; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Music = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
