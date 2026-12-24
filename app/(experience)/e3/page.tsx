import "./e3.css";
import Explore from "../explore";
import { argentinaToday } from "../program";

export const dynamic = "force-dynamic";
export default function Page() {
  return <Explore mode="e3" today={argentinaToday()} />;
}
