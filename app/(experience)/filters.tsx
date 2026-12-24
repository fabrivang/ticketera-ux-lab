import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Shapes,
  ChevronDown,
  Ticket,
  X,
} from "lucide-react";
import {
  filterLabel,
  windows,
  stamp,
  type Translate,
  type EventItem,
} from "./program";
export const initial = {
  query: "",
  category: "",
  city: "",
  status: "",
  from: "",
  to: "",
  moment: "",
};
export type Filters = typeof initial;
export function refine(items: EventItem[], filters: Filters) {
  const { query, category, city, status, from, to, moment } = filters;
  const normalize = (value: string) =>
    value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
  return items.flatMap((item) => {
    const searchable = [
      item.title,
      item.artist,
      item.producer,
      item.venue,
      item.area,
      item.city,
    ].join(" ");
    if (
      (category && item.categoryKey !== category) ||
      (city && item.city !== city) ||
      (status && item.statusKey !== status) ||
      !normalize(searchable).includes(normalize(query))
    )
      return [];
    const hour = parseInt(item.time);
    const period = hour < 12 ? "Mañana" : hour < 19 ? "Tarde" : "Noche";
    if (moment && period !== moment) return [];
    const dates = item.dates.filter(
      (day) => (!from || day >= from) && (!to || day <= to),
    );
    return dates.length ? [{ ...item, dates, allDates: item.dates }] : [];
  });
}
export function FilterBar({
  items,
  today,
  t,
  value,
  update,
}: {
  items: EventItem[];
  today: string;
  t: Translate;
  value: Filters;
  update: (patch: Partial<Filters>) => void;
}) {
  const [menu, setMenu] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  useEffect(() => {
    function dismiss(event: Event) {
      if (!root?.contains(event.target as Node)) setMenu("");
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [root]);
  const choices = [
    ["category", t("Categoría", "Category"), Shapes],
    ["city", t("Ubicación", "Location"), MapPin],
    ["from", t("Fechas", "Dates"), CalendarDays],
    ["status", t("Disponibilidad", "Availability"), Ticket],
  ] as const;
  const shortcuts = windows(today, t);
  function finish(patch: Partial<Filters>) {
    root
      ?.querySelector<HTMLButtonElement>("button[aria-expanded=true]")
      ?.focus({ preventScroll: true });
    setMenu("");
    update(patch);
  }
  const chips = Object.entries(value).filter(([key, v]) => v && key !== "to");
  return (
    <div
      ref={setRoot}
      className="filterSet"
      onKeyDown={(e) => {
        if (e.key === "Escape") finish({});
      }}
    >
      <div className="filterLine">
        {choices.map(([key, label, Icon]) => (
          <div className="choice" key={key}>
            <button
              className="pill"
              aria-expanded={menu === key}
              onClick={() => {
                setMenu(menu === key ? "" : key);
                setFrom(value.from);
                setTo(value.to);
              }}
            >
              <Icon size={17} />
              {label}
              <ChevronDown size={15} />
            </button>
            <div className="flyout" inert={menu !== key}>
              {key === "from" ? (
                <>
                  {shortcuts.map((range) => (
                    <button
                      key={range.label}
                      onClick={() => finish({ from: range.from, to: range.to })}
                    >
                      {range.label}
                    </button>
                  ))}
                  <label>
                    {t("Desde", "From")}
                    <input
                      type="date"
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Hasta", "To")}
                    <input
                      type="date"
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                    />
                  </label>
                  {to && from > to && (
                    <p role="alert">
                      {t("Revisá el orden de las fechas.", "Check date order.")}
                    </p>
                  )}
                  <button
                    className="primary"
                    disabled={!from || !to || from > to}
                    onClick={() => finish({ from, to })}
                  >
                    {t("Aplicar rango", "Apply range")}
                  </button>
                </>
              ) : (
                Array.from(
                  new Set(
                    items.map((item) =>
                      key === "city"
                        ? item.city
                        : item[
                            key === "category" ? "categoryKey" : "statusKey"
                          ],
                    ),
                  ),
                ).map((option) => (
                  <button
                    key={filterLabel(option, t)}
                    aria-pressed={value[key] === option}
                    onClick={() => finish({ [key]: option })}
                  >
                    {filterLabel(option, t)}
                  </button>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
      {chips.length > 0 && (
        <div className="chips">
          {chips.map(([key, v]) => {
            const dates = key === "from";
            const label = dates
              ? (shortcuts.find((r) => r.from === v && r.to === value.to)
                  ?.label ?? stamp(v, t) + " – " + stamp(value.to, t))
              : ["category", "status", "moment"].includes(key)
                ? filterLabel(v, t)
                : v;
            return (
              <button
                className="pill"
                key={key}
                onClick={() => {
                  root?.querySelector("button")?.focus();
                  update(dates ? { from: "", to: "" } : { [key]: "" });
                }}
              >
                {label}
                <X size={14} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
