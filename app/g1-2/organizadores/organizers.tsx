"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChartNoAxesCombined,
  ScanLine,
  Ticket,
} from "lucide-react";
import { Art, useLanguage } from "../../(experience)/shared";
import type { EventItem, Translate } from "../../(experience)/program";

function TheatreDemo({ theatre, t }: { theatre: EventItem; t: Translate }) {
  const [step, setStep] = useState(0);
  const admitted = step >= 2 ? 39 : 38;
  const stages = [
    {
      message: t(
        "El viernes se agotó. Sumá una función el sábado en la misma ficha.",
        "Friday sold out. Add a Saturday show to the same listing.",
      ),
      action: t("Publicar segunda función", "Publish second show"),
    },
    {
      message: t(
        "Función publicada. El sábado abrimos las puertas con 72 entradas emitidas.",
        "Show published. Saturday doors open with 72 tickets issued.",
      ),
      action: t("Escanear QR 042", "Scan QR 042"),
    },
    {
      message: t(
        "Entrada válida. El QR 042 sumó un ingreso. ¿Qué pasa si se repite?",
        "Valid ticket. QR 042 added one admission. What if it’s scanned again?",
      ),
      action: t("Repetir QR 042", "Scan QR 042 again"),
    },
    {
      message: t(
        "QR repetido. La entrada 042 ya se usó. El contador se mantiene en 39.",
        "Duplicate QR. Ticket 042 was already used. Admissions stay at 39.",
      ),
      action: t("Reiniciar demo", "Restart demo"),
    },
  ];
  const { message, action } = stages[step];
  return (
    <section className="po-ticket" aria-labelledby="demo-title">
      <h2 id="demo-title">
        {t("Demo de teatro · Datos ficticios", "Theatre demo · Fictional data")}
      </h2>
      <div className="po-show">
        <Art item={theatre} eager />
        <div>
          <p>{theatre.producer}</p>
          <h3>{theatre.title}</h3>
          <p>
            {theatre.venue} · {theatre.city}
          </p>
        </div>
      </div>
      <div className="totalBar" aria-live="polite" aria-atomic="true">
        <div className="po-metrics">
          <b>
            {step ? t("Sábado", "Saturday") : t("Viernes", "Friday")} ·{" "}
            {theatre.time} h
          </b>
          <span>
            {step
              ? t(`Ingresaron ${admitted} de 72`, `${admitted} of 72 admitted`)
              : t("Agotado", "Sold out")}
          </span>
        </div>
        <progress
          aria-label={
            step ? t("Accesos", "Admissions") : t("Ocupación", "Capacity sold")
          }
          value={step ? admitted : 72}
          max={72}
        />
        <p key={step}>{message}</p>
      </div>
      <button
        className="primary"
        onClick={() => setStep((step + 1) % stages.length)}
      >
        {action} <ArrowRight size={18} />
      </button>
    </section>
  );
}

export default function Organizers({ theatre }: { theatre: EventItem }) {
  const { t, control } = useLanguage();
  const benefits = [
    {
      icon: Ticket,
      title: t("Venta por fecha", "Sales by date"),
      copy: t(
        "¿Se llenó un taller? Sumá otro turno y ofrecé ambas fechas en el mismo enlace.",
        "Workshop full? Add a session and offer both dates through one link.",
      ),
    },
    {
      icon: ScanLine,
      title: t("Accesos con QR", "QR check-in"),
      copy: t(
        "En la puerta de un festival, distinguí una entrada válida de una ya utilizada.",
        "At the festival gate, tell a valid ticket from one that’s already been used.",
      ),
    },
    {
      icon: ChartNoAxesCombined,
      title: t("Seguimiento de resultados", "Track results"),
      copy: t(
        "En una conferencia, compará las entradas emitidas con los ingresos registrados para saber cuántas personas faltan.",
        "At a conference, compare tickets issued with check-ins to see how many people are still expected.",
      ),
    },
  ];
  return (
    <main className="gg prisma po" lang={t("es-AR", "en")}>
      <header>
        <Link className="gg-logo" href="/g1-2" prefetch={false}>
          <span aria-hidden>
            <i />
            <i />
            <i />
          </span>
          Prisma
        </Link>
        <Link href="/g1-2" prefetch={false} className="po-return">
          <ArrowLeft size={17} /> {t("Eventos", "Events")}
        </Link>
        {control}
      </header>
      <div className="po-hero">
        <div className="po-intro">
          <p>
            {t("Para productoras y empresas", "For producers and businesses")}
          </p>
          <h1>
            {t(
              "Publicá, vendé y gestioná tus eventos.",
              "Publish, sell and manage your events.",
            )}
          </h1>
          <p>
            {t(
              "Desde la primera entrada hasta el último ingreso, seguí cada fecha en un solo lugar.",
              "From the first ticket to the last check-in, follow every date in one place.",
            )}
          </p>
        </div>
        <TheatreDemo theatre={theatre} t={t} />
      </div>
      <div className="po-benefits">
        {benefits.map(({ icon: Icon, title, copy }) => (
          <section key={title}>
            <Icon size={26} strokeWidth={1.7} />
            <h2>{title}</h2>
            <p>{copy}</p>
          </section>
        ))}
      </div>
      <footer className="gg-bottom">
        {t(
          "Laboratorio · Publicación, venta y accesos simulados con datos ficticios.",
          "Lab · Simulated publishing, sales and check-ins with fictional data.",
        )}
      </footer>
    </main>
  );
}
