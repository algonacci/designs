// Satu permukaan loss selebar enam slide, digambar dengan cara yang sama seperti ilustrasi braincore.id.
const TINTA = "#8fa6cc", AKSEN = "#47b2e4";
const halus = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const bukit = (list) => (x, y) => list.reduce((s, [a, b, sx, sy, h]) => s + h * Math.exp(-(((x - a) / sx) ** 2) - ((y - b) / sy) ** 2), 0);

const LEBAR = 6480, DASAR = [6110, 360];
const titik = [[0, 215], [190, 275], [620, 545], [1080, 690], [1620, 708], [2160, 692], [2700, 710], [3240, 692], [3780, 708], [4320, 694], [4900, 704], [5270, 688], [5450, 505], [5740, 415], DASAR, [6480, 330]];
const lembah = (x) => {
  const i = Math.max(0, Math.min(titik.length - 2, titik.findIndex(([a]) => a > x) - 1));
  const [[a, b], [c, d]] = [titik[i], titik[i + 1]];
  return b + (d - b) * halus(a, c, x);
};
const relief = bukit([
  [860, 170, 230, 170, 1.15], [120, 720, 250, 210, 0.95], [980, 1190, 260, 190, 0.8],
  [1330, 130, 240, 150, -0.75], [1960, 330, 210, 190, 0.8], [1500, 1220, 300, 170, -0.8], [2130, 1080, 200, 210, 0.9],
  [2640, 180, 300, 170, 0.9], [3180, 420, 210, 170, -0.7], [2480, 1190, 230, 190, 0.8], [3080, 1240, 270, 170, -0.8],
  [3560, 210, 230, 190, -0.8], [4180, 160, 250, 170, 1], [3700, 1150, 260, 210, 0.9], [4270, 1230, 230, 170, -0.7],
  [4760, 330, 230, 210, 0.9], [5230, 120, 230, 170, -0.8], [4640, 1200, 250, 170, -0.8], [5280, 1110, 230, 210, 1],
  [6400, 90, 200, 170, 0.9], [5620, 130, 200, 160, 0.9], [5660, 1190, 300, 210, 0.8], [6350, 960, 260, 230, 0.9],
  [...DASAR, 290, 210, -1.5],
]);
const permukaan = (x, y) => 1.5 * (1 - Math.exp(-(((y - lembah(x)) / 290) ** 2))) - 1.7 * halus(-1800, 6900, x) + relief(x, y) * (0.35 + 0.65 * halus(60, 330, Math.abs(y - lembah(x))));
const beranda = bukit([[905, 330, 250, 190, -2.4], [1130, 70, 190, 150, 1.5], [620, 60, 220, 150, 1.3], [1160, 600, 170, 130, 1.1], [560, 560, 260, 170, 0.9], [760, 190, 90, 70, -0.5]].map(([x, y, a, b, h]) => [x * 1.25 - 430, y * 1.25 + 20, a * 1.25, b * 1.25, h]).concat([[260, 1500, 330, 260, 1.1], [900, 1300, 300, 280, -0.9], [160, 1020, 260, 230, -0.6], [820, 1820, 300, 200, 0.9]]));

