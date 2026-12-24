import { ArrowUpRight } from "lucide-react";
import { concepts, events, type Concept } from "./events";
import { Brand, City, Photo } from "./art";

export default function Home() {
  return (
    <main className="lab wrap">
      <header>
        <Brand />
        <span className="labLabel">UX Lab</span>
        <City />
      </header>
      <h1>
        Tres formas de <em>salir.</em>
      </h1>
      <p className="intro">
        Compará las experiencias con los mismos seis eventos ficticios de
        Córdoba.
      </p>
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
      <footer>Laboratorio de ticketing · Compras simuladas</footer>
    </main>
  );
}
