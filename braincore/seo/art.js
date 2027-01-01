const svg = document.getElementById("art");

// Loss surface: every line is one level of the same function, and the dots are real gradient descent steps on it.
function descent() {
  const hills = [[905, 330, 250, 190, -2.4], [1130, 70, 190, 150, 1.5], [620, 60, 220, 150, 1.3], [1160, 600, 170, 130, 1.1], [560, 560, 260, 170, 0.9], [760, 190, 90, 70, -0.5]];
  const f = (x, y) => hills.reduce((sum, [a, b, sx, sy, h]) => sum + h * Math.exp(-(((x - a) / sx) ** 2) - ((y - b) / sy) ** 2), 0);
  const S = 6, cols = 1200 / S, rows = 630 / S;
  const grid = Array.from({ length: rows + 1 }, (_, j) => Array.from({ length: cols + 1 }, (_, i) => f(i * S, j * S)));
  const flat = grid.flat(), min = Math.min(...flat), max = Math.max(...flat), LEVELS = 30;
  let art = `<defs><linearGradient id="fade" x1="0" x2="1"><stop offset=".3" stop-color="#000"/><stop offset=".62" stop-color="#fff"/></linearGradient><mask id="m"><rect width="1200" height="630" fill="url(#fade)"/></mask></defs><g mask="url(#m)">`;
  for (let k = 1; k < LEVELS; k++) {
    const level = min + ((max - min) * k) / LEVELS, mix = (a, b) => (level - a) / (b - a);
    let d = "";
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const [a, b, c, e] = [grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], grid[j + 1][i]], x = i * S, y = j * S, p = [];
      if (a > level !== b > level) p.push([x + S * mix(a, b), y]);
      if (b > level !== c > level) p.push([x + S, y + S * mix(b, c)]);
      if (e > level !== c > level) p.push([x + S * mix(e, c), y + S]);
      if (a > level !== e > level) p.push([x, y + S * mix(a, e)]);
      for (let n = 0; n + 1 < p.length; n += 2) d += `M${p[n].map((v) => v.toFixed(1))}L${p[n + 1].map((v) => v.toFixed(1))}`;
    }
    const t = k / LEVELS;
    art += `<path d="${d}" stroke="${t < 0.42 ? "#47b2e4" : "#8fa6cc"}" stroke-opacity="${(0.95 - t * 0.6).toFixed(2)}" stroke-width="2" stroke-linecap="round"/>`;
  }
  art += "</g>";
  let [x, y] = [1068, 118];
  const steps = [[x, y]];
  for (let n = 0; n < 400 && steps.length < 12; n++) {
    const gx = (f(x + 1, y) - f(x - 1, y)) / 2, gy = (f(x, y + 1) - f(x, y - 1)) / 2;
    x -= gx * 2600; y -= gy * 2600;
    if (Math.hypot(x - steps.at(-1)[0], y - steps.at(-1)[1]) > 12) steps.push([x, y]);
  }
  art += `<path d="M${steps.map((s) => s.map((v) => v.toFixed(1))).join("L")}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`;
  steps.forEach(([a, b], n) => (art += `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${n === steps.length - 1 ? 11 : 6}" fill="#fff"/>`));
  svg.innerHTML = art;
}

function seeded(seed) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

// Two classes, and the boundary where a Gaussian classifier is undecided between them.
function classes() {
  const random = seeded(11), normal = () => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random());
  const groups = [[[760, 210, 92, 66], [650, 420, 66, 60]], [[1010, 400, 84, 88], [1080, 150, 50, 56]]];
  const density = (group, x, y) => group.reduce((sum, [a, b, sx, sy]) => sum + Math.exp(-(((x - a) / sx) ** 2 + ((y - b) / sy) ** 2) / 2) / (sx * sy), 0);
  const score = (x, y) => Math.log(density(groups[0], x, y)) - Math.log(density(groups[1], x, y));
  let art = "";
  for (const margin of [0, -2.2, 2.2]) {
    let d = "";
    for (let y = -10; y <= 640; y += 4) {
      let best = null;
      for (let x = 600; x < 1190; x += 1) if (score(x, y) > margin && score(x + 1, y) <= margin) { best = x; break; }
      if (best) d += `${d ? "L" : "M"}${best} ${y}`;
    }
    art += `<path d="${d}" stroke="#fff" stroke-width="${margin ? 2 : 4}" stroke-opacity="${margin ? 0.45 : 1}" ${margin ? 'stroke-dasharray="3 11" stroke-linecap="round"' : ""} stroke-linejoin="round"/>`;
  }
  const all = [];
  groups.forEach((group, k) => group.forEach(([a, b, sx, sy]) => {
    let placed = 0;
    for (let n = 0; n < 4000 && placed < 46; n++) {
      const x = a + normal() * sx, y = b + normal() * sy, side = score(x, y);
      if (x < 560 || x > 1160 || y < 40 || y > 568 || (k ? side > -2.4 : side < 2.4) || all.some(([p, q]) => Math.hypot(p - x, q - y) < 22)) continue;
      all.push([x, y]);
      placed++;
      art += k ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#47b2e4"/>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" stroke="#c3d0e6" stroke-width="2.5"/>`;
    }
  }));
  svg.innerHTML = art;
}

