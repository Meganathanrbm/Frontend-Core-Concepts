const puppeteer = require("puppeteer");

(async function () {
  const browser = await puppeteer.launch({
    headless: false,
    args: ["--window-size=1220,1080"],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1220, height: 1080 });
    /* 1. Load home */
    console.log("Opening growfin.ai …");
    await page.goto("https://www.growfin.ai", { waitUntil: "networkidle2" });
    console.log("Home page loaded ✅");

    /* 2. Click “Book a Demo” */
    const DEMO_BTN = ".book-a-demo-btn-text";
    await page.waitForSelector(DEMO_BTN);
    await Promise.all([
      page.click(DEMO_BTN),
      page.waitForNavigation({ waitUntil: "networkidle2" }),
    ]);
    console.log("Book-a-Demo page loaded ✅");

    /* 3. Wait for HubSpot iframe */
    const IFRAME_SEL = "#hs-form-iframe-0";
    await page.waitForSelector(IFRAME_SEL, { timeout: 15_000 });
    console.log("HubSpot form was loaded ✅");
  } catch (err) {
    console.error("[ERROR]", err);
    // creenshot for debugging
    // const page = (await browser.pages())[0];
    // await page.screenshot({ path: "error.png" });
    process.exitCode = 1;
  } finally {
    // await browser.close();
  }
})();

// homework
// Automate the whole user journey
// Run this script everyday at 08:00 am - CRON job
// Collect all the logs and errors send it to email - amazon ses
