// Render carousel + Story dari satu index.html, lalu cek batas teks.
//   node render-ig.mjs <brand>/<campaign> [...]
// Tiap <section data-out="01"> jadi output/<brand>/<campaign>/01.jpg, atau 01.png tanpa kompresi kalau diberi data-png.
// <html data-hd> merender 2x (lebar 2160 px), karena tombol HD WhatsApp mati untuk gambar 1080 px.
import { chromium } from "playwright";
import sharp from "sharp";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const inspect = () => {
  const bad = [], printed = {};
  for (const section of document.querySelectorAll("section[data-out]")) {
    const id = section.dataset.out;
    const box = section.getBoundingClientRect();
    const story = box.height === 1920;
    if (box.width !== 1080 || (box.height !== 1350 && !story)) bad.push(`${id}: ukuran ${box.width}x${box.height}`);
    const safe = { left: 68, right: 1012, top: story ? 210 : 60, bottom: story ? 1670 : 1290 };
    const lines = [];
    const walk = document.createTreeWalker(section, NodeFilter.SHOW_TEXT);
    for (let node; (node = walk.nextNode()); ) {
      const text = node.data.trim();
      const parent = node.parentElement;
      if (!text || parent.closest("style,script,title,[data-hias]")) continue;
      const size = parseFloat(getComputedStyle(parent).fontSize) * (parent.closest("svg") ? parent.closest("svg").getScreenCTM().a : 1);
      if (size < 24) bad.push(`${id}: huruf ${size.toFixed(1)}px "${text.slice(0, 40)}"`);
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) {
        if (!r.width) continue;
        const at = { left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top };
        if (at.left < safe.left - 1 || at.right > safe.right + 1 || at.top < safe.top - 1 || at.bottom > safe.bottom + 1)
          bad.push(`${id}: di luar area aman "${text.slice(0, 40)}" ${Object.values(at).map(Math.round)}`);
        const trim = (r.height - size * 0.72) / 2;
        lines.push({ text, parent, left: at.left, right: at.right, top: at.top + trim, bottom: at.bottom - trim });
      }
    }
    printed[id] = lines.map((l) => ({ text: l.text.slice(0, 40), left: l.left, top: l.top, width: l.right - l.left, height: l.bottom - l.top }));
    for (let i = 0; i < lines.length; i++)
      for (let j = i + 1; j < lines.length; j++) {
        const [a, b] = [lines[i], lines[j]];
        const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (x > 2 && y > 2) bad.push(`${id}: bertabrakan "${a.text.slice(0, 24)}" x "${b.text.slice(0, 24)}"`);
      }
    for (const img of section.querySelectorAll("img")) {
      if (!img.naturalWidth) bad.push(`${id}: gambar hilang ${img.getAttribute("src")}`);
      if (!/logo|horizontal|icon/i.test(img.src)) continue;
      const l = img.getBoundingClientRect();
      if (lines.some((t) => t.left + box.left < l.right && t.right + box.left > l.left && t.top + box.top < l.bottom && t.bottom + box.top > l.top))
        bad.push(`${id}: teks menimpa ${img.getAttribute("src")}`);
    }
    if (story) {
      const marks = [...section.querySelectorAll("img")].map((i) => i.getBoundingClientRect().top - box.top).filter((y) => y > 0);
      const top = Math.min(...marks, ...lines.map((l) => l.top)), bottom = Math.max(...lines.map((l) => l.bottom));
      const shift = Math.round((top + bottom) / 2 - 940);
      if (Math.abs(shift) > 90) bad.push(`${id}: isi Story geser ${shift}px dari tengah area aman`);
    }
  }
  for (const font of document.fonts) if (font.status === "error") bad.push(`font gagal: ${font.family}`);
  return { bad, printed };
};

// Chromium kadang memotret sebelum semua petak selesai digambar.
const shoot = async (section) => {
  let last = await section.screenshot({ type: "png" });
  for (let i = 0; i < 6; i++) {
    const next = await section.screenshot({ type: "png" });
    if (next.equals(last)) return next;
    last = next;
  }
  throw new Error("Hasil potret tidak stabil");
};

const missing = async (image, lines) => {
  const { data, info } = await sharp(image).resize({ width: 1080 }).greyscale().raw().toBuffer({ resolveWithObject: true });
  return lines.filter(({ left, top, width, height }) => {
    let low = 255, high = 0;
    for (let y = Math.max(0, Math.floor(top)); y < Math.min(info.height, top + height); y++)
      for (let x = Math.max(0, Math.floor(left)); x < Math.min(info.width, left + width); x++) {
        const v = data[y * info.width + x];
        if (v < low) low = v;
        if (v > high) high = v;
      }
    return high - low < 60;
  });
};

const campaigns = process.argv.slice(2);
if (!campaigns.length) throw new Error("Pakai: node render-ig.mjs <brand>/<campaign> [...]");
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || chromium.executablePath() });
let failed = false;
try {
  for (const campaign of campaigns) {
    const out = join("output", campaign);
    await mkdir(out, { recursive: true });
    const hd = /<html[^>]*\sdata-hd/.test(await readFile(join(campaign, "index.html"), "utf8"));
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: hd ? 2 : 1 });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("requestfailed", (r) => errors.push(`gagal muat ${r.url().split("/").pop()}`));
    await page.goto(pathToFileURL(resolve(campaign, "index.html")).href);
    await page.evaluate(() => Promise.all([document.fonts.ready, window.siap]));
    const { bad: found, printed } = await page.evaluate(inspect);
    const bad = [...errors, ...found];
    const files = [];
    for (const section of await page.locator("section[data-out]").all()) {
      const id = await section.getAttribute("data-out");
      const png = (await section.getAttribute("data-png")) !== null;
      const file = join(out, `${id}.${png ? "png" : "jpg"}`);
      const image = await shoot(section);
      for (const line of await missing(image, printed[id])) bad.push(`${id}: teks tidak tercetak "${line.text}"`);
      const rata = sharp(image).flatten();
      await (png ? rata.png({ compressionLevel: 9 }) : rata.jpeg({ quality: hd ? 95 : 92, chromaSubsampling: "4:4:4", mozjpeg: true })).toFile(file);
      files.push(file);
    }
    await page.close();
    const cells = await Promise.all(files.map((f) => sharp(f).resize(360, 450, { fit: "contain", background: "#777" }).toBuffer()));
    const columns = Math.min(cells.length, 4);
    await sharp({ create: { width: columns * 370, height: Math.ceil(cells.length / columns) * 460, channels: 3, background: "#777" } })
      .composite(cells.map((input, i) => ({ input, left: (i % columns) * 370, top: Math.floor(i / columns) * 460 })))
      .jpeg({ quality: 88 }).toFile(join(out, "preview.jpg"));
    if (existsSync(join(campaign, "caption.txt"))) await copyFile(join(campaign, "caption.txt"), join(out, "caption.txt"));
    console.log(`${bad.length ? "RUSAK" : "OK   "} ${campaign}: ${files.length} gambar`);
    bad.forEach((b) => console.log(`      ${b}`));
    failed ||= bad.length > 0;
  }
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
