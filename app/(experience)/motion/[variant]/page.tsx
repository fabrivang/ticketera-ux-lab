import { notFound } from "next/navigation";
import Explore from "../../explore";
import { argentinaToday } from "../../program";
import { findVariant } from "../variants";
export default async function Page({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const variant = findVariant((await params).variant);
  if (!variant) notFound();
  return (
    <Explore
      key={variant}
      mode="e3"
      variant={variant}
      today={argentinaToday()}
    />
  );
}
