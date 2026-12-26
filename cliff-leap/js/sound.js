// Звуки собираются на лету в Web Audio, файлов нет.
(function (root) {
  'use strict';
  let ctx = null, out = null, noise = null, air = null, muted = false, bones = null, crackAt = 0, quiet = 0, back = 0;

  /** iPhone считает такой звук фоновым и глушит его в бесшумном режиме. playback это снимает; без звука чужую музыку не прерываем. */
  function session() {
    const s = root.navigator && root.navigator.audioSession, type = muted ? 'ambient' : 'playback';
    try { if (s && s.type !== type) s.type = type; } catch (e) { console.warn('[sound]', e); }
  }

  function wake() {
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      session();
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      out = ctx.createGain(); out.gain.value = muted ? 0 : 0.8;
      out.connect(comp); comp.connect(ctx.destination);
      // хруст идёт мимо общего сжатия, иначе удар и крик его прижимают; пики мягко срезает кривая
      bones = ctx.createGain(); bones.gain.value = muted ? 0 : 1;
      const soft = ctx.createWaveShaper(), curve = new Float32Array(257); for (let i = 0; i < 257; i++) curve[i] = 0.7 * Math.tanh((i - 128) / 128 * 2.2); soft.curve = curve;
      bones.connect(soft); soft.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      if (root.Music) { root.Music.attach(ctx, out); root.Voice.attach(ctx, out); }
    }
    if (ctx.state !== 'running' && ctx.state !== 'closed') ctx.resume().catch(() => {});
  }
  const ready = () => ctx && ctx.state === 'running' && !muted;

  /** Огибающая громкости: быстрый подъём, спад. */
  function env(at, peak, attack, decay, dest) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
    g.connect(dest || out);
    return g;
  }
  function hiss(at, type, f0, f1, q, peak, attack, decay, dest) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    s.buffer = noise; f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, at); f.frequency.exponentialRampToValueAtTime(f1, at + attack + decay);
    s.connect(f); f.connect(env(at, peak, attack, decay, dest));
    s.start(at, Math.random()); s.stop(at + attack + decay + 0.05);
  }
  function tone(at, type, f0, f1, peak, attack, decay, dest) {
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + attack + decay);
    o.connect(env(at, peak, attack, decay, dest)); o.start(at); o.stop(at + attack + decay + 0.05);
  }

  const play = {
    step() { const t = ctx.currentTime; hiss(t, 'lowpass', 520, 200, 1, 0.9, 0.004, 0.08); },
    plant() { const t = ctx.currentTime; tone(t, 'triangle', 210, 90, 0.4, 0.003, 0.14); hiss(t, 'bandpass', 900, 400, 2, 0.2, 0.003, 0.08); },
    // прыжок: взмах и скрип жерди
    jump() { const t = ctx.currentTime; hiss(t, 'bandpass', 350, 1900, 1.4, 0.5, 0.12, 0.28); tone(t, 'sine', 190, 520, 0.16, 0.05, 0.22); },
    twist(on) { hiss(ctx.currentTime, 'bandpass', on ? 700 : 1500, on ? 1700 : 500, 2.5, 0.16, 0.03, 0.12); },
    // удар телом: сила 0..1
    thud(k) { const t = ctx.currentTime; tone(t, 'sine', 130 + 30 * k, 38, 0.35 + 0.6 * k, 0.004, 0.16 + 0.2 * k); hiss(t, 'lowpass', 900, 140, 0.8, 0.2 + 0.4 * k, 0.003, 0.1 + 0.1 * k); },
    /** Хруст кости, один на все переломы: его выбрал Dev. Резкий глухой щелчок, за ним россыпь осколков. */
    crack() {
      const t = Math.max(ctx.currentTime + 0.035, crackAt), pitch = 0.62, tail = 12; // чуть позже шлепка, чтобы он не заглушал; два перелома сразу не сливаются
      hiss(t, 'highpass', 1500 * pitch, 900 * pitch, 0.7, 1.1, 0.001, 0.05, bones);
      hiss(t, 'bandpass', 2000 * pitch, 800 * pitch, 2, 2.4, 0.001, 0.1, bones);
      tone(t, 'triangle', 430 * pitch, 110 * pitch, 0.7, 0.001, 0.09, bones);
      for (let i = 0; i < tail; i++) {
        const at = t + 0.06 + i * 0.022 + Math.random() * 0.016, f = (1000 + Math.random() * 2000) * pitch;
        hiss(at, 'bandpass', f, f * 0.6, 4, 1.9 * (1 - 0.8 * i / tail), 0.001, 0.03, bones);
      }
      if (root.Music) { root.Music.duck(0.3); clearTimeout(back); back = setTimeout(() => root.Music.duck(root.Voice && root.Voice.speaking ? 0.25 : 1), 500); }
      crackAt = t + 0.11; quiet = t + 0.45;
    },
    // треск дерева: длиннее и ниже кости
    timber() { const t = ctx.currentTime; for (let i = 0; i < 7; i++) hiss(t + i * 0.045 + Math.random() * 0.02, 'bandpass', 900 - i * 60, 380, 2.5, 1 - i * 0.1, 0.002, 0.06); tone(t, 'triangle', 180, 60, 0.5, 0.003, 0.25); },
    blood() { const t = ctx.currentTime + 0.1; hiss(t, 'lowpass', 1500, 220, 7, 0.4, 0.03, 0.2); tone(t, 'sine', 320, 90, 0.14, 0.02, 0.16); },
    // голова: пустой деревянный звон
    skull() { const t = ctx.currentTime; tone(t, 'triangle', 640, 480, 0.45, 0.002, 0.18); tone(t, 'sine', 1490, 1300, 0.14, 0.002, 0.24); },
    ouch() { setTimeout(() => { if (ready()) voice(0.32, 330, 190, 0.3); }, 260); }, // сначала хруст, потом вскрик
    scream() { voice(1.0, 480, 230, 0.34); },
    good() { const t = ctx.currentTime; [392, 494, 587, 784].forEach((f, i) => tone(t + i * 0.09, 'triangle', f, f, 0.2, 0.01, 0.25)); },
    bad() { const t = ctx.currentTime; [233, 220, 196].forEach((f, i) => tone(t + i * 0.2, 'triangle', f, f * 0.96, 0.24, 0.02, 0.32)); },
    neigh() { const t = ctx.currentTime; for (let i = 0; i < 9; i++) tone(t + i * 0.075, 'sawtooth', 980 - i * 62 + (i % 2) * 130, 860 - i * 60, 0.13 - i * 0.008, 0.012, 0.07); hiss(t + 0.7, 'bandpass', 900, 380, 1.5, 0.25, 0.02, 0.2); },
    fuse() { const t = ctx.currentTime; for (let i = 0; i < 14; i++) hiss(t + i * 0.064, 'highpass', 4200 + (i * 37 % 5) * 500, 5200, 1, 0.07 + (i % 3) * 0.03, 0.005, 0.06); },
    grab() { const t = ctx.currentTime; hiss(t, 'bandpass', 1500, 500, 1.4, 0.5, 0.002, 0.07); tone(t + 0.03, 'triangle', 190, 260, 0.2, 0.01, 0.22); tone(t + 0.2, 'triangle', 280, 210, 0.12, 0.02, 0.25); },
    twang() { const t = ctx.currentTime; tone(t, 'sawtooth', 300, 92, 0.25, 0.002, 0.32); tone(t, 'sine', 610, 180, 0.22, 0.002, 0.25); hiss(t, 'bandpass', 700, 2600, 1.3, 0.4, 0.02, 0.2); },
    slip() { const t = ctx.currentTime; tone(t, 'sine', 420, 1500, 0.22, 0.02, 0.24); hiss(t, 'highpass', 3600, 5200, 1, 0.2, 0.01, 0.22); },
    creak() { const t = ctx.currentTime; for (let i = 0; i < 5; i++) tone(t + i * 0.07, 'sawtooth', 95 + i * 14, 80 + i * 14, 0.07, 0.01, 0.05); },
    fling() { const t = ctx.currentTime; tone(t, 'triangle', 150, 60, 0.5, 0.003, 0.22); hiss(t, 'bandpass', 500, 2400, 1.2, 0.5, 0.05, 0.25); },
    flap() { const t = ctx.currentTime; for (let i = 0; i < 4; i++) hiss(t + i * 0.055, 'bandpass', 700 - i * 90, 300, 1, 0.5 - i * 0.09, 0.008, 0.07); },
    tear() { const t = ctx.currentTime; for (let i = 0; i < 9; i++) hiss(t + i * 0.022, 'highpass', 1500 + i * 220, 2600, 1, 0.34, 0.002, 0.024); },
    splash(k) { const t = ctx.currentTime; hiss(t, 'lowpass', 3400, 320, 0.7, 0.4 + 0.4 * k, 0.01, 0.55); tone(t, 'sine', 170, 50, 0.5 * k, 0.005, 0.25); for (let i = 0; i < 6; i++) { const f = 400 + Math.random() * 700; tone(t + 0.25 + i * 0.08, 'sine', f, f * 1.6, 0.07, 0.005, 0.05); } },
    rustle() { const t = ctx.currentTime; for (let i = 0; i < 6; i++) hiss(t + i * 0.03, 'bandpass', 2600 + Math.random() * 1500, 1400, 1, 0.24, 0.006, 0.07); },
    burn() { const t = ctx.currentTime; hiss(t, 'highpass', 4200, 2200, 0.8, 0.34, 0.02, 0.4); voice(0.3, 420, 330, 0.28); },
    boom() { const t = ctx.currentTime; tone(t, 'sine', 110, 28, 1, 0.003, 0.55); hiss(t, 'lowpass', 2600, 90, 0.7, 0.9, 0.003, 0.5); },
    coin() { const t = ctx.currentTime; tone(t, 'triangle', 988, 988, 0.2, 0.004, 0.09); tone(t + 0.08, 'triangle', 1319, 1319, 0.22, 0.004, 0.25); },
    sneeze() { const t = ctx.currentTime; voice(0.16, 300, 420, 0.2); hiss(t + 0.17, 'bandpass', 3400, 900, 0.8, 1.1, 0.006, 0.26); tone(t + 0.17, 'sawtooth', 340, 150, 0.16, 0.005, 0.2); },
    hook() { const t = ctx.currentTime; hiss(t, 'bandpass', 900, 3200, 1.6, 0.35, 0.03, 0.12); tone(t + 0.1, 'triangle', 1900, 1500, 0.3, 0.002, 0.16); tone(t + 0.1, 'sine', 2870, 2600, 0.12, 0.002, 0.22); },
    clang() { const t = ctx.currentTime; for (const [f, g, d] of [[410, 0.5, 0.5], [1130, 0.3, 0.35], [1790, 0.16, 0.22]]) tone(t, 'triangle', f, f * 0.985, g, 0.001, d); hiss(t, 'highpass', 2600, 1500, 0.8, 0.4, 0.001, 0.05); },
    clink() { const t = ctx.currentTime, f = 900 + Math.random() * 160; tone(t, 'triangle', f, f * 0.97, 0.2, 0.001, 0.09); tone(t, 'sine', f * 2.4, f * 2.3, 0.07, 0.001, 0.05); },
    warp() { const t = ctx.currentTime; tone(t, 'sine', 180, 1300, 0.4, 0.02, 0.28); tone(t + 0.05, 'triangle', 1500, 240, 0.25, 0.02, 0.36); hiss(t, 'bandpass', 400, 3600, 3, 0.5, 0.03, 0.3); },
    puff() { const t = ctx.currentTime; for (let i = 0; i < 3; i++) hiss(t + i * 0.11, 'bandpass', 700 + i * 260, 1500 + i * 300, 1.2, 0.4, 0.03, 0.08); tone(t + 0.3, 'sine', 300, 720, 0.12, 0.05, 0.15); },
    pop() { const t = ctx.currentTime; hiss(t, 'highpass', 1800, 600, 0.7, 1.2, 0.001, 0.07); tone(t, 'triangle', 520, 90, 0.6, 0.001, 0.09); },
    plank() { const t = ctx.currentTime; tone(t, 'triangle', 240 + Math.random() * 90, 110, 0.32, 0.002, 0.09); hiss(t, 'bandpass', 1100, 500, 2, 0.35, 0.002, 0.07); },
    chain() { const t = ctx.currentTime; for (let i = 0; i < 7; i++) tone(t + i * 0.035, 'square', 1250 + (i % 3) * 210, 1050, 0.05, 0.001, 0.03); tone(t, 'sine', 90, 60, 0.6, 0.003, 0.2); },
    slam() { const t = ctx.currentTime; tone(t, 'triangle', 170, 55, 0.7, 0.002, 0.25); tone(t, 'square', 820, 760, 0.07, 0.001, 0.2); hiss(t, 'lowpass', 1500, 200, 0.8, 0.5, 0.002, 0.14); },
    slow() { const t = ctx.currentTime; tone(t, 'sine', 620, 190, 0.3, 0.02, 0.45); for (let i = 0; i < 4; i++) tone(t + 0.15 + i * 0.4, 'triangle', i % 2 ? 900 : 1200, i % 2 ? 860 : 1150, 0.13, 0.001, 0.05); },
    boing(k) { const t = ctx.currentTime; for (let i = 0; i < 5; i++) tone(t + i * 0.075, 'triangle', i % 2 ? 330 : 170 + 60 * k, i % 2 ? 190 : 360 + 90 * k, 0.5 * 0.7 ** i, 0.005, 0.08); },
    ui() { hiss(ctx.currentTime, 'bandpass', 3200, 2300, 1.2, 0.14, 0.01, 0.06); },
  };

  // Голос человечка: пила через две форманты «а».
  function voice(len, f0, f1, peak) {
    const t = ctx.currentTime, o = ctx.createOscillator(), v = ctx.createOscillator(), vg = ctx.createGain(), g = env(t, peak, 0.04, len);
    o.type = 'sawtooth'; o.frequency.setValueAtTime(f0 * 0.8, t); o.frequency.linearRampToValueAtTime(f0, t + 0.07); o.frequency.exponentialRampToValueAtTime(f1, t + len);
    v.frequency.value = 7; vg.gain.value = 9; v.connect(vg); vg.connect(o.frequency);
    for (const [f, a] of [[820, 1], [1250, 0.6]]) { const b = ctx.createBiquadFilter(), k = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 6; k.gain.value = a; o.connect(b); b.connect(k); k.connect(g); }
    o.start(t); v.start(t); o.stop(t + len + 0.1); v.stop(t + len + 0.1);
  }

  /** Свист воздуха: v скорость в м/с, 0 выключает. */
  function wind(v) {
    if (!ctx) return;
    if (!air) {
      if (!v) return;
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = 1.6; g.gain.value = 0;
      s.connect(f); f.connect(g); g.connect(out); s.start(); air = { f, g };
    }
    const t = ctx.currentTime;
    air.g.gain.setTargetAtTime(v && t > quiet ? Math.min(0.12, (v / 16) ** 2 * 0.12) : 0, t, 0.06); // тихий фон, на хрусте замолкает
    air.f.frequency.setTargetAtTime(250 + v * 75, t, 0.05);
  }

  /** Постоянные шумы: джетпак и костёр. Громкость 0 выключает. */
  const loops = {};
  function loop(name, level) {
    if (!ctx) return;
    let l = loops[name];
    if (!l) {
      if (!level) return;
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noise; s.loop = true; f.type = name === 'jet' ? 'lowpass' : 'bandpass'; f.frequency.value = name === 'jet' ? 520 : 1300; f.Q.value = name === 'jet' ? 5 : 0.6; g.gain.value = 0;
      s.connect(f); f.connect(g); g.connect(out); s.start(); l = loops[name] = { g };
    }
    if (l.v === level) return;
    l.v = level; l.g.gain.setTargetAtTime(level, ctx.currentTime, 0.02);
  }

  function sfx(name, arg) { if (ready()) play[name](arg); }
  function mute(m) { muted = m; if (ctx) { session(); out.gain.setTargetAtTime(m ? 0 : 0.8, ctx.currentTime, 0.02); bones.gain.setTargetAtTime(m ? 0 : 1, ctx.currentTime, 0.02); } }

  /** Приложение свернули или вернули: музыка и шумы замирают вместе. */
  function sleep(v) { if (ctx) (v ? ctx.suspend() : ctx.resume()).catch(() => {}); }

  root.Sound = { wake, sleep, sfx, wind, loop, mute, names: Object.keys(play), state: () => ctx ? ctx.state : 'none' };
})(globalThis);
