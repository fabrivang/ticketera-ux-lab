export const concepts = {
  a: [
    "Editorial",
    "Descubrí la selección de la semana como si hojearas una revista cultural.",
  ],
  b: [
    "Inmersivo",
    "Recorré el escenario de cada evento sin perder de vista el próximo.",
  ],
  c: ["Directo", "Compará horarios y precios finales en una agenda compacta."],
};
export type Concept = keyof typeof concepts;
export const events = [
  {
    title: "Río Sonoro",
    category: "Música",
    day: "Vie 15",
    time: "21:00",
    venue: "Anfiteatro del Río",
    area: "Costanera",
    price: 24000,
    status: "Disponible",
    image: "1493225457124-a3eb161ffa5f",
    description:
      "Tres bandas, dos escenarios y un cierre bajo las estrellas. El indie cordobés se encuentra a orillas del Suquía.",
  },
  {
    title: "Órbita",
    category: "Danza",
    day: "Sáb 16",
    time: "20:30",
    venue: "Espacio Prisma",
    area: "Güemes",
    price: 16500,
    status: "Disponible",
    image: "1508700929628-666bc8bd84ea",
    description:
      "Una pieza de danza urbana entre proyecciones y percusión en vivo. Seis intérpretes transforman el espacio en un mapa de la ciudad.",
  },
  {
    title: "Pulso 10K",
    category: "Deporte",
    day: "Dom 17",
    time: "08:00",
    venue: "Parque del Sol",
    area: "Nueva Córdoba",
    price: 12500,
    status: "Disponible",
    image: "1476480862126-209bfaa8edc8",
    description:
      "Diez kilómetros en un circuito arbolado. La inscripción incluye dorsal, hidratación y medalla al cruzar la meta.",
  },
  {
    title: "Fuego lento",
    category: "Gastronomía",
    day: "Dom 17",
    time: "13:00",
    venue: "Patio del Monte",
    area: "Alta Córdoba",
    price: 32000,
    status: "Próxima venta",
    image: "1555939594-58d7cb561ad1",
    description:
      "Un almuerzo a cielo abierto con cocina a las brasas, menú de estación y sobremesa acústica.",
  },
  {
    title: "Cine de medianoche",
    category: "Cine",
    day: "Vie 22",
    time: "23:30",
    venue: "Sala Umbral",
    area: "Centro",
    price: 8500,
    status: "Agotado",
    image: "1489599849927-2ee91cede3ba",
    description:
      "Una selección de cortometrajes fantásticos filmados en las sierras. Charla con sus realizadores después de la función.",
  },
  {
    title: "Frecuencia",
    category: "Música",
    day: "Sáb 23",
    time: "23:00",
    venue: "Nave 12",
    area: "General Paz",
    price: 21000,
    status: "Disponible",
    image: "1514525253161-7a46d19cd819",
    description:
      "Una noche de electrónica y visuales en un antiguo galpón industrial. Cuatro sets encadenados hasta el amanecer. Exclusivo para mayores de 18 años.",
  },
];
export type Show = (typeof events)[number];
export const money = (value: number) => "$" + value.toLocaleString("es-AR");
export const date = (show: Show) => show.day + " ene · " + show.time + " h";
