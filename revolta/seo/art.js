const CYAN = "#22d3ee", PANEL = "#0b1120", NIGHT = "#0f172a", SLATE = ["#3b4a60", "#475569", "#56657b", "#475569"];
const draw = (art) => (document.getElementById("art").innerHTML = art);
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const path = (d, stroke, width, more = "") => `<path d="${d}" stroke="${stroke}" stroke-width="${width}" ${more}/>`;
const box = (x, y, w, h, r, stroke, width = 2.5, fill = PANEL) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const plug = (x, y, color) => `<path d="M${x - 7.5} ${y - 24}h15v24h-15z" fill="${color}"/>`;
const jack = (x, y, lit) => box(x - 14.5, y, 29, 27, 4, lit ? CYAN : "#475569");

function cables() {
  draw(each(14, (i) => {
    const x = 594 + i * 41, y = 66 + i * 23, r = 48, lit = i === 4, color = lit ? CYAN : SLATE[i % 4];
    return path(`M1210 ${y}H${x + r}Q${x} ${y} ${x} ${y + r}V526`, color, 7) + plug(x, 526, color) + jack(x, 526, lit);
  }));
}

function floor() {
  const walls = "M632 66H1140V564H632ZM632 250H716M784 250H820V66M820 190V250H900M968 250H1140M980 66V250M632 404H760V440M760 508V564M760 404H800M868 404H940M940 404V564M940 404H1010M1078 404H1140";
  const doors = "M716 250A68 68 0 0 1 784 318V250M900 250A68 68 0 0 0 968 182V250M760 440A68 68 0 0 0 828 508H760M800 404A68 68 0 0 1 868 336V404M1010 404A68 68 0 0 0 1078 472V404";
  draw(`<defs><clipPath id="plan"><path d="M632 66H1140V564H632Z"/></clipPath></defs>` + path(doors, "#334155", 2) + path(walls, "#64748b", 6, 'stroke-linecap="square"')
    + `<g clip-path="url(#plan)">${each(9, (i) => `<circle cx="872" cy="322" r="${40 + i * 38}" stroke="${CYAN}" stroke-width="3" stroke-opacity="${(0.95 - i * 0.1).toFixed(2)}"/>`)}</g><circle cx="872" cy="322" r="15" fill="${CYAN}"/>`);
}

function failover() {
  const top = 262, base = 330;
  draw(path(`M1210 82H846Q798 82 798 130V${top}`, "#56657b", 7, 'stroke-dasharray="176 40 1000"') + plug(798, top, "#56657b")
    + path(`M1210 142H976Q928 142 928 190V${top}`, CYAN, 7) + plug(928, top, CYAN)
    + each(10, (i) => { const x = 646 + i * 42, y = 588 - i * 19; return path(`M${x} ${base}V${y - 44}Q${x} ${y} ${x + 44} ${y}H1210`, SLATE[i % 4], 7); })
    + box(616, top, 436, base - top, 12, "#94a3b8", 3) + `<circle cx="1022" cy="296" r="8" fill="${CYAN}"/>`
    + each(10, (i) => `<path d="M${638 + i * 34} 288h18v16h-18z" stroke="#475569" stroke-width="2.5"/>`));
}

function rack() {
  const x = 668, w = 420, top = 62, unit = 46;
  draw(box(x - 22, top - 18, w + 44, unit * 11 + 30, 12, "#64748b", 4, "none") + path(`M${x + w} ${top + unit * 4 + 19}H1210`, CYAN, 7)
    + each(11, (i) => {
      const y = top + i * unit, lit = i === 4, color = lit ? CYAN : "#475569";
      return box(x, y, w, unit - 8, 5, color, lit ? 3.5 : 2.5) + each(8, (n) => `<path d="M${x + 22 + n * 24} ${y + 10}v18" stroke="${color}" stroke-width="${i % 3 === 2 ? 3 : 13}" stroke-opacity="${lit ? 0.9 : 0.55}"/>`)
        + path(`M${x + 236} ${y + 19}h112`, color, 2.5, 'stroke-opacity=".7"') + `<circle cx="${x + w - 26}" cy="${y + 19}" r="5" fill="${lit ? CYAN : "#64748b"}"/>`;
    }));
}

function spike() {
  const trace = "M600 368H838L856 344L872 368H894L914 412L948 116L986 500L1010 368H1036Q1056 330 1076 368H1210";
  draw(`<defs><linearGradient id="fade" x1="590" x2="760" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop stop-color="#000"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="630"><rect width="1200" height="630" fill="url(#fade)"/></mask></defs><g mask="url(#m)">`
    + each(14, (i) => (i === 8 ? "" : path(`M590 ${72 + i * 37}H1210`, SLATE[i % 4], 6))) + path(trace, NIGHT, 26, 'stroke-linejoin="round"') + path(trace, CYAN, 7, 'stroke-linejoin="round"') + "</g>");
}

function restore() {
  const now = 1132, base = 470, points = [1, 2, 3, 4, 5, 6, 7, 10, 13, 16, 22].map((day) => now - day * 23.4);
  draw(path(`M600 ${base}H${now}`, "#475569", 3) + points.map((x, i) => {
    const r = (now - x) / 2, lit = i === 8, color = lit ? CYAN : SLATE[i % 4];
    return path(`M${now} ${base}A${r} ${r * 1.42} 0 0 0 ${x} ${base}`, color, lit ? 7 : 4.5);
  }).join("") + points.map((x, i) => `<circle cx="${x}" cy="${base}" r="${i === 8 ? 13 : 7}" fill="${i === 8 ? CYAN : "#94a3b8"}" stroke="${NIGHT}" stroke-width="4"/>`).join("") + `<circle cx="${now}" cy="${base}" r="17" fill="#f1f5f9" stroke="${NIGHT}" stroke-width="5"/>`);
}

