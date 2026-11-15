import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:\\Users\\Abrar_Jamil\\.gemini\\antigravity\\brain\\344f22b6-7ed5-41ad-b0bf-afe0394531d9";

async function run() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--use-gl=angle", "--enable-webgl"],
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();

  console.log("Navigating to http://localhost:3000 ...");
  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded", timeout: 45000 });
  
  // Wait for preloader to finish and reveal hero (5.5s)
  console.log("Waiting for preloader exit...");
  await page.waitForTimeout(5500);

  const heroPath = path.join(ARTIFACT_DIR, "v2-webgl-hero-top.png");
  await page.screenshot({ path: heroPath });
  console.log("Hero top saved to:", heroPath);

  await browser.close();
  console.log("Done!");
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
