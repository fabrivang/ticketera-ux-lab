import { argentinaToday, program } from "../../(experience)/program";
import Experience from "../experience";
import "../design.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Prisma · Ticketera UX Lab G1" };
export default function Page() {
  const today = argentinaToday();
  return (
    <Experience
      variant="g1"
      today={today}
      events={program(today, (es) => es)}
    />
  );
}
