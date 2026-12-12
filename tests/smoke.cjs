// Tests de fumée : node tests/smoke.cjs  (après node scripts/build.mjs)
// SCREENSHOTS=1 écrit aussi docs/screenshots/*.png
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");

const root = path.join(__dirname, "..");
const url = (f) => "file://" + path.join(root, "outputs", f);
const shots = process.env.SCREENSHOTS === "1";
if (shots) fs.mkdirSync(path.join(root, "docs/screenshots"), { recursive: true });

async function open(browser, file, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...opts });
  const page = await ctx.newPage();
  const problems = [];
  page.on("pageerror", (e) => problems.push("pageerror: " + e.message));
  page.on("console", (m) => m.type() === "error" && problems.push("console: " + m.text()));
  // Les sorties doivent fonctionner hors ligne : toute requête réseau est un échec.
  await page.route(/^https?:/, (r) => { problems.push("réseau: " + r.request().url()); r.abort(); });
  await page.goto(url(file));
  return { page, problems, ctx };
}

// Chaque champ de formulaire doit avoir un nom accessible.
async function unlabeled(page) {
  return page.$$eval("input, select, textarea", (els) =>
    els.filter((e) => !(e.labels && e.labels.length) && !e.getAttribute("aria-label")).map((e) => e.id || e.name || e.tagName));
}

const tests = {
  async "task1 : tableau de bord"(browser) {
    const { page, problems } = await open(browser, "task1_modernized_dashboard.html");
    if (shots) await page.screenshot({ path: path.join(root, "docs/screenshots/task1.png") });
    assert.equal(await page.locator("#tableBody tr").count(), 3);
    assert.match(await page.locator("#kpiNodesDisplay").innerText(), /1,428/);
    await page.click("#filterEu");
    assert.equal(await page.locator("#tableBody tr:visible").count(), 1);
    await page.click("#filterAll");
    await page.fill("#nodeTagInput", "srv-test-99");
    await page.click("button[type=submit]");
    assert.equal(await page.locator("#tableBody tr").count(), 4);
    assert.match(await page.locator("#kpiNodesDisplay").innerText(), /1,429/);
    await page.click("#tableBody tr:first-child button");
    assert.ok(await page.locator("#telemetryModal").isVisible());
    await page.click("#telemetryModal [aria-label=Close]");
    assert.ok(await page.locator("#telemetryModal").isHidden());
    assert.deepEqual(await unlabeled(page), []);
    assert.deepEqual(problems, []);
  },

  async "task2 : arcade (clavier, souris, tactile)"(browser) {
    const { page, problems } = await open(browser, "task2_retro_arcade_rebuilder.html");
    assert.equal(await page.locator("#bricksDisplay").innerText(), "32");
    const canvas = page.locator("#gameCanvas");
    assert.equal(await canvas.getAttribute("width"), "640");
    const box = await canvas.boundingBox();
    const p0 = await page.evaluate("paddleX");
    await page.mouse.move(box.x + 50, box.y + 400);
    await page.waitForTimeout(100);
    const p1 = await page.evaluate("paddleX");
    assert.notEqual(p0, p1, "la souris doit déplacer la raquette");
    await page.keyboard.down("ArrowRight");
    await page.waitForTimeout(300);
    await page.keyboard.up("ArrowRight");
    assert.ok((await page.evaluate("paddleX")) > p1, "la flèche droite doit déplacer la raquette");
    await page.waitForTimeout(500);
    assert.deepEqual(problems, []);
    if (shots) await page.screenshot({ path: path.join(root, "docs/screenshots/task2.png") });

    // Tactile : un événement pointeur de type "touch" déplace la raquette.
    const t = await open(browser, "task2_retro_arcade_rebuilder.html", { hasTouch: true });
    const tb = await t.page.locator("#gameCanvas").boundingBox();
    const before = await t.page.evaluate("paddleX");
    await t.page.evaluate(([x, y]) => {
      const c = document.getElementById("gameCanvas");
      c.dispatchEvent(new PointerEvent("pointermove", { clientX: x, clientY: y, pointerType: "touch", bubbles: true }));
    }, [tb.x + tb.width - 40, tb.y + 300]);
    assert.ok((await t.page.evaluate("paddleX")) > before, "un geste tactile doit déplacer la raquette");
    assert.equal(await t.page.evaluate(() => getComputedStyle(document.getElementById("gameCanvas")).touchAction), "none");
    assert.deepEqual(t.problems, []);
  },

  async "task3 : assistant"(browser) {
    const { page, problems } = await open(browser, "task3_enterprise_flow_studio.html");
    await page.fill("#orgName", "Acme-Test");
    await page.click("#nextBtn");
    await page.click("#nextBtn");
    await page.click("#nextBtn");
    assert.ok(await page.locator("#deploySuccessModal").isVisible());
    assert.match(await page.locator("body").innerText(), /Acme-Test/);
    assert.deepEqual(await unlabeled(page), []);
    assert.deepEqual(problems, []);
    if (shots) {
      await page.click("#deploySuccessModal button");
      await page.screenshot({ path: path.join(root, "docs/screenshots/task3.png") });
    }
  },
};

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
  let failed = 0;
  for (const [name, fn] of Object.entries(tests)) {
    try { await fn(browser); console.log("✔", name); }
    catch (e) { failed++; console.error("✘", name, "\n ", e.message); }
  }
  await browser.close();
  process.exit(failed ? 1 : 0);
})();
