import sharp from "sharp";

const SRC = "scripts/logo-src/logo-raw.png";
const OUT = "public/images/logo.png";
const MARK = "public/images/logo-mark.png";
const PREVIEW = "public/images/_logo-preview.png";
const SITE_BG = { r: 8, g: 11, b: 17 }; // --color-ink #080b11

// The logo is a single blue on a near-white background. Instead of trying to
// "key out" the white (which leaves a gray halo), we rebuild the logo as a
// clean one-colour shape: alpha comes from how dark each pixel is, and every
// visible pixel is painted the same brand blue. Result = crisp, no fringe.
const LOGO = { r: 33, g: 118, b: 214 }; // clean brand blue (#2176d6)

// Map "whiteness" (min channel) to alpha:
//   min >= WHITE  -> fully transparent (background)
//   min <= SOLID  -> fully opaque (logo stroke)
//   between       -> smooth anti-aliased edge
const WHITE = 225;
const SOLID = 130;

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const out = Buffer.alloc(width * height * 4);

for (let s = 0, d = 0; s < data.length; s += channels, d += 4) {
  const min = Math.min(data[s], data[s + 1], data[s + 2]);
  let a;
  if (min >= WHITE) a = 0;
  else if (min <= SOLID) a = 255;
  else a = Math.round(((WHITE - min) / (WHITE - SOLID)) * 255);

  out[d] = LOGO.r;
  out[d + 1] = LOGO.g;
  out[d + 2] = LOGO.b;
  out[d + 3] = a;
}

const base = sharp(out, { raw: { width, height, channels: 4 } }).png();

// Full logo (with slogan), tightly trimmed.
await base.clone().trim({ threshold: 10 }).toFile(OUT);

// Mark (no slogan): crop off the bottom slogan band, then trim tight.
await base
  .clone()
  .extract({ left: 0, top: 0, width, height: Math.round(height * 0.76) })
  .trim({ threshold: 10 })
  .toFile(MARK);

// Preview the mark on the real site background.
const mark = await sharp(MARK).toBuffer();
const meta = await sharp(mark).metadata();
await sharp({
  create: { width: meta.width + 80, height: meta.height + 80, channels: 4, background: { ...SITE_BG, alpha: 1 } },
})
  .composite([{ input: mark, top: 40, left: 40 }])
  .png()
  .toFile(PREVIEW);

console.log(`OK — mark ${meta.width}x${meta.height}, colour #${((1 << 24) + (LOGO.r << 16) + (LOGO.g << 8) + LOGO.b).toString(16).slice(1)}`);
