"use client";
import { flushSync } from "react-dom";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  Search,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  LayoutGrid,
  ChevronRight,
} from "lucide-react";
import { date, events, money, type Show, type Concept } from "./events";
import { Photo, Brand, City } from "./art";
import Order from "./order";

const normalize = (text: string) =>
  text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();

function Status({ show }: { show: Show }) {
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

function Stage({
  mode,
  open,
}: {
  mode: Concept;
  open: (s: Show, source: HTMLElement) => void;
}) {
  const [index, setIndex] = useState(mode === "b" ? 1 : 0);
  const show = events[index];
  function move(step: number) {
    setIndex((index + step + events.length) % events.length);
  }
  return (
    <section aria-label="Destacados" className="stage">
      <div className="backdrop" key={show.image}>
        <Photo show={show} eager sizes="100vw" />
      </div>
      <div className="story" aria-live="polite">
        <span className="kicker">
          {mode === "a"
            ? "Selección de la semana"
            : show.category + " / Córdoba"}
        </span>
        <h1 className={show.title.length > 12 ? "longTitle" : undefined}>
          {mode === "a" && index === 0 ? (
            <>
              Río <em>Sonoro</em>
            </>
          ) : (
            show.title
          )}
        </h1>
        {mode === "a" && <p className="blurb">{show.description}</p>}
        <p>
          {date(show)} · {show.venue}
        </p>
        <button className="action" onClick={(e) => open(show, e.currentTarget)}>
          {show.status === "Disponible"
            ? "Desde " + money(show.price)
            : show.status}
          <ArrowUpRight size={21} />
        </button>
      </div>
      {mode === "b" && (
        <div className="controls flex items-center gap-2">
          <span className="mr-3">
            0{index + 1} / 0{events.length}
          </span>
          <button
            className="circle"
            aria-label="Anterior"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={20} />
          </button>
          <button
            className="circle"
            aria-label="Siguiente"
            onClick={() => move(1)}
          >
            <ArrowRight size={20} />
          </button>
        </div>
      )}
      {mode === "b" && (
        <div className="reel">
          {events.map((event, i) => (
            <button
              key={event.title}
              aria-label={"Destacar " + event.title}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <Photo show={event} sizes="85px" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default function Catalog({ mode }: { mode: Concept }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [day, setDay] = useState("");
  const [selected, setSelected] = useState<Show | null>(null);
  function openEvent(show: Show, source: HTMLElement) {
    const image =
      source.querySelector<HTMLElement>(".thumb") ??
      source.closest(".stage")?.querySelector<HTMLElement>(".backdrop");
    if (
      mode !== "b" ||
      !image ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setSelected(show);
      return;
    }
    image.style.viewTransitionName = "artwork";
    document.startViewTransition(() => {
      image.style.viewTransitionName = "";
      flushSync(() => setSelected(show));
    });
  }
  const filtered = events.filter(
    (s) =>
      (!day || s.day === day) &&
      (!category || category === s.category) &&
      (!status || s.status === status) &&
      normalize(
        [s.title, s.category, s.venue, s.area, s.day].join(" "),
      ).includes(normalize(query)),
  );
  function reset() {
    results.current?.focus();
    setQuery("");
    setStatus("");
    setCategory("");
    setDay("");
  }
  const results = useRef<HTMLDivElement>(null);
  const compact = mode === "c";
  const filters = (
    <div className="filters">
      <label className="search">
        <Search size={19} />
        <input
          type="search"
          aria-label="Buscar evento"
          placeholder="Evento, sala o barrio"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <select
        aria-label="Categoría"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Categorías</option>
        {[...new Set(events.map((s) => s.category))].map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <select
        aria-label="Estado"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Estado</option>
        <option>Disponible</option>
        <option>Próxima venta</option>
        <option>Agotado</option>
      </select>
    </div>
  );
  return (
    <main className={"catalog " + mode}>
      <div className="wrap">
        <header>
          <Brand />
          <City />
          <a href="#agenda" className="ml-auto">
            Agenda
          </a>
          <Link className="compare" href="/">
            <LayoutGrid size={16} /> Comparar
          </Link>
        </header>
        {!compact && <Stage mode={mode} open={openEvent} />}
        <section id="agenda">
          <div className="toolbar">
            <div>
              {compact && <p className="month">Córdoba · Enero 2027</p>}
              {compact ? (
                <h1>¿Qué plan tenés?</h1>
              ) : (
                <h2>{mode === "a" ? "En agenda" : "Explorar"}</h2>
              )}
            </div>
            {filters}
          </div>
          {compact && (
            <div className="dates">
              {["", ...new Set(events.map((s) => s.day))].map((d) => (
                <button
                  key={d}
                  aria-pressed={day === d}
                  onClick={() => setDay(d)}
                >
                  {d || "Todas"}
                </button>
              ))}
            </div>
          )}
          <div className="meta flex justify-between items-center">
            <span role="status">
              {filtered.length} {filtered.length === 1 ? "evento" : "eventos"} ·
              Precios finales en ARS
            </span>
            {query || category || status || day ? (
              <button onClick={reset}>Limpiar filtros</button>
            ) : (
              !compact && <span>Enero 2027</span>
            )}
          </div>
          <div
            className="list"
            role="group"
            aria-label="Eventos"
            tabIndex={-1}
            ref={results}
          >
            {filtered.map((show) => (
              <button
                key={show.title}
                className="card"
                onClick={(e) => openEvent(show, e.currentTarget)}
              >
                {compact && (
                  <span className="day">
                    {show.day.split(" ")[0]}
                    <b>{show.day.split(" ")[1]}</b>
                  </span>
                )}
                <span className="thumb">
                  <Photo show={show} sizes={compact ? "95px" : undefined} />
                  {!compact && <Status show={show} />}
                </span>
                <span className="info">
                  <span className="when">
                    {compact ? (
                      <>
                        <span className="shortDate">{show.day} ene · </span>
                        {show.time} h
                      </>
                    ) : (
                      date(show)
                    )}
                  </span>
                  <strong>{show.title}</strong>
                  <span className="place">{show.venue}</span>
                </span>
                <span className="price">
                  {compact && <Status show={show} />}
                  <span>
                    Desde <b>{money(show.price)}</b>
                  </span>
                </span>
                {compact ? <ChevronRight /> : <ArrowUpRight />}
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
        </section>
        <footer>Agenda ficticia · Compra simulada</footer>
      </div>
      {selected && <Order show={selected} close={() => setSelected(null)} />}
    </main>
  );
}
