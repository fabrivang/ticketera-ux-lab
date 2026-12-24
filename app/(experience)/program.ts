import { events, money } from "../events";
export type Translate = (es: string, en: string) => string;
export type Mode = "e1" | "e2" | "e3";
export const argentinaToday = () =>
  new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Argentina/Cordoba",
  }).format(new Date());
export function plus(day: string, n: number) {
  const date = new Date(day);
  date.setUTCDate(date.getUTCDate() + n);
  return date.toISOString().slice(0, 10);
}
export function stamp(day: string, t: Translate) {
  return new Date(day)
    .toLocaleDateString(t("es-AR", "en-US"), {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    })
    .replaceAll(".", "");
}
export const ars = (price: number) => "ARS " + money(price);
export function windows(today: string, t: Translate) {
  const friday = (5 - new Date(today).getUTCDay() + 7) % 7;
  const weekend = plus(today, friday > 4 ? friday - 7 : friday);
  return [
    { label: t("Hoy", "Today"), from: today, to: today },
    {
      label: t("Este finde", "This weekend"),
      from: weekend,
      to: plus(weekend, 2),
    },
    {
      label: t("Próximos 7 días", "Next 7 days"),
      from: today,
      to: plus(today, 6),
    },
    {
      label: t("Próximos 30 días", "Next 30 days"),
      from: today,
      to: plus(today, 29),
    },
  ];
}
export function program(today: string, t: Translate) {
  const available = "Disponible";
  const defaults = {
    status: available,
    city: "Córdoba",
    condition: t("Todo público", "All ages"),
    extra: 0,
    sponsored: false,
  };
  const shows = [
    {
      ...defaults,
      ...events[0],
      status: available,
      offset: 2,
      artist: "Luz del Sur",
      producer: "Orilla Producciones",
      category: "Música",
      sponsored: true,
    },
    {
      ...defaults,
      ...events[5],
      status: available,
      image: "frecuencia",
      offset: 0,
      producer: "Nudo",
      artist: "Kora + Nilo + Uma",
      category: "Fiesta",
      condition: t("Mayores de 18 años", "Ages 18+"),
    },
    {
      ...defaults,
      title: "Todo lo que nunca nos dijimos en invierno",
      image: "1547153760-18fc86324498",
      offset: 1,
      extra: 4,
      venue: "Teatro del Aire",
      area: "Centro",
      producer: "Compañía Sur",
      artist: "Inés Lagos",
      price: 18500,
      category: "Teatro",
      time: "20:30",
    },
    {
      ...defaults,
      ...events[2],
      status: available,
      offset: 6,
      producer: "Kilómetro Uno",
      artist: "Club Sur",
      category: "Deporte",
      city: "Rosario",
    },
    {
      ...defaults,
      title: "Tinta y papel",
      image: "",
      offset: 0,
      producer: "Taller Margen",
      artist: "Paz Lino",
      venue: "Casa Pliego",
      area: "Güemes",
      price: 9000,
      time: "17:00",
      category: "Taller",
      condition: t("Materiales incluidos", "Materials included"),
    },
    {
      ...defaults,
      ...events[3],
      offset: 12,
      producer: "Mesa Abierta",
      artist: "Simón Cruz",
      category: "Gastronomía",
      status: "Próxima venta",
    },
    {
      ...defaults,
      ...events[4],
      offset: 8,
      producer: "Plano Secuencia",
      artist: "Muestra Sur",
      category: "Cine",
      status: "Agotado",
    },
    {
      ...defaults,
      title: "Foro Diseño Federal",
      image: "1516280440614-37939bbacd81",
      offset: 22,
      venue: "Auditorio Norte",
      area: "Palermo",
      city: "Buenos Aires",
      producer: "Oficio Estudio",
      artist: "Emma Lago",
      time: "10:00",
      price: 28000,
      category: "Conferencia",
      status: "Privado",
      condition: t("Solo con invitación", "Invitation only"),
    },
    {
      ...defaults,
      title: "Festival Horizonte",
      image: "1470229722913-7c0e2dbbafd3",
      offset: 37,
      venue: "Predio Abierto",
      area: "Centro",
      city: "Rosario",
      producer: "Orilla Producciones",
      artist: "Isla Clara",
      time: "18:00",
      price: 36000,
      category: "Festival",
    },
  ];
  return shows.map((show) => ({
    ...show,
    categoryKey: show.category,
    statusKey: show.status,
    category: filterLabel(show.category, t),
    status: filterLabel(show.status, t),
    canBuy: show.status === available,
    dates: [show.offset, ...(show.extra ? [show.extra] : [])].map((n) =>
      plus(today, n),
    ),
  }));
}
export type EventItem = ReturnType<typeof program>[number];

const englishLabels: Record<string, string> = {
  Disponible: "Available",
  Música: "Music",
  Fiesta: "Party",
  Teatro: "Theatre",
  Deporte: "Sports",
  Taller: "Workshop",
  Gastronomía: "Food",
  "Próxima venta": "Coming soon",
  Cine: "Cinema",
  Agotado: "Sold out",
  Conferencia: "Conference",
  Privado: "Private",
  Festival: "Festival",
  Mañana: "Morning",
  Tarde: "Afternoon",
  Noche: "Night",
};
export function filterLabel(key: string, t: Translate) {
  return t(key, englishLabels[key] ?? key);
}
