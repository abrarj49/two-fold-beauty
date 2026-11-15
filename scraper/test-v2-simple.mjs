import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:\\Users\\Abrar_Jamil\\.gemini\\antigravity\\brain\\344f22b6-7ed5-41ad-b0bf-afe0394531d9";

async function run() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-gpu", "--disable-software-rasterizer"],
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  console.log("Navigating to desktop...");
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 45000 });
  console.log("DOM loaded, waiting 4s...");
  await page.waitForTimeout(4000);

  const heroPath = path.join(ARTIFACT_DIR, "v2-chunk0-hero-desktop.png");
  await page.screenshot({ path: heroPath });
  console.log("Desktop Hero saved:", heroPath);

  // Hover Services link
  const servicesBtn = page.locator("text=Services").first();
  if (await servicesBtn.isVisible()) {
    await servicesBtn.hover();
    await page.waitForTimeout(1000);
    const megaPath = path.join(ARTIFACT_DIR, "v2-chunk0-megamenu.png");
    await page.screenshot({ path: megaPath });
    console.log("MegaMenu saved:", megaPath);
  }

  await browser.close();
  console.log("Done!");
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
