import { chromium } from "playwright";
import fs from "node:fs";

const URL = "https://art.rabobank.nl/en/";

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  userAgent:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
});
const page = await ctx.newPage();

// dismiss cookie banners by accepting/closing common selectors
page.on("dialog", (d) => d.dismiss());

await page.goto(URL, { waitUntil: "networkidle", timeout: 45000 });
await page.waitForTimeout(2500);

// Try to close common cookie banners
const cookieSelectors = [
  'button:has-text("Accept")',
  'button:has-text("Akkoord")',
  'button:has-text("Alles accepteren")',
  '[id*="cookie"] button',
  '[class*="cookie"] button',
];
for (const sel of cookieSelectors) {
  try {
    const el = await page.$(sel);
    if (el) await el.click({ timeout: 1500 });
  } catch {}
}

await page.waitForTimeout(1200);

fs.mkdirSync("scripts/_out", { recursive: true });
await page.screenshot({ path: "scripts/_out/hero-1.png", fullPage: false });

// Look at the hero area DOM
const heroInfo = await page.evaluate(() => {
  const firstSection = document.querySelector("main, body");
  // Capture top viewport's structural composition
  const tagCounts = {};
  const viewportH = window.innerHeight;
  const all = document.querySelectorAll("*");
  for (const el of all) {
    const r = el.getBoundingClientRect();
    if (r.top < viewportH && r.bottom > 0 && r.width > 30 && r.height > 30) {
      tagCounts[el.tagName.toLowerCase()] =
        (tagCounts[el.tagName.toLowerCase()] || 0) + 1;
    }
  }
  // pick video / canvas / svg with motion
  const videos = [...document.querySelectorAll("video")].map((v) => ({
    src: v.currentSrc || v.src,
    sources: [...v.querySelectorAll("source")].map((s) => ({
      src: s.src,
      type: s.type,
    })),
    loop: v.loop,
    autoplay: v.autoplay,
    muted: v.muted,
    poster: v.poster,
    inViewport: v.getBoundingClientRect().top < window.innerHeight,
    size: {
      w: v.getBoundingClientRect().width,
      h: v.getBoundingClientRect().height,
    },
  }));
  const canvases = [...document.querySelectorAll("canvas")].map((c) => ({
    inViewport: c.getBoundingClientRect().top < window.innerHeight,
    size: {
      w: c.getBoundingClientRect().width,
      h: c.getBoundingClientRect().height,
    },
  }));
  // marquee-ish elements: long horizontal scroll children
  const possibleMarquees = [...document.querySelectorAll("*")]
    .filter((el) => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return (
        r.top < window.innerHeight &&
        r.width > 300 &&
        (cs.animationName !== "none" || cs.transform !== "none") &&
        cs.overflow === "hidden"
      );
    })
    .slice(0, 8)
    .map((el) => {
      const cs = getComputedStyle(el);
      return {
        tag: el.tagName.toLowerCase(),
        cls: el.className?.toString().slice(0, 200),
        animation: cs.animationName,
        animDuration: cs.animationDuration,
        transform: cs.transform.slice(0, 80),
        size: {
          w: el.getBoundingClientRect().width,
          h: el.getBoundingClientRect().height,
        },
      };
    });
  // first big element (hero candidate) and its children's positions over a frame
  return {
    tagCounts,
    videos,
    canvases,
    possibleMarquees,
    bodyDataset: document.body.dataset,
  };
});

console.log(JSON.stringify(heroInfo, null, 2));

// take 4 frames with small delays to detect motion
const positions = [];
for (let i = 0; i < 6; i++) {
  const snap = await page.evaluate(() => {
    return [...document.querySelectorAll("video, [class*='marquee'], [class*='animate'], [class*='Hero'] *")]
      .slice(0, 25)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName.toLowerCase(),
          cls: el.className?.toString().slice(0, 60),
          x: Math.round(r.x),
          y: Math.round(r.y),
          w: Math.round(r.width),
          h: Math.round(r.height),
        };
      });
  });
  positions.push(snap);
  await page.waitForTimeout(400);
}

// Diff first and last frame positions to find motion
const moving = [];
const first = positions[0];
const last = positions.at(-1);
for (let i = 0; i < Math.min(first.length, last.length); i++) {
  const dx = last[i].x - first[i].x;
  const dy = last[i].y - first[i].y;
  if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
    moving.push({ ...first[i], dx, dy });
  }
}
console.log("\n=== MOVING ELEMENTS (between t=0 and t=2s) ===");
console.log(JSON.stringify(moving, null, 2));

await page.screenshot({ path: "scripts/_out/hero-2.png", fullPage: false });

await browser.close();
