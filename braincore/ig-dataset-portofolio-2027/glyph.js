const SKY = "#47b2e4", W = "#fff", MID = "#8fb0dc", DIM = "#4c6aa0";
const line = (d, c = W, w = 5, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const box = (x, y, w, h, c = SKY) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="5"/>`;
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const glyphs = {
  cord: () => `<path fill="${W}" d="M70 28H200V236l-13-11-13 11-13-11-13 11-13-11-13 11-13-11-13 11-13-11-13 11Z"/>` +
    [62, 92, 122].map((y) => line(`M88 ${y}h46`, "#37517e", 7) + line(`M162 ${y}h20`, "#37517e", 7)).join("") + line("M88 172h34", "#37517e", 9) + line("M150 172h32", "#37517e", 9) + box(80, 46, 64, 90) + box(154, 46, 36, 90) + box(80, 154, 110, 36, "#ff9d5c"),
  trash: () => line("M52 82L62 216H118L128 82Z", MID) + line("M44 82H136", MID, 8) + line("M176 108v-40h24v40l14 26v82h-52v-82Z", W) + line("M162 158h52", W) + line("M70 52l22-18 26 12-8 22", W) + box(36, 24, 108, 204) + box(150, 54, 78, 174, "#ff9d5c"),
  mvtec: () => `<circle cx="135" cy="135" r="92" fill="none" stroke="${W}" stroke-width="5"/><circle cx="135" cy="135" r="34" fill="none" stroke="${W}" stroke-width="5"/>` +
    Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return `<circle cx="${135 + Math.cos(a) * 64}" cy="${135 + Math.sin(a) * 64}" r="8" fill="${MID}"/>`; }).join("") + line("M176 58l10 20-14 12 16 20", "#ff9d5c", 7) + box(152, 42, 58, 84, "#ff9d5c"),
  plant: () => line("M58 218C44 118 112 48 214 46C222 150 158 226 58 218Z") + line("M58 218L176 88M96 176l-6-54M96 176l58 4M132 136l-4-46M132 136l48 2", MID) + [[150, 118, 13], [112, 154, 9], [172, 164, 11]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ff9d5c"/>`).join("") + box(94, 98, 98, 86, "#ff9d5c"),
  eurosat: () => { seed = 11; return Array.from({ length: 36 }, (_, i) => `<rect x="${27 + (i % 6) * 36}" y="${27 + Math.floor(i / 6) * 36}" width="33" height="33" fill="${[SKY, MID, DIM, W, "#6f8fc4"][Math.floor(rnd() * 5)]}"/>`).join("") + line("M18 196C80 150 120 190 160 120S230 70 252 40", "#22355a", 14); },
  coco: () => line("M46 176v-34l24-36h62l28 36h44v34Z") + `<circle cx="84" cy="178" r="18" fill="#22355a" stroke="${W}" stroke-width="5"/><circle cx="168" cy="178" r="18" fill="#22355a" stroke="${W}" stroke-width="5"/>` + line("M76 142h52", MID) + `<circle cx="222" cy="86" r="13" fill="none" stroke="${MID}" stroke-width="5"/>` + line("M222 104v48M222 152l-12 40M222 152l12 40M222 118l-14 20M222 118l14 20", MID) + box(32, 92, 164, 112) + box(200, 62, 44, 138, "#ff9d5c"),
  nusax: () => [["apik", "Jawa", 34, W], ["alus", "Sunda", 104, SKY], ["rancak", "Minang", 174, "#ff9d5c"]].map(([t, , y, c]) => `<path d="M34 ${y}H${t === "rancak" ? 220 : 182}v54H72l-18 16V${y + 54}H34Z" fill="${c}"/><text data-hias x="54" y="${y + 38}" font-family="Jakarta" font-weight="800" font-size="34" fill="#22355a">${t}</text>`).join(""),
  retail: () => { const v = [40, 62, 54, 88, 76, 110, 96, 150]; return v.map((h, i) => `<rect x="${32 + i * 26}" y="${222 - h}" width="18" height="${h}" fill="${i === 7 ? "#ff9d5c" : i % 2 ? SKY : MID}"/>`).join("") + line(`M${v.map((h, i) => `${41 + i * 26} ${206 - h}`).join("L")}`, W, 5) + line("M24 228H246", W); },
};
for (const svg of document.querySelectorAll("[data-g]")) {
  svg.setAttribute("viewBox", "0 0 270 270");
  svg.innerHTML = glyphs[svg.dataset.g]();
}
const found = [["laptop", 458, 328, 218, 258, SKY], ["person", 628, 6, 346, 410, "#ff9d5c"], ["cup", 904, 376, 70, 158, "#7ee0a8"], ["person", 172, 254, 452, 420, "#ff9d5c"]];
document.querySelector("[data-deteksi]").innerHTML = found.map(([name, x, y, w, h, c]) => {
  const wide = name.length * 15 + 26, top = y < 40 ? y + h - 40 : y - 40;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="5"/><rect x="${x - 2.5}" y="${top}" width="${wide}" height="40" fill="${c}"/><text x="${x + 10}" y="${top + 29}">${name}</text>`;
}).join("");
