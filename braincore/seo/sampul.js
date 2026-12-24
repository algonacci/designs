const BLUE = "#47b2e4", PALE = "#8fa6cc", MIST = "#c3d0e6";
const line = (d, stroke, width, extra = "") => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const dot = (x, y, r, fill) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}"/>`;
const gaussian = (random) => () => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random());

// One line per word: length and side are its weight, so the sorted list turns from positive to negative.
function sentiment() {
  const random = seeded(5), N = 58, axis = 640;
  let art = "";
  for (let n = 0; n < N; n++) {
    const t = (n / (N - 1)) * 2 - 1, weight = Math.sign(t) * Math.abs(t) ** 2.1 * (0.86 + random() * 0.28), y = 590 - n * 9.65;
    art += line(`M${axis} ${y}H${(axis + weight * 470).toFixed(1)}`, t < 0 ? PALE : BLUE, 3.2, `stroke-opacity="${(0.45 + Math.abs(t) * 0.55).toFixed(2)}"`);
  }
  art += line(`M${axis} 28V602`, "#fff", 3);
  svg.innerHTML = art;
}

// Each cell holds as many lines as it has samples: the diagonal is dense, the mistakes are sparse.
function confusion() {
  const counts = [[27, 2, 1], [3, 24, 5], [0, 4, 26]], size = 166, gap = 14, left = 486, top = 52;
  let art = "";
  counts.forEach((row, i) => row.forEach((count, j) => {
    const x = left + j * (size + gap), y = top + i * (size + gap);
    for (let n = 0; n < count; n++) {
      const at = y + (size * (n + 0.5)) / count;
      art += line(`M${x} ${at.toFixed(1)}h${size}`, i === j ? BLUE : MIST, i === j ? 2.6 : 2.2, i === j ? "" : 'stroke-opacity=".75"');
    }
  }));
  svg.innerHTML = art;
}

// Real k-means on seeded points: every point is tied to the centre it ends up with.
function clusters() {
  const random = seeded(23), normal = gaussian(random);
  const blobs = [[430, 430, 92, 66], [720, 190, 86, 62], [975, 410, 78, 84]], points = [];
  blobs.forEach(([a, b, sx, sy]) => {
    for (let n = 0; n < 62; n++) points.push([a + normal() * sx, b + normal() * sy]);
  });
  let centres = [[500, 300], [700, 300], [900, 300]], owner = [];
  for (let round = 0; round < 30; round++) {
    owner = points.map(([x, y]) => centres.map(([a, b]) => Math.hypot(a - x, b - y)).reduce((best, d, i, all) => (d < all[best] ? i : best), 0));
    centres = centres.map((old, i) => {
      const own = points.filter((_, n) => owner[n] === i);
      return own.length ? [own.reduce((s, p) => s + p[0], 0) / own.length, own.reduce((s, p) => s + p[1], 0) / own.length] : old;
    });
  }
  const colours = [MIST, BLUE, PALE];
  const ties = points.map(([x, y], n) => line(`M${x.toFixed(1)} ${y.toFixed(1)}L${centres[owner[n]].map((v) => v.toFixed(1)).join(" ")}`, colours[owner[n]], 1.4, 'stroke-opacity=".5"'));
  const dots = points.map(([x, y], n) => dot(x, y, 5, colours[owner[n]]));
  svg.innerHTML = ties.join("") + dots.join("") + centres.map(([x, y]) => dot(x, y, 12, "#fff")).join("");
}

// A day of readings: the lone spike passes, the stretch that stays above the limit is the alarm.
function temperature() {
  const random = seeded(9), limit = 236, points = [];
  for (let x = 0; x <= 1200; x += 6) {
    const day = 420 - 70 * Math.sin((x / 1200) * Math.PI * 2 - 0.9), rise = 290 * Math.exp(-(((x - 905) / 118) ** 4));
    points.push([x, day - rise + (random() - 0.5) * 9 - (x === 510 ? 270 : 0)]);
  }
  const path = (list) => `M${list.map(([x, y]) => `${x} ${y.toFixed(1)}`).join("L")}`;
  const alarm = points.filter(([x, y]) => y < limit && x > 600);
  let art = points.filter(([x]) => x % 12 === 0).map(([x, y]) => line(`M${x} ${(y + 12).toFixed(1)}V630`, PALE, 1.5, 'stroke-opacity=".3"')).join("");
  art += line(`M0 ${limit}H1200`, "#fff", 2, 'stroke-opacity=".7" stroke-dasharray="3 12"');
  art += line(path(points), MIST, 3.5) + line(path(alarm), BLUE, 7);
  svg.innerHTML = art + dot(...alarm.at(-1), 10, "#fff");
}

