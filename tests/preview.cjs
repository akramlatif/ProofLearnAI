// Run against a local production build with Playwright Core and Chrome.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("http://127.0.0.1:3174", { waitUntil: "networkidle" });
    async function capture(name, width, height) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: "screenshots/" + name + ".png" });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name);
    }
    await capture("home", 1440, 940);
    await page.getByRole("button", { name: "Usman Farooq" }).click();
    await page.getByText("60%", { exact: true }).waitFor();
    await capture("mobile", 375, 900);
    await page.getByRole("button", { name: "Toggle dark mode" }).click();
    await page.getByLabel("Language").selectOption("ur");
    await page.locator("html[dir=rtl].dark").waitFor();
    await capture("urdu", 320, 800);
    assert.deepEqual(errors, []);
    console.log("Preview, dark mode and RTL passed");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
