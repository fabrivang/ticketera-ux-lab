import Link from "next/link";
import Image from "next/image";
import { MapPin, Asterisk } from "lucide-react";
import type { Show } from "./events";
export function Photo({
  show,
  sizes = "(max-width: 720px) 100vw, 34vw",
  eager = false,
}: {
  show: Show;
  sizes?: string;
  eager?: boolean;
}) {
  return (
    <Image
      className="photo"
      fill
      alt=""
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      src={"/" + show.image + ".jpg"}
    />
  );
}
export function Brand() {
  return (
    <Link href="/" className="brand flex items-center">
      <Asterisk size={36} strokeWidth={3.6} />
      pulso
    </Link>
  );
}
export function City() {
  return (
    <span className="flex items-center gap-1 text-sm font-medium">
      <MapPin size={16} /> Córdoba
    </span>
  );
}
