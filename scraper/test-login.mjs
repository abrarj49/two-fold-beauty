import { chromium } from 'playwright';

async function testLogin() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000/admin/login...');
  await page.goto('http://localhost:3000/admin/login', { waitUntil: 'networkidle' });

  console.log('Clicking sign in button...');
  await page.click('button[type="submit"]');

  console.log('Waiting for URL to change to /admin...');
  await page.waitForURL('**/admin', { timeout: 10000 });
  console.log('Current URL after submit:', page.url());

  // Wait 4 seconds to observe if any redirect loop occurs
  console.log('Observing if user stays authenticated on dashboard...');
  await page.waitForTimeout(4000);

  const finalUrl = page.url();
  console.log('Final URL after 4 seconds:', finalUrl);

  const token = await page.evaluate(() => localStorage.getItem('tf_admin_token'));
  console.log('LocalStorage token:', token ? token.substring(0, 20) + '...' : 'NONE');

  const cookie = await context.cookies();
  const adminCookie = cookie.find((c) => c.name === 'tf_admin_token');
  console.log('Cookie token:', adminCookie ? 'PRESENT' : 'NONE');

  await browser.close();

  if (finalUrl.endsWith('/admin/login')) {
    console.error('FAIL: User was redirected back to login!');
    process.exit(1);
  } else {
    console.log('PASS: User is successfully authenticated and stays on /admin!');
  }
}

testLogin().catch((err) => {
  console.error('Test error:', err);
  process.exit(1);
});

