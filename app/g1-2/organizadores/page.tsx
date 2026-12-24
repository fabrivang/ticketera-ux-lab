import { argentinaToday, program } from "../../(experience)/program";
import Organizers from "./organizers";
import "./organizers.css";

export const metadata = { title: "Para organizadores · Prisma G1.2" };

export default function Page() {
  const theatre = program(argentinaToday(), (es) => es).find(
    (event) => event.categoryKey === "Teatro",
  )!;
  return <Organizers theatre={theatre} />;
}
