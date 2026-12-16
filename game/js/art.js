// Octavia's Grand Tour — hand-drawn SVG prop library.
// Every prop draws around (0,0) inside a <g transform="translate(x,y) scale(s)">.
"use strict";
const Art = (() => {
  const P = {
    ink: "#274156", cream: "#fff7e6", gold: "#ffd97a", coral: "#ff7b54",
    pink: "#ff7b93", teal: "#2ec4b6", green: "#38d39f", leaf: "#2f9e44",
    purple: "#8b5cf6", blue: "#4dabf7", red: "#ff5964", brown: "#8a5a33",
    dark: "#3b2f2f", white: "#ffffff", orange: "#ffa94d", yellow: "#ffe066"
  };

  function eyes(x, y, gap, r, happy) {
    const mouth = happy
      ? `<path d="M ${x - gap} ${y + r * 2.2} Q ${x} ${y + r * 4} ${x + gap} ${y + r * 2.2}" fill="none" stroke="${P.ink}" stroke-width="3" stroke-linecap="round"/>`
      : `<circle cx="${x}" cy="${y + r * 3}" r="${r * 0.9}" fill="none" stroke="${P.ink}" stroke-width="3"/>`;
    return `<circle cx="${x - gap}" cy="${y}" r="${r}" fill="${P.ink}"/>
            <circle cx="${x + gap}" cy="${y}" r="${r}" fill="${P.ink}"/>${mouth}`;
  }

  function octopus(c, happy) {
    let tentacles = "";
    for (let i = 0; i < 6; i++) {
      const x = -42 + i * 17;
      tentacles += `<path d="M ${x} 34 q ${i % 2 ? 14 : -14} 26 ${i % 2 ? 4 : -4} 40" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`;
    }
    return `${tentacles}
      <path d="M -52 38 C -56 -34 -30 -62 0 -62 C 30 -62 56 -34 52 38 Z" fill="${c}"/>
      <circle cx="-30" cy="-34" r="7" fill="${P.cream}" opacity=".55"/>
      <circle cx="34" cy="-18" r="5" fill="${P.cream}" opacity=".55"/>
      ${eyes(0, -8, 17, 5.5, happy)}
      <circle cx="-34" cy="8" r="8" fill="${P.pink}" opacity=".8"/>
      <circle cx="34" cy="8" r="8" fill="${P.pink}" opacity=".8"/>
      <g transform="translate(30,-58) rotate(18)"><circle r="11" fill="${P.gold}"/><circle cx="-8" cy="-6" r="7" fill="${P.coral}"/><circle cx="9" cy="-5" r="7" fill="${P.coral}"/></g>`;
  }

  function fish(c, happy) {
    return `<path d="M -44 0 Q -6 -34 34 -12 Q 52 0 34 12 Q -6 34 -44 0 Z" fill="${c}"/>
      <path d="M -40 0 L -66 -24 L -62 0 L -66 24 Z" fill="${c}" opacity=".75"/>
      <path d="M -8 -22 Q 8 -44 26 -24 Q 8 -14 -8 -22Z" fill="${c}" opacity=".7"/>
      ${eyes(22, -4, 0.1, 4.5, happy)}`;
  }

  function crab(c) {
    return `<ellipse rx="40" ry="27" fill="${c}"/>
      <circle cx="-58" cy="-26" r="17" fill="${c}"/><circle cx="58" cy="-26" r="17" fill="${c}"/>
      <path d="M -58 -40 l 12 12 M 58 -40 l -12 12" stroke="${P.cream}" stroke-width="5" stroke-linecap="round"/>
      ${[-1, 1].map(s => [0, 1, 2].map(i =>
        `<path d="M ${s * 34} ${10 + i * 8} q ${s * 30} ${4 + i * 6} ${s * 40} ${22 + i * 4}" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`).join("")).join("")}
      <line x1="-14" y1="-24" x2="-18" y2="-44" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
      <line x1="14" y1="-24" x2="18" y2="-44" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
      ${eyes(0, -46, 18, 5, true)}`;
  }

  function shell(c) {
    return `<path d="M -42 26 A 46 46 0 0 1 42 26 Z" fill="${c}"/>
      ${[-28, -14, 0, 14, 28].map(x => `<path d="M 0 26 L ${x} ${-Math.sqrt(1600 - x * x) + 8}" stroke="${P.cream}" stroke-width="4" opacity=".7"/>`).join("")}
      <rect x="-46" y="24" width="92" height="10" rx="5" fill="${c}" opacity=".8"/>`;
  }

  function starfish(c) {
    let pts = "";
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 20 : 46, a = (Math.PI / 5) * i - Math.PI / 2;
      pts += `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)} `;
    }
    return `<polygon points="${pts}" fill="${c}" stroke="${P.cream}" stroke-width="3" stroke-linejoin="round"/>${eyes(0, -2, 10, 3.5, true)}`;
  }

  function bottle(c) {
    return `<rect x="-13" y="-58" width="26" height="18" rx="4" fill="${P.gold}"/>
      <path d="M -11 -40 L 11 -40 L 24 -14 L 24 52 Q 24 62 14 62 L -14 62 Q -24 62 -24 52 L -24 -14 Z" fill="${c}"/>
      <rect x="-24" y="2" width="48" height="34" fill="${P.cream}"/>
      <circle cy="19" r="10" fill="${P.coral}"/><path d="M -6 19 h 12 M 0 13 v 12" stroke="${P.cream}" stroke-width="3"/>`;
  }

  function mirror(c) {
    return `<ellipse rx="42" ry="56" fill="${c}"/>
      <ellipse rx="33" ry="47" fill="#cfeef7"/>
      <path d="M -20 30 L 14 -34 M -4 38 L 26 -22" stroke="${P.white}" stroke-width="7" opacity=".75" stroke-linecap="round"/>
      <rect x="-7" y="54" width="14" height="26" rx="6" fill="${c}"/>`;
  }

  function chair(c) {
    return `<rect x="-34" y="-58" width="68" height="58" rx="16" fill="${c}"/>
      <rect x="-40" y="-6" width="80" height="22" rx="10" fill="${c}" opacity=".85"/>
      <rect x="-34" y="16" width="11" height="44" fill="${P.brown}"/><rect x="23" y="16" width="11" height="44" fill="${P.brown}"/>`;
  }

  function plant(c, flower) {
    let leaves = "";
    for (let i = 0; i < 7; i++) {
      const a = -80 + i * 27;
      leaves += `<path d="M 0 18 Q ${a / 2.4} -26 ${a / 1.5} -58" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
    }
    return `${leaves}
      ${flower ? `<circle cx="-26" cy="-52" r="11" fill="${flower}"/><circle cx="24" cy="-60" r="11" fill="${flower}"/><circle cx="0" cy="-72" r="12" fill="${flower}"/>` : ""}
      <path d="M -30 18 L 30 18 L 22 62 L -22 62 Z" fill="${P.coral}"/>
      <rect x="-34" y="8" width="68" height="14" rx="6" fill="${P.orange}"/>`;
  }

  function tree(c, fruit) {
    return `<rect x="-9" y="6" width="18" height="58" rx="7" fill="${P.brown}"/>
      <circle cx="-34" cy="-18" r="34" fill="${c}"/><circle cx="34" cy="-18" r="34" fill="${c}"/>
      <circle cy="-48" r="40" fill="${c}"/>
      ${fruit ? [[-30, -30], [18, -58], [36, -8], [-8, -18]].map(([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="8" fill="${fruit}"/>`).join("") : ""}`;
  }

  function flower(c) {
    let petals = "";
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      petals += `<circle cx="${(24 * Math.cos(a)).toFixed(1)}" cy="${(-34 + 24 * Math.sin(a)).toFixed(1)}" r="16" fill="${c}"/>`;
    }
    return `<path d="M 0 62 Q -6 10 0 -20" fill="none" stroke="${P.leaf}" stroke-width="8" stroke-linecap="round"/>
      <path d="M 0 34 Q -34 22 -40 2 Q -14 -2 0 20Z" fill="${P.green}"/>
      ${petals}<circle cy="-34" r="14" fill="${P.gold}"/>${eyes(0, -37, 6, 2.6, true)}`;
  }

  function mushroom(c) {
    return `<path d="M -20 62 L -14 6 L 14 6 L 20 62 Z" fill="${P.cream}"/>
      <path d="M -52 10 A 54 44 0 0 1 52 10 Z" fill="${c}"/>
      <circle cx="-26" cy="-18" r="9" fill="${P.white}"/><circle cx="14" cy="-30" r="11" fill="${P.white}"/>
      <circle cx="34" cy="-8" r="7" fill="${P.white}"/>${eyes(0, 34, 9, 3.4, true)}`;
  }

  function house(c, roof) {
    return `<rect x="-46" y="-8" width="92" height="72" rx="6" fill="${c}"/>
      <path d="M -58 -8 L 0 -58 L 58 -8 Z" fill="${roof}"/>
      <rect x="-14" y="18" width="28" height="46" rx="12" fill="${P.brown}"/>
      <circle cx="8" cy="42" r="3.5" fill="${P.gold}"/>
      <rect x="-38" y="8" width="20" height="20" rx="4" fill="${P.yellow}"/>
      <rect x="18" y="8" width="20" height="20" rx="4" fill="${P.yellow}"/>
      <rect x="26" y="-52" width="14" height="26" fill="${P.brown}"/>`;
  }

  function lamp(c) {
    return `<rect x="-5" y="-6" width="10" height="70" fill="${P.ink}"/>
      <path d="M -34 -8 L -16 -56 L 16 -56 L 34 -8 Z" fill="${c}"/>
      <circle cy="-26" r="13" fill="${P.yellow}"/>
      ${[-1, 0, 1].map(i => `<line x1="${i * 26}" y1="-64" x2="${i * 36}" y2="-82" stroke="${P.gold}" stroke-width="5" stroke-linecap="round"/>`).join("")}`;
  }

  function balloon(c) {
    return `<ellipse cy="-30" rx="36" ry="44" fill="${c}"/>
      <ellipse cx="-13" cy="-48" rx="11" ry="18" fill="${P.white}" opacity=".45"/>
      <path d="M -7 14 L 7 14 L 0 26 Z" fill="${c}"/>
      <path d="M 0 26 Q -16 44 0 62 Q 14 76 2 92" fill="none" stroke="${P.ink}" stroke-width="3.5"/>`;
  }

  function bird(c, happy) {
    return `<ellipse rx="40" ry="32" fill="${c}"/>
      <circle cx="30" cy="-26" r="21" fill="${c}"/>
      <path d="M 48 -28 L 72 -20 L 48 -12 Z" fill="${P.orange}"/>
      <path d="M -36 -4 L -70 -26 L -62 6 L -72 26 L -34 16 Z" fill="${c}" opacity=".75"/>
      <path d="M -18 -12 Q 12 -30 22 2 Q -6 18 -18 -12Z" fill="${P.cream}" opacity=".65"/>
      ${eyes(32, -30, 0.1, 4, happy)}
      <path d="M -8 30 v 14 M 12 30 v 14" stroke="${P.orange}" stroke-width="5" stroke-linecap="round"/>`;
  }

  function cat(c, happy) {
    return `<ellipse cy="34" rx="38" ry="30" fill="${c}"/>
      <circle cy="-16" r="34" fill="${c}"/>
      <path d="M -30 -38 L -36 -68 L -8 -50 Z M 30 -38 L 36 -68 L 8 -50 Z" fill="${c}"/>
      <path d="M -28 -46 L -31 -60 L -16 -50 Z M 28 -46 L 31 -60 L 16 -50 Z" fill="${P.pink}"/>
      <path d="M 36 44 Q 74 34 66 -6" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/>
      ${eyes(0, -20, 13, 4.4, happy)}
      <path d="M -4 -6 h 8 l -4 6 Z" fill="${P.pink}"/>
      ${[-1, 1].map(s => `<path d="M ${s * 18} -4 h ${s * 26} M ${s * 18} 4 l ${s * 24} 6" stroke="${P.ink}" stroke-width="2.6" stroke-linecap="round"/>`).join("")}`;
  }

  function robot(c, happy) {
    return `<rect x="-38" y="-46" width="76" height="62" rx="16" fill="${c}"/>
      <rect x="-30" y="22" width="60" height="44" rx="12" fill="${c}" opacity=".82"/>
      <line x1="0" y1="-46" x2="0" y2="-72" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>
      <circle cy="-78" r="9" fill="${P.red}"/>
      <circle cx="-44" cy="-14" r="10" fill="${P.gold}"/><circle cx="44" cy="-14" r="10" fill="${P.gold}"/>
      ${eyes(0, -20, 16, 6, happy)}
      <circle cy="42" r="11" fill="${P.gold}"/><circle cx="-20" cy="42" r="6" fill="${P.red}"/><circle cx="20" cy="42" r="6" fill="${P.teal}"/>
      <path d="M -38 30 q -30 8 -26 34 M 38 30 q 30 8 26 34" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`;
  }

  function cake(c, top) {
    return `<rect x="-52" y="8" width="104" height="52" rx="10" fill="${c}"/>
      <path d="M -52 18 q 13 20 26 0 q 13 20 26 0 q 13 20 26 0 q 13 20 26 0 l 0 -10 l -104 0 Z" fill="${P.cream}"/>
      <rect x="-38" y="-30" width="76" height="40" rx="9" fill="${top}"/>
      ${[-24, 0, 24].map(x => `<rect x="${x - 4}" y="-58" width="8" height="28" fill="${P.blue}"/><ellipse cx="${x}" cy="-66" rx="6" ry="10" fill="${P.orange}"/>`).join("")}
      <ellipse cy="66" rx="62" ry="9" fill="${P.cream}"/>`;
  }

  function clockProp(c, hour) {
    const a = (hour / 12) * Math.PI * 2 - Math.PI / 2;
    return `<circle r="52" fill="${P.cream}" stroke="${c}" stroke-width="11"/>
      ${[0, 3, 6, 9].map(h => {
        const t = (h / 12) * Math.PI * 2 - Math.PI / 2;
        return `<circle cx="${(40 * Math.cos(t)).toFixed(1)}" cy="${(40 * Math.sin(t)).toFixed(1)}" r="4.5" fill="${P.ink}"/>`;
      }).join("")}
      <line x1="0" y1="0" x2="${(28 * Math.cos(a)).toFixed(1)}" y2="${(28 * Math.sin(a)).toFixed(1)}" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="0" y2="-40" stroke="${P.red}" stroke-width="5" stroke-linecap="round"/>
      <circle r="6" fill="${P.ink}"/>`;
  }

  function cup(c) {
    return `<path d="M -36 -34 L 36 -34 L 28 52 Q 27 62 16 62 L -16 62 Q -27 62 -28 52 Z" fill="${c}"/>
      <path d="M 36 -18 Q 66 -14 58 12 Q 52 30 30 26" fill="none" stroke="${c}" stroke-width="11"/>
      <ellipse cy="-34" rx="36" ry="9" fill="${P.brown}"/>
      <path d="M -14 -52 q 8 -12 0 -24 M 12 -52 q 8 -12 0 -24" fill="none" stroke="${P.cream}" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      ${eyes(0, 8, 12, 4, true)}`;
  }

  function book(c) {
    return `<path d="M -44 -52 Q -22 -64 0 -50 L 0 56 Q -22 44 -44 54 Z" fill="${P.cream}"/>
      <path d="M 44 -52 Q 22 -64 0 -50 L 0 56 Q 22 44 44 54 Z" fill="${P.cream}"/>
      <path d="M -50 -58 Q -24 -70 0 -56 Q 24 -70 50 -58 L 50 60 Q 24 48 0 62 Q -24 48 -50 60 Z" fill="none" stroke="${c}" stroke-width="9"/>
      ${[-30, -12, 6, 24].map(y => `<path d="M -36 ${y} Q -18 ${y - 7} -7 ${y - 2} M 36 ${y} Q 18 ${y - 7} 7 ${y - 2}" fill="none" stroke="${P.blue}" stroke-width="4" stroke-linecap="round"/>`).join("")}`;
  }

  function gift(c, ribbon) {
    return `<rect x="-44" y="-16" width="88" height="76" rx="8" fill="${c}"/>
      <rect x="-50" y="-38" width="100" height="26" rx="8" fill="${c}" opacity=".85"/>
      <rect x="-9" y="-38" width="18" height="98" fill="${ribbon}"/>
      <ellipse cx="-20" cy="-52" rx="20" ry="12" fill="none" stroke="${ribbon}" stroke-width="8" transform="rotate(-24 -20 -52)"/>
      <ellipse cx="20" cy="-52" rx="20" ry="12" fill="none" stroke="${ribbon}" stroke-width="8" transform="rotate(24 20 -52)"/>`;
  }

  function snowman(c, happy) {
    return `<circle cy="36" r="40" fill="${P.white}"/><circle cy="-26" r="29" fill="${P.white}"/>
      <rect x="-30" y="-72" width="60" height="11" rx="5" fill="${P.ink}"/>
      <rect x="-19" y="-104" width="38" height="36" rx="5" fill="${P.ink}"/>
      <rect x="-19" y="-76" width="38" height="9" fill="${c}"/>
      <path d="M -2 -26 L 30 -20 L -2 -14 Z" fill="${P.orange}"/>
      ${eyes(-8, -34, 9, 3.6, happy)}
      <circle cy="24" r="5" fill="${P.ink}"/><circle cy="44" r="5" fill="${P.ink}"/>
      <path d="M -36 26 L -72 2 M 36 26 L 70 -8" stroke="${P.brown}" stroke-width="7" stroke-linecap="round"/>
      <path d="M -24 2 Q 0 14 24 2 L 24 16 Q 0 28 -24 16 Z" fill="${c}"/>`;
  }

  function boat(c, sail) {
    return `<path d="M -62 26 L 62 26 L 40 62 L -40 62 Z" fill="${c}"/>
      <rect x="-4" y="-72" width="8" height="100" fill="${P.brown}"/>
      <path d="M 6 -70 L 6 16 L 54 16 Z" fill="${sail}"/>
      <path d="M -8 -56 L -8 16 L -44 16 Z" fill="${P.cream}"/>
      <path d="M 4 -72 l 30 8 l -30 9 Z" fill="${P.red}"/>
      <circle cx="-24" cy="42" r="7" fill="${P.gold}"/><circle cx="8" cy="42" r="7" fill="${P.gold}"/><circle cx="38" cy="42" r="7" fill="${P.gold}"/>`;
  }

  function rocket(c, happy) {
    return `<path d="M 0 -84 Q 40 -40 36 34 L -36 34 Q -40 -40 0 -84Z" fill="${P.cream}"/>
      <path d="M 0 -84 Q 22 -58 30 -30 L -30 -30 Q -22 -58 0 -84Z" fill="${c}"/>
      <circle cy="2" r="19" fill="#bfe9ff" stroke="${c}" stroke-width="7"/>
      ${eyes(0, 0, 7, 3, happy)}
      <path d="M -34 12 Q -66 44 -58 72 L -30 50 Z M 34 12 Q 66 44 58 72 L 30 50 Z" fill="${c}"/>
      <path d="M -16 40 Q 0 92 16 40 Q 0 54 -16 40Z" fill="${P.orange}"/>
      <path d="M -8 44 Q 0 72 8 44Z" fill="${P.yellow}"/>`;
  }

  function planet(c, ring) {
    return `<circle r="42" fill="${c}"/>
      <circle cx="-14" cy="-12" r="10" fill="${P.cream}" opacity=".5"/>
      <circle cx="18" cy="14" r="7" fill="${P.cream}" opacity=".5"/>
      <ellipse rx="72" ry="19" fill="none" stroke="${ring}" stroke-width="11" transform="rotate(-16)"/>
      ${eyes(0, -2, 13, 4.2, true)}`;
  }

  function bee(c) {
    return `<ellipse rx="40" ry="30" fill="${c}"/>
      <path d="M -14 -28 L -6 28 M 12 -27 L 19 26" stroke="${P.ink}" stroke-width="11"/>
      <ellipse cx="-8" cy="-40" rx="24" ry="14" fill="${P.white}" opacity=".8" transform="rotate(-24 -8 -40)"/>
      <ellipse cx="18" cy="-42" rx="20" ry="12" fill="${P.white}" opacity=".65" transform="rotate(20 18 -42)"/>
      ${eyes(28, -6, 0.1, 4.2, true)}`;
  }

  function butterfly(c, spot) {
    return `<ellipse cx="-34" cy="-22" rx="34" ry="24" fill="${c}" transform="rotate(-28 -34 -22)"/>
      <ellipse cx="34" cy="-22" rx="34" ry="24" fill="${c}" transform="rotate(28 34 -22)"/>
      <ellipse cx="-28" cy="22" rx="27" ry="19" fill="${c}" opacity=".8" transform="rotate(24 -28 22)"/>
      <ellipse cx="28" cy="22" rx="27" ry="19" fill="${c}" opacity=".8" transform="rotate(-24 28 22)"/>
      <circle cx="-36" cy="-24" r="9" fill="${spot}"/><circle cx="36" cy="-24" r="9" fill="${spot}"/>
      <ellipse rx="9" ry="38" fill="${P.ink}"/>
      <path d="M -4 -36 Q -24 -62 -38 -60 M 4 -36 Q 24 -62 38 -60" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>`;
  }

  function sign(c, text) {
    return `<rect x="-6" y="6" width="12" height="58" fill="${P.brown}"/>
      <rect x="-62" y="-46" width="124" height="56" rx="12" fill="${c}"/>
      <rect x="-62" y="-46" width="124" height="56" rx="12" fill="none" stroke="${P.cream}" stroke-width="5"/>
      <text y="-9" text-anchor="middle" font-family="Trebuchet MS, sans-serif" font-size="27" font-weight="900" fill="${P.cream}">${text}</text>`;
  }

  function sun(c, happy) {
    let rays = "";
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI / 4) * i;
      rays += `<line x1="${(52 * Math.cos(a)).toFixed(1)}" y1="${(52 * Math.sin(a)).toFixed(1)}" x2="${(72 * Math.cos(a)).toFixed(1)}" y2="${(72 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
    }
    return `${rays}<circle r="46" fill="${c}"/>${eyes(0, -6, 15, 5, happy)}`;
  }

  function moon(c) {
    return `<path d="M 34 -58 A 62 62 0 1 0 34 58 A 48 48 0 1 1 34 -58Z" fill="${c}"/>
      <circle cx="-16" cy="-18" r="4" fill="${P.ink}"/><path d="M -30 12 Q -16 22 -4 12" fill="none" stroke="${P.ink}" stroke-width="4" stroke-linecap="round"/>`;
  }

  function cloud(c) {
    return `<ellipse cx="-30" cy="10" rx="36" ry="24" fill="${c}"/>
      <ellipse cx="4" cy="-8" rx="40" ry="32" fill="${c}"/>
      <ellipse cx="38" cy="12" rx="32" ry="21" fill="${c}"/>
      ${eyes(4, 2, 12, 3.8, true)}`;
  }

  function star(c) {
    let pts = "";
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 21 : 48, a = (Math.PI / 5) * i - Math.PI / 2;
      pts += `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)} `;
    }
    return `<polygon points="${pts}" fill="${c}" stroke="${P.cream}" stroke-width="3" stroke-linejoin="round"/>${eyes(0, -2, 10, 3.6, true)}`;
  }

  function keyProp(c) {
    return `<circle cx="-34" cy="-20" r="26" fill="none" stroke="${c}" stroke-width="13"/>
      <path d="M -16 -2 L 52 52 M 34 34 L 52 20 M 46 46 L 64 32" stroke="${c}" stroke-width="13" stroke-linecap="round" fill="none"/>`;
  }

  function crown(c) {
    return `<path d="M -52 42 L -58 -30 L -22 4 L 0 -48 L 22 4 L 58 -30 L 52 42 Z" fill="${c}"/>
      <rect x="-52" y="42" width="104" height="16" rx="7" fill="${c}" opacity=".85"/>
      <circle cx="-58" cy="-38" r="10" fill="${P.red}"/><circle cy="-58" r="11" fill="${P.teal}"/><circle cx="58" cy="-38" r="10" fill="${P.purple}"/>
      <circle cx="-26" cy="22" r="8" fill="${P.red}"/><circle cy="18" r="9" fill="${P.blue}"/><circle cx="26" cy="22" r="8" fill="${P.green}"/>`;
  }

  const DRAW = {
    octopus: (c, o) => octopus(c, o.happy !== false),
    fish: (c, o) => fish(c, o.happy !== false),
    crab: c => crab(c), shell: c => shell(c), starfish: c => starfish(c),
    bottle: c => bottle(c), mirror: c => mirror(c), chair: c => chair(c),
    plant: (c, o) => plant(c, o.alt), tree: (c, o) => tree(c, o.alt),
    flower: c => flower(c), mushroom: c => mushroom(c),
    house: (c, o) => house(c, o.alt || P.red), lamp: c => lamp(c),
    balloon: c => balloon(c), bird: (c, o) => bird(c, o.happy !== false),
    cat: (c, o) => cat(c, o.happy !== false), robot: (c, o) => robot(c, o.happy !== false),
    cake: (c, o) => cake(c, o.alt || P.pink), clock: (c, o) => clockProp(c, o.hour || 3),
    cup: c => cup(c), book: c => book(c), gift: (c, o) => gift(c, o.alt || P.gold),
    snowman: (c, o) => snowman(c, o.happy !== false),
    boat: (c, o) => boat(c, o.alt || P.cream), rocket: (c, o) => rocket(c, o.happy !== false),
    planet: (c, o) => planet(c, o.alt || P.gold), bee: c => bee(c),
    butterfly: (c, o) => butterfly(c, o.alt || P.gold),
    sign: (c, o) => sign(c, o.text || "OPEN"), sun: (c, o) => sun(c, o.happy !== false),
    moon: c => moon(c), cloud: c => cloud(c), star: c => star(c),
    key: c => keyProp(c), crown: c => crown(c)
  };

  function drawProp(kind, color, opts) {
    const fn = DRAW[kind] || DRAW.star;
    return fn(color || P.coral, opts || {});
  }

  return { P, drawProp, kinds: Object.keys(DRAW) };
})();
