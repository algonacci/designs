// Satu kantor isometrik dipakai di beberapa slide; yang berubah cuma ruang yang terputus dan jalur kabelnya.
const CYAN = "#22d3ee", KUNING = "#ffb454", ABU = "#8fa3bb";
const layar = (cx, cy, s) => ([x, y, z = 0]) => [cx + (x - y) * s * 0.866, cy + (x + y) * s * 0.5 - z * s];
const daftar = (P, titik) => titik.map((p) => P(p).map((n) => n.toFixed(1)).join(",")).join(" ");
const bidang = (P, titik, atribut) => `<polygon points="${daftar(P, titik)}" stroke-linejoin="round" ${atribut}/>`;
const garis = (P, titik, warna, tebal, lain = "") => `<polyline points="${daftar(P, titik)}" fill="none" stroke="${warna}" stroke-width="${tebal}" stroke-linecap="round" stroke-linejoin="round" ${lain}/>`;
const balok = (P, [x, y, z], [w, d, t], [atas, kiri, kanan], tepi = "none", tebal = 2) => {
  const [X, Y, Z] = [x + w, y + d, z + t], a = (f) => `fill="${f}" stroke="${tepi}" stroke-width="${tebal}"`;
  return bidang(P, [[x, Y, Z], [X, Y, Z], [X, Y, z], [x, Y, z]], a(kiri)) + bidang(P, [[X, y, Z], [X, Y, Z], [X, Y, z], [X, y, z]], a(kanan)) + bidang(P, [[x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]], a(atas));
};
const oval = (P, [x, y, z], r, atribut) => {
  const [cx, cy] = P([x, y, z]), s = P([1, 0, 0])[0] - P([0, 0, 0])[0];
  return `<ellipse cx="${cx}" cy="${cy}" rx="${r * s * 1.414}" ry="${r * s * 0.816}" ${atribut}/>`;
};
const KAYU = ["#33465f", "#1b2638", "#243247"], LAYAR = ["#dce8f5", "#6d7f96", "#93a5bb"];
const laptop = (P, x, y, warna) => balok(P, [x, y, 0.42], [0.42, 0.34, 0.04], LAYAR) + bidang(P, [[x, y, 0.46], [x + 0.42, y, 0.46], [x + 0.42, y - 0.08, 0.8], [x, y - 0.08, 0.8]], `fill="${warna}" stroke="#0a0f18" stroke-width="2"`);
const meja = (P, x, y, w, d) => balok(P, [x + 0.1, y + 0.1, 0], [w - 0.2, d - 0.2, 0.34], ["#1b2638", "#121a28", "#172133"]) + balok(P, [x, y, 0.34], [w, d, 0.08], KAYU);
const kursi = (P, x, y) => balok(P, [x, y, 0], [0.36, 0.36, 0.26], ["#465b78", "#25334a", "#304059"]);

