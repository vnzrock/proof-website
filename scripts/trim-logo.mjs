import sharp from "sharp";
import fs from "node:fs";

const SRC = "public/proof-logo.png";
const OUT = "public/proof-logo.png";

const meta = await sharp(SRC).metadata();
console.log("source:", meta.width, "x", meta.height, "channels:", meta.channels);

// 1) Trim near-white borders (tolerance ~12), force RGBA, then add small breathing padding.
const trimmed = await sharp(SRC)
  .ensureAlpha()
  .flatten({ background: "#ffffff" })
  .trim({ background: "#ffffff", threshold: 12 })
  .toBuffer();

const tMeta = await sharp(trimmed).metadata();
console.log("after trim:", tMeta.width, "x", tMeta.height);

// 2) Add a tiny transparent padding so descenders / period don't kiss the edge
const pad = Math.round(Math.min(tMeta.width, tMeta.height) * 0.04);

await sharp(trimmed)
  .extend({
    top: pad,
    bottom: pad,
    left: pad,
    right: pad,
    background: { r: 255, g: 255, b: 255, alpha: 0 },
  })
  // make truly transparent: keep alpha, drop white background
  .toFormat("png")
  .toFile(OUT + ".tmp");

// Now make white → transparent for crisp use on dark backgrounds (so the invert trick works cleanly)
const buf = await sharp(OUT + ".tmp").raw().toBuffer({ resolveWithObject: true });
const { data, info } = buf;
const out = Buffer.alloc(data.length);
for (let i = 0; i < data.length; i += 4) {
  const r = data[i],
    g = data[i + 1],
    b = data[i + 2];
  // mark white-ish pixels as transparent so background shows through
  const isWhite = r > 240 && g > 240 && b > 240;
  if (isWhite) {
    out[i] = 255;
    out[i + 1] = 255;
    out[i + 2] = 255;
    out[i + 3] = 0;
  } else {
    out[i] = r;
    out[i + 1] = g;
    out[i + 2] = b;
    out[i + 3] = data[i + 3];
  }
}
await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
  .png()
  .toFile(OUT);

fs.unlinkSync(OUT + ".tmp");

const finalMeta = await sharp(OUT).metadata();
console.log("final:", finalMeta.width, "x", finalMeta.height);
