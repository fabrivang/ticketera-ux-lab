import Link from "next/link";
import { Ticket } from "lucide-react";
export default function LabBrand() {
  return (
    <Link href="/" className="labBrand">
      <Ticket aria-hidden size={29} strokeWidth={2.4} />
      Ticketera UX Lab
    </Link>
  );
}
