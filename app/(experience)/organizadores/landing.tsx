"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  CalendarPlus,
  ChartNoAxesCombined,
  ScanLine,
  QrCode,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import Image from "next/image";
import LabBrand from "../../lab-brand";
import { Dialog, useLanguage } from "../shared";
import type { Mode } from "../program";
import "./landing.css";

export default function Landing({ mode }: { mode: Mode }) {
  const { t, control } = useLanguage();
  const [demo, setDemo] = useState(false);
  const [requested, setRequested] = useState(false);
  const steps = [
    [
      CalendarPlus,
      t("Creá tu evento", "Create your event"),
      t(
        "Publicá el afiche y la sede. Si hacés teatro, organizá varias funciones en una ficha.",
        "Publish the poster and venue. Group multiple theatre performances in one listing.",
      ),
    ],
    [
      ChartNoAxesCombined,
      t("Vendé entradas", "Sell tickets"),
      t(
        "Definí el cupo de cada taller o sector. Consultá ventas y lugares disponibles por función.",
        "Set capacity for each workshop or section. Track sales and remaining places by show.",
      ),
    ],
    [
      ScanLine,
      t("Gestioná los accesos", "Manage entry"),
      t(
        "En la puerta del festival, leé el QR de la entrada y consultá cuántas personas ingresaron.",
        "Scan tickets at the festival gate and see how many people have arrived.",
      ),
    ],
  ] as const;
  return (
    <main className="experience promoters" lang={t("es-AR", "en")}>
      <header className="expWidth">
        <LabBrand />
        <a href={"/" + mode}>
          <ArrowLeft size={16} />
          {t("Eventos", "Events")}
        </a>
        {control}
      </header>
      <div className="expWidth">
        <section className="pitch">
          <div>
            <span className="kicker">
              {t("Para organizadores", "For organizers")}
            </span>
            <h1>
              {t("Tu evento,", "Your event,")} <br />
              {t(
                "de la primera entrada al último ",
                "from the first ticket to the final ",
              )}
              <em>{t("acceso.", "entry.")}</em>
            </h1>
            <p>
              {t(
                "Organizá funciones, seguí la venta y coordiná la puerta desde un mismo lugar.",
                "Schedule shows, track sales and coordinate entry in one place.",
              )}
            </p>
            <button
              className="primary"
              onClick={() => {
                setRequested(false);
                setDemo(true);
              }}
            >
              {t("Solicitar demo", "Request demo")}
              <ArrowUpRight size={19} />
            </button>
          </div>
          <figure>
            <div className="dashboard">
              <strong>Río Sonoro</strong>
              <span>{t("Ventas por día", "Daily sales")}</span>
              <div className="sales">
                {[4, 7, 5, 12, 8, 16, 20].map((value, i) => (
                  <div key={i}>
                    <i style={{ height: value * 0.75 + "cqw" }} />
                    {t("L M M J V S D", "M T W T F S S").split(" ")[i]}
                  </div>
                ))}
              </div>
              <span>{t("Entradas vendidas", "Tickets sold")}</span>
              <b>72 / 100</b>
            </div>
            <div className="sampleTicket">
              <Image
                src="/1493225457124-a3eb161ffa5f.jpg"
                alt=""
                width={220}
                height={98}
              />
              <b>Río Sonoro</b>
              <span>General · 042</span>
              <QrCode aria-label="QR" size={65} />
            </div>
            <div className="scanner">
              <ScanLine size={32} />
              <div>
                <b>{t("Entrada válida", "Valid ticket")}</b>
                <span>{t("Accesos", "Entries")} · 38 / 72</span>
              </div>
            </div>
            <figcaption>
              {t(
                "Simulación con datos ficticios",
                "Simulation with fictional data",
              )}
            </figcaption>
          </figure>
        </section>
        <section className="steps">
          {steps.map(([Icon, title, copy]) => (
            <div key={title}>
              <Icon />
              <h2>{title}</h2>
              <p>{copy}</p>
            </div>
          ))}
        </section>
        <footer>
          <b>{t("Disponible en el laboratorio", "Available in the lab")}</b> ·{" "}
          {t(
            "Catálogo, selección de entradas y resumen editable.",
            "Catalog, ticket selection and editable summary.",
          )}
          <br />
          <b>{t("Simulación", "Simulation")}</b> ·{" "}
          {t(
            "Publicación, ventas, estadísticas, lectura de QR y solicitud de demo.",
            "Publishing, sales, analytics, QR scan and demo request.",
          )}
          <br />
          <b>{t("En evaluación", "Under consideration")}</b> ·{" "}
          {t("Exportación de reportes por función.", "Per-show report export.")}
        </footer>
      </div>
      {demo && (
        <Dialog t={t} close={() => setDemo(false)}>
          <div className="simpleDialog">
            <h2 id="dialog-heading">{t("Solicitar demo", "Request demo")}</h2>
            {requested ? (
              <p role="status">
                <CheckCircle2 />
                {t(
                  "Solicitud simulada. No se enviaron datos.",
                  "Simulated request. No data was sent.",
                )}
              </p>
            ) : (
              <>
                <p>
                  {t(
                    "Prueba local sin envío de datos. ¿Qué querés conocer?",
                    "Local simulation with no data sent. What interests you?",
                  )}
                </p>
                <select aria-label={t("Tema", "Topic")}>
                  {steps.map(([, title]) => (
                    <option key={title}>{title}</option>
                  ))}
                </select>
                <button className="primary" onClick={() => setRequested(true)}>
                  {t("Simular solicitud", "Simulate request")}
                </button>
              </>
            )}
          </div>
        </Dialog>
      )}
    </main>
  );
}
