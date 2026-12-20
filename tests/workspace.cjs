// Run with Playwright Core available on NODE_PATH and a local ProofLearn server.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(45000);
    const url = "http://127.0.0.1:3174";
    const teacher = await (await page.request.get(url + "/api/state?userId=user-teacher-1")).json();
    const student = await (await page.request.get(url + "/api/state?userId=stu-02")).json();
    let release, started;
    const pending = new Promise(resolve => { release = resolve; });
    const initial = new Promise(resolve => { started = resolve; });
    await page.route("**/api/state?*", async route => {
      if (route.request().url().includes("user-teacher-1")) {
        started();
        await pending;
        await route.fulfill({ json: teacher });
      } else {
        await route.fulfill({ json: student });
      }
    });
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await initial;
    await page.getByText("Try Demo as Student", { exact: true }).click();
    await page.waitForURL("**/viva");
    const name = page.getByText(student.currentUser.full_name, { exact: true }).first();
    await name.waitFor();
    const response = page.waitForResponse(r => r.url().includes("userId=user-teacher-1"));
    release();
    await (await response).finished();
    await page.waitForLoadState("networkidle");
    assert.ok(await name.isVisible(), "Stale teacher request replaced student workspace");
    console.log("Role switch passed");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
