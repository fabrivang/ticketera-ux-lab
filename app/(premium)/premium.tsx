"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Clock3,
  LayoutGrid,
  MapPin,
  Search,
  Shapes,
  Ticket,
  Sun,
  Sunrise,
  Moon,
  Sunset,
} from "lucide-react";
import { flushSync } from "react-dom";
import { Photo } from "../art";
import LabBrand from "../lab-brand";
import { date, events, money, type Show } from "../events";
import Order from "../order";
import "./premium.css";

const days = [...new Set(events.map((show) => show.day))];
const categories = [...new Set(events.map((show) => show.category))];
const states = [...new Set(events.map((show) => show.status))];
const moments = [
  { name: "Todo el día", Icon: Sun },
  { name: "Mañana", Icon: Sunrise },
  { name: "Tarde", Icon: Sunset },
  { name: "Noche", Icon: Moon },
];
function period(time: string) {
  const hour = Number(time.slice(0, 2));
  if (hour < 6 || hour >= 19) return "Noche";
  return hour < 12 ? "Mañana" : "Tarde";
}
function normalized(text: string) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}

function Filter({
  name,
  choices,
  value,
  change,
  Icon,
}: {
  name: string;
  choices: string[];
  value: string;
  change: (s: string) => void;
  Icon: typeof Ticket;
}) {
  return (
    <label className="filterControl">
      <Icon size={16} aria-hidden />
      <select
        aria-label={name}
        value={value}
        onChange={(e) => change(e.target.value)}
      >
        <option value="">{name}</option>
        {choices.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
      <ChevronDown size={15} aria-hidden />
    </label>
  );
}
function Availability({ show }: { show: Show }) {
  return (
    <span
      className={
        "state " +
        (show.status === "Disponible"
          ? "available"
          : show.status === "Agotado"
            ? "sold"
            : "soon")
      }
    >
      {show.status}
    </span>
  );
}
function Highlights({ open }: { open: (show: Show) => void }) {
  return (
    <section className="highlights" aria-label="Destacados">
      {[events[0], events[1]].map((show) => (
        <button key={show.title} onClick={() => open(show)}>
          <span className="highlightArt">
            <Photo show={show} sizes="(max-width:680px) 48vw, 320px" eager />
          </span>
          <span className="highlightText">
            <span className="highlightDate">{date(show)}</span>
            <strong>{show.title}</strong>
            <span>
              Desde {money(show.price)} <ArrowUpRight size={17} />
            </span>
            <Availability show={show} />
          </span>
        </button>
      ))}
    </section>
  );
}

export default function Premium({ mode }: { mode: "d1" | "d2" }) {
  const immersive = mode === "d2";
  const [query, setQuery] = useState("");
  const [day, setDay] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [moment, setMoment] = useState(moments[0].name);
  const [selected, setSelected] = useState<Show | null>(null);
  const results = useRef<HTMLDivElement>(null);
  const matches = events.filter(
    (show) =>
      (!day || show.day === day) &&
      (!category || category === show.category) &&
      (!status || status === show.status) &&
      normalized(
        [show.title, show.venue, show.area, show.category].join(" "),
      ).includes(normalized(query)),
  );
  const filtered =
    moment === moments[0].name
      ? matches
      : matches.filter((show) => period(show.time) === moment);
  const filtering = Boolean(
    query || day || status || category || moment !== moments[0].name,
  );
  function reset() {
    results.current?.focus();
    setQuery("");
    setDay("");
    setCategory("");
    setStatus("");
    setMoment(moments[0].name);
  }
  function open(show: Show, button: HTMLButtonElement) {
    const artwork = button.querySelector<HTMLElement>(".eventArt");
    if (
      !immersive ||
      !artwork ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setSelected(show);
      return;
    }
    artwork.style.viewTransitionName = "poster";
    document.startViewTransition(() => {
      artwork.style.viewTransitionName = "";
      flushSync(() => setSelected(show));
    });
  }
  return (
    <main className={"premium " + mode}>
      <header className="premiumNav">
        <LabBrand />
        <label className="finder">
          <Search size={19} aria-hidden />
          <input
            type="search"
            placeholder="Buscá por evento, sala o barrio"
            aria-label="Buscar evento"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <Link className="compare" href="/">
          <LayoutGrid size={16} />
          Comparar
        </Link>
      </header>
      <div className="premiumBody">
        <div className="premiumTitle">
          <h1>
            {immersive ? "Explorá" : "Agenda en"} <span>Córdoba</span>
          </h1>
          <span>
            <CalendarDays size={17} />
            Enero 2027
          </span>
        </div>
        {!immersive && !filtering && <Highlights open={setSelected} />}
        <div className="filterBar">
          {immersive ? (
            <div className="moments" role="group" aria-label="Momento del día">
              {moments.map(({ name, Icon }, index) => (
                <button
                  key={name}
                  aria-pressed={name === moment}
                  onClick={() => setMoment(name)}
                >
                  <Icon size={20} />
                  {name}
                  <span>
                    {index === 0
                      ? matches.length
                      : matches.filter((show) => period(show.time) === name)
                          .length}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <h2>Todos los eventos</h2>
          )}
          <div className="premiumFilters">
            <Filter
              Icon={CalendarDays}
              name="Fecha"
              value={day}
              choices={days}
              change={setDay}
            />
            <Filter
              Icon={Shapes}
              name="Categoría"
              value={category}
              choices={categories}
              change={setCategory}
            />
            <Filter
              Icon={Ticket}
              name="Estado"
              value={status}
              choices={states}
              change={setStatus}
            />
          </div>
        </div>
        <div className="resultCount">
          <span role="status">
            {filtered.length} {filtered.length === 1 ? "evento" : "eventos"} ·
            Precios finales en ARS
          </span>
          {filtering && <button onClick={reset}>Limpiar filtros</button>}
        </div>
        <div
          className="list"
          ref={results}
          tabIndex={-1}
          role="group"
          aria-label="Eventos"
        >
          {filtered.map((show) => (
            <button
              className="card"
              key={show.title}
              onClick={(e) => open(show, e.currentTarget)}
            >
              <span className="eventDay">
                {show.day.split(" ")[0]}
                <b>{show.day.split(" ")[1]}</b>
              </span>
              <span className="eventArt">
                <Photo
                  show={show}
                  sizes={
                    immersive
                      ? "(max-width: 680px) 94vw, (max-width: 960px) 46vw, 380px"
                      : "110px"
                  }
                />
              </span>
              <span className="eventInfo">
                <span className="eventTime">
                  <Clock3 size={14} />
                  {show.time} h · {show.category}
                </span>
                <strong>{show.title}</strong>
                <span className="eventVenue">
                  <MapPin size={14} />
                  {show.venue}
                </span>
              </span>
              <span className="eventCost">
                <Availability show={show} />
                <span>
                  Desde <b>{money(show.price)}</b>
                </span>
              </span>
              <span className="enter">
                {immersive ? (
                  <ArrowUpRight size={20} />
                ) : (
                  <ChevronRight size={18} />
                )}
              </span>
            </button>
          ))}
        </div>
        {!filtered.length && (
          <div className="empty">
            <p>No encontramos eventos con esos filtros.</p>
            <button className="action" onClick={reset}>
              Ver toda la agenda
            </button>
          </div>
        )}
        <footer>Eventos ficticios · Compra simulada</footer>
      </div>
      {selected && <Order show={selected} close={() => setSelected(null)} />}
    </main>
  );
}