// Logic analyser traces: clock, data, PWM and an analogue reading, as seen when debugging a device.
function signals() {
  const random = seeded(23), LEFT = 640, RIGHT = 1210, HIGH = 34;
  const digital = (base, widths) => {
    let x = LEFT, up = false, d = `M${x} ${base}`;
    while (x < RIGHT) {
      x += widths(x);
      d += `H${Math.min(x, RIGHT).toFixed(1)}`;
      if (x < RIGHT) d += `V${(up = !up) ? base - HIGH : base}`;
    }
    return d;
  };
  const bits = (unit) => () => unit * (1 + Math.floor(random() * 4));
  let high = false;
  const pwm = (x) => ((high = !high), 38 * (high ? 1 - duty(x) : duty(x)));
  const duty = (x) => 0.5 + 0.34 * Math.sin((x - LEFT) / 90);
  const analogue = (base) => {
    let d = "";
    for (let x = LEFT; x <= RIGHT; x += 3) d += `${d ? "L" : "M"}${x} ${(base - HIGH / 2 - 26 * Math.sin((x - LEFT) / 90)).toFixed(1)}`;
    return d;
  };
  const rows = [() => 15, bits(15), bits(30), () => 30, bits(15), pwm, null, bits(30), bits(15)];
  let art = "";
  rows.forEach((widths, n) => {
    const base = 106 + n * 57, live = widths === null;
    art += `<path d="${live ? analogue(base) : digital(base, widths)}" stroke="${live ? "#47b2e4" : n === 5 ? "#fff" : "#8fa6cc"}" stroke-width="${live ? 5 : 2.5}" stroke-linejoin="round"/>`;
  });
  svg.innerHTML = art;
}

// A real maze with its solved route.
function maze() {
  const N = 13, CELL = 37, X = 664, Y = 74, random = seeded(7), id = (i, j) => j * N + i;
  const open = new Set(), from = new Map([[id(0, 0), null]]), stack = [[0, 0]];
  while (stack.length) {
    const [i, j] = stack.at(-1);
    const next = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [i + a, j + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < N && b < N && !from.has(id(a, b)));
    if (!next.length) { stack.pop(); continue; }
    const [a, b] = next[Math.floor(random() * next.length)];
    open.add([id(i, j), id(a, b)].sort((p, q) => p - q).join());
    from.set(id(a, b), id(i, j));
    stack.push([a, b]);
  }
  let d = `M${X + CELL} ${Y}H${X + N * CELL}V${Y + (N - 1) * CELL}M${X + N * CELL} ${Y + N * CELL}H${X}V${Y}`;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    if (i + 1 < N && !open.has([id(i, j), id(i + 1, j)].join())) d += `M${X + (i + 1) * CELL} ${Y + j * CELL}v${CELL}`;
    if (j + 1 < N && !open.has([id(i, j), id(i, j + 1)].join())) d += `M${X + i * CELL} ${Y + (j + 1) * CELL}h${CELL}`;
  }
  const route = [];
  for (let at = id(N - 1, N - 1); at !== null; at = from.get(at)) route.unshift([X + (at % N) * CELL + CELL / 2, Y + Math.floor(at / N) * CELL + CELL / 2]);
  const path = `M${X + CELL / 2} ${Y - 24}L${route.map((p) => p.join(" ")).join("L")}H${X + N * CELL + 22}`;
  svg.innerHTML = `<path d="${d}" stroke="#8fa6cc" stroke-width="2.5" stroke-linecap="round"/><path d="${path}" stroke="#47b2e4" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X + N * CELL + 22}" cy="${Y + N * CELL - CELL / 2}" r="10" fill="#fff"/>`;
}

