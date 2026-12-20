// Requires Playwright Core and Chrome, with the app on loopback port 3174.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ viewport: { width: 360, height: 740 } });
    await page.goto("http://127.0.0.1:3174", { waitUntil: "networkidle" });
    const signup = page.getByRole("button", { name: "Sign Up" });
    await signup.click();
    await page.getByLabel("Full Name").fill("Sample");
    await page.keyboard.press("Escape");
    assert.ok(await signup.evaluate(el => document.activeElement === el));
    await page.getByText("Try Demo as Teacher", { exact: true }).click();
    const menu = page.locator('nav[aria-label="Mobile workspace"]');
    await menu.locator("summary").click();
    for (const route of ["grading", "analytics", "privacy"]) {
      await menu.locator('a[href="/' + route + '"]').waitFor();
    }
    await page.keyboard.press("Escape");
    assert.equal(await menu.locator("details").getAttribute("open"), null);
    console.log("Mobile signup and navigation passed");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
