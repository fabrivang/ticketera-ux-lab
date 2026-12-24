"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useLayoutEffect, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Columns2,
  MapPin,
  Minus,
  Plus,
  Search,
  Shuffle,
  Ticket,
  Users,
  X,
  SlidersHorizontal,
  AudioLines,
} from "lucide-react";
import { stamp, type EventItem } from "../(experience)/program";
import { money } from "../events";

const dateLabel = (day: string) => stamp(day, (es) => es);
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

function Group({
  size,
  setSize,
}: {
  size: number;
  setSize: (value: number) => void;
}) {
  return (
    <span className="pf-count">
      <button
        aria-label="Restar persona"
        disabled={size <= 1}
        onClick={() => setSize(size - 1)}
      >
        <Minus size={17} />
      </button>
      <b>{size}</b>
      <button
        aria-label="Sumar persona"
        disabled={size >= 6}
        onClick={() => setSize(size + 1)}
      >
        <Plus size={17} />
      </button>
    </span>
  );
}

function Art({ event, eager = false }: { event: EventItem; eager?: boolean }) {
  return (
    <span aria-hidden className="pf-art" data-kind={event.category}>
      {event.image ? (
        <Image
          alt=""
          src={"/" + event.image + ".jpg"}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 600px) 96vw, (max-width: 950px) 50vw, 540px"
        />
      ) : (
        <span className="pf-print">
          <span>Tinta</span>
          <i>&amp; papel</i>
          <span className="pf-flower">
            {Array.from({ length: 12 }, (_, index) => (
              <span key={index} style={{ rotate: index * 30 + "deg" }} />
            ))}
          </span>
        </span>
      )}
      {event.sponsored && (
        <>
          <span className="pf-promo">Promocionado</span>
          <span className="pf-rio">
            Río
            <br />
            <i>Sonoro</i>
          </span>
          <span className="pf-seal">
            <AudioLines size={36} />
          </span>
        </>
      )}
    </span>
  );
}

