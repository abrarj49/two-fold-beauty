import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:\\Users\\Abrar_Jamil\\.gemini\\antigravity\\brain\\344f22b6-7ed5-41ad-b0bf-afe0394531d9";

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1.5,
  });
  const page = await context.newPage();

  page.on("pageerror", (err) => console.log("PAGE ERROR:", err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") console.log("CONSOLE ERROR:", msg.text());
  });

  console.log("Navigating to http://localhost:3000 ...");
  await page.goto("http://localhost:3000", { waitUntil: "commit" });

  // Wait for initial render + preloader
  await page.waitForTimeout(3000);

  // Take desktop hero screenshot
  const heroPath = path.join(ARTIFACT_DIR, "v2-chunk0-hero-desktop.png");
  await page.screenshot({
    path: heroPath,
    animations: "disabled",
    timeout: 10000,
  });
  console.log("Desktop Hero screenshot saved to:", heroPath);

  // Hover over "Services" link to trigger mega menu
  const servicesBtn = page.locator("text=Services").first();
  if (await servicesBtn.isVisible()) {
    await servicesBtn.hover();
    await page.waitForTimeout(800);
    const megaPath = path.join(ARTIFACT_DIR, "v2-chunk0-megamenu.png");
    await page.screenshot({
      path: megaPath,
      animations: "disabled",
      timeout: 10000,
    });
    console.log("MegaMenu screenshot saved to:", megaPath);
  }

  // Mobile screenshot
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
  });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto("http://localhost:3000", { waitUntil: "commit" });
  await mobilePage.waitForTimeout(3000);
  const mobileHeroPath = path.join(ARTIFACT_DIR, "v2-chunk0-hero-mobile.png");
  await mobilePage.screenshot({
    path: mobileHeroPath,
    animations: "disabled",
    timeout: 10000,
  });
  console.log("Mobile Hero screenshot saved to:", mobileHeroPath);

  await browser.close();
  console.log("All Chunk 0 screenshots successfully captured!");
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
