import { argentinaToday, program } from "../(experience)/program";
import Prisma from "./prisma";
import "../(g)/design.css";
import "./prisma.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Prisma · Ticketera UX Lab G1.1" };
export default function Page() {
  const today = argentinaToday();
  return <Prisma today={today} events={program(today, (es) => es)} />;
}