const ruang = [
  { id: "rapat", x: 0, y: 0, w: 4.6, d: 4.4, ap: [2.3, 1.1], isi: (P, w) => [0.7, 1.75, 2.8].map((x) => kursi(P, x + 0.3, 1.25)).join("") + meja(P, 0.8, 1.75, 3, 1.3) + [1, 2, 3].map((x) => laptop(P, x, 2.35, w)).join("") + [0.7, 1.75, 2.8].map((x) => kursi(P, x + 0.3, 3.3)).join("") },
  { id: "keuangan", x: 4.6, y: 0, w: 3.6, d: 4.4, ap: [6.4, 0.9], isi: (P, w) => meja(P, 5.2, 1.5, 2.3, 0.8) + laptop(P, 5.5, 1.85, w) + laptop(P, 6.7, 1.85, w) + kursi(P, 5.6, 2.6) + kursi(P, 6.8, 2.6) },
  { id: "penjualan", x: 8.2, y: 0, w: 3.8, d: 4.4, ap: [10.1, 0.9], isi: (P, w) => meja(P, 8.9, 1.5, 2.4, 0.8) + laptop(P, 9.2, 1.85, w) + laptop(P, 10.4, 1.85, w) + kursi(P, 9.3, 2.6) + kursi(P, 10.5, 2.6) },
  { id: "kerja", x: 0, y: 4.4, w: 6.6, d: 4.6, ap: [3.3, 5.2], isi: (P, w) => [[0.7, 6], [3.6, 6], [0.7, 7.6], [3.6, 7.6]].map(([x, y]) => meja(P, x, y, 2.3, 0.7) + laptop(P, x + 0.3, y + 0.3, w) + laptop(P, x + 1.4, y + 0.3, w)).join("") },
  { id: "server", x: 6.6, y: 4.4, w: 5.4, d: 4.6, isi: (P, w) => [7.6, 9.1].map((x) => balok(P, [x, 5.2, 0], [1.1, 1, 1.75], ["#2a3950", "#141d2c", "#1c283b"], w, 3) + [0.35, 0.7, 1.05, 1.4].map((z) => garis(P, [[x + 0.15, 6.2, z], [x + 0.75, 6.2, z]], w, 6) + `<circle cx="${P([x + 0.94, 6.2, z])[0]}" cy="${P([x + 0.94, 6.2, z])[1]}" r="4" fill="#fff"/>`).join("")).join("") },
];
const gelombang = (P, [x, y], warna, putus) => {
  const [cx, cy] = P([x, y, 1.45]), s = P([0, 0, 0])[1] - P([0, 0, 1])[1];
  return garis(P, [[x, y, 0], [x, y, 1.4]], ABU, 3) + [0.55, 1, 1.45].map((r, i) => oval(P, [x, y, 1.45], r * 0.72, `fill="${warna}" fill-opacity="${putus ? 0.03 : 0.07}" stroke="${warna}" stroke-width="${putus ? 4 : 5 - i}" stroke-opacity="${1 - i * 0.24}" ${putus ? `stroke-dasharray="3 ${12 + i * 5}" stroke-linecap="round"` : ""}`)).join("") +
    oval(P, [x, y, 1.45], 0.2, 'fill="#f4f8fc"') + (putus ? `<path d="M${cx - s * 0.2} ${cy - s * 0.62}l${s * 0.4} ${s * 0.4}m0 ${-s * 0.4}l${-s * 0.4} ${s * 0.4}" stroke="${KUNING}" stroke-width="7" stroke-linecap="round"/>` : "");
};
const kabel = { rapat: [[7.6, 5.7], [5.6, 5.7], [5.6, 4.05], [2.3, 4.05], [2.3, 3.6]], keuangan: [[8.1, 5.2], [8.1, 4.75], [6.9, 4.75], [6.9, 3.4]], penjualan: [[9.7, 5.2], [9.7, 3.4]], kerja: [[7.6, 6.05], [6.2, 6.05], [6.2, 7.2], [3.3, 7.2]] };
const TINGGI = 0.95;
const kantor = (P, { putus = () => false, jalur, sinyal = true, tamu }) => {
  const tembok = (a, b, w) => bidang(P, [[...a, 0], [...b, 0], [...b, TINGGI], [...a, TINGGI]], `fill="#9fc3e6" fill-opacity=".07" stroke="${w}" stroke-width="3" stroke-opacity=".75"`);
  let s = balok(P, [-0.25, -0.25, -0.42], [12.5, 9.5, 0.4], ["#0d1420", "#101a29", "#162235"], "#3b4f6b", 3);
  for (const r of ruang) {
    const w = putus(r.id) ? KUNING : CYAN;
    s += bidang(P, [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.d], [r.x, r.y + r.d]], `fill="${putus(r.id) ? "#3b2c18" : "#122033"}" stroke="${w}" stroke-width="2" stroke-opacity=".5"`);
  }
  s += jalur;
  for (const r of ruang) {
    const w = putus(r.id) ? KUNING : CYAN, t = "#6d86a5";
    s += tembok([r.x, r.y], [r.x + r.w, r.y], t) + tembok([r.x, r.y], [r.x, r.y + r.d], t) + r.isi(P, r.id === tamu ? KUNING : w);
  }
  if (sinyal) for (const r of ruang) if (r.ap) s += gelombang(P, r.ap, putus(r.id) ? KUNING : CYAN, putus(r.id));
  return s;
};
const label = (x, y, nama, status, warna, ke, kanan, dari = [x, y + 14]) => `<path d="M${dari.join(" ")}L${ke.map((n) => n.toFixed(0)).join(" ")}" stroke="${warna}" stroke-width="3"/><circle cx="${ke[0]}" cy="${ke[1]}" r="7" fill="${warna}"/><g text-anchor="${kanan}"><text x="${x}" y="${y - 32}" font-size="33">${nama}</text><text x="${x}" y="${y + 2}" font-size="28" style="fill:${warna};font-weight:600">${status}</text></g>`;

