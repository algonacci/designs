// One line drawing per orvix.id banner, drawn around (600, 262) and kept between y 115 and 415.

const BG = "#070b14", DIM = "#2c3a56", MID = "#53668f", LIT = "url(#lit)";
const X = 600, Y = 262;

const n = (v: number) => +v.toFixed(1);
const each = (count: number, f: (i: number) => string) => Array.from({ length: count }, (_, i) => f(i)).join("");
const line = (d: string, stroke = DIM, width = 2, more = "") => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const ring = (x: number, y: number, r: number, stroke = DIM, width = 2, fill = "none") => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"/>`;
const dot = (x: number, y: number, r: number, fill = MID) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}"/>`;
const box = (x: number, y: number, w: number, h: number, r: number, stroke = DIM, width = 2, fill = "none") => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"/>`;
const flow = (x1: number, y1: number, x2: number, y2: number) => `M${x1} ${n(y1)}C${(x1 + x2) / 2} ${n(y1)} ${(x1 + x2) / 2} ${n(y2)} ${x2} ${n(y2)}`;
const polar = (r: number, deg: number, x = X, y = Y) => [n(x + r * Math.cos((deg * Math.PI) / 180)), n(y - r * Math.sin((deg * Math.PI) / 180))];
const faded = (content: string) => `<g mask="url(#sides)">${content}</g>`;
const corners = (x: number, y: number, w: number, h: number, s = 34) =>
  line(`M${x} ${y + s}V${y}H${x + s}M${x + w - s} ${y}H${x + w}V${y + s}M${x + w} ${y + h - s}V${y + h}H${x + w - s}M${x + s} ${y + h}H${x}V${y + h - s}`, LIT, 4);
