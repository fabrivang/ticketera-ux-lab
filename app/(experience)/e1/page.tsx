import Explore from "../explore";
import { argentinaToday } from "../program";

export const dynamic = "force-dynamic";
export default function Page() {
  return <Explore mode="e1" today={argentinaToday()} />;
}
