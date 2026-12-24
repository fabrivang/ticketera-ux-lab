import { notFound } from "next/navigation";
import Organizers from "../../../e3/organizers";
import { findVariant } from "../../variants";
export default async function Page({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const variant = findVariant((await params).variant);
  if (!variant) notFound();
  return <Organizers variant={variant} />;
}
