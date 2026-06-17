import { chromium } from "playwright";
import fs from "node:fs";

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await page.waitForTimeout(2500); // let images load and animation play

fs.mkdirSync("scripts/_out", { recursive: true });
await page.screenshot({ path: "scripts/_out/clone-hero-1.png" });

await page.waitForTimeout(2000);
await page.screenshot({ path: "scripts/_out/clone-hero-2.png" });

await browser.close();
console.log("done");
