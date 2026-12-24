"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  Search,
  MapPin,
  ChevronDown,
  Sparkle,
  CalendarDays,
} from "lucide-react";
import { Art } from "../(experience)/shared";
import { Purchase } from "../(experience)/purchase";
import { windows, stamp, type EventItem } from "../(experience)/program";
import { money } from "../events";

const spanish = (es: string) => es;
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
type Open = (item: EventItem) => void;
function when(item: EventItem) {
  return (
    stamp(item.dates[0], spanish) +
    " · " +
    item.time +
    " h" +
    (item.dates.length > 1 ? " · +1 función" : "")
  );
}

function Tickets({ item, open }: { item: EventItem; open: Open }) {
  return (
    <button className="gg-buy" onClick={() => open(item)}>
      {item.canBuy ? "Comprar entradas" : item.status}{" "}
      <strong>{money(item.price)}</strong>
      <ArrowUpRight size={19} />
    </button>
  );
}

function Scenes({ events, open }: { events: EventItem[]; open: Open }) {
  const [index, setIndex] = useState(0);
  return (
    <section aria-label="Destacados" className="gg-scenes">
      {[events[0], events[3], events[8]].map((item, i) => {
        const active = i === index;
        return (
          <div key={item.title} className="gg-scene" data-active={active}>
            <Art item={item} eager />
            <button
              className="gg-switch"
              aria-expanded={active}
              aria-label={
                (active ? "Ver entradas de " : "Destacar ") + item.title
              }
              onClick={() => (active ? open(item) : setIndex(i))}
            >
              <span className="gg-tag">
                {item.sponsored ? "Promocionado" : item.category}
              </span>
              {!active && (
                <>
                  <Plus />
                  <b>{item.title}</b>
                </>
              )}
            </button>
            {active && (
              <div className="gg-caption">
                <p>{item.producer} presenta</p>
                <h2>{item.title}</h2>
                <p>
                  {when(item)} <span> / </span> {item.venue} · {item.city}
                </p>
                <Tickets item={item} open={open} />
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}

function Orbit({ item, open }: { item: EventItem; open: Open }) {
  return (
    <section className="gg-orbit" aria-label="Evento destacado">
      <div className="gg-cosmos">
        <div className="gg-ring">
          <i />
          <i />
        </div>
        <div className="gg-disc" key={item.title}>
          <Art item={item} eager />
        </div>
        <Sparkle fill="currentColor" aria-hidden />
      </div>
      <div className="gg-orbit-info">
        <p>
          {item.sponsored ? "Promocionado" : "Destacado"} · {item.producer}
        </p>
        <h2>{item.title}</h2>
        <p>
          <CalendarDays size={16} />
          {when(item)}
        </p>
        <p>
          {item.venue} · {item.city}
        </p>
        <Tickets item={item} open={open} />
      </div>
    </section>
  );
}

function Filter({
  label,
  options,
  value,
  change,
}: {
  label: string;
  options: string[];
  value: string;
  change: (v: string) => void;
}) {
  return (
    <label className="gg-select">
      {value || label}
      <ChevronDown size={15} />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => change(e.target.value)}
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export default function Experience({
  variant,
  events,
  today,
}: {
  variant: "g1" | "g2";
  events: EventItem[];
  today: string;
}) {
  const prism = variant === "g1";
  const [preview, setPreview] = useState(events[2]);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [available, setAvailable] = useState(false);
  const [order, setOrder] = useState<EventItem>();
  const search = useRef<HTMLInputElement>(null);
  const periods = windows(today, spanish);
  const range = periods.find((p) => p.label === date);
  const term = normalize(query.trim());
  const scheduled = range
    ? events.flatMap((event) => {
        const match = event.dates.find(
          (day) => day >= range.from && day <= range.to,
        );
        if (!match) return [];
        if (match === event.dates[0]) return [event];
        // The catalog and purchase both use the first performance as the default.
        return [
          {
            ...event,
            dates: [match, ...event.dates.filter((day) => day !== match)],
          },
        ];
      })
    : events;
  const filtered = scheduled.filter(
    (e) =>
      (!available || e.canBuy) &&
      (!city || city === e.city) &&
      (!category || category === e.category) &&
      normalize(
        [e.title, e.venue, e.city, e.artist, e.producer, e.category].join(" "),
      ).includes(term),
  );
  const featured =
    filtered.find((event) => event.title === preview.title) ?? filtered[0];
  const filtering = !!(term || city || category || date || available);
  function clear() {
    setQuery("");
    setCity("");
    setCategory("");
    setDate("");
    setAvailable(false);
    search.current?.focus();
  }

  const tools = (
    <div className="gg-tools">
      <Filter
        label="Categoría"
        options={[...new Set(events.map((e) => e.category))]}
        value={category}
        change={setCategory}
      />
      <Filter
        label="Fecha"
        options={periods.map((p) => p.label)}
        value={date}
        change={setDate}
      />
      <label className="gg-stock">
        <input
          type="checkbox"
          checked={available}
          onChange={(e) => setAvailable(e.target.checked)}
        />{" "}
        Disponibles
      </label>
      {filtering && <button onClick={clear}>Limpiar</button>}
    </div>
  );
  const catalog = (
    <section className="gg-catalog" aria-label="Catálogo">
      <div className="gg-head">
        <h1>
          {filtering ? "Resultados" : prism ? "Todos los eventos" : "Eventos"}{" "}
          <sup role="status">{filtered.length}</sup>
        </h1>
        {tools}
      </div>
      {!filtered.length && (
        <p className="gg-empty">
          Sin resultados. Probá otra búsqueda o limpiá los filtros.
        </p>
      )}
      <div className="gg-list">
        {filtered.map((item) => (
          <button
            key={item.title}
            className="gg-entry"
            data-preview={!prism && item === featured}
            onPointerEnter={(e) => {
              if (!prism && e.pointerType === "mouse") setPreview(item);
            }}
            onFocus={() => {
              if (!prism) setPreview(item);
            }}
            onClick={() => setOrder(item)}
          >
            <Art item={item} />
            <span className="gg-info">
              <small>{when(item)}</small>
              <strong>{item.title}</strong>
              <span>
                {item.venue} · {item.city}
              </span>
              <span>{item.producer}</span>
            </span>
            <span className="gg-cost">
              <b>{money(item.price)}</b>
              <small>{item.canBuy ? "Entradas" : item.status}</small>
            </span>
            <ArrowUpRight size={19} />
          </button>
        ))}
      </div>
    </section>
  );
  return (
    <main className={"gg " + variant}>
      <header>
        <a href={"/" + variant} className="gg-logo">
          <span aria-hidden>
            {prism ? (
              <>
                <i />
                <i />
                <i />
              </>
            ) : (
              <Sparkle fill="currentColor" />
            )}
          </span>
          {prism ? "Prisma" : "Órbita"}
        </a>
        <label className="gg-search">
          <Search size={19} />
          <input
            ref={search}
            type="search"
            aria-label="Buscar"
            placeholder="Buscar eventos, artistas o lugares"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="gg-location">
          <MapPin size={18} />
          <Filter
            label="Argentina"
            options={[...new Set(events.map((e) => e.city))]}
            value={city}
            change={setCity}
          />
        </div>
      </header>
      <div className="gg-body" data-filtering={filtering}>
        {prism && !filtering && <Scenes events={events} open={setOrder} />}
        {!prism && featured && <Orbit item={featured} open={setOrder} />}
        {catalog}
      </div>
      <div className="gg-bottom">
        <Link href={prism ? "/g2" : "/g1"} prefetch={false}>
          Ver {prism ? "G2 · Órbita" : "G1 · Prisma"} <ArrowRight size={16} />
        </Link>
        <span>Precios finales por persona en ARS · Compra simulada</span>
        <Link href="/" prefetch={false}>
          Ticketera UX Lab
        </Link>
      </div>
      {order && (
        <Purchase item={order} close={() => setOrder(undefined)} t={spanish} />
      )}
    </main>
  );
}
