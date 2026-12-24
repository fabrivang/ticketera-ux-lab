export const variants = ["m1", "m2", "m3"] as const;
export type Variant = (typeof variants)[number];
export function findVariant(value: string) {
  return variants.find((v) => v === value);
}