function papers() {
  const W = 396, H = 640;
  let art = "";
  for (let n = 5; n >= 0; n--) {
    const x = 624 + n * 30, y = 142 - n * 18, ink = n ? "#6f88b3" : "#fff";
    art += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="4" fill="#223a61" stroke="${ink}" stroke-width="2.5"/>`;
    if (n) continue;
    const text = (a, b, w) => `<path d="M${x + a} ${y + b}h${w}" stroke="#8fa6cc" stroke-width="3" stroke-linecap="round"/>`;
    art += `<path d="M${x + 78} ${y + 50}h240M${x + 118} ${y + 76}h160" stroke="#fff" stroke-width="9" stroke-linecap="round"/>` + text(148, 106, 100);
    for (const [k, w] of [140, 134, 140, 128, 140, 136, 92].entries()) art += text(42, 152 + k * 19, w) + (k < 6 ? text(214, 372 + k * 19, 140) : "");
    for (const [k, w] of [140, 130, 140, 136, 122, 140, 138, 126, 70].entries()) art += text(42, 304 + k * 19, w);
    art += `<rect x="${x + 214}" y="${y + 148}" width="140" height="192" rx="2" stroke="#47b2e4" stroke-width="2.5"/>`;
    for (let r = 1; r <= 5; r++) art += `<ellipse cx="${x + 284 + r}" cy="${y + 244 - r * 2}" rx="${r * 9}" ry="${r * 13}" stroke="#47b2e4" stroke-width="2" transform="rotate(18 ${x + 284} ${y + 244})"/>`;
  }
  svg.innerHTML = art;
}

// One tick per percent of the project value, 15 of them lit.
function commission() {
  let art = "";
  for (let n = 0; n < 100; n++) {
    const a = ((n * 3.6 - 90) * Math.PI) / 180, lit = n < 15, r = lit ? 190 : 200;
    art += `<path d="M${(870 + Math.cos(a) * r).toFixed(1)} ${(315 + Math.sin(a) * r).toFixed(1)}L${(870 + Math.cos(a) * 244).toFixed(1)} ${(315 + Math.sin(a) * 244).toFixed(1)}" stroke="${lit ? "#47b2e4" : "#6f88b3"}" stroke-width="${lit ? 7 : 3}" stroke-linecap="round"/>`;
  }
  svg.innerHTML = art;
}

// Coupled oscillators (Kuramoto model): out of step on the left, one rhythm on the right.
function sync() {
  const random = seeded(29), N = 27, LEFT = 520, RIGHT = 1210, STEP = 3;
  const phase = Array.from({ length: N }, () => random() * 2 * Math.PI), pace = Array.from({ length: N }, () => 0.036 + (random() - 0.5) * 0.026);
  const lines = Array.from({ length: N }, () => "");
  for (let x = LEFT; x <= RIGHT; x += STEP) {
    const t = Math.min(1, Math.max(0, (x - LEFT - 90) / 420)), ease = t * t * (3 - 2 * t);
    const re = phase.reduce((s, p) => s + Math.cos(p), 0) / N, im = phase.reduce((s, p) => s + Math.sin(p), 0) / N;
    const order = Math.hypot(re, im), mean = Math.atan2(im, re);
    phase.forEach((p, i) => {
      const y = 315 + (i - (N - 1) / 2) * (19.5 - 11 * ease) + Math.sin(p) * (11 + 46 * ease);
      lines[i] += `${lines[i] ? "L" : "M"}${x} ${y.toFixed(1)}`;
      phase[i] = p + STEP * (pace[i] + 0.075 * ease * order * Math.sin(mean - p));
    });
  }
  const middle = (N - 1) / 2;
  svg.innerHTML = `<defs><linearGradient id="fade" x1="0" x2="1"><stop offset=".5" stop-color="#000"/><stop offset=".66" stop-color="#fff"/></linearGradient><mask id="m"><rect width="1200" height="630" fill="url(#fade)"/></mask></defs><g mask="url(#m)" stroke-linejoin="round">${lines.map((d, i) => (i === middle ? "" : `<path d="${d}" stroke="#8fa6cc" stroke-opacity="${(0.85 - Math.abs(i - middle) * 0.035).toFixed(2)}" stroke-width="2"/>`)).join("")}<path d="${lines[middle]}" stroke="#47b2e4" stroke-width="5"/></g>`;
}
