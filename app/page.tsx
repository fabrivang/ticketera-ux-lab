import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { concepts, events, type Concept } from "./events";
import { City, Photo } from "./art";

import LabBrand from "./lab-brand";
export const metadata = { title: "Ticketera UX Lab · Comparador" };
export default function Home() {
  return (
    <main className="lab wrap">
      <header>
        <LabBrand />
        <City />
      </header>
      <h1>
        Nueve formas de <em>salir.</em>
      </h1>
      <p className="intro">
        F, E1, E2 y E3 comparten nueve eventos ficticios. Las cinco propuestas
        anteriores conservan la agenda original de Córdoba.
      </p>
      <nav className="motionOptions" aria-label="Concepto F">
        <Link prefetch={false} href="/f" className="option f">
          <b>F · Pliego</b> Cartelera con presupuesto grupal y comparación de
          planes <ArrowUpRight size={18} />
        </Link>
      </nav>
      <div className="labFinal">
        <Link prefetch={false} className="option e3" href="/e3">
          <b>E3 · Agenda inmersiva</b>
          <ArrowUpRight />
        </Link>
        <Link prefetch={false} href="/e3/organizadores">
          Para organizadores · Ver demo simulada <ArrowUpRight />
        </Link>
      </div>
      <nav className="motionOptions" aria-label="Comparar movimiento en E3">
        {[
          "Cinematográfica y editorial",
          "Fluida y conectada",
          "Inmersiva controlada",
        ].map((name, index) => (
          <Link
            key={name}
            prefetch={false}
            className={"option m" + (index + 1)}
            href={"/motion/m" + (index + 1)}
          >
            <b>M{index + 1}</b>
            {name}
            <ArrowUpRight size={18} />
          </Link>
        ))}
      </nav>
      <div className="options newOptions">
        {[
          {
            key: "e1",
            name: "Inmersión editorial",
            show: events[0],
            description:
              "Una portada panorámica y una selección de eventos para explorar.",
          },
          {
            key: "e2",
            name: "Exploración inmersiva",
            show: { ...events[5], image: "frecuencia" },
            description:
              "Recorré los afiches según el momento del día y compará horarios.",
          },
          {
            key: "d1",
            name: "Minimalismo premium",
            show: events[0],
            description:
              "Dos destacados y una agenda compacta para comparar fechas y precios.",
          },
          {
            key: "d2",
            name: "Minimalismo inmersivo",
            show: events[3],
            description:
              "Explorá por momento del día y seguí la imagen hasta la ficha.",
          },
        ].map(({ key, name, show, description }) => (
          <a key={key} className={"option " + key} href={"/" + key}>
            <div>
              <span className="letter">{key.toUpperCase()}</span>
              <h2>{name}</h2>
              <p>{description}</p>
            </div>
            <div className="newArt">
              <Photo show={show} eager />
              <ArrowUpRight />
            </div>
          </a>
        ))}
      </div>
      <div className="options">
        {(Object.keys(concepts) as Concept[]).map((key, i) => (
          <a href={"/" + key} key={key} className={"option " + key}>
            <div className="poster">
              <Photo show={events[i]} eager />
              <div className="posterType" aria-hidden>
                {key === "a" ? (
                  <>
                    Río
                    <br />
                    <em>Sonoro</em>
                  </>
                ) : key === "b" ? (
                  "ÓRBITA"
                ) : (
                  <>
                    10<span>K</span>
                  </>
                )}
              </div>
              <span className="posterDate">{events[i].day} ENE / 27</span>
            </div>
            <div className="flex items-center gap-3 mt-5">
              <span className="letter">{key.toUpperCase()}</span>
              <h2>{concepts[key][0]}</h2>
              <ArrowUpRight className="ml-auto" size={25} />
            </div>
            <p>{concepts[key][1]}</p>
          </a>
        ))}
      </div>
      <footer>
        <Link prefetch={false} className="underline" href="/organizadores">
          Para organizadores
        </Link>{" "}
        · Laboratorio de ticketing · Compras simuladas
      </footer>
    </main>
  );
}