const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export const art: Record<string, () => string> = {
  planet: () => {
    const orbits = [[290, 46], [380, 68], [470, 92]];
    const orbit = (part: string) => orbits.map(([rx, ry], i) => line(`M${X - rx} ${Y}A${rx} ${ry} 0 0 ${part} ${X + rx} ${Y}`, i === 1 ? LIT : MID, i === 1 ? 3.5 : 2)).join("");
    return `<g transform="rotate(-11 ${X} ${Y})">${orbit("1")}${ring(X, Y, 128, "#dbe7ff", 3, BG)}${[26, 62, 94, 116].map((rx) => `<ellipse cx="${X}" cy="${Y}" rx="${rx}" ry="128" stroke="${DIM}" stroke-width="2"/>`).join("")}${[-84, -44, 0, 44, 84].map((d) => { const w = Math.sqrt(128 ** 2 - d ** 2); return line(`M${n(X - w)} ${Y + d}H${n(X + w)}`); }).join("")}${orbit("0")}${dot(X + 206, Y + 57.5, 11, "#fff")}${dot(X - 400, Y - 48, 7)}${dot(X - 190, Y + 34.5, 7)}</g>`;
  },
  // Circle areas follow the real quotas of Ember, Flame, Blaze and Inferno.
  quotas: () => {
    let x = 204;
    return [5, 17, 35, 65].map((tokens, i) => {
      const r = 16.5 * Math.sqrt(tokens), cx = x + r, cy = 402 - r;
      x += 2 * r + 40;
      return each(Math.floor(r / 13), (k) => ring(cx, cy, r - 13 * (k + 1), DIM)) + ring(cx, cy, r, i === 3 ? LIT : MID, i === 3 ? 3.5 : 2.5);
    }).join("");
  },
  // Redaction bars; the lit one is lifted off the line it covered.
  redacted: () => {
    const rows = [[150, 300, 110], [330, 90, 170], [], [110, 260, 190], [240, 140, 80]];
    return rows.map((widths, row) => {
      let x = 270;
      const y = 134 + row * 58;
      return widths.map((w, k) => { const s = `<rect x="${x}" y="${y}" width="${w}" height="30" fill="${k % 2 ? DIM : "#1d2840"}"/>`; x += w + 24; return s; }).join("");
    }).join("") + line("M282 265H640M668 265H862", "#dbe7ff", 7) + `<g transform="rotate(-17 910 265)"><rect x="560" y="246" width="350" height="38" fill="${BG}"/><rect x="560" y="246" width="350" height="38" fill="${LIT}" fill-opacity=".18" stroke="${LIT}" stroke-width="3.5"/></g>`;
  },
  fan: () => faded(each(13, (i) => line(flow(420, Y, 1150, 122 + i * 23.3), i === 4 ? LIT : i % 2 ? DIM : MID, i === 4 ? 4 : 2)) + line(`M50 ${Y}H420`, LIT, 4)) + ring(420, Y, 24, "#fff", 3, BG) + dot(420, Y, 8, "#fff"),
  code: () => {
    const rows: [number, number[]][] = [[0, [90, 150]], [1, [60, 200, 90]], [2, [130, 70]], [2, [210, 120]], [2, [60, 160, 50]], [1, [40]], [1, [170, 110]], [0, [40]]];
    return rows.map(([indent, words], row) => {
      let x = 372 + indent * 56;
      const y = 132 + row * 37;
      return words.map((w, k) => { const s = line(`M${x} ${y}h${w}`, row === 3 ? LIT : k % 2 ? DIM : MID, 7); x += w + 26; return s; }).join("") + (row === 3 ? `<path d="M${x} ${y - 14}v28" stroke="#fff" stroke-width="4"/>` : "");
    }).join("") + line("M400 156V368M456 193V294", DIM, 1.5);
  },
  // Eleven APIs: three read documents, eight serve public data.
  catalog: () => {
    const brace = (x: number, s: number) => line(`M${x + 34 * s} 132Q${x} 132 ${x} 166V224Q${x} 262 ${x - 34 * s} 262Q${x} 262 ${x} 300V358Q${x} 392 ${x + 34 * s} 392`, "#dbe7ff", 4);
    return brace(252, 1) + brace(948, -1) + each(11, (i) => ring(330 + i * 54, Y, 17, i < 3 ? LIT : MID, i < 3 ? 4 : 2.5, i < 3 ? "#0e2433" : "none"));
  },
  domain: () => `<text x="${X}" y="394" text-anchor="middle" font-family="Jakarta" font-size="350" font-weight="700" letter-spacing="-8" fill="none" stroke="${LIT}" stroke-width="3.5">.id</text>`,
  horizon: () => faded(each(8, (i) => `<circle cx="${X}" cy="1120" r="${870 + i * 17}" stroke="${MID}" stroke-width="2" stroke-opacity="${n(0.75 - i * 0.09)}"/>`) + `<circle cx="${X}" cy="1120" r="850" stroke="${LIT}" stroke-width="4" fill="${BG}"/>`) + ring(842, 166, 26, "#dbe7ff", 3, BG),
  ripples: () => [480, 720].map((x, k) => each(7, (i) => ring(x, Y, 22 + i * 21, k ? MID : DIM, 2)) + ring(x, Y, 148, k ? LIT : MID, 3) + dot(x, Y, 8, "#fff")).join(""),
  constellation: () => {
    const at = (i: number) => polar(1, 22.5 + i * 45, 0, 0), spot = (i: number) => [X + at(i)[0] * 390, Y + at(i)[1] * 122];
    return [390, 290, 190].map((rx) => `<ellipse cx="${X}" cy="${Y}" rx="${rx}" ry="${n(rx / 3.2)}" stroke="${rx === 390 ? MID : DIM}" stroke-width="2"/>`).join("") + each(8, (i) => line(`M${X} ${Y}L${n(spot(i)[0])} ${n(spot(i)[1])}`)) + each(8, (i) => ring(spot(i)[0], spot(i)[1], 17, i === 1 ? LIT : MID, i === 1 ? 4 : 2.5, BG)) + ring(X, Y, 34, "#dbe7ff", 3, BG) + dot(X, Y, 9, "#fff");
  },
  book: () => [1, -1].map((s) => each(9, (i) => {
    const lit = i === 0, ox = X + s * (372 - i * 12), oy = 330 - i * 20;
    return line(`M${X} 400C${X + s * 60} ${352 - i * 18} ${X + s * 250} ${352 - i * 22} ${ox} ${oy}`, lit ? "#dbe7ff" : i === 8 ? LIT : i % 2 ? DIM : MID, lit || i === 8 ? 3.5 : 2);
  }) + line(`M${X + s * 372} 330L${X + s * 276} 170`, DIM)).join("") + line(`M${X} 400V214`, MID),
  cloud: () => {
    const outline = "M424 396A74 74 0 0 1 418 249A70 70 0 0 1 498 196A116 116 0 0 1 712 206A92 92 0 0 1 792 396Z";
    return `<defs><clipPath id="cloud"><path d="${outline}"/></clipPath></defs><g clip-path="url(#cloud)">${each(17, (i) => line(`M330 ${140 + i * 15}H890`, i === 10 ? LIT : DIM, i === 10 ? 7 : 2))}</g>` + line(outline, "#dbe7ff", 3);
  },
  migrate: () => {
    const to = [3, 0, 5, 1, 6, 2, 4], y = (i: number) => 130 + i * 44;
    return to.map((t, i) => line(flow(262, y(i), 938, y(t)), i === 2 ? LIT : i % 2 ? DIM : MID, i === 2 ? 4 : 2.2)).join("") + each(7, (i) => box(230, y(i) - 15, 30, 30, 5, i === 2 ? LIT : MID, i === 2 ? 4 : 2.5, BG) + ring(954, y(i), 16, i === 5 ? LIT : MID, i === 5 ? 4 : 2.5, BG));
  },
  browser: () => each(3, (i) => box(X - 210 - (2 - i) * 74, 124 + (2 - i) * 22, 420 + (2 - i) * 148, 286 - (2 - i) * 44, 16, i === 2 ? "#dbe7ff" : i ? MID : DIM, i === 2 ? 3 : 2, BG)) + line("M390 176H810", MID) + [418, 442, 466].map((x) => dot(x, 150, 6)).join("") + line("M508 150H770", DIM, 8) + line("M430 226H640", LIT, 9) + line("M430 262H590M430 288H610M430 314H560", MID, 3) + box(668, 214, 106, 150, 8, DIM) + line("M430 360H520", DIM, 14),
  loop: () => each(10, (i) => {
    const a = 408 - i * 21, lit = i === 3;
    const points = Array.from({ length: 121 }, (_, k) => { const t = (k * Math.PI) / 60, d = 1 + Math.sin(t) ** 2; return `${n(X + (a * Math.cos(t)) / d)} ${n(Y + (a * Math.sin(t) * Math.cos(t)) / d)}`; });
    return line(`M${points.join("L")}Z`, lit ? LIT : i % 2 ? DIM : MID, lit ? 4 : 2);
  }) + dot(X + 345, Y, 11, "#fff"),
  snapshots: () => each(11, (i) => box(246 + i * 46, 136, 248, 250, 16, i === 10 ? LIT : i % 2 ? DIM : MID, i === 10 ? 4 : 2, BG)) + ring(830, 261, 46, MID, 2.5) + line("M830 233V261L850 275", "#dbe7ff", 3.5),
  radar: () => `<path d="M${X} 406L${polar(286, 52, X, 406).join(" ")}A286 286 0 0 1 ${polar(286, 24, X, 406).join(" ")}Z" fill="${LIT}" fill-opacity=".14"/>` + each(6, (i) => { const r = 286 - i * 48; return line(`M${X - r} 406A${r} ${r} 0 0 1 ${X + r} 406`, i ? DIM : MID, i ? 2 : 2.5); }) + each(7, (i) => line(`M${X} 406L${polar(286, i * 30, X, 406).join(" ")}`)) + line(`M${X} 406L${polar(286, 52, X, 406).join(" ")}`, LIT, 4) + dot(...(polar(214, 38, X, 406) as [number, number]), 9, "#fff") + dot(...(polar(166, 118, X, 406) as [number, number]), 6) + dot(...(polar(238, 146, X, 406) as [number, number]), 6),
  overlap: () => `<defs><clipPath id="a"><circle cx="512" cy="${Y}" r="146"/></clipPath><clipPath id="b" clip-path="url(#a)"><circle cx="688" cy="${Y}" r="146"/></clipPath></defs><g clip-path="url(#b)">${each(26, (i) => line(`M500 ${118 + i * 12}H700`, LIT, 2.5))}</g>` + ring(512, Y, 146, MID, 3) + ring(688, Y, 146, "#dbe7ff", 3),
  layers: () => {
    const sizes = [4, 7, 10, 7, 4], at = (c: number, i: number) => [232 + c * 184, Y + (i - (sizes[c] - 1) / 2) * 29], lit = [1, 4, 3, 5, 2];
    return sizes.slice(1).map((size, c) => each(sizes[c], (i) => each(size, (j) => line(`M${at(c, i).join(" ")}L${at(c + 1, j).join(" ")}`, DIM, 1.2)))).join("") + line(`M${lit.map((i, c) => at(c, i).join(" ")).join("L")}`, LIT, 4) + sizes.map((size, c) => each(size, (i) => ring(at(c, i)[0], at(c, i)[1], 8, lit[c] === i ? "#fff" : MID, 2.5, BG))).join("");
  },
  routes: () => line(flow(244, Y, 560, 184), LIT, 4) + each(5, (i) => line(flow(560, 184, 950, 128 + i * 36), i === 1 ? LIT : MID, i === 1 ? 4 : 2) + ring(960, 128 + i * 36, 9, i === 1 ? LIT : MID, 2.5, BG)) + line(flow(244, Y, 950, 386), MID, 2.5, 'stroke-dasharray="2 11"') + ring(960, 386, 9, MID, 2.5, BG) + ring(560, 184, 34, "#dbe7ff", 3, BG) + dot(560, 184, 8, "#fff") + ring(244, Y, 14, "#fff", 3, BG),
  gate: () => faded(each(11, (i) => { const y = 124 + i * 27.6, lit = i === 3; return line(flow(50, y, 554, Y), lit ? LIT : i % 2 ? DIM : MID, lit ? 4 : 2) + line(flow(646, Y, 1150, 400 - i * 27.6), lit ? LIT : i % 2 ? DIM : MID, lit ? 4 : 2); })) + ring(X, Y, 62, DIM) + ring(X, Y, 46, "#dbe7ff", 3.5, BG) + dot(X, Y, 9, "#fff"),
  // Only holidays with a fixed date are lit; the others move every year.
  year: () => [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31].map((days, m) => each(days, (d) => {
    const x = 240 + d * 24, y = 126 + m * 25, weekend = new Date(Date.UTC(2027, m, d + 1)).getUTCDay() % 6 === 0;
    return ["0-0", "4-0", "5-0", "7-16", "11-24"].includes(`${m}-${d}`) ? dot(x, y, 9, "#5fd3ee") : dot(x, y, weekend ? 3 : 4.5, weekend ? DIM : MID);
  })).join(""),
  month: () => each(31, (d) => { const x = 402 + (d % 7) * 66, y = 142 + Math.floor(d / 7) * 60, lit = d === 16; return (lit ? ring(x, y, 27, LIT, 4) : "") + `<text x="${x}" y="${y + 9}" text-anchor="middle" font-family="Jakarta" font-size="26" font-weight="700" fill="${lit ? "#fff" : d % 7 ? MID : "#38486a"}">${d + 1}</text>`; }),
  code2d: () => {
    const random = seeded(17), s = 11.4, left = X - 12.5 * s, top = Y - 12.5 * s;
    const finder = (c: number, r: number) => [[7, "#dbe7ff"], [5, BG], [3, "#5fd3ee"]].map(([size, fill]) => { const o = (7 - (size as number)) / 2; return `<rect x="${n(left + (c + o) * s)}" y="${n(top + (r + o) * s)}" width="${n((size as number) * s)}" height="${n((size as number) * s)}" rx="${size === 5 ? 6 : 8}" fill="${fill}"/>`; }).join("");
    return each(25, (r) => each(81, (k) => {
      const c = k - 28, inside = c >= 0 && c < 25, away = inside ? 0 : Math.max(-c, c - 24);
      if (inside && ((r < 8 && (c < 8 || c > 16)) || (r > 16 && c < 8))) return "";
      return random() < (inside ? 0.5 : 0.36 * Math.exp(-away / 9)) ? dot(left + (c + 0.5) * s, top + (r + 0.5) * s, inside ? 4.4 : 3.2, inside ? "#7f95c4" : MID) : "";
    })) + finder(0, 0) + finder(18, 0) + finder(0, 18);
  },
  meeting: () => {
    const random = seeded(41);
    return each(31, (i) => { const h = 14 + 118 * Math.abs(Math.sin(i * 0.42) * Math.sin(i * 0.13 + 0.6)) * (0.55 + random() * 0.45); return line(`M${222 + i * 12} ${n(Y - h)}V${n(Y + h)}`, i % 3 ? MID : "#7f95c4", 4); }) + [250, 306, 214, 286, 150].map((w, i) => line(`M664 ${174 + i * 44}h${w}`, i === 1 ? LIT : MID, i === 1 ? 7 : 4)).join("");
  },
  latency: () => {
    const height = (i: number) => { const x = (i + 1.5) / 10, z = (Math.log(x) - 0.62) / 0.44; return (430 / x) * Math.exp((-z * z) / 2); };
    const total = Array.from({ length: 60 }, (_, i) => height(i)), sum = total.reduce((a, b) => a + b);
    const p95 = total.findIndex((_, i) => total.slice(0, i + 1).reduce((a, b) => a + b) >= sum * 0.95);
    return each(60, (i) => line(`M${246 + i * 12} 400V${n(396 - total[i])}`, i > p95 ? "#5fd3ee" : MID, 4.5)) + line(`M${252 + p95 * 12} 400V132`, "#fff", 3, 'stroke-dasharray="1 9"') + line("M230 410H970", DIM);
  },
  prompt: () => each(7, (i) => line(`M${330 + i * 54} 144L${444 + i * 54} ${Y}L${330 + i * 54} 380`, i === 6 ? LIT : MID, i === 6 ? 6 : 2.2, `stroke-opacity="${i === 6 ? 1 : n(0.25 + i * 0.13)}"`)) + line("M800 380H900", "#fff", 6),
  tokens: () => {
    const random = seeded(5);
    return each(6, (row) => { let x = 226, s = ""; while (x < 930) { const w = Math.min(30 + random() * 96, 974 - x), lit = random() < 0.16; s += box(x, 124 + row * 48, w, 36, 9, lit ? LIT : random() < 0.5 ? DIM : MID, lit ? 4 : 2.2); x += w + 12; } return s; });
  },
  matching: () => [150, 210, 120, 180, 96, 160].map((w, i) => {
    const y = 134 + i * 51, lit = i === 3;
    return line(`M${470 - w} ${y}H470`, lit ? LIT : MID, lit ? 7 : 4) + line(flow(492, y, 690, y), lit ? LIT : DIM, lit ? 3 : 2, lit ? 'stroke-dasharray="2 10"' : "") + box(700, y - 17, 34, 34, 8, lit ? LIT : MID, lit ? 4 : 2.5) + (lit ? "" : line(`M709 ${y + 1}l6 6l11 -13`, "#dbe7ff", 3)) + line(`M758 ${y}h${w * 0.8}`, lit ? LIT : DIM, 4);
  }).join(""),
  idCard: () => box(404, 142, 392, 240, 18, "#dbe7ff", 3) + line("M500 172H700", MID, 4) + [150, 190, 120, 170, 140].map((w, i) => line(`M436 ${212 + i * 32}h${w}`, i ? MID : "#5fd3ee", i ? 3.5 : 6)).join("") + box(672, 206, 94, 122, 6, MID, 2.5) + ring(719, 248, 19, MID, 2.5) + line("M688 328V318Q688 284 719 284Q750 284 750 318V328", MID, 2.5) + corners(366, 116, 468, 292) + faded(line("M150 274H1050", LIT, 2.5)),
  taxCard: () => {
    let x = 384;
    const slots = [2, 3, 3, 1, 3, 3].map((size, g) => { const s = each(size, (i) => box(x + i * 25, 232, 20, 34, 4, g === 0 ? LIT : MID, g === 0 ? 4 : 2.5)); x += size * 25; const mark = g === 5 ? "" : dot(x + 5, g === 3 ? 249 : 264, 2.8); x += 15; return s + mark; }).join("");
    return box(346, 138, 508, 248, 18, "#dbe7ff", 3) + ring(396, 184, 18, MID, 2.5) + line("M430 176H590M430 194H540", MID, 3.5) + slots + line("M384 304H620M384 330H560M384 354H660", MID, 3.5) + corners(310, 114, 580, 296);
  },
  resume: () => box(286, 120, 218, 288, 12, "#dbe7ff", 3) + ring(334, 168, 22, MID, 2.5) + line("M374 160H466M374 180H440", MID, 4) + [0, 1, 2, 3, 4].map((g) => line(`M312 ${222 + g * 37}h${[150, 120, 164, 134, 96][g]}`, g === 2 ? LIT : MID, g === 2 ? 6 : 3.5) + line(flow(504, 222 + g * 37, 730, 136 + g * 63), g === 2 ? LIT : g % 2 ? DIM : MID, g === 2 ? 4 : 2) + ring(740, 136 + g * 63, 10, g === 2 ? LIT : MID, g === 2 ? 4 : 2.5) + line(`M772 ${136 + g * 63}h${[150, 96, 182, 120, 140][g]}`, g === 2 ? LIT : MID, g === 2 ? 6 : 4)).join(""),
  // A NIK holds six digits of area, six of birth date and four of sequence.
  digits: () => {
    let x = 184;
    return [6, 6, 4].map((size, g) => { const start = x, s = each(size, (i) => box(x + i * 48, 178, 38, 66, 8, g ? (g === 1 ? "#dbe7ff" : MID) : LIT, g ? 2.5 : 4)); const end = x + size * 48 - 10, c = (start + end) / 2; x = end + 42; return s + line(`M${start} 276Q${start} 300 ${start + 24} 300H${c - 20}Q${c} 300 ${c} 324Q${c} 300 ${c + 20} 300H${end - 24}Q${end} 300 ${end} 276`, g ? (g === 1 ? "#dbe7ff" : MID) : LIT, 2.5) + ring(c, 344, 10, g ? (g === 1 ? "#dbe7ff" : MID) : LIT, 3); }).join("");
  },
  tree: () => {
    const levels = [1, 5, 25, 125], ys = [126, 216, 306, 396], lit = [0, 3, 17, 86], x = (l: number, i: number) => X - 480 + ((i + 0.5) * 960) / levels[l];
    const link = (l: number, i: number) => { const p = Math.floor(i / 5), m = (ys[l - 1] + ys[l]) / 2; return `M${n(x(l - 1, p))} ${ys[l - 1]}C${n(x(l - 1, p))} ${m} ${n(x(l, i))} ${m} ${n(x(l, i))} ${ys[l]}`; };
    return [1, 2, 3].map((l) => each(levels[l], (i) => line(link(l, i), l === 3 ? DIM : MID, l === 3 ? 1.6 : 2))).join("") + [1, 2, 3].map((l) => line(link(l, lit[l]), LIT, 4)).join("") + levels.map((c, l) => each(c, (i) => dot(x(l, i), ys[l], lit[l] === i ? 8 : [9, 6, 4, 2.4][l], lit[l] === i ? "#fff" : MID))).join("");
  },
  school: () => line("M190 400H1010", MID, 3) + [250, 700].map((x) => box(x, 262, 250, 138, 2, MID, 2.5) + each(4, (i) => box(x + 22 + i * 56, 292, 38, 46, 3, DIM, 2.2)) + line(`M${x + 22} 366H${x + 228}`)).join("") + `<path d="M490 400V224L600 158L710 224V400Z" stroke="#dbe7ff" stroke-width="3" stroke-linejoin="round" fill="${BG}"/>` + ring(X, 226, 17, LIT, 4) + `<path d="M568 400V322Q568 292 600 292Q632 292 632 322V400M600 292V400" stroke="${MID}" stroke-width="2.5"/>` + [516, 656].map((x) => box(x, 292, 30, 44, 3, MID, 2.2)).join("") + line("M600 158V112", MID, 3) + `<path d="M600 113H640V137H600" fill="none" stroke="${LIT}" stroke-width="3.5"/>`,
  cap: () => each(6, (i) => { const k = 1 - i * 0.15; return line(`M${X} ${n(206 - 88 * k)}L${n(X + 232 * k)} 206L${X} ${n(206 + 88 * k)}L${n(X - 232 * k)} 206Z`, i ? (i % 2 ? DIM : MID) : "#dbe7ff", i ? 2 : 3); }) + line("M476 254V336Q476 386 600 386Q724 386 724 336V254", MID, 3) + line(`M${X} 206L790 236V330`, LIT, 4) + line("M790 330L778 392M790 330L790 396M790 330L802 392", LIT, 3.5) + ring(790, 326, 8, LIT, 4, BG),
  cross: () => each(8, (i) => { const a = 146 - i * 14, b = Math.max(56 - i * 7, 5); return line(`M${X - b} ${Y - a}H${X + b}V${Y - b}H${X + a}V${Y + b}H${X + b}V${Y + a}H${X - b}V${Y + b}H${X - a}V${Y - b}H${X - b}Z`, i ? (i === 7 ? "#dbe7ff" : i % 2 ? DIM : MID) : LIT, i ? 2.2 : 4.5); }) + faded(line(`M60 ${Y}H430M770 ${Y}H1140`, DIM)),
  // KBLI 2025 groups business activities into 22 categories.
  sunburst: () => {
    const wedge = (r1: number, r2: number, from: number, to: number, stroke: string, width: number) => { const p = (r: number, a: number) => polar(r, a, X, 410).join(" "); return line(`M${p(r1, from)}L${p(r2, from)}A${r2} ${r2} 0 0 1 ${p(r2, to)}L${p(r1, to)}A${r1} ${r1} 0 0 0 ${p(r1, from)}Z`, stroke, width); };
    const ringOf = (count: number, r1: number, r2: number, lit: number, base: string) => { const step = 180 / count; const draw = (i: number, s: string, w: number) => wedge(r1, r2, 180 - i * step - 0.5, 180 - (i + 1) * step + 0.5, s, w); return each(count, (i) => draw(i, base, 1.8)) + draw(lit, LIT, 4); };
    return ringOf(22, 88, 158, 14, MID) + ringOf(66, 168, 226, 43, MID) + ringOf(132, 236, 292, 87, DIM);
  },
  // Six stations: the farther from the quake, the later the wave arrives.
  seismic: () => {
    const random = seeded(23);
    return faded(each(6, (s) => {
      const base = 136 + s * 50, p = 250 + s * 52, w = p + 70 + s * 26, lit = s === 2;
      let d = `M50 ${base}`;
      for (let x = 54; x <= 1150; x += 4) {
        const early = x > p ? 9 * Math.exp(-(x - p) / 90) : 0, late = x > w ? 46 * Math.exp(-(x - w) / 120) * (1 - Math.exp(-(x - w) / 14)) : 0;
        d += `L${x} ${n(base + (1.2 + early + late) * (Math.sin(x * 0.55 + s) * 0.75 + (random() - 0.5) * 0.9))}`;
      }
      return line(d, lit ? LIT : s % 2 ? "#3f5078" : MID, lit ? 3 : 2);
    }));
  },
  isobars: () => faded(each(9, (i) => {
    const r = 20 + i * 23;
    return line("M" + each(73, (k) => { const a = (k * 5 * Math.PI) / 180, w = r * (1 + 0.13 * Math.sin(2 * a + i * 0.34) + 0.07 * Math.sin(3 * a - i * 0.5)); return `${k ? "L" : ""}${n(X + w * 2.15 * Math.cos(a))} ${n(Y + w * 0.62 * Math.sin(a))}`; }) + "Z", i === 3 ? LIT : i % 2 ? DIM : MID, i === 3 ? 4 : 2);
  })) + dot(X, Y, 8, "#fff"),
  twocodes: () => [[-26, -20, DIM, 2.5], [-13, -10, MID, 2.5], [0, 0, LIT, 4]].map(([dx, dy, stroke, width]) => `<text x="${X + 13 + +dx}" y="${364 + +dy}" text-anchor="middle" font-family="Jakarta" font-size="270" font-weight="700" letter-spacing="-4" fill="${BG}" stroke="${stroke}" stroke-width="${width}">3171</text>`).join(""),
  fingerprint: () => each(9, (i) => {
    const r = 15 + i * 15.5, lit = i === 4, top = Y - 6, foot = [92, 100, 112, 122, 130, 128, 118, 100, 76][i];
    return line(`M${n(X - r)} ${n(top + foot)}V${n(top)}A${n(r)} ${n(r)} 0 0 1 ${n(X + r)} ${n(top)}V${n(top + foot - (i % 3) * 26)}`, lit ? LIT : i % 2 ? DIM : MID, lit ? 5 : 3.2);
  }) + line(`M${X} ${Y - 4}V${Y + 116}`, "#dbe7ff", 4),
  backoff: () => {
    let x = 176; const ground = 392;
    return faded(line(`M50 ${ground}H1150`, DIM)) + [52, 104, 208, 416].map((w, i) => { const start = x, lit = i === 3; x += w; return each(lit ? 1 : 3, (k) => line(`M${start} ${ground}C${n(start + w * 0.2)} ${n(ground - (w * 0.62 + 24) * (1.28 - k * 0.3))} ${n(x - w * 0.2)} ${n(ground - (w * 0.62 + 24) * (1.28 - k * 0.3))} ${x} ${ground}`, lit ? LIT : k ? DIM : MID, lit ? 4.5 : 2.4)) + ring(start, ground, 9, "#dbe7ff", 3, BG); }).join("") + ring(x, ground, 15, LIT, 4, BG) + dot(x, ground, 5, "#fff");
  },
  sixteen: () => each(16, (i) => `<ellipse cx="${156 + i * 59.2}" cy="${Y}" rx="21" ry="${i ? 62 : 98}" stroke="${i ? (i % 2 ? MID : "#3f5078") : LIT}" stroke-width="${i ? 2.5 : 5}"/>`) + line("M186 398H1064", DIM) + line("M156 398H156", LIT, 9),
  recode: () => {
    const from = [0, 1, 2, 3, 4, 5, 6, 7], to: [number, number][] = [[0, 0], [1, 1], [2, 1], [3, 2], [4, 3], [4, 4], [4, 5], [4, 6], [5, 7], [6, 8], [7, 8]], yl = (i: number) => 128 + i * 38.3, yr = (i: number) => 120 + i * 35.5;
    return to.map(([a, b]) => line(flow(300, yl(a), 900, yr(b)), a === 4 ? LIT : a % 2 ? DIM : MID, a === 4 ? 3.5 : 2)).join("") + from.map((i) => box(206, yl(i) - 10, 84, 20, 5, i === 4 ? LIT : MID, i === 4 ? 4 : 2.2, BG)).join("") + each(9, (i) => box(910, yr(i) - 10, 84, 20, 5, i > 2 && i < 7 ? "#dbe7ff" : MID, 2.4, BG));
  },
};