// Pages of text on the left; only the three passages that match reach the answer.
function retrieval() {
  const random = seeded(31), hits = { "1-7": 262, "2-15": 315, "0-20": 368 };
  let art = "", links = "";
  for (let page = 0; page < 3; page++) for (let row = 0; row < 25; row++) {
    const x = 72 + page * 214, y = 158 + row * 17, to = hits[`${page}-${row}`], width = row % 8 === 7 ? 70 : 150 + random() * 28;
    art += line(`M${x} ${y}h${(to ? 178 : width).toFixed(1)}`, to ? BLUE : PALE, to ? 6 : 2.4, to ? "" : 'stroke-opacity=".6"');
    if (to) links += line(`M${x + 190} ${y}C${(x + 190 + 868) / 2} ${y} ${(x + 190 + 868) / 2} ${to} 868 ${to}`, BLUE, 2, 'stroke-opacity=".85"');
  }
  [262, 315, 368].forEach((y, n) => (art += line(`M880 ${y}h${[248, 216, 132][n]}`, "#fff", 7)));
  svg.innerHTML = links + art;
}

// Least squares on seeded points; the thin verticals are the residuals.
function regression() {
  const random = seeded(17), normal = gaussian(random), points = [];
  for (let n = 0; n < 46; n++) {
    const x = 90 + n * 22.6 + normal() * 5;
    points.push([x, 560 - (x - 60) * 0.42 + normal() * 52]);
  }
  const mean = (k) => points.reduce((s, p) => s + p[k], 0) / points.length, mx = mean(0), my = mean(1);
  const slope = points.reduce((s, [x, y]) => s + (x - mx) * (y - my), 0) / points.reduce((s, [x]) => s + (x - mx) ** 2, 0), fit = (x) => my + slope * (x - mx);
  let art = points.map(([x, y]) => line(`M${x.toFixed(1)} ${y.toFixed(1)}V${fit(x).toFixed(1)}`, PALE, 2, 'stroke-opacity=".75"')).join("");
  art += line(`M40 ${fit(40).toFixed(1)}L1160 ${fit(1160).toFixed(1)}`, "#fff", 4);
  svg.innerHTML = art + points.map(([x, y]) => dot(x, y, 7, BLUE)).join("");
}

// A seasonal series, then the forecast with intervals that widen the further it looks.
function forecast() {
  const random = seeded(13), from = 700, value = (x) => 430 - x * 0.13 + 62 * Math.sin(x / 38), past = [], next = [];
  for (let x = 0; x <= from; x += 10) past.push([x, value(x) + (random() - 0.5) * 34]);
  for (let x = from; x <= 1200; x += 10) next.push([x, value(x)]);
  next[0] = past.at(-1);
  const path = (list) => `M${list.map(([x, y]) => `${x} ${y.toFixed(1)}`).join("L")}`;
  let art = "";
  for (let k = -9; k <= 9; k++) if (k) art += line(path(next.map(([x, y]) => [x, y + k * 0.86 * Math.sqrt(x - from)])), PALE, 1.4, `stroke-opacity="${(0.8 - Math.abs(k) * 0.06).toFixed(2)}"`);
  art += line(`M${from} 40V590`, "#fff", 2, 'stroke-opacity=".6" stroke-dasharray="3 12"');
  svg.innerHTML = art + line(path(past), MIST, 3.5) + line(path(next), BLUE, 5) + dot(...past.at(-1), 10, "#fff");
}

// Three trees, each sample taking its own path down; two of them end on the same side.
function forest() {
  const depth = 5, trees = [[300, [1, 0, 1, 1]], [640, [0, 1, 1, 1]], [980, [0, 0, 1, 0]]], drop = 92, top = 176;
  let art = "", walk = "";
  trees.forEach(([root, turns]) => {
    const at = (level, n) => [root + ((n + 0.5) / 2 ** level - 0.5) * 300, top + level * drop];
    for (let level = 0; level < depth - 1; level++) for (let n = 0; n < 2 ** level; n++) for (const side of [0, 1]) {
      const [a, b] = at(level, n), [c, d] = at(level + 1, n * 2 + side);
      art += line(`M${a} ${b}L${c.toFixed(1)} ${d}`, PALE, 1.8, 'stroke-opacity=".7"');
    }
    let n = 0;
    const steps = [at(0, 0)];
    turns.forEach((side, level) => steps.push(at(level + 1, (n = n * 2 + side))));
    const vote = turns.at(-1) ? BLUE : MIST;
    walk += line(`M${steps.map((p) => p.map((v) => v.toFixed(1)).join(" ")).join("L")}`, vote, 5) + dot(...steps[0], 8, "#fff") + dot(...steps.at(-1), 11, vote);
  });
  svg.innerHTML = art + walk;
}
