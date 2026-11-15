import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:\\Users\\Abrar_Jamil\\.gemini\\antigravity\\brain\\344f22b6-7ed5-41ad-b0bf-afe0394531d9";

async function run() {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const errors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });

  // 1. Test /services page
  console.log("Navigating to /services...");
  const res1 = await page.goto("http://localhost:3000/services", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500); // Wait for transition
  console.log("/services status:", res1.status());
  const shot1 = path.join(ARTIFACT_DIR, "v3-services-index-1440.png");
  await page.screenshot({ path: shot1 });
  console.log("Saved:", shot1);

  // 2. Test /services/makeup category page
  console.log("Navigating to /services/makeup...");
  const res2 = await page.goto("http://localhost:3000/services/makeup", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500);
  console.log("/services/makeup status:", res2.status());
  const shot2 = path.join(ARTIFACT_DIR, "v3-services-category-makeup-1440.png");
  await page.screenshot({ path: shot2 });
  console.log("Saved:", shot2);

  // 3. Test /services/makeup/bridal-makeup service detail page
  console.log("Navigating to /services/makeup/bridal-makeup...");
  const res3 = await page.goto("http://localhost:3000/services/makeup/bridal-makeup", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500);
  console.log("/services/makeup/bridal-makeup status:", res3.status());
  const shot3 = path.join(ARTIFACT_DIR, "v3-services-detail-bridal-1440.png");
  await page.screenshot({ path: shot3 });
  console.log("Saved:", shot3);

  console.log("Console errors:", errors);
  await browser.close();
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});