const denah = (semua) => {
  const P = layar(398, 118, 50.5), putus = (id) => semua || id === "rapat", w = (id) => (putus(id) ? KUNING : CYAN);
  const jalur = Object.entries(kabel).map(([id, t]) => garis(P, t.map((p) => [...p, 0.03]), semua ? KUNING : CYAN, 6, semua ? 'stroke-dasharray="4 15"' : 'stroke-opacity=".75"')).join("");
  const s = (id) => (putus(id) ? "Terputus" : "Lancar");
  return kantor(P, { putus, jalur }) +
    label(0, 62, "Ruang rapat", s("rapat"), w("rapat"), P([0, 2.2, TINGGI]), "start") +
    label(620, 62, "Keuangan", s("keuangan"), w("keuangan"), P([5.4, 0, TINGGI]), "start") +
    label(928, 138, "Penjualan", s("penjualan"), w("penjualan"), P([11, 0, TINGGI]), "end") +
    label(0, 560, "Area kerja", s("kerja"), w("kerja"), P([0.6, 9.2, -0.1]), "start", [40, 492]) +
    label(928, 612, "Router &amp; switch", semua ? "Periksa di sini dulu" : "Lancar", w("server"), P([10.6, 9.2, -0.1]), "end");
};
const vlan = () => {
  const P = layar(372, 66, 42), g = (t, w) => garis(P, t.map((p) => [...p, 0.03]), "#070a11", 16) + garis(P, t.map((p) => [...p, 0.03]), w, 8);
  const jalur = g([[8.1, 5.2], [8.1, 4.8], [6.9, 4.8], [6.9, 3.4]], CYAN) + g([[7.6, 6.1], [6.25, 6.1], [6.25, 7.2], [3.3, 7.2]], CYAN) + g([[7.6, 5.6], [5.5, 5.6], [5.5, 4.05], [2.3, 4.05], [2.3, 3.6]], KUNING) + g([[9.8, 5.2], [9.8, 4.7], [11.6, 4.7], [11.6, 0.4]], ABU) + g([[9.6, 6.2], [9.6, 8.6], [11.5, 8.6]], ABU);
  const kamera = ([x, y]) => garis(P, [[x, y, 0], [x, y, 1.5]], ABU, 5) + balok(P, [x - 0.3, y - 0.16, 1.4], [0.6, 0.32, 0.3], ["#e8eef6", "#6d7f96", "#a9b9cc"]) + oval(P, [x - 0.3, y + 0.16, 1.55], 0.07, `fill="${KUNING}"`);
  const [x, y] = P([9.8, 5.2, 1.75]);
  return kantor(P, { jalur, sinyal: false, tamu: "rapat" }) + kamera([11.6, 0.4]) + kamera([11.5, 8.6]) +
    `<path d="M${x} ${y}V44H640" fill="none" stroke="#f4f8fc" stroke-width="3"/><circle cx="${x}" cy="${y}" r="7" fill="#f4f8fc"/>`;
};
const rapat = () => {
  const P = layar(196, 82, 47), r = ruang[0];
  return balok(P, [-0.2, -0.2, -0.3], [5, 4.8, 0.28], ["#0d1420", "#101a29", "#162235"], "#3b4f6b", 3) + bidang(P, [[0, 0], [4.6, 0], [4.6, 4.4], [0, 4.4]], `fill="#3b2c18" stroke="${KUNING}" stroke-width="3"`) +
    [[[0, 0], [4.6, 0]], [[0, 0], [0, 4.4]]].map(([a, b]) => bidang(P, [[...a, 0], [...b, 0], [...b, 1.1], [...a, 1.1]], 'fill="#9fc3e6" fill-opacity=".08" stroke="#6d86a5" stroke-width="3"')).join("") + r.isi(P, KUNING) + gelombang(P, r.ap, KUNING, true);
};
const lantai = () => {
  const P = layar(540, 620, 92), n = 11;
  return `<defs><radialGradient id="g"><stop offset=".2" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="p" maskUnits="userSpaceOnUse" x="-300" y="-300" width="1700" height="2500"><ellipse cx="540" cy="700" rx="820" ry="860" fill="url(#g)"/></mask></defs><g mask="url(#p)">` +
    Array.from({ length: 2 * n }, (_, i) => Array.from({ length: 2 * n }, (_v, j) => { const [x, y] = P([i - n, j - n]); return x > -10 && x < 1090 && y > -10 && y < 1930 ? `<path d="M${x - 9} ${y}h18M${x} ${y - 6}v12" stroke="#2f4460" stroke-width="2.5"/>` : ""; }).join("")).join("") + "</g>";
};
const seni = { satu: () => denah(false), semua: () => denah(true), vlan, rapat, lantai };
document.querySelectorAll("[data-seni]").forEach((svg, n) => (svg.innerHTML = seni[svg.dataset.seni]().replace(/id="(g|p)"|url\(#(g|p)\)/g, (m) => m.replace(/(g|p)("|\))$/, `$1${n}$2`))));
