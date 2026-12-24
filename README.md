# Ticketera UX Lab

El comparador reúne cinco experiencias de compra simulada en Córdoba. Las dos evoluciones de C son Minimalismo premium (/d1) y Minimalismo inmersivo (/d2). También se pueden recorrer las propuestas originales Editorial (/a), Inmersivo (/b) y Directo (/c).

- [Matriz de referencias](docs/benchmark.md)
- [Decisiones, puntajes y oportunidades para organizadores](docs/decisiones.md)

Con Node 24 y npm, ejecutá `npm ci` y `npm run dev`. La aplicación funciona con datos locales.

Para validar, ejecutá `npm run lint`, `npm run typecheck`, `npm run build` y `npm start`. Con el servidor en el puerto 3000, desde otra terminal ejecutá `npx playwright install chromium` y `node tests/flows.cjs`. También podés configurar CHROME_CDP para usar un Chrome local en ejecución. Las capturas se guardan en .local/.
