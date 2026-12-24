"use client";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { flushSync } from "react-dom";
import {
  CircleUserRound,
  Search,
  ArrowUpRight,
  Sun,
  Sunrise,
  Moon,
  Layers,
  ChevronRight,
} from "lucide-react";
import LabBrand from "../lab-brand";
import {
  filterLabel,
  program,
  stamp,
  ars,
  type Mode,
  type EventItem,
} from "./program";
import { Art, Dialog, useLanguage } from "./shared";
import { FilterBar, initial, refine, type Filters } from "./filters";
import { Spotlight, type OpenEvent } from "./spotlight";
import { variants, type Variant } from "./motion/variants";
import { Purchase } from "./purchase";

function motion() {
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Explore({
  mode,
  variant,
  today,
}: {
  variant?: Variant;
  mode: Mode;
  today: string;
}) {
  const [filters, setFilters] = useState(initial);
  const { t, control } = useLanguage();
  const [selected, setSelected] = useState<EventItem>();
  const [account, setAccount] = useState(false);
  const results = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      variant !== "m1" ||
      !motion() ||
      !window.IntersectionObserver ||
      !Element.prototype.animate
    )
      return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (motion())
          entry.target.animate(
            [{ translate: "0 12px" }, { translate: "0 0" }],
            { duration: 290, easing: "cubic-bezier(.2,.8,.2,1)" },
          );
      }
    });
    results.current?.querySelectorAll(".showItem").forEach((row) => {
      if (row.getBoundingClientRect().top >= window.innerHeight)
        observer.observe(row);
    });
    return () => observer.disconnect();
  }, [variant]);
  const origin = useRef<HTMLElement>(null);
  const transition = useRef<ViewTransition | null>(null);
  const activeArt = useRef<HTMLElement | null>(null);
  const items = program(today, t);
  const unified = mode === "e3";
  const discovery = mode !== "e1";
  // Keep the opening feature out of the first grid slot, even after filtering.
  const catalog = discovery ? items : [...items.slice(1), items[0]];
  const matches = refine(catalog, filters);
  const ordered = discovery
    ? matches.toSorted((a, b) =>
        (a.dates[0] + a.time).localeCompare(b.dates[0] + b.time),
      )
    : matches;
  const filtered = Object.values({
    ...filters,
    moment: unified ? filters.moment : "",
  }).some(Boolean);
  const featured = unified
    ? [items[0], items[1], items[2], items[4], items[3]]
    : discovery
      ? matches
      : [items[0], items[2], items[1], items[3], items[8]];
  function update(patch: Partial<Filters>) {
    const cards =
      variant === "m2"
        ? (results.current?.parentElement?.querySelectorAll(
            ".showItem,.chips button",
          ) ?? [])
        : (results.current?.querySelectorAll("button") ?? []);
    const positions =
      motion() && typeof Element.prototype.animate === "function"
        ? Array.from(
            cards,
            (card) => [card, card.getBoundingClientRect()] as const,
          )
        : [];
    flushSync(() => setFilters((value) => ({ ...value, ...patch })));
    for (const [card, before] of positions) {
      if (!card.isConnected) continue;
      card.getAnimations().forEach((animation) => animation.cancel());
      const after = card.getBoundingClientRect();
      const x = before.left - after.left,
        y = before.top - after.top;
      if (variant && Math.abs(y) > window.innerHeight) continue;
      if (x || y)
        card.animate(
          [
            { transform: "translate(" + x + "px," + y + "px)" },
            { transform: "none" },
          ],
          {
            duration: variant === "m2" ? 300 : 230,
            easing: variant === "m2" ? "cubic-bezier(.2,.8,.2,1)" : "ease-out",
          },
        );
    }
  }
  function change(item?: EventItem) {
    const button = origin.current;
    const source =
      button?.querySelector<HTMLElement>(".artwork") ??
      button
        ?.closest(".spotlight")
        ?.querySelector<HTMLElement>("[data-current=true] .artwork");
    const commit = () => {
      flushSync(() => setSelected(item));
      if (!item) button?.focus({ preventScroll: true });
    };
    transition.current?.skipTransition();
    activeArt.current?.style.removeProperty("view-transition-name");
    activeArt.current = null;
    if (!source || !document.startViewTransition || !motion()) {
      commit();
      return;
    }
    const dialogArt = () =>
      document.querySelector<HTMLElement>(".purchase .artwork");
    const before = item ? source : dialogArt();
    if (!before) {
      commit();
      return;
    }
    activeArt.current = before;
    before.style.viewTransitionName = "lab-art";
    const next = document.startViewTransition(() => {
      if (transition.current !== next) return;
      before.style.viewTransitionName = "";
      commit();
      const after = item ? dialogArt() : source;
      activeArt.current = after;
      if (after) after.style.viewTransitionName = "lab-art";
    });
    // Interrupting a snapshot rejects ready even when the DOM update succeeds.
    next.ready.catch((error) => {
      if (error.name !== "AbortError") console.error(error);
    });
    transition.current = next;
    next.finished.finally(() => {
      if (transition.current !== next) return;
      activeArt.current?.style.removeProperty("view-transition-name");
      activeArt.current = null;
      transition.current = null;
    });
  }
  const open: OpenEvent = (item, button) => {
    origin.current = button;
    change(item);
  };
  const moments = [
    ["", Layers],
    ["Mañana", Sunrise],
    ["Tarde", Sun],
    ["Noche", Moon],
  ] as const;
  const title = discovery
    ? t("¿Cuándo salís?", "When are you going out?")
    : t("Explorá eventos", "Explore events");
  const momentControls = discovery && (
    <div className="expWidth moments">
      <h1>{unified ? t("Agenda", "Schedule") : title}</h1>
      <div>
        {moments.map(([moment, Icon]) => (
          <button
            key={moment}
            aria-pressed={filters.moment === moment}
            onClick={() => update({ moment })}
          >
            <Icon size={18} />
            {filterLabel(moment, t) || t("Todo", "All")}
            <small>{refine(items, { ...filters, moment }).length}</small>
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <main
      data-motion={variant}
      className={"experience " + mode}
      lang={t("es-AR", "en")}
    >
      <header className="expWidth">
        <LabBrand />
        <label className="searchLab">
          <Search size={20} />
          <input
            type="search"
            aria-label={t("Buscar", "Search")}
            placeholder={t(
              "Evento, artista, sede o productora",
              "Event, artist, venue or producer",
            )}
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
          />
        </label>
        <a
          href={
            variant
              ? "/motion/" + variant + "/organizadores"
              : unified
                ? "/e3/organizadores"
                : "/organizadores?desde=" + mode
          }
        >
          {t("Para organizadores", "For organizers")}
          <ArrowUpRight size={15} />
        </a>
        {control}
        <button
          className="userButton"
          aria-label={t("Mi cuenta", "My account")}
          onClick={() => setAccount(true)}
        >
          <CircleUserRound size={22} />
          <span>{t("Mi cuenta", "My account")}</span>
        </button>
      </header>
      {!unified && momentControls}
      {!filtered && featured.length > 0 && (
        <Spotlight
          key={t("es", "en") + filters.moment}
          items={featured}
          mode={mode}
          variant={variant}
          t={t}
          open={open}
        />
      )}
      {unified && momentControls}
      <section className={unified ? "expWidth catalog e2" : "expWidth catalog"}>
        <div className="catalogTop">
          <div>
            {unified ? null : discovery ? (
              <h2>{t("Agenda", "Schedule")}</h2>
            ) : (
              <h1>{title}</h1>
            )}
            <span role="status">
              {matches.length} {t("eventos", "events")}
            </span>
          </div>
          <FilterBar
            items={items}
            today={today}
            value={filters}
            update={update}
            t={t}
          />
        </div>
        <div ref={results} className="shows" tabIndex={-1}>
          {ordered.map((item) => (
            <button
              className="showItem"
              key={item.title}
              onClick={(e) =>
                open(
                  {
                    ...item,
                    dates: Array.from(
                      new Set([...item.dates, ...item.allDates]),
                    ),
                  },
                  e.currentTarget,
                )
              }
            >
              {discovery && (
                <span className="calendarLeaf">
                  {stamp(item.dates[0], t)}
                  <strong>{item.time}</strong>
                </span>
              )}
              <Art item={item} />
              <span className="itemInfo">
                <span className="itemDate">
                  {discovery
                    ? item.category
                    : stamp(item.dates[0], t) + " · " + item.time + " h"}
                  {unified &&
                    item.sponsored &&
                    t(" · Promocionado", " · Sponsored")}
                  {item.dates.length > 1 ? " · " + stamp(item.dates[1], t) : ""}
                </span>
                <strong>{item.title}</strong>
                <span>
                  {item.venue} · {item.city}
                </span>
                <span>{item.producer}</span>
              </span>
              <span className="itemPrice">
                <b>{ars(item.price)}</b>
                <span className={item.canBuy ? "available" : ""}>
                  {item.status}
                </span>
              </span>
              {discovery && <ChevronRight />}
            </button>
          ))}
        </div>
        {!matches.length && (
          <div className="zero">
            <h2>
              {t("No hay eventos con estos filtros", "No matching events")}
            </h2>
            <button
              className="primary"
              onClick={() => {
                update(initial);
                results.current?.querySelector("button")?.focus();
              }}
            >
              {t("Ver toda la agenda", "Show all events")}
            </button>
          </div>
        )}
        <footer>
          {variant && (
            <nav aria-label={t("Comparar movimiento", "Compare motion")}>
              <Link prefetch={false} href="/e3">
                E3
              </Link>
              {variants.map((v) => (
                <a
                  key={v}
                  aria-current={v === variant ? "page" : undefined}
                  href={"/motion/" + v}
                >
                  {v.toUpperCase()}
                </a>
              ))}
            </nav>
          )}
          {t(
            "Precios finales en ARS · Eventos ficticios · Compra simulada",
            "Final prices in ARS · Fictional events · Simulated checkout",
          )}
        </footer>
      </section>
      {selected && <Purchase item={selected} close={() => change()} t={t} />}
      {account && (
        <Dialog close={() => setAccount(false)} t={t}>
          <div className="simpleDialog">
            <h2 id="dialog-heading">{t("Mi cuenta", "My account")}</h2>
            <p>
              {t(
                "Estás explorando como invitado. Las compras del laboratorio son simuladas y no se guardan.",
                "Browsing as a guest. Lab orders are simulated and not saved.",
              )}
            </p>
            <button className="primary" onClick={() => setAccount(false)}>
              {t("Seguir explorando", "Keep exploring")}
            </button>
          </div>
        </Dialog>
      )}
    </main>
  );
}
