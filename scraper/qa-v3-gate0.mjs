import { chromium } from "playwright";
import path from "path";

const ARTIFACT_DIR = "C:\\Users\\Abrar_Jamil\\.gemini\\antigravity\\brain\\344f22b6-7ed5-41ad-b0bf-afe0394531d9";

async function run() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox"],
  });

  // 1. DESKTOP 1440 - THEME A (ROSEWOOD)
  console.log("Capturing Desktop 1440 - Rosewood...");
  const page1440 = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page1440.goto("http://localhost:3000?theme=rosewood", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page1440.waitForTimeout(2000);

  const heroRosewood = path.join(ARTIFACT_DIR, "v3-gate0-hero-rosewood-1440.png");
  await page1440.screenshot({ path: heroRosewood });
  console.log("Saved:", heroRosewood);

  // Hover Services link to show Mega-Menu
  const servicesBtn = page1440.locator("text=Services").first();
  if (await servicesBtn.isVisible()) {
    await servicesBtn.hover();
    await page1440.waitForTimeout(800);
    const megaMenuPath = path.join(ARTIFACT_DIR, "v3-gate0-megamenu-1440.png");
    await page1440.screenshot({ path: megaMenuPath });
    console.log("Saved:", megaMenuPath);
  }

  // 2. DESKTOP 1440 - THEME B (PLUM)
  console.log("Capturing Desktop 1440 - Plum...");
  await page1440.goto("http://localhost:3000?theme=plum", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page1440.waitForTimeout(2000);
  const heroPlum = path.join(ARTIFACT_DIR, "v3-gate0-hero-plum-1440.png");
  await page1440.screenshot({ path: heroPlum });
  console.log("Saved:", heroPlum);

  // 3. DESKTOP 1440 - THEME C (OLIVE)
  console.log("Capturing Desktop 1440 - Olive...");
  await page1440.goto("http://localhost:3000?theme=olive", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page1440.waitForTimeout(2000);
  const heroOlive = path.join(ARTIFACT_DIR, "v3-gate0-hero-olive-1440.png");
  await page1440.screenshot({ path: heroOlive });
  console.log("Saved:", heroOlive);

  // 4. ABOUT PAGE - SIELLA VIDEO HERO
  console.log("Capturing About Page (Siella Video Hero)...");
  await page1440.goto("http://localhost:3000/about?theme=rosewood", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page1440.waitForTimeout(2500);
  const aboutPath = path.join(ARTIFACT_DIR, "v3-gate0-about-1440.png");
  await page1440.screenshot({ path: aboutPath });
  console.log("Saved:", aboutPath);

  // 5. TABLET 768
  console.log("Capturing Tablet 768...");
  const page768 = await browser.newPage({ viewport: { width: 768, height: 1024 } });
  await page768.goto("http://localhost:3000?theme=rosewood", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page768.waitForTimeout(2000);
  const tabletPath = path.join(ARTIFACT_DIR, "v3-gate0-hero-tablet-768.png");
  await page768.screenshot({ path: tabletPath });
  console.log("Saved:", tabletPath);

  // 6. MOBILE 360 & MENU OVERLAY
  console.log("Capturing Mobile 360...");
  const page360 = await browser.newPage({ viewport: { width: 360, height: 780 } });
  await page360.goto("http://localhost:3000?theme=rosewood", { waitUntil: "domcontentloaded", timeout: 45000 });
  await page360.waitForTimeout(2000);
  const mobilePath = path.join(ARTIFACT_DIR, "v3-gate0-hero-mobile-360.png");
  await page360.screenshot({ path: mobilePath });
  console.log("Saved:", mobilePath);

  // Click "Menu" button on mobile to capture the Makeupy full-screen overlay
  const menuBtn = page360.locator("button:has-text('Menu')").first();
  if (await menuBtn.isVisible()) {
    await menuBtn.click();
    await page360.waitForTimeout(800);
    const menuOverlayPath = path.join(ARTIFACT_DIR, "v3-gate0-mobile-menu-overlay-360.png");
    await page360.screenshot({ path: menuOverlayPath });
    console.log("Saved:", menuOverlayPath);
  }

  // 7. FOOTER OVERLAP (Omila Reference)
  console.log("Capturing Footer Omila Overlap...");
  await page1440.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await page1440.waitForTimeout(1000);
  const footerPath = path.join(ARTIFACT_DIR, "v3-gate0-footer-omila-1440.png");
  await page1440.screenshot({ path: footerPath });
  console.log("Saved:", footerPath);

  await browser.close();
  console.log("All Gate 0 QA screenshots captured successfully!");
}

run().catch((err) => {
  console.error("QA failed:", err);
  process.exit(1);
});

