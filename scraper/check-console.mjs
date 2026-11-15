import { chromium } from "playwright";

async function run() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--use-gl=angle", "--enable-webgl"],
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  page.on("pageerror", (err) => console.log("PAGE ERROR:", err.message, err.stack));
  page.on("console", (msg) => {
    console.log(`CONSOLE [${msg.type()}]:`, msg.text());
  });

  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(6000);
  await browser.close();
}

run();
