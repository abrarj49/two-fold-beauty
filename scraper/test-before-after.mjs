import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:\\Users\\Abrar_Jamil\\.gemini\\antigravity\\brain\\344f22b6-7ed5-41ad-b0bf-afe0394531d9";

async function run() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox"],
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  console.log("Navigating to http://localhost:3000?theme=rosewood ...");
  await page.goto("http://localhost:3000?theme=rosewood", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2500); // Wait for rose curtain transition to settle

  // Locate the Before/After section
  const section = page.locator("text=Visible Couture").first();
  await section.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);

  // Take screenshot at 50% split
  const shot50 = path.join(ARTIFACT_DIR, "v3-before-after-50.png");
  await page.screenshot({ path: shot50 });
  console.log("Saved 50% slider screenshot:", shot50);

  // Drag handle to 30%
  const slider = page.locator("text=IMAGE AFTER").first().locator("..");
  const box = await slider.boundingBox();
  if (box) {
    // Start at middle, drag left
    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.5, { steps: 10 });
    await page.mouse.up();
    await page.waitForTimeout(500);

    const shot25 = path.join(ARTIFACT_DIR, "v3-before-after-revealed-after.png");
    await page.screenshot({ path: shot25 });
    console.log("Saved drag screenshot (more After):", shot25);

    // Drag right to reveal more Before
    await page.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.5);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.5, { steps: 10 });
    await page.mouse.up();
    await page.waitForTimeout(500);

    const shot75 = path.join(ARTIFACT_DIR, "v3-before-after-revealed-before.png");
    await page.screenshot({ path: shot75 });
    console.log("Saved drag screenshot (more Before):", shot75);
  }

  await browser.close();
  console.log("Interactive slider test complete!");
}

run().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
