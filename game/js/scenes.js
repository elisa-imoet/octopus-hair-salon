// Octavia's Grand Tour — six dense scenes, differences escalate 7 to 12.
// Each level: hero props placed by hand, a seeded crowd of small props,
// and mutations that turn the right panel into the "restyled" picture.
"use strict";
const Scenes = (() => {
  const { P } = Art;

  function seeded(seed) {
    let t = seed >>> 0;
    return () => {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  // A lively crowd of small props so every scene rewards a real hunt.
  function crowd(seed, kinds, colors, count, floorY) {
    const rand = seeded(seed);
    const items = [];
    for (let i = 0; i < count; i++) {
      const col = i % 9, row = Math.floor(i / 9);
      items.push({
        k: kinds[Math.floor(rand() * kinds.length)],
        x: 42 + col * 60 + (rand() * 26 - 13),
        y: 58 + row * ((floorY - 70) / Math.max(1, Math.ceil(count / 9) - 1 || 1)) + (rand() * 20 - 10),
        s: 0.3 + rand() * 0.22,
        c: colors[Math.floor(rand() * colors.length)],
        alt: colors[Math.floor(rand() * colors.length)],
        flip: rand() > 0.5
      });
    }
    return items;
  }

  function hero(k, x, y, s, c, extra) {
    return Object.assign({ k, x, y, s, c }, extra || {});
  }

  const LEVELS = [
    {
      name: "Coral Salon", sub: "Octavia restyles her own shop",
      sky: ["#7fe3e0", "#1d7fa8"], ground: "#f6d8a7", time: 120,
      heroes: [
        hero("octopus", 150, 300, 1.25, P.purple),
        hero("fish", 400, 210, 1.05, P.orange),
        hero("mirror", 470, 360, 1.0, P.gold),
        hero("chair", 300, 410, 0.95, P.teal),
        hero("bottle", 90, 120, 0.85, P.teal),
        hero("crab", 250, 120, 0.8, P.red),
        hero("shell", 430, 95, 0.8, P.pink),
        hero("starfish", 120, 455, 0.75, P.orange),
        hero("sign", 290, 300, 0.9, P.coral, { text: "SALON" }),
        hero("plant", 500, 470, 0.8, P.leaf, { alt: P.pink })
      ],
      crowd: crowd(11, ["shell", "starfish", "fish", "bottle", "flower"],
        [P.pink, P.teal, P.gold, P.coral, P.blue], 36, 470),
      diffs: [
        { i: 0, type: "recolor", value: P.teal },
        { i: 1, type: "flip" },
        { i: 2, type: "recolor", value: P.purple },
        { i: 4, type: "hide" },
        { i: 5, type: "grow" },
        { i: 6, type: "recolor", value: P.gold },
        { i: 8, type: "text", value: "SALOON" }
      ]
    },
    {
      name: "Sunrise Greenhouse", sub: "The robot gardener woke up early",
      sky: ["#ffe9a8", "#8fd694"], ground: "#7a4a2b", time: 130,
      heroes: [
        hero("robot", 140, 320, 1.15, P.blue),
        hero("sun", 470, 105, 0.95, P.yellow),
        hero("tree", 300, 300, 1.2, P.leaf, { alt: P.red }),
        hero("flower", 90, 450, 0.95, P.pink),
        hero("mushroom", 430, 440, 0.95, P.red),
        hero("bee", 250, 130, 0.85, P.yellow),
        hero("butterfly", 380, 230, 0.85, P.purple, { alt: P.gold }),
        hero("cat", 500, 320, 0.9, P.orange),
        hero("plant", 200, 470, 0.85, P.green, { alt: P.red }),
        hero("sign", 330, 455, 0.85, P.leaf, { text: "GROW" })
      ],
      crowd: crowd(23, ["flower", "mushroom", "bee", "butterfly", "plant"],
        [P.pink, P.red, P.yellow, P.purple, P.green], 36, 470),
      diffs: [
        { i: 0, type: "sad" },
        { i: 1, type: "recolor", value: P.orange },
        { i: 2, type: "alt", value: P.gold },
        { i: 3, type: "recolor", value: P.blue },
        { i: 4, type: "hide" },
        { i: 5, type: "move", value: 46 },
        { i: 6, type: "alt", value: P.teal },
        { i: 9, type: "text", value: "GLOW" }
      ]
    },
    {
      name: "Clockwork Bakery", sub: "Tea time, but the clocks disagree",
      sky: ["#ffd9c0", "#e88ca0"], ground: "#8a5a33", time: 140,
      heroes: [
        hero("cat", 130, 330, 1.15, P.cream),
        hero("cake", 300, 360, 1.2, P.pink, { alt: P.teal }),
        hero("clock", 465, 130, 1.0, P.brown, { hour: 3 }),
        hero("cup", 90, 130, 0.95, P.teal),
        hero("lamp", 230, 130, 0.9, P.coral),
        hero("book", 420, 330, 0.95, P.purple),
        hero("gift", 505, 455, 0.85, P.red, { alt: P.gold }),
        hero("bird", 340, 120, 0.85, P.blue),
        hero("chair", 180, 460, 0.85, P.purple),
        hero("sign", 300, 210, 0.9, P.brown, { text: "CAKE" }),
        hero("key", 480, 240, 0.8, P.gold)
      ],
      crowd: crowd(37, ["cup", "book", "gift", "flower", "star"],
        [P.pink, P.teal, P.gold, P.purple, P.coral], 36, 470),
      diffs: [
        { i: 0, type: "recolor", value: P.dark },
        { i: 1, type: "alt", value: P.purple },
        { i: 2, type: "hour", value: 9 },
        { i: 3, type: "hide" },
        { i: 4, type: "recolor", value: P.teal },
        { i: 5, type: "recolor", value: P.leaf },
        { i: 6, type: "alt", value: P.teal },
        { i: 7, type: "flip" },
        { i: 9, type: "text", value: "FAKE" }
      ]
    },
    {
      name: "Snow Globe Village", sub: "Someone shook the whole town",
      sky: ["#bfe3ff", "#5b8fd6"], ground: "#ffffff", time: 150,
      heroes: [
        hero("snowman", 140, 330, 1.2, P.red),
        hero("house", 330, 330, 1.25, P.cream, { alt: P.red }),
        hero("tree", 495, 300, 1.1, P.leaf, { alt: P.gold }),
        hero("moon", 90, 105, 0.9, P.yellow),
        hero("lamp", 230, 150, 0.9, P.gold),
        hero("gift", 450, 455, 0.9, P.teal, { alt: P.red }),
        hero("cat", 250, 460, 0.85, P.dark),
        hero("star", 380, 100, 0.85, P.yellow),
        hero("cloud", 300, 90, 0.9, P.white),
        hero("sign", 120, 470, 0.85, P.blue, { text: "SNOW" }),
        hero("bird", 500, 130, 0.8, P.red)
      ],
      crowd: crowd(41, ["star", "gift", "tree", "snowman", "lamp"],
        [P.blue, P.red, P.gold, P.teal, P.purple], 36, 470),
      diffs: [
        { i: 0, type: "recolor", value: P.teal },
        { i: 1, type: "alt", value: P.teal },
        { i: 2, type: "alt", value: P.red },
        { i: 3, type: "hide" },
        { i: 4, type: "recolor", value: P.purple },
        { i: 5, type: "recolor", value: P.pink },
        { i: 6, type: "sad" },
        { i: 7, type: "grow" },
        { i: 8, type: "move", value: -52 },
        { i: 9, type: "text", value: "SLOW" }
      ]
    },
    {
      name: "Harbor at Dusk", sub: "The fleet sails in for supper",
      sky: ["#ffb37a", "#5b5ea6"], ground: "#2e6f8e", time: 160,
      heroes: [
        hero("boat", 170, 330, 1.3, P.red, { alt: P.cream }),
        hero("octopus", 430, 350, 1.1, P.teal),
        hero("sun", 90, 105, 0.9, P.orange),
        hero("bird", 300, 120, 0.9, P.white),
        hero("fish", 320, 455, 0.95, P.gold),
        hero("crab", 90, 465, 0.85, P.coral),
        hero("lamp", 505, 150, 0.95, P.yellow),
        hero("balloon", 410, 130, 0.9, P.pink),
        hero("shell", 230, 200, 0.8, P.cream),
        hero("sign", 300, 270, 0.9, P.blue, { text: "PORT" }),
        hero("star", 505, 300, 0.75, P.yellow),
        hero("cat", 500, 460, 0.85, P.orange)
      ],
      crowd: crowd(53, ["fish", "shell", "starfish", "bird", "star"],
        [P.gold, P.pink, P.teal, P.cream, P.coral], 36, 470),
      diffs: [
        { i: 0, type: "recolor", value: P.teal },
        { i: 1, type: "sad" },
        { i: 2, type: "shrink" },
        { i: 3, type: "flip" },
        { i: 4, type: "recolor", value: P.purple },
        { i: 5, type: "hide" },
        { i: 6, type: "recolor", value: P.pink },
        { i: 7, type: "recolor", value: P.blue },
        { i: 8, type: "grow" },
        { i: 9, type: "text", value: "PORK" },
        { i: 11, type: "recolor", value: P.cream }
      ]
    },
    {
      name: "Star Observatory", sub: "Octavia's grand finale among the stars",
      sky: ["#2b2a6b", "#0e1030"], ground: "#3d348b", time: 170,
      heroes: [
        hero("rocket", 150, 300, 1.25, P.red),
        hero("planet", 400, 180, 1.15, P.purple, { alt: P.gold }),
        hero("octopus", 320, 400, 1.1, P.pink),
        hero("moon", 90, 100, 0.9, P.yellow),
        hero("robot", 500, 390, 1.0, P.teal),
        hero("crown", 250, 110, 0.9, P.gold),
        hero("star", 500, 90, 0.9, P.yellow),
        hero("cat", 90, 460, 0.9, P.cream),
        hero("clock", 180, 460, 0.85, P.purple, { hour: 12 }),
        hero("gift", 450, 480, 0.8, P.blue, { alt: P.pink }),
        hero("sign", 300, 260, 0.9, P.purple, { text: "STAR" }),
        hero("key", 505, 250, 0.8, P.gold),
        hero("balloon", 60, 250, 0.85, P.teal)
      ],
      crowd: crowd(67, ["star", "planet", "moon", "rocket", "gift"],
        [P.yellow, P.pink, P.teal, P.purple, P.gold], 36, 470),
      diffs: [
        { i: 0, type: "recolor", value: P.teal },
        { i: 1, type: "alt", value: P.pink },
        { i: 2, type: "recolor", value: P.blue },
        { i: 3, type: "flip" },
        { i: 4, type: "sad" },
        { i: 5, type: "hide" },
        { i: 6, type: "recolor", value: P.pink },
        { i: 7, type: "recolor", value: P.dark },
        { i: 8, type: "hour", value: 6 },
        { i: 9, type: "alt", value: P.gold },
        { i: 10, type: "text", value: "SCAR" },
        { i: 12, type: "grow" }
      ]
    }
  ];

  function itemsFor(level) {
    return level.crowd.concat(level.heroes);
  }

  // Apply one mutation to a copy of a hero prop for the right panel.
  function mutate(item, diff) {
    const copy = Object.assign({}, item);
    if (!diff) return copy;
    if (diff.type === "recolor") copy.c = diff.value;
    if (diff.type === "alt") copy.alt = diff.value;
    if (diff.type === "text") copy.text = diff.value;
    if (diff.type === "hour") copy.hour = diff.value;
    if (diff.type === "sad") copy.happy = false;
    if (diff.type === "flip") copy.flip = !copy.flip;
    if (diff.type === "grow") copy.s = item.s * 1.45;
    if (diff.type === "shrink") copy.s = item.s * 0.62;
    if (diff.type === "move") copy.x = item.x + diff.value;
    if (diff.type === "hide") copy.hidden = true;
    return copy;
  }

  return { LEVELS, itemsFor, mutate };
})();
