import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:\\Users\\Abrar_Jamil\\.gemini\\antigravity\\brain\\344f22b6-7ed5-41ad-b0bf-afe0394531d9";

async function run() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox"],
  });

  const page = await browser.newPage({ viewport: { width: 360, height: 780 } });
  console.log("Navigating to http://localhost:3000 ...");
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2000);

  // Capture mobile hero with fixed header layout
  const mobileHero = path.join(ARTIFACT_DIR, "v3-gate0-hero-mobile-360.png");
  await page.screenshot({ path: mobileHero });
  console.log("Saved mobile hero:", mobileHero);

  // Click Menu button
  const menuBtn = page.getByRole("button", { name: /menu/i });
  if (await menuBtn.isVisible()) {
    console.log("Clicking Menu button...");
    await menuBtn.click();
    await page.waitForTimeout(1000);
    const menuOverlay = path.join(ARTIFACT_DIR, "v3-gate0-mobile-menu-overlay-360.png");
    await page.screenshot({ path: menuOverlay });
    console.log("Saved mobile menu overlay:", menuOverlay);
  } else {
    console.log("Menu button NOT visible!");
  }

  await browser.close();
  console.log("Done!");
}

run();

