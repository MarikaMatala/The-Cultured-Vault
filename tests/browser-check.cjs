// Browser smoke and accessibility checks for the read-only catalogue scaffold.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const axeModule = require("@axe-core/playwright");
const AxeBuilder = axeModule.default || axeModule;

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    const baseUrl = process.env.BASE_URL || "http://127.0.0.1:3000/";

    await page.goto(baseUrl, { waitUntil: "networkidle" });
    assert.ok(await page.locator("h1").first().isVisible());
    assert.ok(await page.locator("input[type=search]").isVisible());

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const blocking = results.violations.filter((item) =>
      ["critical", "serious"].includes(item.impact),
    );
    if (blocking.length) {
      const details = blocking.map((item) => `${item.id}: ${item.help} (${item.nodes.length} element(s))`).join("\n");
      throw new Error(`axe found serious or critical accessibility issues:\n${details}`);
    }

    const search = page.locator("input[type=search]");
    await search.fill("The");
    await page.waitForTimeout(150);
    assert.ok((await page.locator("body").innerText()).includes("The"));

    const languageButton = page.getByRole("group").getByRole("button").first();
    await languageButton.click();
    assert.ok(["fi", "en"].includes(await page.locator("html").getAttribute("lang")));
    console.log(`The Cultured Vault browser checks passed (${results.violations.length} non-blocking accessibility violation(s)).`);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
