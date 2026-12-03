// Captures 1400x875 WebP screenshots for the portfolio's project cards.
// Setup (once):   npm i -D playwright sharp && npx playwright install chromium
// Run:            node screenshots.mjs
// Output goes to ./public/projects/ — run it from your portfolio folder.
import { chromium } from "playwright";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const shots = [
  ["bitvora-stores", "https://stores.bitvoratech.com/"],
  ["bitvora-stores-demo", "https://shop.bitvoratech.com/auragadgets"], // optional alternate
  ["bitvora-tech", "https://www.bitvoratech.com/"],
  ["encounter-ground", "https://www.encounterground.org/"],
  ["meetric", "https://meetric.vercel.app/"],
  // Add when you have the URLs:
  // ["smeos", "https://..."],
  // ["greenwork", "https://..."],
];

await mkdir("public/projects", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 875 } });

for (const [name, url] of shots) {
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(2500); // let hero animations and images settle
    const png = await page.screenshot({ type: "png" });
    await sharp(png).webp({ quality: 85 }).toFile(`public/projects/${name}.webp`);
    console.log("saved", name);
  } catch (err) {
    console.error("failed", name, err.message);
  }
}
await browser.close();
