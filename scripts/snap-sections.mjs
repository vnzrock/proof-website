import { chromium } from "playwright";
import fs from "node:fs";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
fs.mkdirSync("scripts/_out", { recursive: true });

for (const id of ["exhibitions", "about", "stories"]) {
  await page.evaluate((sel) => {
    document.getElementById(sel)?.scrollIntoView({ behavior: "instant", block: "start" });
  }, id);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `scripts/_out/sec-${id}.png` });
}

await browser.close();
console.log("done");
