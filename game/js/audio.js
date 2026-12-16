// Octavia's Grand Tour — tiny WebAudio sound kit, no audio files needed.
"use strict";
const SoundKit = (() => {
  let ctx = null;
  let muted = false;

  function ensureContext() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, gain) {
    if (muted || !ensureContext()) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain || 0.12, ctx.currentTime + start);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(ctx.currentTime + start);
    osc.stop(ctx.currentTime + start + dur + 0.02);
  }

  function playFound(streak) {
    const base = 660 + Math.min(streak, 8) * 60;
    tone(base, 0, 0.14, "triangle", 0.16);
    tone(base * 1.5, 0.09, 0.2, "triangle", 0.14);
  }

  function playMiss() { tone(180, 0, 0.22, "sawtooth", 0.06); }
  function playHint() { tone(1046, 0, 0.12, "sine", 0.1); tone(1568, 0.1, 0.18, "sine", 0.1); }
  function playTick() { tone(1200, 0, 0.05, "square", 0.04); }

  function playWin() {
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.26, "triangle", 0.15));
  }

  function playLose() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.3, "triangle", 0.12));
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  return { playFound, playMiss, playHint, playTick, playWin, playLose, toggleMute,
           get muted() { return muted; } };
})();
