const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const base = process.env.LAB_URL || "http://localhost:3000";
async function run(browser, mode, width, reducedMotion) {
  const profile = mode.startsWith("m");
  const mobile = width <= 430;
  const context = await browser.newContext({
    viewport: { width, height: mobile ? (width === 320 ? 568 : 844) : 980 },
    hasTouch: mobile,
    isMobile: mobile,
    reducedMotion,
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (["error", "warning"].includes(m.type())) errors.push(m.text());
  });
  page.setDefaultTimeout(4000);
  const button = (name) => page.getByRole("button", { name, exact: true });
  const cards = page.locator(".showItem");
  const dialog = page.locator("dialog");
  const search = page.getByRole("searchbox");
  const close = async () => {
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "detached" });
  };
  try {
    await page.goto(base);
    await page.locator(".option." + mode).click();
    await page.waitForLoadState("networkidle");
    await page.emulateMedia({ reducedMotion });
    assert.equal(
      await page.evaluate(
        () => matchMedia("(prefers-reduced-motion: reduce)").matches,
      ),
      reducedMotion === "reduce",
    );
    assert.equal(await cards.count(), 9);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    if (profile || mode === "e3") {
      const controls = await page
        .locator(".moments button")
        .first()
        .boundingBox();
      if (width === 390) assert(controls.y + controls.height <= 844);
      const targets = await page
        .locator(".moments button,.choice > button,.stepping button")
        .evaluateAll((nodes) =>
          nodes
            .map((n) => n.getBoundingClientRect())
            .map((r) => [r.width, r.height]),
        );
      assert(
        targets.every(([w, h]) => w >= 24 && h >= 44),
        JSON.stringify(targets),
      );
    }
    const headline = page.locator(".sceneInfo h2");
    const first = await headline.innerText();
    await button("Siguiente").click();
    assert.notEqual(await headline.innerText(), first);
    const duration = await page
      .locator(".scene")
      .first()
      .evaluate((e) => getComputedStyle(e).transitionDuration);

    assert.equal(duration === "0s", reducedMotion === "reduce");
    await page.keyboard.press("ArrowLeft");
    assert.equal(await headline.innerText(), first);
    if (mobile) {
      const session = await context.newCDPSession(page);
      const box = await page.locator(".scenes").boundingBox();
      for (const [type, x] of [
        ["touchStart", 250],
        ["touchMove", 160],
        ["touchEnd", 0],
      ]) {
        await session.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: x ? [{ x, y: box.y + 80 }] : [],
        });
      }
      await page.waitForFunction(
        (title) => document.querySelector(".sceneInfo h2").innerText !== title,
        first,
      );
    }
    await button("Mostrar Río Sonoro").click();
    await page.locator(".sceneInfo .primary").click();
    await dialog.waitFor();
    await close();
    await page.locator(".sceneInfo .primary").press("Enter");
    await dialog.waitFor();
    await close();
    assert(
      await page
        .locator(".sceneInfo .primary")
        .evaluate((e) => e === document.activeElement),
    );
    if (mode !== "e1") {
      await page
        .locator(".moments button")
        .filter({ hasText: "Mañana" })
        .click();
      assert.equal(await cards.count(), 2);
      await page.locator(".moments button").first().click();
    }
    await button("Fechas").click();
    await button("Hoy").click();
    assert.equal(await cards.count(), 2);
    await page.locator(".chips button").click();
    await button("Fechas").click();
    await page.getByLabel("Desde").fill("2001-02-10");
    await page.getByLabel("Hasta").fill("2001-02-01");
    assert(await button("Aplicar rango").isDisabled());
    await page.getByLabel("Hasta").fill("2001-02-12");
    await button("Aplicar rango").click();
    await button("Ver toda la agenda").press("Enter");
    assert(await cards.first().evaluate((e) => e === document.activeElement));
    for (const [field, value] of [
      ["Ubicación", "Córdoba"],
      ["Categoría", "Teatro"],
      ["Disponibilidad", "Disponible"],
    ]) {
      await button(field).click();
      await page
        .locator(".flyout:not([inert])")
        .getByText(value, { exact: true })
        .click();
    }
    if (width === 390 && reducedMotion === "no-preference") {
      const other = await context.newPage();
      await other.goto(base + "/organizadores", { waitUntil: "networkidle" });
      await other.locator(".language").click();
      await page.locator(".chips").getByText("Theatre").waitFor();
      assert.equal(await cards.count(), 1);
      await other.locator(".language").click();
      await page.locator(".chips").getByText("Teatro").waitFor();
      await other.close();
    }
    for (const query of [
      "ines lagos",
      "teatro del aire",
      "compania sur",
      "invierno",
    ]) {
      await search.fill(query);
      assert.equal(await cards.count(), 1);
    }
    await cards.first().focus();
    const y = await page.evaluate(() => scrollY);
    await page.keyboard.press("Enter");
    await dialog.waitFor();
    assert(
      await dialog.evaluate(
        (e) =>
          e.scrollWidth <= e.clientWidth && e.contains(document.activeElement),
      ),
    );
    const alternate = dialog.locator("fieldset button").last();
    const date = await alternate.innerText();
    await alternate.click();
    await button("Sumar").click();
    assert.match(await dialog.innerText(), /37\.000/);
    await button("Ver resumen").click();
    assert((await dialog.innerText()).includes(date));
    await button("Editar entradas").click();
    assert.equal(await alternate.getAttribute("aria-pressed"), "true");
    if (profile || mode === "e3") {
      const total = dialog.locator(".totalBar");
      assert.match(await total.innerText(), /37\.000/);
      assert(
        await total.evaluate(
          (n) =>
            Math.abs(
              n.getBoundingClientRect().bottom -
                n.closest("dialog").getBoundingClientRect().bottom,
            ) < 1,
        ),
      );
      await close();
      assert.equal(await page.evaluate(() => scrollY), y);
      assert(await cards.first().evaluate((n) => n === document.activeElement));
      await page.keyboard.press("Enter");
      await dialog.waitFor();
      await alternate.click();
      await button("Sumar").click();
      assert.equal(await cards.count(), 1);
      assert.equal(await page.locator(".chips button").count(), 4);
    }
    await button("Restar").click();
    await button("Ver resumen").click();
    assert.match(await dialog.innerText(), /18\.500/);
    await button("Simular compra").click();
    await dialog.getByText(/Compra simulada/).waitFor();
    await button("Volver").click();
    await dialog.waitFor({ state: "detached" });
    assert(await cards.first().evaluate((e) => e === document.activeElement));
    assert.equal(await page.evaluate(() => scrollY), y);
    assert.equal(await search.inputValue(), "invierno");
    await search.fill("sin-evento");
    await button("Ver toda la agenda").click();
    for (const status of ["Agotado", "Próxima venta", "Privado"]) {
      await cards.filter({ hasText: status }).click();
      await dialog.waitFor();
      assert.equal(await button("Sumar").count(), 0);
      await close();
    }
    await cards.filter({ hasText: "Tinta y papel" }).click();
    await dialog.locator(".print").waitFor();
    await close();
    await page.evaluate(() => {
      document.startViewTransition = undefined;
    });
    await cards.first().click();
    await dialog.waitFor();
    await close();
    await button("Mi cuenta").click();
    await close();
    await button("Cambiar a inglés").click();
    await page.reload({ waitUntil: "networkidle" });
    await page.getByText("For organizers").click();
    if (profile || mode === "e3") {
      await button("View simulated demo").click();
      await button("Publish second show").click();
      const stats = page.locator(".demoStats progress");
      assert.equal(await stats.getAttribute("value"), "38");
      await button("Scan QR 042").click();
      assert.equal(await stats.getAttribute("value"), "39");
      await button("Repeat QR 042").click();
      assert.equal(await stats.getAttribute("value"), "39");
      assert.match(await dialog.innerText(), /Duplicate QR/);
    } else {
      await button("Request demo").click();
      await button("Simulate request").click();
      assert.match(await dialog.innerText(), /Simulated request/);
    }
    await close();
    await page.getByText("Events", { exact: true }).click();
    await page.waitForURL(base + (profile ? "/motion/" : "/") + mode);
    assert.deepEqual(errors, []);
    console.log("PASS", mode, width, reducedMotion);
  } finally {
    await context.close();
  }
}
(async () => {
  const browser = process.env.CHROME_CDP
    ? await chromium.connectOverCDP(process.env.CHROME_CDP)
    : await chromium.launch();
  try {
    if (process.env.PROFILE) {
      for (const width of [390, 1440, 320, 430])
        for (const reduced of ["no-preference", "reduce"])
          await run(browser, process.env.PROFILE, width, reduced);
      return;
    }
    for (const width of [1440, 320, 390, 430])
      for (const reduced of ["no-preference", "reduce"])
        await run(browser, "e3", width, reduced);
    for (const width of [390, 1440])
      for (const reduced of ["no-preference", "reduce"])
        for (const mode of ["e1", "e2"])
          await run(browser, mode, width, reduced);
  } finally {
    await browser.close();
  }
})();
