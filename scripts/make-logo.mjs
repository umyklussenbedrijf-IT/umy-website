import sharp from "sharp";

const SRC = "scripts/logo-src/logo-raw.png";
const OUT = "public/images/logo.png";
const MARK = "public/images/logo-mark.png";
const PREVIEW = "public/images/_logo-preview.png";
const SITE_BG = { r: 8, g: 11, b: 17 }; // --color-ink #080b11

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const out = Buffer.from(data);

// The background is a uniform near-white (~250). The logo is blue (much darker).
// Key on brightness: bright pixels -> transparent, with a feathered band so the
// blue edges stay smooth instead of jagged.
const HARD = 210; // min channel >= this -> fully transparent (background)
const SOFT = 165; // min channel in [SOFT,HARD) -> feathered alpha
for (let i = 0; i < out.length; i += channels) {
  const min = Math.min(out[i], out[i + 1], out[i + 2]);
  if (min >= HARD) {
    out[i + 3] = 0;
  } else if (min >= SOFT) {
    const a = Math.round(((HARD - min) / (HARD - SOFT)) * 255);
    if (a < out[i + 3]) out[i + 3] = a;
  }
}

const base = sharp(out, { raw: { width, height, channels } }).png();

// Full logo (with slogan), tightly trimmed.
await base.clone().trim({ threshold: 10 }).toFile(OUT);

// Mark (no slogan): crop off the bottom slogan band, then trim tight.
await base
  .clone()
  .extract({ left: 0, top: 0, width, height: Math.round(height * 0.76) })
  .trim({ threshold: 10 })
  .toFile(MARK);

// Preview the mark on the real site background so we see the true result.
const mark = await sharp(MARK).toBuffer();
const meta = await sharp(mark).metadata();
await sharp({
  create: { width: meta.width + 80, height: meta.height + 80, channels: 4, background: { ...SITE_BG, alpha: 1 } },
})
  .composite([{ input: mark, top: 40, left: 40 }])
  .png()
  .toFile(PREVIEW);

console.log(`OK — mark ${meta.width}x${meta.height}`);
