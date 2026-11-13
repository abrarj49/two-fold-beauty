import { chromium } from 'playwright';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/Abrar_Jamil/.gemini/antigravity/brain/344f22b6-7ed5-41ad-b0bf-afe0394531d9';

async function main() {
  const browser = await chromium.launch({
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });

  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 30000 });
  
  // Wait for preloader curtain animation to lift (1.8s + transition)
  console.log('Waiting for preloader animation...');
  await page.waitForTimeout(3000);

  // 1. Home Hero
  console.log('Capturing home hero...');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '01-home-hero.png') });

  // Scroll down to capture Category Panels and Giant Service List
  console.log('Capturing home middle sections...');
  await page.evaluate(() => window.scrollTo(0, 1000));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '02-home-categories.png') });

  await page.evaluate(() => window.scrollTo(0, 2400));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '03-home-services-list.png') });

  await page.evaluate(() => window.scrollTo(0, 4200));
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '04-home-reels-packages.png') });

  // 2. Services Page
  console.log('Navigating to /services...');
  await page.goto('http://localhost:3000/services', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '05-services-page.png') });

  // 3. Packages Page
  console.log('Navigating to /packages...');
  await page.goto('http://localhost:3000/packages', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '06-packages-page.png') });

  // 4. Booking Page
  console.log('Navigating to /book...');
  await page.goto('http://localhost:3000/book', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '07-booking-page.png') });

  // 5. Gallery Page
  console.log('Navigating to /gallery...');
  await page.goto('http://localhost:3000/gallery', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, '08-gallery-page.png') });

  await browser.close();
  console.log('✅ All screenshots captured successfully in artifact directory!');
}

main().catch(console.error);

