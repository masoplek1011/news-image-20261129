import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const puppeteer = require("/home/hatch/workspace/chrome-local/node_modules/puppeteer-core");

const dir = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.join(dir, "poster.html");
const outPath = path.join(dir, "entry.png");

const browser = await puppeteer.launch({
  executablePath: "/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome",
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--force-device-scale-factor=1"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1024, height: 1024, deviceScaleFactor: 1 });
  await page.goto("file://" + htmlPath, { waitUntil: "load" });
  await page.screenshot({ path: outPath, type: "png", clip: { x: 0, y: 0, width: 1024, height: 1024 } });
  console.log("wrote", outPath);
} finally {
  await browser.close();
}
