# Pulso | Decisión de producto

**Elegiría C para el lanzamiento generalista en Córdoba.** En 390 px se pueden leer tres opciones completas en la primera pantalla. En A y B ese espacio presenta una sola propuesta en profundidad. Probaría una selección de A antes de la agenda para quienes llegan sin evento en mente. Para tráfico que llega con fecha o artista, abriría la agenda directamente. Reservaría B para ciclos con buen material gráfico.

## Evaluación de diseño

Escala de 1 a 10. Diferenciación estima la distancia frente a los patrones de la muestra, usabilidad considera pasos, legibilidad y orientación, rendimiento pondera recursos y animaciones, y potencial comercial considera amplitud de usos y costo editorial. Son hipótesis de producto. Faltan pruebas con compradores, datos de conversión y mediciones de campo.

| Concepto | Diferenciación | Usabilidad | Rendimiento | Potencial comercial |
|---|---:|---:|---:|---:|
| A · Editorial | 8 | 8 | 7 | 8 |
| B · Inmersivo | 9 | 7 | 8 | 8 |
| C · Directo | 7 | 9 | 9 | 9 |

### A · Elegir sin conocer el cartel

Una reseña presenta el ambiente y el lugar. La foto en duotono y los títulos en Instrument Serif evocan un suplemento cultural. La grilla alterna tamaños y alturas en escritorio y se ordena en una columna en móvil. La lectura favorece un evento elegido por la redacción. Requiere criterio de rotación, fotos con margen para recortar y tiempo editorial. Medir aperturas de fichas fuera del destacado y diversidad de productores vistos.

### B · Explorar por afinidad visual

El escenario funciona como un selector con miniaturas, flechas y posición. El visitante controla cada cambio. La imagen se desplaza a la ficha mediante View Transitions en navegadores compatibles. La selección sigue disponible al volver. El modo de movimiento reducido abre la ficha directamente. El tratamiento violeta y la tipografía condensada dan identidad a festivales y danza. Las miniaturas son menos descriptivas para quien busca una fecha específica. Medir tiempo hasta encontrar un evento pedido y abandono tras abrir la ficha.

### C · Resolver una salida con fecha y presupuesto

El selector de días se combina con búsqueda, categoría y estado. Las filas alinean precios finales y mantienen los agotados identificables. El detalle lateral pasa a una hoja inferior en móvil. Se sacrifica espacio narrativo y habría que rediseñar el selector para varios meses. Medir tiempo hasta un resumen correcto y errores al estimar el total.

## Qué se puede comparar

La raíz enlaza /a, /b y /c. Seis eventos inventados de enero de 2027, dos tarifas por evento disponible, máximo conjunto de seis y precios finales en pesos. Los destacados son selecciones independientes del filtro de agenda. El buscador acepta palabras sin tildes. La ficha modal preserva los filtros y permite editar cantidades desde el resumen. Cerrar descarta la selección. La simulación termina antes de cualquier reserva, pago o emisión de QR.

Para una prueba con personas, alternar el orden de los tres conceptos. Pedir que busquen un plan para el domingo 17, expliquen cuándo abre la venta de Fuego lento y armen un pedido de Río Sonoro con una entrada de cada tipo. Registrar tiempo, retrocesos, aciertos y confianza sobre el precio. Separar resultados de descubrimiento libre y de compra dirigida.

## Próxima etapa para organizadores

| Momento | Propuesta | Cómo evaluarla |
|---|---|---|
| Crear y publicar | Borrador recuperable con plantilla por rubro. Revisar edad, accesibilidad, barrio, horario argentino y encuadres en dos tamaños antes de publicar. | Tiempo hasta publicación y correcciones posteriores. |
| Gestionar ventas | Simular total del comprador y neto del productor por tanda. Programar apertura, cupo y pausa con historial de cambios. | Diferencias de liquidación y consultas sobre cargos. |
| Estadísticas | Embudo de vista, selección, resumen y compra por canal y función. Definir ventana, denominadores y tratamiento de devoluciones. | Abandono por etapa, ocupación y ventas netas. |
| Accesos | Ensayo del equipo de puerta, roles por acceso, lectores con modo offline y estados textuales de válido, duplicado o función incorrecta. Definir conciliación entre lectores desconectados y guía de resolución manual. | Tiempo por ingreso, rechazos revisados y conflictos de sincronización. |
| Comprador en puerta | Pase recuperable en Mis entradas, datos de acceso legibles, transferencia con estado explícito y asistencia si falta señal. | Tiempo hasta mostrar el pase y consultas en puerta. |

## Evidencia técnica

Next.js App Router, TypeScript, Tailwind y CSS por concepto. Rutas estáticas, tipografías locales e imágenes servidas con Next Image. En una carga independiente de cada ruta a 390 × 844 en Chrome, antes de desplazar y tras quedar la red inactiva, los recursos iniciados por img sumaron aproximadamente 204 KiB en A, 99 KiB en B y 11 KiB en C según encodedBodySize. Muestra puntual de imágenes, excluye otros recursos, decodificación y tiempo de interacción.

Pasaron lint, tipos, build y seis recorridos automatizados en Chrome a 1440 × 980 y 390 × 844 con reducción de movimiento en móvil. Se probaron búsquedas, filtros, recuperación de vacío, bloqueo por estado, teclado, resumen de $58.000 y edición a $34.000, retorno y consola. Se revisó el ancho entre 320 y 1366 px. Quedan sin validar dispositivos físicos, Safari, lector de pantalla y fallos de carga inducidos.

## Recursos

Fotos ilustrativas de Unsplash bajo su [licencia](https://unsplash.com/license). [Río Sonoro](https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f), [Órbita](https://images.unsplash.com/photo-1508700929628-666bc8bd84ea), [Pulso 10K](https://images.unsplash.com/photo-1476480862126-209bfaa8edc8), [Fuego lento](https://images.unsplash.com/photo-1555939594-58d7cb561ad1), [Cine de medianoche](https://images.unsplash.com/photo-1489599849927-2ee91cede3ba) y [Frecuencia](https://images.unsplash.com/photo-1514525253161-7a46d19cd819).
