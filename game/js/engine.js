// Octavia's Grand Tour — game engine: rendering, input, timer, scoring.
"use strict";
(() => {
  const W = 560, H = 520;
  const $ = id => document.getElementById(id);
  const params = new URLSearchParams(location.search);

  const state = {
    level: Math.min(Scenes.LEVELS.length - 1, Math.max(0, (parseInt(params.get("level") || "1", 10) || 1) - 1)),
    found: new Set(), score: 0, streak: 0, hearts: 3,
    timeLeft: 0, timerId: null, over: false,
    cursor: { x: 44, y: 44, side: "left" },
    doneLevels: new Set(), hintAt: null
  };

  function level() { return Scenes.LEVELS[state.level]; }

  function sceneSVG(side) {
    const lv = level();
    const diffByHero = {};
    lv.diffs.forEach((d, n) => { diffByHero[d.i] = { diff: d, n }; });
    let body = "";
    Scenes.itemsFor(lv).forEach((item, idx) => {
      const heroIdx = idx - lv.crowd.length;
      let shown = item;
      if (side === "right" && heroIdx >= 0 && diffByHero[heroIdx]) {
        shown = Scenes.mutate(item, diffByHero[heroIdx].diff);
      }
      if (shown.hidden) return;
      const flip = shown.flip ? -1 : 1;
      body += `<g transform="translate(${shown.x},${shown.y}) scale(${flip * shown.s},${shown.s})">${Art.drawProp(shown.k, shown.c, shown)}</g>`;
    });
    let marks = "";
    lv.diffs.forEach((d, n) => {
      const item = lv.heroes[d.i];
      const shown = side === "right" ? Scenes.mutate(item, d) : item;
      const cx = shown.x, cy = shown.y, r = 52 * Math.max(item.s, shown.s) + 14;
      if (state.found.has(n)) {
        marks += `<circle class="marker" cx="${cx}" cy="${cy}" r="${r}"/>
                  <text class="marker-tick" x="${cx + r * 0.72}" y="${cy - r * 0.72}">✓</text>`;
      }
      if (state.hintAt === n) {
        marks += `<circle class="hint-ring" cx="${cx}" cy="${cy}" r="${r + 8}"/>`;
      }
      marks += `<circle class="hit" data-diff="${n}" cx="${cx}" cy="${cy}" r="${Math.max(r, 44)}"/>`;
    });
    const cursor = state.cursor.side === side && !state.over
      ? `<circle class="cursor-ring" cx="${state.cursor.x}" cy="${state.cursor.y}" r="34"/>` : "";
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${lv.name} ${side} picture">
      <defs><linearGradient id="sky-${side}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${lv.sky[0]}"/><stop offset="1" stop-color="${lv.sky[1]}"/>
      </linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#sky-${side})"/>
      <ellipse cx="${W / 2}" cy="${H + 40}" rx="${W * 0.75}" ry="120" fill="${lv.ground}"/>
      ${body}${marks}${cursor}
    </svg>`;
  }

  function render() {
    $("scene-left").innerHTML = sceneSVG("left");
    $("scene-right").innerHTML = sceneSVG("right");
    document.querySelectorAll(".hit").forEach(el => {
      el.addEventListener("click", ev => {
        ev.stopPropagation();
        guessDiff(parseInt(el.dataset.diff, 10));
      });
    });
    updateHud();
  }

  function updateHud() {
    const lv = level();
    $("level-name").textContent = `Level ${state.level + 1} of ${Scenes.LEVELS.length} · ${lv.name} — ${lv.sub}`;
    $("found-count").textContent = `${state.found.size}/${lv.diffs.length}`;
    $("left-count").textContent = String(lv.diffs.length - state.found.size);
    $("score").textContent = String(state.score);
    $("streak").textContent = "×" + state.streak;
    $("hearts-pill").textContent = "♥".repeat(Math.max(0, state.hearts)) + "♡".repeat(Math.max(0, 3 - state.hearts));
    const m = Math.floor(state.timeLeft / 60), s = state.timeLeft % 60;
    $("timer").textContent = `${m}:${String(s).padStart(2, "0")}`;
    const bar = $("timer-bar");
    bar.style.width = Math.max(0, (state.timeLeft / lv.time) * 100) + "%";
    bar.classList.toggle("low", state.timeLeft <= 20);
    document.querySelectorAll(".dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === state.level);
      dot.classList.toggle("done", state.doneLevels.has(i));
    });
  }

  function say(text) { $("message").textContent = text; }

  function guessDiff(n) {
    if (state.over || state.found.has(n)) return;
    state.found.add(n);
    state.streak += 1;
    const gained = 100 + (state.streak - 1) * 25 + Math.min(50, state.timeLeft);
    state.score += gained;
    state.hintAt = null;
    SoundKit.playFound(state.streak);
    const left = level().diffs.length - state.found.size;
    say(left ? `Found it! +${gained} points. ${left} still hiding…` : "That was the last one!");
    render();
    if (!left) winLevel();
  }

  function miss(side, x, y) {
    if (state.over) return;
    state.streak = 0;
    state.hearts -= 1;
    state.score = Math.max(0, state.score - 30);
    SoundKit.playMiss();
    const panel = $(side === "left" ? "panel-left" : "panel-right");
    panel.classList.remove("shake");
    void panel.offsetWidth;
    panel.classList.add("shake");
    say(state.hearts > 0 ? `Not there. −30 points, ${state.hearts} ${state.hearts === 1 ? "heart" : "hearts"} left.` : "Out of hearts!");
    render();
    if (state.hearts <= 0) loseLevel("Out of hearts — Octavia reshuffles the scene.");
  }

  function sceneClick(side) {
    return ev => {
      if (state.over) return;
      const svg = ev.currentTarget.querySelector("svg");
      const rect = svg.getBoundingClientRect();
      const x = (ev.clientX - rect.left) / rect.width * W;
      const y = (ev.clientY - rect.top) / rect.height * H;
      state.cursor = { x, y, side };
      miss(side, x, y);
    };
  }

  function useHint() {
    if (state.over) return;
    const missing = level().diffs.map((d, n) => n).filter(n => !state.found.has(n));
    if (!missing.length) return;
    state.hintAt = missing[0];
    state.score = Math.max(0, state.score - 50);
    state.streak = 0;
    SoundKit.playHint();
    say("The golden ring is circling one difference. −50 points.");
    render();
    setTimeout(() => { state.hintAt = null; if (!state.over) render(); }, 2600);
  }

  function confetti() {
    const host = $("panels");
    const colors = ["#ff5964", "#ffd97a", "#38d39f", "#4dabf7", "#ff7b93", "#8b5cf6"];
    for (let i = 0; i < 70; i++) {
      const bit = document.createElement("div");
      bit.className = "confetti";
      bit.style.left = Math.random() * 98 + "%";
      bit.style.top = "-18px";
      bit.style.background = colors[i % colors.length];
      bit.style.animationDelay = (Math.random() * 0.5) + "s";
      host.appendChild(bit);
      setTimeout(() => bit.remove(), 3200);
    }
  }

  function banner(title, text, buttonText, onClick, stars) {
    const el = $("banner");
    el.innerHTML = `${stars ? `<div class="stars">${stars}</div>` : ""}
      <h2>${title}</h2><p>${text}</p>
      <button type="button" id="banner-btn">${buttonText}</button>`;
    el.hidden = false;
    $("banner-btn").addEventListener("click", () => { el.hidden = true; onClick(); });
  }

  function stopTimer() {
    if (state.timerId) clearInterval(state.timerId);
    state.timerId = null;
  }

  function winLevel() {
    state.over = true;
    stopTimer();
    state.doneLevels.add(state.level);
    const bonus = state.timeLeft * 5 + state.hearts * 100;
    state.score += bonus;
    SoundKit.playWin();
    confetti();
    updateHud();
    const stars = state.hearts === 3 ? "★★★" : state.hearts === 2 ? "★★☆" : "★☆☆";
    const last = state.level === Scenes.LEVELS.length - 1;
    banner(
      last ? "Grand Tour Complete! 🏆" : `${level().name} Cleared!`,
      `All ${level().diffs.length} differences found. Time + heart bonus +${bonus}. Score ${state.score}.`,
      last ? "Play the tour again" : `Next: ${Scenes.LEVELS[state.level + 1].name} →`,
      () => startLevel(last ? 0 : state.level + 1, last),
      stars
    );
  }

  function loseLevel(reason) {
    state.over = true;
    stopTimer();
    SoundKit.playLose();
    banner("Time to Restyle Again", `${reason} You found ${state.found.size} of ${level().diffs.length}. Score ${state.score}.`,
      "Try this scene again", () => startLevel(state.level, false), "☆☆☆");
  }

  function startLevel(index, resetScore) {
    state.level = index;
    state.found = new Set();
    state.streak = 0;
    state.hearts = 3;
    state.over = false;
    state.hintAt = null;
    if (resetScore) { state.score = 0; state.doneLevels = new Set(); }
    state.timeLeft = level().time;
    state.cursor = { x: 44, y: 44, side: "left" };
    $("banner").hidden = true;
    say(`Find ${level().diffs.length} differences in ${level().name}. Click either picture.`);
    stopTimer();
    state.timerId = setInterval(() => {
      if (state.over) return;
      state.timeLeft -= 1;
      if (state.timeLeft <= 10 && state.timeLeft > 0) SoundKit.playTick();
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        updateHud();
        loseLevel("The timer ran out.");
        return;
      }
      updateHud();
    }, 1000);
    render();
  }

  function keyboardGuess() {
    const { x, y, side } = state.cursor;
    const lv = level();
    for (let n = 0; n < lv.diffs.length; n++) {
      if (state.found.has(n)) continue;
      const item = lv.heroes[lv.diffs[n].i];
      const shown = side === "right" ? Scenes.mutate(item, lv.diffs[n]) : item;
      if (Math.hypot(x - shown.x, y - shown.y) <= Math.max(52 * item.s + 14, 44)) {
        guessDiff(n);
        return;
      }
    }
    miss(side, x, y);
  }

  function onKey(ev) {
    const step = ev.shiftKey ? 42 : 16;
    const c = state.cursor;
    if (ev.key === "ArrowLeft") c.x = Math.max(20, c.x - step);
    else if (ev.key === "ArrowRight") c.x = Math.min(W - 20, c.x + step);
    else if (ev.key === "ArrowUp") c.y = Math.max(20, c.y - step);
    else if (ev.key === "ArrowDown") c.y = Math.min(H - 20, c.y + step);
    else if (ev.key === "Tab") { c.side = c.side === "left" ? "right" : "left"; }
    else if (ev.key === "Enter" || ev.key === " ") { keyboardGuess(); ev.preventDefault(); return; }
    else if (ev.key === "h" || ev.key === "H") { useHint(); return; }
    else if (ev.key === "r" || ev.key === "R") { startLevel(state.level, false); return; }
    else if (ev.key === "m" || ev.key === "M") { toggleSound(); return; }
    else return;
    ev.preventDefault();
    render();
  }

  function toggleSound() {
    const muted = SoundKit.toggleMute();
    $("sound-btn").textContent = muted ? "🔇 Muted" : "🔊 Sound";
  }

  function buildDots() {
    const nav = $("level-dots");
    Scenes.LEVELS.forEach((lv, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot";
      dot.textContent = String(i + 1);
      dot.title = `${lv.name} — ${lv.diffs.length} differences`;
      dot.addEventListener("click", () => startLevel(i, false));
      nav.appendChild(dot);
    });
  }

  function demoSetup() {
    const demo = parseInt(params.get("demo") || "0", 10) || 0;
    for (let n = 0; n < Math.min(demo, level().diffs.length - 1); n++) {
      state.found.add(n);
      state.streak += 1;
      state.score += 100 + (state.streak - 1) * 25;
    }
    if (params.get("hint")) state.hintAt = demo;
    if (params.get("win")) {
      state.found = new Set(level().diffs.map((d, n) => n));
      state.doneLevels.add(state.level);
      render();
      winLevel();
      return;
    }
    render();
  }

  buildDots();
  $("scene-left").addEventListener("click", sceneClick("left"));
  $("scene-right").addEventListener("click", sceneClick("right"));
  $("hint-btn").addEventListener("click", useHint);
  $("restart-btn").addEventListener("click", () => startLevel(state.level, false));
  $("sound-btn").addEventListener("click", toggleSound);
  document.addEventListener("keydown", onKey);
  startLevel(state.level, true);
  demoSetup();
})();
