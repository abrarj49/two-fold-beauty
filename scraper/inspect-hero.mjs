import { chromium } from "playwright";

async function run() {
  const browser = await chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--use-gl=angle", "--enable-webgl"],
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto("http://localhost:3000", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(6000);

  const info = await page.evaluate(() => {
    const h2 = document.querySelector("h2");
    const h2Rect = h2 ? h2.getBoundingClientRect() : null;
    const h2Style = h2 ? window.getComputedStyle(h2) : null;
    const h2Parent = h2 ? h2.parentElement : null;
    const h2ParentStyle = h2Parent ? window.getComputedStyle(h2Parent) : null;

    const allImages = Array.from(document.querySelectorAll("img")).map((img) => ({
      src: img.src,
      rect: img.getBoundingClientRect(),
      opacity: window.getComputedStyle(img).opacity,
    }));

    return {
      h2: {
        text: h2 ? h2.innerText : null,
        rect: h2Rect,
        opacity: h2Style ? h2Style.opacity : null,
        visibility: h2Style ? h2Style.visibility : null,
        parentOpacity: h2ParentStyle ? h2ParentStyle.opacity : null,
        parentTransform: h2ParentStyle ? h2ParentStyle.transform : null,
      },
      imagesCount: allImages.length,
      images: allImages.slice(0, 5),
      bodyScrollHeight: document.body.scrollHeight,
      windowScrollY: window.scrollY,
    };
  });

  console.log("INSPECTION INFO:", JSON.stringify(info, null, 2));
  await browser.close();
}

run();
