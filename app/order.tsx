import { useRef, useLayoutEffect, useState } from "react";
import { X, Minus, Plus, Check, MapPin, CalendarDays } from "lucide-react";
import { money, date, type Show } from "./events";
import { Photo } from "./art";

export default function Order({
  show,
  close,
}: {
  show: Show;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [counts, setCounts] = useState([0, 0]);
  const [summary, setSummary] = useState(false);
  const options = [
    { name: "General", value: show.price },
    { name: "General + remera", value: show.price + 10000 },
  ];
  const total = options.reduce(
    (sum, item, i) => sum + item.value * counts[i],
    0,
  );
  const quantity = counts[0] + counts[1];
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  useLayoutEffect(() => {
    heading.current?.focus();
  }, [summary]);
  function change(index: number, delta: number) {
    setCounts((current) =>
      current.map((n, i) => (i === index ? n + delta : n)),
    );
  }
  return (
    <dialog
      ref={dialog}
      onCancel={close}
      aria-labelledby="eventTitle"
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      <div className="detail">
        <div className="cover">
          <Photo show={show} sizes="(max-width:720px) 100vw, 430px" eager />
        </div>
        <button className="dismiss circle" onClick={close} aria-label="Cerrar">
          <X />
        </button>
        <section>
          <h2 id="eventTitle" ref={heading} tabIndex={-1}>
            {summary ? "Resumen de compra" : show.title}
          </h2>
          {summary && <strong>{show.title}</strong>}
          <p className="flex items-center gap-2">
            <CalendarDays size={17} />
            {date(show).replace("ene", "ene 2027")}
          </p>
          <p className="flex items-center gap-2">
            <MapPin size={17} />
            {show.venue} · {show.area}
          </p>
          {!summary && <p className="description">{show.description}</p>}
          {show.status !== "Disponible" ? (
            <div className="notice">
              <b>{show.status}</b>
              <p>
                {show.status === "Agotado"
                  ? "Se vendieron todas las entradas."
                  : "La venta abre el 8 de enero a las 10:00 h."}
              </p>
              Desde {money(show.price)} final
            </div>
          ) : (
            <>
              {!summary && <h3>Elegí tus entradas</h3>}
              {options.map(({ name, value }, i) =>
                summary && !counts[i] ? null : (
                  <div className="ticket" key={name}>
                    <div>
                      <b>
                        {summary && counts[i] + " × "}
                        {name}
                      </b>
                      <p>{money(value)} c/u</p>
                    </div>
                    {summary ? (
                      <b>{money(counts[i] * value)}</b>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button
                          className="circle"
                          aria-label={"Quitar " + name}
                          disabled={!counts[i]}
                          onClick={() => change(i, -1)}
                        >
                          <Minus size={17} />
                        </button>
                        {counts[i]}
                        <button
                          className="circle"
                          aria-label={"Sumar " + name}
                          disabled={quantity >= 6}
                          onClick={() => change(i, 1)}
                        >
                          <Plus size={17} />
                        </button>
                      </div>
                    )}
                  </div>
                ),
              )}
              <p className="text-sm">
                {!summary && "Hasta 6 por compra. "}Precios finales en ARS, sin
                cargos extra.
              </p>
              <div className="total flex justify-between" aria-live="polite">
                Total <b>{money(total)}</b>
              </div>
              {summary ? (
                <>
                  <p className="flex gap-2 items-center mb-4">
                    <Check size={18} /> Simulación completa. Sin cobros ni
                    reservas.
                  </p>
                  <button className="action" onClick={close}>
                    Volver a la agenda
                  </button>
                  <button className="edit" onClick={() => setSummary(false)}>
                    Editar entradas
                  </button>
                </>
              ) : (
                <button
                  className="action"
                  disabled={!total}
                  onClick={() => setSummary(true)}
                >
                  Ver resumen
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </dialog>
  );
}
