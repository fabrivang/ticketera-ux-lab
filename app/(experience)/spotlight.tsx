import { useRef, useState, type CSSProperties } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  CalendarDays,
} from "lucide-react";
import {
  stamp,
  ars,
  type EventItem,
  type Mode,
  type Translate,
} from "./program";
import type { Variant } from "./motion/variants";
import { Art } from "./shared";

function resetDrag(element: HTMLElement) {
  delete element.dataset.dragging;
  element.style.removeProperty("--drag");
  element.style.removeProperty("--fold");
}
export type OpenEvent = (item: EventItem, button: HTMLElement) => void;
export function Spotlight({
  mode,
  variant,
  items,
  open,
  t,
}: {
  mode: Mode;
  variant?: Variant;
  items: EventItem[];
  open: OpenEvent;
  t: Translate;
}) {
  const [index, setIndex] = useState(mode === "e2" && items.length > 1 ? 1 : 0);
  const start = useRef<number[]>([]);
  const current = items[index];
  const count = items.length;
  function step(n: number) {
    setIndex((i) => (i + n + count) % count);
  }
  const editorial = mode === "e1";
  return (
    <section
      className={mode === "e3" ? "spotlight expWidth" : "spotlight"}
      aria-label={t("Destacados", "Highlights")}
      onKeyDown={(e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        if ((e.target as HTMLElement).classList.contains("scene"))
          e.currentTarget
            .querySelector<HTMLButtonElement>(".sceneInfo button")
            ?.focus({ preventScroll: true });
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div
        className="scenes"
        onPointerMove={
          variant === "m3"
            ? (e) => {
                if (
                  e.pointerType !== "mouse" ||
                  matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return;
                const box = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  "--turn",
                  ((e.clientX - box.left) / box.width - 0.5) * 6 + "deg",
                );
              }
            : undefined
        }
        onPointerLeave={
          variant === "m3"
            ? (e) => e.currentTarget.style.removeProperty("--turn")
            : undefined
        }
        onTouchMove={
          variant && variant !== "m1"
            ? (e) => {
                if (
                  e.touches.length !== 1 ||
                  !start.current.length ||
                  matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return;
                const dx = e.touches[0].clientX - start.current[0];
                const dy = e.touches[0].clientY - start.current[1];
                if (Math.abs(dx) <= Math.abs(dy)) return;
                const shift = Math.max(-90, Math.min(90, dx * 0.65));
                e.currentTarget.style.setProperty("--drag", shift + "px");
                e.currentTarget.style.setProperty("--fold", shift / 16 + "deg");
                e.currentTarget.dataset.dragging = "true";
              }
            : undefined
        }
        onTouchCancel={(e) => {
          start.current = [];
          resetDrag(e.currentTarget);
        }}
        onTouchStart={(e) => {
          start.current =
            variant && e.touches.length !== 1
              ? []
              : [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={(e) => {
          if (variant) resetDrag(e.currentTarget);
          if (!start.current.length) return;
          const dx = e.changedTouches[0].clientX - start.current[0];
          if (
            Math.abs(dx) > 45 &&
            Math.abs(dx) >
              Math.abs(e.changedTouches[0].clientY - start.current[1])
          )
            step(dx < 0 ? 1 : -1);
        }}
      >
        {items.map((item, i) => {
          const half = Math.floor(count / 2);
          const offset = ((i - index + count + half) % count) - half;
          return (
            <button
              key={item.title}
              className="scene"
              data-current={!offset}
              aria-hidden={(mode === "e3" && Math.abs(offset) > 1) || undefined}
              onMouseDown={(e) => {
                if (offset) e.preventDefault();
              }}
              tabIndex={offset ? -1 : 0}
              style={
                {
                  "--offset": offset,
                  "--distance": Math.abs(offset),
                  zIndex: count - Math.abs(offset),
                } as CSSProperties
              }
              aria-label={
                offset
                  ? item.title
                  : t("Ver evento ", "View event ") + item.title
              }
              onClick={(e) =>
                offset ? setIndex(i) : open(item, e.currentTarget)
              }
            >
              <Art item={item} eager={Math.abs(offset) < 2} />
            </button>
          );
        })}
      </div>
      <div className="sceneInfo" aria-live="polite">
        <div key={current.title}>
          <div className="eyebrow">
            {current.sponsored ? (
              <span>{t("Promocionado", "Sponsored")}</span>
            ) : (
              current.category
            )}{" "}
            {!editorial && <span>{current.status}</span>}
          </div>
          <h2 className={current.title.length > 22 ? "longName" : ""}>
            {current.title}
          </h2>
          <div className="sceneFacts">
            <span>
              <CalendarDays size={16} />
              {stamp(current.dates[0], t)} · {current.time}
            </span>
            <span>
              <MapPin size={16} />
              {current.venue}
              {mode === "e3" && " · " + current.city}
            </span>
          </div>
          {!editorial && (
            <p>
              {current.producer} · {ars(current.price)}
            </p>
          )}
        </div>
        <button
          className="primary"
          onClick={(e) => open(current, e.currentTarget)}
        >
          {t("Ver evento", "View event")}
          <ArrowUpRight size={18} />
        </button>
      </div>
      {count > 1 && (
        <div className="stepping">
          <button
            className="round"
            aria-label={t("Anterior", "Previous")}
            onClick={() => step(-1)}
          >
            <ChevronLeft />
          </button>
          <div>
            {items.map((item, i) => (
              <button
                key={item.title}
                aria-pressed={i === index}
                aria-label={t("Mostrar ", "Show ") + item.title}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            className="round"
            aria-label={t("Siguiente", "Next")}
            onClick={() => step(1)}
          >
            <ChevronRight />
          </button>
        </div>
      )}
    </section>
  );
}
