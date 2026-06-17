import { chromium } from "playwright";
import fs from "node:fs";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

fs.mkdirSync("scripts/_out", { recursive: true });

const PAGES = [
  { url: "http://localhost:3000/about", name: "page-about" },
  { url: "http://localhost:3000/founders-50", name: "page-founders" },
  { url: "http://localhost:3000/stories", name: "page-stories" },
];

for (const p of PAGES) {
  await page.goto(p.url, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: `scripts/_out/${p.name}-1.png` });
  // scroll mid
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
  await page.waitForTimeout(800);
  await page.screenshot({ path: `scripts/_out/${p.name}-2.png` });
  // scroll lower
  await page.evaluate(() => window.scrollTo({ top: 1800, behavior: "instant" }));
  await page.waitForTimeout(800);
  await page.screenshot({ path: `scripts/_out/${p.name}-3.png` });
}

await browser.close();
console.log("done");
