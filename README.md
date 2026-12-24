# Ticketera UX Lab

El comparador reúne siete experiencias. Inmersión editorial (/e1) y Exploración inmersiva (/e2) comparten nueve eventos ficticios con fechas relativas al día argentino y una vista comercial simulada (/organizadores). Las dos evoluciones de C son Minimalismo premium (/d1) y Minimalismo inmersivo (/d2). También se pueden recorrer las propuestas originales Editorial (/a), Inmersivo (/b) y Directo (/c).

- [Matriz de referencias](docs/benchmark.md)
- [Decisiones, puntajes y oportunidades para organizadores](docs/decisiones.md)

Con Node 24 y npm, ejecutá `npm ci` y `npm run dev`. La aplicación funciona con datos locales.

Para validar, ejecutá `npm run lint`, `npm run typecheck`, `npm run build` y `npm start`. Con el servidor en el puerto 3000, desde otra terminal ejecutá `npx playwright install chromium` y `node tests/flows.cjs`. También podés configurar CHROME_CDP para usar un Chrome local en ejecución. Ejecutá también `node tests/experience.cjs` para los ocho recorridos de E1 y E2 con movimiento normal y reducido. Las capturas se guardan en .local/.

Las fotografías locales de las propuestas E se distribuyen bajo la [licencia de Unsplash](https://unsplash.com/license). El nombre de cada JPG fotográfico corresponde al identificador en https://images.unsplash.com/photo-{identificador}. El afiche Frecuencia y la composición tipográfica de Tinta y papel son del laboratorio.
