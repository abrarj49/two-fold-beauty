import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:\\Users\\Abrar_Jamil\\.gemini\\antigravity\\brain\\344f22b6-7ed5-41ad-b0bf-afe0394531d9";

async function run() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox"],
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  console.log("Navigating to http://localhost:3000 ...");
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2000);

  // Click About link in the header
  const aboutLink = page.locator("header nav a:has-text('About')").first();
  if (await aboutLink.isVisible()) {
    console.log("Clicking About link to trigger Rose Curtain...");
    await aboutLink.click();
    // Wait 250ms into the transition to capture the curtain
    await page.waitForTimeout(250);
    const curtainPath = path.join(ARTIFACT_DIR, "v3-gate0-rose-curtain-transition.png");
    await page.screenshot({ path: curtainPath });
    console.log("Saved curtain transition:", curtainPath);
  }

  await browser.close();
  console.log("Done!");
}

run();

