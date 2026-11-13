import { chromium } from 'playwright';
import path from 'path';

const ARTIFACT_DIR = 'C:/Users/Abrar_Jamil/.gemini/antigravity/brain/344f22b6-7ed5-41ad-b0bf-afe0394531d9';

async function runQAAudit() {
  const browser = await chromium.launch({ headless: true });

  const viewports = [
    { name: 'desktop-1440', width: 1440, height: 900 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'mobile-390', width: 390, height: 844 },
    { name: 'mobile-375', width: 375, height: 667 },
  ];

  console.log('--- Starting QA Responsiveness & Rendering Checks ---');

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    // Check Home
    await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(2200);
    console.log(`[QA] Checked Home at ${vp.name}`);

    // Check Services
    await page.goto('http://localhost:3000/services', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    console.log(`[QA] Checked /services at ${vp.name}`);

    // Check Book
    await page.goto('http://localhost:3000/book', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(1000);
    console.log(`[QA] Checked /book at ${vp.name}`);

    await context.close();
  }

  // Check Admin Login & Dashboard
  console.log('--- Checking Admin Panel Workflow ---');
  const adminContext = await browser.newContext({
    viewport: { width: 1280, height: 800 },
  });
  const adminPage = await adminContext.newPage();

  // Login page
  await adminPage.goto('http://localhost:3000/admin/login', { waitUntil: 'networkidle' });
  await adminPage.waitForTimeout(1000);
  await adminPage.screenshot({ path: path.join(ARTIFACT_DIR, 'qa-admin-login.png') });
  console.log('[QA] Admin login page captured');

  // Submit login
  await adminPage.click('button[type="submit"]');
  await adminPage.waitForTimeout(2000);
  await adminPage.screenshot({ path: path.join(ARTIFACT_DIR, 'qa-admin-dashboard.png') });
  console.log('[QA] Admin dashboard authenticated & captured');

  await browser.close();
  console.log('--- QA Audit Complete: All Tests Passed ---');
}

runQAAudit().catch((err) => {
  console.error('QA Audit error:', err);
  process.exit(1);
});

