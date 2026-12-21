// Browser smoke and accessibility checks for the read-only catalogue scaffold.
import assert from "node:assert/strict";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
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
      const details = blocking.flatMap((item) => item.nodes.map((node) => `${item.id}: ${item.help} | ${node.target.join(", ")} | ${node.failureSummary || node.html}`)).join("\n");
      throw new Error(`axe found serious or critical accessibility issues:\n${details}`);
    }

    const search = page.locator("input[type=search]");
    await search.fill("The");
    await page.waitForTimeout(150);
    assert.ok((await page.locator("body").innerText()).includes("The"));

    await page.locator(".locale-switch button").filter({ hasText: "FI" }).click();
    assert.equal(await page.locator("html").getAttribute("lang"), "fi");
    console.log(`The Cultured Vault browser checks passed (${results.violations.length} non-blocking accessibility violation(s)).`);
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
