import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Organizers from "../../(experience)/e3/organizers";
import "../../(experience)/experience.css";
import "./navigation.css";

export const metadata = { title: "Para organizadores · Prisma" };

export default function Page() {
  return (
    <div className="pr-organizers">
      <nav className="expWidth">
        <Link href="/g1-1" prefetch={false}>
          <ArrowLeft size={18} />
          Prisma · <span lang="es">Eventos</span>
          <span lang="en">Events</span>
        </Link>
      </nav>
      <Organizers />
    </div>
  );
}
