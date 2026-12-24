# Ticketera UX Lab

Pulso compara tres experiencias de compra simulada en Córdoba. Abrí la raíz para elegir Editorial (/a), Inmersivo (/b) o Directo (/c).

- [Matriz de referencias](docs/benchmark.md)
- [Decisiones, puntajes y oportunidades para organizadores](docs/decisiones.md)

Con Node 24 y npm, ejecutá `npm ci` y `npm run dev`. La aplicación funciona con datos locales.

Para validar, ejecutá `npm run lint`, `npm run typecheck`, `npm run build` y `npm start`. Con el servidor en el puerto 3000, desde otra terminal ejecutá `npx playwright install chromium` y `node tests/flows.cjs`. También podés configurar CHROME_CDP para usar un Chrome local en ejecución. Las capturas se guardan en .local/.