const sambung = (ruas) => {
  const kunci = ([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`, ujung = new Map(), pakai = new Set(), hasil = [];
  ruas.forEach((r, i) => r.forEach((p) => { const k = kunci(p); ujung.has(k) ? ujung.get(k).push(i) : ujung.set(k, [i]); }));
  const panjang = (garis) => {
    for (;;) {
      const k = kunci(garis.at(-1)), i = ujung.get(k).find((n) => !pakai.has(n));
      if (i === undefined) return;
      pakai.add(i);
      garis.push(kunci(ruas[i][0]) === k ? ruas[i][1] : ruas[i][0]);
    }
  };
  ruas.forEach((r, i) => {
    if (pakai.has(i)) return;
    pakai.add(i);
    const garis = [...r];
    panjang(garis); garis.reverse(); panjang(garis);
    hasil.push(garis);
  });
  return hasil;
};
const lengkung = (p) => {
  const n = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`, tengah = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const q = p.filter((_, i) => i % 2 === 0 || i === p.length - 1);
  return `M${n(q[0])}` + q.slice(1, -1).map((a, i) => `Q${n(a)} ${n(tengah(a, q[i + 2]))}`).join("") + `L${n(q.at(-1))}`;
};
const kontur = (f, lebar, tinggi, banyak, petak = 9) => {
  const kolom = Math.ceil(lebar / petak), baris = Math.ceil(tinggi / petak), g = [];
  let min = Infinity, max = -Infinity;
  for (let j = 0; j <= baris; j++) { g.push([]); for (let i = 0; i <= kolom; i++) { const v = f(i * petak, j * petak); g[j].push(v); min = Math.min(min, v); max = Math.max(max, v); } }
  const hasil = [];
  for (let k = 1; k < banyak; k++) {
    const h = min + ((max - min) * k) / banyak, m = (a, b) => (petak * (h - a)) / (b - a), ruas = [];
    for (let j = 0; j < baris; j++) for (let i = 0; i < kolom; i++) {
      const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], d = g[j + 1][i], x = i * petak, y = j * petak, p = [];
      if (a > h !== b > h) p.push([x + m(a, b), y]);
      if (b > h !== c > h) p.push([x + petak, y + m(b, c)]);
      if (d > h !== c > h) p.push([x + m(d, c), y + petak]);
      if (a > h !== d > h) p.push([x, y + m(a, d)]);
      for (let n = 0; n + 1 < p.length; n += 2) ruas.push([p[n], p[n + 1]]);
    }
    const t = k / banyak;
    for (const garis of sambung(ruas)) if (garis.length > 5) {
      const xs = garis.map(([x]) => x);
      hasil.push({ kiri: Math.min(...xs), kanan: Math.max(...xs), d: lengkung(garis), warna: t < 0.56 ? AKSEN : TINTA, pekat: 1 - t * 0.45 });
    }
  }
  return hasil;
};
// Titik putih turun mengikuti gradien permukaan sampai lerengnya habis.
const turun = (f, [x, y], jarak) => {
  const jejak = [[x, y]], singgah = [[x, y]];
  let sisa = 0;
  for (let n = 0; n < 20000; n++) {
    const gx = f(x + 1, y) - f(x - 1, y), gy = f(x, y + 1) - f(x, y - 1), g = Math.hypot(gx, gy);
    if (g < 2e-5) break;
    x -= (1.5 * gx) / g; y -= (1.5 * gy) / g;
    const lalu = jejak.at(-12) ?? [-99, -99];
    if (Math.hypot(x - lalu[0], y - lalu[1]) < 4) break;
    jejak.push([x, y]);
    sisa += 1.5;
    if (sisa >= jarak(x)) { singgah.push([x, y]); sisa = 0; }
  }
  if (Math.hypot(singgah.at(-1)[0] - x, singgah.at(-1)[1] - y) < 26) singgah.pop();
  const rata = jejak.map((_, i) => { const s = jejak.slice(Math.max(0, i - 12), i + 13); return [s.reduce((a, p) => a + p[0], 0) / s.length, s.reduce((a, p) => a + p[1], 0) / s.length]; });
  return { jejak: rata, singgah: [...singgah, [x, y]] };
};

const pasang = (section, geser, garis, rute) => {
  const kotak = section.getBoundingClientRect(), id = `m${section.dataset.out}`, teks = [];
  const jalan = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
  for (let n; (n = jalan.nextNode()); ) {
    if (!n.data.trim() || n.parentElement.closest("svg")) continue;
    const r = document.createRange();
    r.selectNodeContents(n);
    for (const q of r.getClientRects()) if (q.width) teks.push([q.left - kotak.left, q.top - kotak.top, q.width, q.height]);
  }
  const logo = section.querySelector("header img").getBoundingClientRect();
  teks.push([logo.left - kotak.left, logo.top - kotak.top, logo.width, logo.height]);
  for (const [x, y] of rute.jejak) for (const [a, b, w, h] of teks)
    if (x - geser > a - 14 && x - geser < a + w + 14 && y > b + 2 && y < b + h - 2) throw new Error(`${section.dataset.out}: jalur menimpa teks di ${Math.round(x - geser)},${Math.round(y)}`);
  const svg = `<svg class="lanskap" viewBox="${geser} 0 1080 ${kotak.height}" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <defs><filter id="b${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="17"/></filter>
    <mask id="${id}" maskUnits="userSpaceOnUse" x="${geser}" y="0" width="1080" height="${kotak.height}"><rect x="${geser}" width="1080" height="${kotak.height}" fill="#fff"/><g filter="url(#b${id})" opacity=".86">${teks.map(([x, y, w, h]) => `<rect x="${x + geser - 22}" y="${y - 6}" width="${w + 44}" height="${h + 12}" fill="#000"/>`).join("")}</g></mask></defs>
    <g mask="url(#${id})" stroke-width="2.7">${garis.filter((g) => g.kanan > geser - 5 && g.kiri < geser + 1085).map((g) => `<path d="${g.d}" stroke="${g.warna}" stroke-opacity="${g.pekat.toFixed(2)}"/>`).join("")}</g>
    <path d="${lengkung(rute.jejak.filter((_, i) => i % 6 === 0 || i === rute.jejak.length - 1))}" stroke="#fff" stroke-width="5"/>
    ${rute.singgah.map(([x, y], i, s) => `<circle cx="${x}" cy="${y}" r="${i === s.length - 1 ? 21 : 10}" fill="#fff"/>`).join("")}</svg>`;
  section.insertAdjacentHTML("afterbegin", svg);
};

window.siap = Promise.all(["500 20px Jost", "600 20px Jost", "400 20px Serif4", "600 20px Serif4"].map((f) => document.fonts.load(f))).then(() => {
  const garis = kontur(permukaan, LEBAR, 1350, 40), rute = turun(permukaan, [190, 262], (x) => 150 - 105 * halus(4600, 6100, x));
  document.querySelectorAll("section:not(.story)").forEach((s, i) => pasang(s, i * 1080, garis, rute));
  pasang(document.querySelector(".story"), 0, kontur(beranda, 1080, 1920, 34), turun(beranda, [930, 120], () => 62));
});
