"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  QrCode,
  CalendarPlus,
  ScanLine,
  ChartNoAxesCombined,
} from "lucide-react";
import LabBrand from "../../lab-brand";
import { Dialog, useLanguage } from "../shared";
import { ProductPreview } from "../organizadores/landing";
import type { Translate } from "../program";
import type { Variant } from "../motion/variants";
import "./organizadores/demo.css";

function TheatreDemo({ t, close }: { t: Translate; close: () => void }) {
  const [step, setStep] = useState(0);
  const actions = [
    t("Publicar segunda función", "Publish second show"),
    t("Escanear QR 042", "Scan QR 042"),
    t("Repetir QR 042", "Repeat QR 042"),
    t("Terminar demo", "Finish demo"),
  ];
  const feedback = [
    t(
      "La primera función está completa. Agregá el sábado a las 20:30 en la misma ficha.",
      "The first show is full. Add Saturday at 8:30 pm to the listing.",
    ),
    t(
      "Segunda función publicada. Avanzamos a la apertura de puertas con 72 entradas emitidas.",
      "Second show published. Jump to doors opening with 72 tickets issued.",
    ),
    t(
      "Entrada válida. Ingresó una persona con el QR 042.",
      "Valid ticket. One person entered with QR 042.",
    ),
    t(
      "QR repetido. La entrada 042 ya se usó. El contador de accesos se mantiene en 39.",
      "Duplicate QR. Ticket 042 was already used. Admissions stay at 39.",
    ),
  ];
  const admitted = step >= 2 ? 39 : 38;
  return (
    <Dialog t={t} close={close}>
      <div className="simpleDialog theatreDemo">
        <span className="kicker">
          {t("Teatro · Demo simulada", "Theatre · Simulated demo")}
        </span>
        <h2 id="dialog-heading">Todo lo que nunca nos dijimos en invierno</h2>
        <div className="demoStats">
          <b>
            {step
              ? t("Sábado · 20:30", "Saturday · 8:30 pm")
              : t("Viernes · 20:30", "Friday · 8:30 pm")}
          </b>
          {step === 0 ? (
            <p>{t("Agotado", "Sold out")}</p>
          ) : (
            <>
              <span>
                {t("Entradas emitidas", "Tickets issued")} <b>72</b>
              </span>
              <span>
                {t("Accesos registrados", "Admissions")} <b>{admitted}</b>
              </span>
              <progress
                aria-label={t("Accesos", "Admissions")}
                value={admitted}
                max={72}
              />
              <span>
                <QrCode /> General · 042
              </span>
            </>
          )}
        </div>
        <p role="status">
          <span key={step}>{feedback[step]}</span>
        </p>
        <button
          className="primary"
          onClick={() => (step === 3 ? close() : setStep(step + 1))}
        >
          {actions[step]}
          <ArrowRight size={18} />
        </button>
      </div>
    </Dialog>
  );
}

export default function Organizers({ variant }: { variant?: Variant }) {
  const { t, control } = useLanguage();
  const [demo, setDemo] = useState(false);
  const benefits = [
    [
      CalendarPlus,
      t("Teatros y salas", "Theatres and venues"),
      t(
        "Cuando se agota una función, sumá otra fecha sin dispersar al público entre varios enlaces.",
        "When a show sells out, add a date and keep one link for the audience.",
      ),
    ],
    [
      ChartNoAxesCombined,
      t("Talleres y cursos", "Workshops and classes"),
      t(
        "Compará las entradas emitidas con el cupo de cada turno para saber cuántos lugares quedan.",
        "Compare issued tickets with capacity to see how many places remain per session.",
      ),
    ],
    [
      ScanLine,
      t("Festivales y deportes", "Festivals and sports"),
      t(
        "Distinguí las entradas emitidas de los ingresos efectivos y detectá un QR que ya pasó por la puerta.",
        "Track actual arrivals against tickets issued and spot a QR already used at the gate.",
      ),
    ],
  ] as const;
  return (
    <main
      data-motion={variant}
      className="experience promoters"
      lang={t("es-AR", "en")}
    >
      <header className="expWidth">
        <LabBrand />
        <Link prefetch={false} href={variant ? "/motion/" + variant : "/e3"}>
          <ArrowLeft size={16} />
          {t("Eventos", "Events")}
        </Link>
        {control}
      </header>
      <div className="expWidth">
        <section className="pitch">
          <div>
            <span className="kicker">
              {t("Para organizadores", "For organizers")}
            </span>
            {variant ? (
              <>
                <h1>
                  {t(
                    "Tu evento, de la primera entrada al ",
                    "Your event, from the first ticket to the ",
                  )}
                  <em>{t("último acceso.", "last entry.")}</em>
                </h1>
                <p>
                  {t(
                    "Publicá fechas, seguí las ventas y coordiná el ingreso. Probalo con una sala de teatro que suma una segunda función.",
                    "Publish dates, track sales and manage admission. Try it with a theatre adding a second show.",
                  )}
                </p>
              </>
            ) : (
              <>
                <h1>
                  {t("¿Se agotó la sala?", "Sold out?")}{" "}
                  <em>{t("Sumá otra función.", "Add another show.")}</em>
                </h1>
                <p>
                  {t(
                    "Publicá una segunda fecha en el mismo enlace y seguí cuántas personas ingresaron con su entrada.",
                    "Publish another date at the same link and see how many ticket holders came through the door.",
                  )}
                </p>
              </>
            )}
            <button className="primary" onClick={() => setDemo(true)}>
              {t("Ver demo simulada", "View simulated demo")}
              <ArrowRight size={18} />
            </button>
          </div>
          <ProductPreview t={t} />
        </section>
        <section className="steps">
          {benefits.map(([Icon, title, body]) => (
            <div key={title}>
              <Icon />
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
          ))}
        </section>
        <footer>
          {t(
            "Laboratorio con datos ficticios · Publicación, emisión y control de accesos simulados · Reportes por función en evaluación",
            "Fictional lab data · Simulated publishing, issue and admissions · Per-show reports under consideration",
          )}
        </footer>
      </div>
      {demo && <TheatreDemo t={t} close={() => setDemo(false)} />}
    </main>
  );
}
