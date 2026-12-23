// Seven great circles of one sphere, one per unit. The page's own unit is lit.
const X = 905, Y = 315, R = 372, LIT = Number(document.body.dataset.orbit), UNITS = 7;
const arcs = (n) => {
  const tilt = 0.16 + (0.68 * ((n * 3) % UNITS)) / (UNITS - 1), turn = (n * Math.PI) / UNITS + 0.35;
  const u = [Math.cos(turn), Math.sin(turn), 0], w = [-Math.sin(turn) * tilt, Math.cos(turn) * tilt, Math.sqrt(1 - tilt * tilt)];
  const at = (a) => [0, 1, 2].map((k) => u[k] * Math.cos(a) + w[k] * Math.sin(a));
  const half = (from) => `M${Array.from({ length: 61 }, (_, k) => at(from + (k * Math.PI) / 60)).map(([x, y]) => `${(X + x * R).toFixed(1)} ${(Y + y * R).toFixed(1)}`).join("L")}`;
  const clear = ([x, y]) => X + x * R > 600 && X + x * R < 1130 && Y + y * R > 60 && Y + y * R < 570 && Math.hypot(x, y) * R > 165;
  const spots = Array.from({ length: 61 }, (_, k) => at((k * Math.PI) / 60)).filter(clear);
  return { front: half(0), back: half(Math.PI), node: spots[Math.floor(spots.length / 2)] };
};
const all = Array.from({ length: UNITS }, (_, n) => arcs(n));
const path = (d, width, opacity) => `<path d="${d}" stroke-width="${width}" stroke-opacity="${opacity}"/>`;
const { front, back, node } = all[LIT];
document.getElementById("globe").innerHTML =
  `<circle cx="${X}" cy="${Y}" r="${R}" stroke-width="2" stroke-opacity=".5"/>` +
  all.map((a, n) => (n === LIT ? "" : path(a.back, 2, 0.2) + path(a.front, 2, 0.5))).join("") +
  path(back, 3, 0.45) + path(front, 6, 1) + `<circle cx="${X}" cy="${Y}" r="134" fill="#030712" stroke="none"/>` +
  `<circle cx="${(X + node[0] * R).toFixed(1)}" cy="${(Y + node[1] * R).toFixed(1)}" r="13" fill="#fff" stroke="none"/>`;
