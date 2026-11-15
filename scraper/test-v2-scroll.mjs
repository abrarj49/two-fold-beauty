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

  console.log("Navigating to http://localhost:3000 ...");
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForTimeout(3500);

  // 1. Hero Screenshot at top
  const heroPath = path.join(ARTIFACT_DIR, "v2-fix-hero-top.png");
  await page.screenshot({ path: heroPath });
  console.log("Hero top saved to:", heroPath);

  // 2. Scroll down 1000px to Packages / Content
  console.log("Scrolling down 1200px...");
  await page.evaluate(() => window.scrollTo({ top: 1200, behavior: "instant" }));
  await page.waitForTimeout(1500);

  const scrollPath = path.join(ARTIFACT_DIR, "v2-fix-scrolled-packages.png");
  await page.screenshot({ path: scrollPath });
  console.log("Scrolled packages saved to:", scrollPath);

  await browser.close();
  console.log("Scroll test complete!");
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
