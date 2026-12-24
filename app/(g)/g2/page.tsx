import { argentinaToday, program } from "../../(experience)/program";
import Experience from "../experience";
import "../design.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Órbita · Ticketera UX Lab G2" };
export default function Page() {
  const today = argentinaToday();
  return (
    <Experience
      variant="g2"
      today={today}
      events={program(today, (es) => es)}
    />
  );
}
