import { argentinaToday, program } from "../(experience)/program";
import Board from "./board";
import "./pliego.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Pliego · Ticketera UX Lab F" };

export default function Page() {
  const events = program(argentinaToday(), (es) => es);
  return <Board events={events} />;
}
