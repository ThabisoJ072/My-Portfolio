// Turns the full-size photos in originals/ into web-ready files in
// public/images/: WebP and AVIF at several widths (name@480.webp, ...) plus a
// full-size copy (name.webp). Run with `npm run images` after adding a photo,
// e.g. originals/smart-campus-landing.png -> /images/smart-campus-landing.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "originals";
const OUTPUT = "public/images";
const WIDTHS = [220, 480, 640, 1080];
const MAX_WIDTH = 1600;

fs.mkdirSync(OUTPUT, { recursive: true });
const files = fs.existsSync(SOURCE) ? fs.readdirSync(SOURCE).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)) : [];

if (files.length === 0) {
  console.log(`No photos found in ${SOURCE}/.`);
}

for (const file of files) {
  const name = path.parse(file).name;
  const input = sharp(path.join(SOURCE, file)).rotate();
  const { width = MAX_WIDTH } = await input.metadata();
  const full = Math.min(width, MAX_WIDTH);

  const jobs = [];
  for (const w of [...WIDTHS.filter((w) => w < full), full]) {
    const suffix = w === full ? "" : `@${w}`;
    // Lanczos resize plus a light sharpen keeps photos crisp after scaling down.
    const resized = input.clone().resize({ width: w, withoutEnlargement: true, kernel: "lanczos3" }).sharpen({ sigma: 0.6 });
    jobs.push(resized.clone().webp({ quality: 90, smartSubsample: true }).toFile(path.join(OUTPUT, `${name}${suffix}.webp`)));
    jobs.push(resized.clone().avif({ quality: 72 }).toFile(path.join(OUTPUT, `${name}${suffix}.avif`)));
  }
  await Promise.all(jobs);
  console.log(`${file} -> ${OUTPUT}/${name} (${full}px wide)`);
}
