import { chromium } from "@playwright/test";
import { readFile } from "node:fs/promises";

// Generate a conventional PNG social preview from the editable SVG artwork.
const browser = await chromium.launch({ args: ["--no-sandbox"] });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  const svg = await readFile(
    new URL("../public/og-image.svg", import.meta.url),
    "utf8",
  );
  await page.setContent(
    `<style>html,body{margin:0;width:1200px;height:630px;overflow:hidden}</style>${svg}`,
  );
  await page.screenshot({
    path: new URL("../public/og-image.png", import.meta.url).pathname,
  });
} finally {
  await browser.close();
}
