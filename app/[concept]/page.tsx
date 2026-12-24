import { notFound } from "next/navigation";
import Catalog from "../catalog";
export function generateStaticParams() {
  return ["a", "b", "c"].map((concept) => ({ concept }));
}
export default async function Page({
  params,
}: {
  params: Promise<{ concept: string }>;
}) {
  const { concept } = await params;
  if (concept !== "a" && concept !== "b" && concept !== "c") notFound();
  return <Catalog key={concept} mode={concept} />;
}
