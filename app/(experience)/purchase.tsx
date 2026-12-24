import { useLayoutEffect, useRef, useState } from "react";
import { Minus, Plus, CheckCircle2 } from "lucide-react";
import { Dialog, Art } from "./shared";
import { ars, stamp, type EventItem, type Translate } from "./program";

export function Purchase({
  item,
  close,
  t,
}: {
  item: EventItem;
  close: () => void;
  t: Translate;
}) {
  const [date, setDate] = useState(item.dates[0]);
  const [quantity, setQuantity] = useState(1);
  const [stage, setStage] = useState<"tickets" | "summary" | "done">("tickets");
  const heading = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    heading.current?.focus();
  }, [stage]);
  return (
    <Dialog close={close} t={t}>
      <div className="purchase">
        <Art item={item} eager />
        <div className="orderPanel">
          <div className="orderScroll">
            <span className="kicker">
              {stage === "tickets"
                ? item.category
                : stage === "summary"
                  ? t("Resumen de compra", "Order summary")
                  : t("Simulación completa", "Simulation complete")}
            </span>
            <h2 id="dialog-heading" ref={heading} tabIndex={-1}>
              {item.title}
            </h2>
            <p>
              {item.artist} · {item.producer}
            </p>
            <p>
              {item.venue} · {item.city}
            </p>
            {stage === "tickets" && item.dates.length > 1 ? (
              <fieldset>
                <legend>{t("Elegí una función", "Pick a performance")}</legend>
                {item.dates.map((day) => (
                  <button
                    className="pill"
                    key={day}
                    aria-pressed={date === day}
                    onClick={() => setDate(day)}
                  >
                    {stamp(day, t)} · {item.time}
                  </button>
                ))}
              </fieldset>
            ) : (
              <strong>
                {stamp(date, t)} · {item.time} h
              </strong>
            )}
            <p>
              {item.condition} · {item.status}
            </p>
            {stage === "done" && (
              <p role="status">
                <CheckCircle2 />
                {t(
                  "Compra simulada. No se realizó ningún cobro ni reserva.",
                  "Simulated order. Nothing was charged or reserved.",
                )}
              </p>
            )}
            {item.canBuy && (
              <div className="ticketCount">
                <div>
                  General <strong>{ars(item.price)}</strong>
                  <small>{t("Final por persona", "Final per person")}</small>
                </div>
                {stage === "tickets" ? (
                  <div className="counter">
                    <button
                      className="round"
                      disabled={quantity === 1}
                      aria-label={t("Restar", "Remove")}
                      onClick={() => setQuantity(quantity - 1)}
                    >
                      <Minus size={17} />
                    </button>
                    <span key={quantity}>{quantity}</span>
                    <button
                      className="round"
                      disabled={quantity === 6}
                      aria-label={t("Sumar", "Add")}
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus size={17} />
                    </button>
                  </div>
                ) : (
                  <strong>× {quantity}</strong>
                )}
              </div>
            )}
            {stage === "summary" && (
              <button className="edit" onClick={() => setStage("tickets")}>
                {t("Editar entradas", "Edit tickets")}
              </button>
            )}
          </div>
          <div className="totalBar">
            <div aria-live="polite">
              {item.canBuy ? "Total" : t("Precio final", "Final price")}
              <strong key={quantity}>{ars(item.price * quantity)}</strong>
            </div>
            {!item.canBuy || stage === "done" ? (
              <button className="primary" onClick={close}>
                {t("Volver", "Back")}
              </button>
            ) : stage === "tickets" ? (
              <button className="primary" onClick={() => setStage("summary")}>
                {t("Ver resumen", "Review")}
              </button>
            ) : (
              <button className="primary" onClick={() => setStage("done")}>
                {t("Simular compra", "Simulate order")}
              </button>
            )}
          </div>
        </div>
      </div>
    </Dialog>
  );
}
