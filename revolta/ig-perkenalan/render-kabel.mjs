// Gambar ulang assets/kabel.jpg dan kabel-story.jpg: node revolta/ig-perkenalan/render-kabel.mjs (butuh internet untuk three.js)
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
  for (const [versi, berkas] of [["", "kabel.jpg"], ["?story", "kabel-story.jpg"]]) {
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    page.on("pageerror", (e) => console.error(e.message));
    page.on("console", (m) => m.type() === "error" && console.error(m.text()));
    await page.goto(`http://127.0.0.1:${server.address().port}/${versi}`);
    await page.waitForFunction("window.selesai", null, { timeout: 90000 });
    const data = await page.evaluate(() => document.getElementById("hasil").toDataURL("image/png"));
    await sharp(Buffer.from(data.split(",")[1], "base64")).jpeg({ quality: 95, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(join(folder, "assets", berkas));
    console.log(`Titik label ${berkas} (px):`, JSON.stringify(await page.evaluate("window.titik")));
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
