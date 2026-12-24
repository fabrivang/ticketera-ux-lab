const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = process.env.CHROME_CDP
    ? await chromium.connectOverCDP(process.env.CHROME_CDP)
    : await chromium.launch();
  try {
    for (const width of [1440, 390]) {
      const context = await browser.newContext({
        viewport: { width, height: width === 390 ? 844 : 980 },
        hasTouch: width === 390,
        isMobile: width === 390,
        reducedMotion: width === 390 ? "reduce" : "no-preference",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(6000);
      const errors = [];
      page.on("console", (m) => {
        if (["warning", "error"].includes(m.type()))
          errors.push([m.text(), m.location().url]);
      });
      page.on("pageerror", (e) => errors.push(e.message));
      const el = (s) => page.locator(s);
      const click = (s) => el(s).click();
      const button = (name) => page.getByRole("button", { name, exact: true });
      const verify = async () =>
        assert(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth <= innerWidth &&
              [...document.querySelectorAll("dialog")].every(
                (e) => e.scrollWidth <= e.clientWidth,
              ),
          ),
          "overflow",
        );
      async function capture(mode) {
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all(
            [...document.images].map((i) => {
              i.loading = "eager";
              return i.decode();
            }),
          );
        });
        await verify();
        await page.screenshot({
          path: ".local/" + mode + "-" + width + ".png",
          animations: "disabled",
          fullPage: true,
        });
      }
      await page.goto(process.env.LAB_URL || "http://localhost:3000/", {
        waitUntil: "networkidle",
      });
      await capture("lab");
      for (const mode of ["d1", "d2", "a", "b", "c"]) {
        await click(".option." + mode);
        await page.waitForLoadState("networkidle");
        await capture(mode);
        if (mode.startsWith("d")) {
          if (mode === "d2") {
            await page.getByRole("button", { name: /Mañana/ }).click();
            assert.equal(await el(".card").count(), 1);
            await page.getByRole("button", { name: /Todo el día/ }).click();
          } else {
            await el(".highlights button").first().click();
            await el("dialog").waitFor();
            await page.keyboard.press("Escape");
          }
          await el("select").first().selectOption("Dom 17");
          assert.equal(await el(".card").count(), 2);
          await el("select").first().selectOption("");
        } else if (mode === "c") {
          await button("Dom 17").click();
          assert.equal(await el(".card").count(), 2);
          await button("Todas").click();
        } else {
          if (mode === "b") {
            await button("Siguiente").click();
            await button("Anterior").click();
            await button("Destacar Río Sonoro").click();
          }
          await click(".stage .action");
          await el("dialog").waitFor();
          await page.keyboard.press("Escape");
        }
        await el("input").fill("guemes");
        assert.equal(await el(".card").count(), 1);
        await page
          .getByLabel("Categoría", { exact: true })
          .selectOption("Música");
        await el(".empty button").press("Enter");
        assert(
          await el(".list").evaluate((node) => node === document.activeElement),
        );
        await page.keyboard.press("Tab");
        assert(
          await el(".card")
            .first()
            .evaluate((node) => node === document.activeElement),
        );
        for (const status of ["Agotado", "Próxima venta"]) {
          await el("select").last().selectOption(status);
          await click(".card");
          await el(".notice").waitFor();
          assert.equal(await el("dialog .ticket").count(), 0);
          await button("Cerrar").click();
        }
        await el("select").last().selectOption("Disponible");
        await el("input").fill("rio sonoro");
        await el(".card").press("Enter");
        await button("Sumar General").click();
        await button("Sumar General + remera").click();
        await verify();
        await button("Ver resumen").click();
        assert.equal(await el(".total b").textContent(), "$58.000");
        await button("Editar entradas").click();
        await button("Quitar General").click();
        await button("Ver resumen").click();
        assert.equal(await el(".total b").textContent(), "$34.000");
        await button("Volver a la agenda").click();
        assert.equal(await el(".card").count(), 1);
        await click(".compare");
        await el(".option." + mode).waitFor();
        assert.deepEqual(errors, []);
        console.log(width, mode, "OK");
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
})();
