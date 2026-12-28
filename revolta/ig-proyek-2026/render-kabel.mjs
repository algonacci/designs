// Gambar ulang assets/kabel-1.webp sampai kabel-7.webp: node revolta/ig-proyek-2026/render-kabel.mjs (butuh internet untuk three.js)
import { chromium } from "playwright";
import sharp from "sharp";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const folder = import.meta.dirname;
const server = createServer(async (req, res) => {
  const nama = req.url === "/kabel.js" ? "kabel.js" : "kabel.html";
  res.writeHead(200, { "content-type": nama.endsWith("js") ? "text/javascript" : "text/html" });
  res.end(await readFile(join(folder, nama)));
}).listen(0, "127.0.0.1");
await new Promise((siap) => server.once("listening", siap));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || chromium.executablePath(), args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  page.on("pageerror", (e) => console.error(e.message));
  page.on("console", (m) => m.type() === "error" && console.error(m.text()));
  await page.goto(`http://127.0.0.1:${server.address().port}/`);
  await page.waitForFunction("window.selesai", null, { timeout: 90000 });
  for (let i = 0; i < (await page.evaluate("window.jumlah")); i++) {
    const data = await page.evaluate((n) => window.gambar(n), i);
    await sharp(Buffer.from(data.split(",")[1], "base64")).webp({ quality: 90, alphaQuality: 95 }).toFile(join(folder, `assets/kabel-${i + 1}.webp`));
  }
} finally {
  await browser.close();
  server.close();
}
