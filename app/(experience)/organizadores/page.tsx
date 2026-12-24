import Landing from "./landing";
export const metadata = { title: "Para organizadores · Ticketera UX Lab" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ desde?: string }>;
}) {
  return <Landing mode={(await searchParams).desde === "e2" ? "e2" : "e1"} />;
}