function Sheet({
  title,
  close,
  children,
  wide = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => {
      dialog.close();
      if (document.activeElement === document.body) {
        document
          .querySelector<HTMLButtonElement>(".pliego header button")
          ?.focus();
      }
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      className={wide ? "pf-wide" : ""}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="pf-sheet">
        <div className="pf-top">
          <b>{title}</b>
          <button className="pf-icon" aria-label="Cerrar" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

function Margin({ total, limit }: { total: number; limit: number }) {
  if (!limit) return null;
  const left = limit - total;
  return (
    <span className="pf-margin" data-over={left < 0}>
      {left === 0
        ? "Justo en el tope"
        : left > 0
          ? "Sobran " + money(left)
          : "Excede por " + money(-left)}
    </span>
  );
}

function Order({
  event,
  size,
  limit,
  close,
}: {
  event: EventItem;
  size: number;
  limit: number;
  close: () => void;
}) {
  const [day, setDay] = useState(event.dates[0]);
  const [qty, setQty] = useState(size);
  const [step, setStep] = useState<"ticket" | "review" | "done">("ticket");
  const heading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    heading.current?.focus();
  }, [step]);
  const editing = step === "ticket";
  const complete = step === "done";
  const title = complete
    ? "Simulación completa"
    : editing
      ? "Detalle del evento"
      : "Resumen de compra";
  return (
    <Sheet title={title} close={close}>
      <div className="pf-content">
        <h2 ref={heading} tabIndex={-1}>
          {event.title}
        </h2>
        <div className="pf-about">
          <Art event={event} eager />
          <div>
            <strong>{event.artist}</strong>
            <p>
              {event.venue} · {event.city}
            </p>
            <p>{event.producer}</p>
            <p>{event.condition}</p>
          </div>
        </div>
        {complete ? (
          <p role="status" className="pf-success">
            <Check /> Compra simulada. No se realizó ningún cobro ni reserva.
          </p>
        ) : (
          <p>
            {event.category} · {event.status}
          </p>
        )}
        {editing && event.dates.length > 1 ? (
          <fieldset>
            <legend>Elegí una función</legend>
            {event.dates.map((d) => (
              <button
                key={d}
                aria-pressed={day === d}
                onClick={() => setDay(d)}
              >
                {dateLabel(d)} · {event.time}
              </button>
            ))}
          </fieldset>
        ) : (
          <strong>
            {dateLabel(day)} · {event.time} h
          </strong>
        )}
        {event.canBuy && (
          <div className="pf-line">
            <div>
              General · {money(event.price)}
              <small>Final por persona</small>
            </div>
            {editing ? <Group size={qty} setSize={setQty} /> : <b>× {qty}</b>}
          </div>
        )}
        {step === "review" && (
          <button className="pf-edit" onClick={() => setStep("ticket")}>
            <ArrowLeft size={16} />
            Editar entradas
          </button>
        )}
      </div>
      <div className="pf-checkout">
        <div role="status">
          {event.canBuy ? "Total" : "Precio por persona"}
          <strong>ARS {money(event.price * (event.canBuy ? qty : 1))}</strong>
          {event.canBuy && <Margin total={event.price * qty} limit={limit} />}
        </div>
        {!event.canBuy || complete ? (
          <button className="pf-dark" onClick={close}>
            Volver
          </button>
        ) : (
          <button
            className="pf-dark"
            onClick={() => setStep(editing ? "review" : "done")}
          >
            {editing ? "Ver resumen" : "Simular compra"}
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </Sheet>
  );
}

export default function Board({ events }: { events: EventItem[] }) {
  const [size, setSize] = useState(2);
  const [limit, setLimit] = useState(0);
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [available, setAvailable] = useState(false);
  const [options, setOptions] = useState<EventItem[]>([]);
  const [comparing, setComparing] = useState(false);
  const [chosen, setChosen] = useState<EventItem>();
  const [order, setOrder] = useState(() => {
    const indices = events.map((_, index) => index);
    const workshop = events.findIndex((event) => event.category === "Taller");
    if (workshop > 2) indices.splice(2, 0, ...indices.splice(workshop, 1));
    return indices;
  });
  const search = useRef<HTMLInputElement>(null);
  const filtered = order
    .map((i) => events[i])
    .filter(
      (e) =>
        (!city || e.city === city) &&
        (!available || e.canBuy) &&
        (!limit || e.price * size <= limit) &&
        normalize(
          [e.title, e.venue, e.city, e.artist, e.producer, e.category].join(
            " ",
          ),
        ).includes(normalize(query.trim())),
    );
  function pick(event: EventItem) {
    if (options.includes(event)) setOptions(options.filter((e) => e !== event));
    else if (options.length < 2) setOptions([...options, event]);
    else setComparing(true);
  }
  function shuffle() {
    const next = [...order];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    if (filtered.length > 1) {
      const shown = next.filter((i) => filtered.includes(events[i]));
      if (events[shown[0]] === filtered[0]) {
        const a = next.indexOf(shown[0]),
          b = next.indexOf(shown[1]);
        [next[a], next[b]] = [next[b], next[a]];
      }
    }
    setOrder(next);
  }
  function open(event: EventItem) {
    setChosen(event);
  }
  function close() {
    setChosen(undefined);
  }
  const pair = options.length === 2;
  const difference = pair
    ? Math.abs(options[0].price - options[1].price) * size
    : 0;
  return (
    <main className="pliego">
      <div className="pf-shell">
        <header>
          <Link
            href="/"
            prefetch={false}
            className="pf-logo"
            aria-label="Pliego · Volver al laboratorio"
          >
            <span />
            Pliego
          </Link>
          <label className="pf-search">
            <Search size={20} />
            <input
              ref={search}
              type="search"
              aria-label="Buscar eventos"
              placeholder="Buscar"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <label className="pf-select">
            <MapPin size={18} />
            <span>{city || "Argentina"}</span>
            <ChevronDown size={15} />
            <select
              aria-label="Ciudad"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="">Argentina</option>
              {Array.from(new Set(events.map((e) => e.city))).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <button className="pf-dark" onClick={() => setComparing(true)}>
            <Columns2 size={17} />
            Comparar <span>{options.length}</span>
          </button>
        </header>
        <section className="pf-intro">
          <h1>
            ¿Qué <em>hacemos?</em>
          </h1>
          <div className="pf-controls">
            <div>
              <Users size={19} />
              Somos <Group size={size} setSize={setSize} />
            </div>
            <label className="pf-select">
              <SlidersHorizontal size={18} />
              <span>{limit ? "Hasta " + money(limit) : "Presupuesto"}</span>
              <ChevronDown size={17} />
              <select
                aria-label="Presupuesto total del grupo"
                value={limit}
                onChange={(e) => setLimit(Number(e.target.value))}
              >
                <option value="0">Sin límite</option>
                {[
                  20000, 30000, 40000, 50000, 60000, 80000, 100000, 150000,
                  200000,
                ].map((value) => (
                  <option key={value} value={value}>
                    Hasta {money(value)} en total
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>
        <div className="pf-tools">
          <div role="status">
            <b>
              {filtered.length} {filtered.length === 1 ? "evento" : "eventos"}
            </b>{" "}
            · Total en ARS para {size} {size === 1 ? "persona" : "personas"}
          </div>
          <label>
            <input
              type="checkbox"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
            />
            Solo disponibles
          </label>
          <button onClick={shuffle} disabled={filtered.length < 2}>
            <Shuffle size={17} />
            Mezclar
          </button>
        </div>
        <section aria-label="Eventos" className="pf-wall" key={order.join("-")}>
          {filtered.map((event, i) => {
            const saved = options.includes(event);
            const full = pair && !saved;
            return (
              <article
                key={event.title}
                data-feature={i === 0 && event.sponsored}
              >
                <button className="pf-card" onClick={() => open(event)}>
                  <Art event={event} eager={i < 3} />
                  <span className="pf-stub">
                    <span className="pf-date">
                      {dateLabel(event.dates[0])} · {event.time}{" "}
                      {event.dates.length > 1 && " · +1 función"}
                    </span>
                    <strong>{event.title}</strong>
                    <span>
                      {event.venue} · {event.city}
                    </span>
                    <span className="pf-price">
                      <b key={size}>{money(event.price * size)}</b>
                      <span>
                        {event.canBuy ? event.category : event.status}
                      </span>
                      <ArrowUpRight size={20} />
                    </span>
                  </span>
                </button>
                <button
                  className="pf-pin"
                  aria-pressed={saved}
                  aria-label={
                    (saved
                      ? "Quitar de la comparación "
                      : full
                        ? "Revisar selección para comparar "
                        : "Comparar ") + event.title
                  }
                  title={
                    saved
                      ? "Quitar"
                      : full
                        ? "Revisar las dos opciones"
                        : "Sumar a la comparación"
                  }
                  onClick={() => pick(event)}
                >
                  {saved ? <Check /> : full ? <Columns2 /> : <Plus />}
                </button>
              </article>
            );
          })}
        </section>
        {!filtered.length && (
          <div className="pf-empty">
            <h2>Sin coincidencias</h2>
            <button
              className="pf-dark"
              onClick={() => {
                setCity("");
                setQuery("");
                setAvailable(false);
                setLimit(0);
                search.current?.focus();
              }}
            >
              Limpiar filtros
            </button>
          </div>
        )}
        <footer>
          <Link href="/" prefetch={false}>
            <Ticket size={18} />
            Ticketera UX Lab · F
          </Link>
          Eventos ficticios · Compra simulada
        </footer>
      </div>
      {!!options.length && (
        <button className="pf-tray" onClick={() => setComparing(true)}>
          {options.map((e) => (
            <Art key={e.title} event={e} />
          ))}
          <span>{pair ? "Comparar planes" : "1 de 2 · Ver selección"}</span>
          <ArrowRight size={19} />
        </button>
      )}
      {comparing && (
        <Sheet title="Comparar planes" wide close={() => setComparing(false)}>
          <div className="pf-content">
            <div className="pf-line">
              Personas <Group size={size} setSize={setSize} />
            </div>
            <div className="pf-duo">
              {options.map((event) => (
                <section key={event.title}>
                  <Art event={event} />
                  <button
                    className="pf-icon"
                    aria-label={"Quitar " + event.title}
                    onClick={(e) => {
                      e.currentTarget
                        .closest("dialog")
                        ?.querySelector("button")
                        ?.focus();
                      pick(event);
                    }}
                  >
                    <X size={18} />
                  </button>
                  <h3>{event.title}</h3>
                  <p>
                    {event.dates.map(dateLabel).join(" / ")} · {event.time}
                  </p>
                  <p>
                    {event.venue} · {event.city}
                  </p>
                  <p>{event.status}</p>
                  <div>
                    <b>{money(event.price * size)}</b>
                    <Margin total={event.price * size} limit={limit} />
                  </div>
                  <button className="pf-dark" onClick={() => open(event)}>
                    {event.canBuy ? "Elegir" : "Detalles"}
                    <ArrowRight size={16} />
                  </button>
                </section>
              ))}
              {!pair && (
                <button className="pf-add" onClick={() => setComparing(false)}>
                  <Plus />
                  {options.length
                    ? "Buscar otro plan"
                    : "Sumá dos planes con el botón + de cada afiche"}
                </button>
              )}
            </div>
            {pair && (
              <p className="pf-gap" role="status">
                Diferencia para {size} · <b>ARS {money(difference)}</b>
              </p>
            )}
          </div>
        </Sheet>
      )}
      {chosen && (
        <Order event={chosen} size={size} limit={limit} close={close} />
      )}
    </main>
  );
}
