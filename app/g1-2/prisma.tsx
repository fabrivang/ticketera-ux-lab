"use client";
import Link from "next/link";
import { useState, useRef } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Search,
  CircleUserRound,
  Expand,
  Menu,
  CalendarDays,
  Clock3,
  Ticket,
  Shapes,
  ArrowRight,
  X,
} from "lucide-react";
import { Art, Dialog } from "../(experience)/shared";
import { Purchase } from "../(experience)/purchase";
import { windows, stamp, type EventItem } from "../(experience)/program";
import { refine, initial, type Filters } from "../(experience)/filters";
import { money } from "../events";
import { usePurchase } from "../g1-1/motion";

const es = (text: string) => text;
type Open = (event: EventItem, button: HTMLButtonElement) => void;
function Scenes({ events, open }: { events: EventItem[]; open: Open }) {
  const [active, setActive] = useState(0);
  return (
    <section className="pr-scenes" aria-label="Destacados">
      {[events[0], events[3], events[8]].map((item, i) => {
        const selected = i === active;
        return (
          <article
            className="pr-scene"
            data-expanded={selected}
            key={item.title}
          >
            <Art item={item} eager />
            <button
              className="pr-switch"
              aria-label={
                (selected ? "Comprar entradas para " : "Ampliar ") + item.title
              }
              aria-expanded={selected}
              onClick={(e) =>
                selected ? open(item, e.currentTarget) : setActive(i)
              }
            >
              <span className="pr-kind">
                {item.sponsored ? "Promocionado" : item.category}
              </span>
              {!selected && (
                <>
                  <span className="pr-expand">
                    <Expand size={17} /> <span>Ampliar</span>
                  </span>
                  <strong>{item.title}</strong>
                </>
              )}
            </button>
            {selected && (
              <div className="pr-copy">
                <p>{item.producer} presenta</p>
                <h2>{item.title}</h2>
                <div className="pr-where">
                  <span>
                    <CalendarDays />
                    {stamp(item.dates[0], es)} · {item.time} h
                  </span>
                  <span>
                    <MapPin />
                    {item.venue} · {item.city}
                  </span>
                </div>
                <button
                  className="pr-buy"
                  onClick={(e) => open(item, e.currentTarget)}
                >
                  Comprar entradas <b>{money(item.price)}</b>
                  <ArrowUpRight size={18} />
                </button>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
function Select({
  label,
  options,
  value,
  onChange,
  icon: Icon,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  icon: typeof MapPin;
}) {
  return (
    <label className="gg-select" data-selected={!!value}>
      <Icon size={17} />
      <span>{value || label}</span>
      <ChevronDown size={15} />
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function Navigation({ close }: { close?: () => void }) {
  return (
    <nav aria-label="Principal">
      <a href="#destacados" onClick={close}>
        Destacados
      </a>
      <a href="#eventos" onClick={close}>
        Eventos
      </a>
      <Link href="/g1-2/organizadores" prefetch={false}>
        Para organizadores <ArrowUpRight size={15} />
      </Link>
    </nav>
  );
}

function Pass({ item, open }: { item: EventItem; open: Open }) {
  const [weekday, day, month] = stamp(item.dates[0], es)
    .replace(",", "")
    .split(" ");
  return (
    <button className="pr-pass" onClick={(e) => open(item, e.currentTarget)}>
      <span className="pr-date">
        <b>{day}</b>
        <span>
          {weekday} · {month}
        </span>
      </span>
      <Art item={item} />
      <span className="pr-details">
        <span className="pr-label">
          {item.category} <i /> {item.producer}
        </span>
        <strong>{item.title}</strong>
        <span>
          {item.time} h · {item.venue} · {item.city}
        </span>
        {(item.dates.length > 1 || item.sponsored) && (
          <small>{item.sponsored ? "Promocionado" : "2 funciones"}</small>
        )}
      </span>
      <span className="pr-end">
        <span>
          <b>{money(item.price)}</b>
          <span>{item.status}</span>
        </span>
        <span className="pr-action" data-sale={item.canBuy}>
          {item.canBuy ? "Entradas" : "Detalles"}
        </span>
      </span>
    </button>
  );
}

export default function Prisma({
  events,
  today,
}: {
  events: EventItem[];
  today: string;
}) {
  const [popup, setPopup] = useState<"Mi cuenta" | "Menú">();
  const [filters, setFilters] = useState(initial);
  const { order, open, close } = usePurchase();
  const search = useRef<HTMLInputElement>(null);
  const ranges = windows(today, es);
  const selectedDate = ranges.find(
    (p) => p.from === filters.from && p.to === filters.to,
  );
  const filtered = Object.values(filters).some(Boolean);
  const results = refine(events, filters)
    .map(({ allDates, dates, ...item }) => ({
      ...item,
      dates: [dates[0], ...allDates.filter((d) => d !== dates[0])],
    }))
    .sort((a, b) => (a.dates[0] + a.time).localeCompare(b.dates[0] + b.time));
  function update(change: Partial<Filters>) {
    setFilters((prev) => ({ ...prev, ...change }));
  }
  function clear() {
    setFilters(initial);
    search.current?.focus();
  }
  return (
    <main className="gg prisma prisma12" id="destacados">
      <header>
        <a className="gg-logo" href="#destacados">
          <span aria-hidden>
            <i />
            <i />
            <i />
          </span>
          Prisma
        </a>
        <Navigation />
        <div className="pr-user">
          <Select
            label="Argentina"
            icon={MapPin}
            options={[...new Set(events.map((item) => item.city))]}
            value={filters.city}
            onChange={(city) => {
              update({ city });
              document.getElementById("eventos")?.scrollIntoView();
            }}
          />
          <button aria-label="Mi cuenta" onClick={() => setPopup("Mi cuenta")}>
            <CircleUserRound size={21} />
            <span>Mi cuenta</span>
          </button>
          <button
            className="pr-menu"
            aria-label="Menú"
            onClick={() => setPopup("Menú")}
          >
            <Menu size={21} />
          </button>
        </div>
      </header>
      <Scenes events={events} open={open} />
      <section id="eventos" aria-label="Catálogo">
        <div className="pr-heading">
          <h1>Eventos</h1>
          <label className="gg-search">
            <Search size={19} />
            <input
              type="search"
              ref={search}
              aria-label="Buscar eventos, artistas, sedes y productoras"
              placeholder="Evento, artista, sede o productora"
              value={filters.query}
              onChange={(e) => update({ query: e.target.value })}
            />
          </label>
        </div>
        <div className="pr-filters">
          <Select
            icon={Shapes}
            label="Categoría"
            value={filters.category}
            options={events.map((item) => item.category)}
            onChange={(category) => update({ category })}
          />
          <Select
            icon={CalendarDays}
            label="Fecha"
            value={selectedDate?.label ?? ""}
            options={ranges.map((r) => r.label)}
            onChange={(label) => {
              const range = ranges.find((r) => r.label === label);
              update({ from: range?.from ?? "", to: range?.to ?? "" });
            }}
          />
          <Select
            icon={Clock3}
            label="Horario"
            value={filters.moment}
            options={["Mañana", "Tarde", "Noche"]}
            onChange={(moment) => update({ moment })}
          />
          <Select
            icon={Ticket}
            label="Disponibilidad"
            value={filters.status}
            options={[...new Set(events.map((item) => item.status))]}
            onChange={(status) => update({ status })}
          />
          {filters.city && (
            <button onClick={() => update({ city: "" })}>
              {filters.city} <X size={15} />
            </button>
          )}
          {filtered && (
            <button className="pr-clear" onClick={clear}>
              Limpiar
            </button>
          )}
          <span role="status">
            {results.length} {results.length === 1 ? "evento" : "eventos"} · ARS
            por persona
          </span>
        </div>
        <div className="pr-roll" key={JSON.stringify(filters)}>
          {results.map((item) => (
            <Pass key={item.title} item={item} open={open} />
          ))}
          {!results.length && (
            <p className="gg-empty">
              Sin coincidencias. Probá con otra fecha o{" "}
              <button onClick={clear}>limpiá los filtros</button>.
            </p>
          )}
        </div>
      </section>
      <div className="gg-bottom">
        <Link prefetch={false} href="/g1-2/organizadores">
          Para organizadores <ArrowRight size={16} />
        </Link>
        <span>Ticketera UX Lab · G1.2 · Compra simulada</span>
      </div>
      {order && <Purchase item={order} t={es} close={close} />}
      {popup && (
        <Dialog t={es} close={() => setPopup(undefined)}>
          <div className="pr-popup">
            <h2 id="dialog-heading">{popup}</h2>
            {popup === "Menú" ? (
              <Navigation close={() => setPopup(undefined)} />
            ) : (
              <>
                <p>
                  Estás explorando como invitado. Las compras del laboratorio
                  son simuladas y no se guardan.
                </p>
                <button className="primary" onClick={() => setPopup(undefined)}>
                  Seguir explorando
                </button>
              </>
            )}
          </div>
        </Dialog>
      )}
    </main>
  );
}