function camera() {
  const X = 902, Y = 262, from = 3, to = 47, far = 300;
  const at = (deg, r) => { const a = (deg * Math.PI) / 180; return `${(X - Math.cos(a) * r).toFixed(1)} ${(Y + Math.sin(a) * r).toFixed(1)}`; };
  draw(`<path d="M${X} ${Y}L${at(from, far)}A${far} ${far} 0 0 0 ${at(to, far)}Z" fill="${CYAN}" fill-opacity=".09"/>`
    + each(11, (i) => path(`M${X} ${Y}L${at(from + (i * (to - from)) / 10, far)}`, i % 10 ? "#3b4a60" : CYAN, i % 10 ? 2.5 : 5))
    + each(4, (i) => { const r = far - i * 68; return path(`M${at(from, r)}A${r} ${r} 0 0 0 ${at(to, r)}`, i ? "#475569" : CYAN, i ? 2.5 : 5); })
    + path("M1052 210V356Q1052 396 1092 396H1146", "#64748b", 20) + box(1142, 330, 22, 132, 6, "#94a3b8", 4)
    + `<g transform="translate(${X} ${Y}) rotate(-25)">` + box(4, -56, 246, 112, 24, "#94a3b8", 4) + path("M-40 -72H222", "#94a3b8", 9, 'stroke-linecap="round"')
    + box(-20, -42, 40, 84, 10, "#94a3b8", 4) + path("M46 -56V56", "#475569", 3) + `<circle cx="214" cy="20" r="7" fill="${CYAN}"/></g>`);
}

function headset() {
  const shell = "M702 330V296A186 186 0 0 1 1074 296V330";
  draw(path("M1074 420V474Q1074 522 1122 522H1210", CYAN, 7) + path("M702 424Q706 520 838 524", "#64748b", 9) + path(shell, "#64748b", 30) + path(shell, PANEL, 23)
    + box(662, 306, 80, 142, 30, "#94a3b8", 4) + box(1034, 306, 80, 142, 30, "#94a3b8", 4) + path("M742 334V420M1034 334V420", "#94a3b8", 12, 'stroke-linecap="round"') + box(832, 502, 92, 44, 22, CYAN, 4.5));
}

function template() {
  const x = 622, y = 206;
  draw(each(11, (i) => { const end = 76 + i * 48; return path(`M780 315C930 315 930 ${end} 1080 ${end}`, SLATE[i % 4], 5) + box(1080, end - 15, 70, 30, 5, "#64748b") + `<path d="M1094 ${end}h26" stroke="#64748b" stroke-width="3" stroke-linecap="round"/><circle cx="1134" cy="${end}" r="4.5" fill="#94a3b8"/>`; })
    + `<path d="M${x} ${y + 10}q0 -10 10 -10h104l44 44v164q0 10 -10 10h-138q-10 0 -10 -10z" fill="${PANEL}" stroke="${CYAN}" stroke-width="5" stroke-linejoin="round"/>` + path(`M${x + 114} ${y}v44h44`, CYAN, 5, 'stroke-linejoin="round"')
    + [82, 112, 142, 172].map((d, i) => path(`M${x + 28} ${y + d}h${[100, 76, 100, 54][i]}`, CYAN, 4.5, 'stroke-linecap="round"')).join(""));
}

function router() {
  const top = 246, height = 164;
  draw(path(`M676 ${top}L640 58M1096 ${top}L1132 58`, "#64748b", 16, 'stroke-linecap="round"') + box(606, top, 560, height, 20, "#94a3b8", 4)
    + each(5, (i) => {
      const x = 638 + i * 102, y = top + 44, lit = i === 0, color = lit ? CYAN : "#64748b";
      return `<path d="M${x} ${y}h84v52h-18v14h-14v12h-20v-12h-14v-14h-18z" fill="${NIGHT}" stroke="${color}" stroke-width="${lit ? 4 : 3}" stroke-linejoin="round"/>` + each(8, (n) => path(`M${x + 14 + n * 8} ${y + 3}v17`, color, 2.5))
        + path(`M${x + 42} ${y + 52}V640`, lit ? CYAN : SLATE[i % 4], 13) + `<path d="M${x + 24} ${y + 46}h36v60h-36z" fill="${lit ? CYAN : SLATE[i % 4]}"/><circle cx="${x + 42}" cy="${top + 22}" r="5" fill="${lit ? CYAN : "#475569"}"/>`;
    }));
}

function accessPoint() {
  const X = 902, Y = 315;
  draw(`<defs><radialGradient id="out" cx="${X}" cy="${Y}" r="330" gradientUnits="userSpaceOnUse"><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#222"/></radialGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="630"><rect width="1200" height="630" fill="url(#out)"/></mask></defs><g mask="url(#m)">`
    + each(6, (i) => `<circle cx="${X}" cy="${Y}" r="${178 + i * 27}" stroke="#64748b" stroke-width="3"/>`) + `</g><circle cx="${X}" cy="${Y}" r="148" fill="${PANEL}" stroke="#94a3b8" stroke-width="4"/><circle cx="${X}" cy="${Y}" r="134" stroke="#334155" stroke-width="2.5"/><circle cx="${X}" cy="${Y}" r="50" stroke="${CYAN}" stroke-width="8"/>`);
}
