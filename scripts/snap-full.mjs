import { chromium } from "playwright";
import fs from "node:fs";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);

fs.mkdirSync("scripts/_out", { recursive: true });
await page.screenshot({ path: "scripts/_out/poster-hero.png" });

// scroll to collection section
await page.evaluate(() => {
  document.getElementById("collection")?.scrollIntoView({ behavior: "instant", block: "start" });
});
await page.waitForTimeout(1200);
await page.screenshot({ path: "scripts/_out/poster-grid.png" });

await browser.close();
console.log("done");
