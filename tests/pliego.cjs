const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.LAB_URL || "http://localhost:3000";

async function run(browser, width, reducedMotion) {
  const mobile = width < 500;
  const page = await browser.newPage({
    viewport: { width, height: mobile ? (width === 320 ? 568 : 844) : 960 },
    isMobile: mobile,
    hasTouch: mobile,
    deviceScaleFactor: 1,
    reducedMotion,
  });
  const errors = [];
  page.on("console", (m) => {
    if (["warning", "error"].includes(m.type())) errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(4500);
  const find = (s) => page.locator(s);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const cards = find(".pf-card");
  const search = page.getByRole("searchbox");
  const budget = page.getByLabel("Presupuesto total del grupo");
  async function fits() {
    assert(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <= innerWidth &&
          Array.from(
            document.querySelectorAll(
              "dialog,.pf-content,.pf-controls,.pf-duo",
            ),
          ).every((n) => n.scrollWidth <= n.clientWidth + 1),
      ),
    );
  }
  try {
    await page.goto(new URL("/f", base).href, { waitUntil: "networkidle" });
    await page.emulateMedia({ reducedMotion });
    assert.equal(await cards.count(), 9);
    await fits();
    assert.equal(
      await find("article")
        .first()
        .evaluate((e) => getComputedStyle(e).animationName === "none"),
      reducedMotion === "reduce",
    );
    await button("Sumar persona").last().click();
    assert.match(await cards.first().innerText(), /72\.000/);
    await budget.selectOption("40000");
    assert.equal(await cards.count(), 3);
    await page.getByLabel("Solo disponibles").check();
    assert.equal(await cards.count(), 2);
    await page.getByLabel("Ciudad").selectOption("Buenos Aires");
    await button("Limpiar filtros").click();
    assert(await search.evaluate((n) => n === document.activeElement));
    await button("Restar persona").last().click();
    await budget.selectOption("50000");
    await button("Comparar Río Sonoro").click();
    await search.fill("ines lagos");
    assert.equal(await cards.count(), 1);
    await find(".pf-pin").click();
    await search.fill("");
    const before = await cards.first().innerText();
    await button("Mezclar").click();
    assert.notEqual(await cards.first().innerText(), before);
    await find(".pf-tray").press("Enter");
    await fits();
    assert.match(await find(".pf-gap").innerText(), /11\.000/);
    await button("Sumar persona").last().click();
    assert.match(await find(".pf-gap").innerText(), /16\.500/);
    assert.match(await find(".pf-duo").innerText(), /Excede por \$5\.500/);
    await button("Restar persona").last().click();
    const choose = button("Elegir").last();
    await choose.press("Enter");
    const order = find("dialog").last();
    await order.locator("fieldset button").last().click();
    await button("Ver resumen").click();
    assert.match(await order.innerText(), /37\.000/);
    await button("Editar entradas").click();
    assert.equal(
      await order
        .locator("fieldset button")
        .last()
        .getAttribute("aria-pressed"),
      "true",
    );
    await button("Restar persona").last().click();
    await button("Ver resumen").click();
    assert.match(await order.innerText(), /18\.500/);
    await button("Editar entradas").click();
    await button("Sumar persona").last().click();
    await button("Ver resumen").click();
    await button("Simular compra").click();
    assert.match(await order.innerText(), /Compra simulada/);
    await fits();
    await button("Volver").click();
    assert(await choose.evaluate((n) => n === document.activeElement));
    await page.keyboard.press("Escape");
    assert(
      await find(".pf-tray").evaluate((n) => n === document.activeElement),
    );
    await budget.selectOption("0");
    for (const status of ["Agotado", "Privado", "Próxima venta"]) {
      const card = cards.filter({ hasText: status });
      await card.press("Enter");
      assert.equal(await button("Ver resumen").count(), 0);
      await page.keyboard.press("Escape");
      assert(await card.evaluate((n) => n === document.activeElement));
    }
    assert.deepEqual(errors, []);
    console.log("PASS", width, reducedMotion);
  } finally {
    await page.close();
  }
}
(async () => {
  const b = process.env.CHROME_CDP
    ? await chromium.connectOverCDP(process.env.CHROME_CDP)
    : await chromium.launch();
  try {
    for (const width of [390, 1440, 320, 430])
      for (const reduced of ["no-preference", "reduce"])
        await run(b, width, reduced);
  } finally {
    await b.close();
  }
})();
