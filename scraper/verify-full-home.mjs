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
  await page.goto("http://localhost:3000?theme=rosewood", { waitUntil: "networkidle", timeout: 45000 });

  // Scroll down smoothly through the entire page so all Next.js lazy images load
  console.log("Scrolling page to trigger lazy image hydration...");
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 500;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0); // scroll back to top
          resolve();
        }
      }, 100);
    });
  });

  await page.waitForTimeout(2500);

  // Temporarily set header to absolute for clean full-page stitching
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.position = "absolute";
  });

  const fullPagePath = path.join(ARTIFACT_DIR, "v3-home-full-page-1440.png");
  await page.screenshot({ path: fullPagePath, fullPage: true });
  console.log("Full page screenshot saved to:", fullPagePath);

  // Restore header
  await page.evaluate(() => {
    const header = document.querySelector("header");
    if (header) header.style.position = "fixed";
  });

  await browser.close();
  console.log("Done!");
}

run().catch((err) => {
  console.error("Test error:", err);
  process.exit(1);
});
