/**
 * Builds a srcset for the resized variants that sit next to an image in
 * client/public/images. Variants share the base name: foo.webp -> foo-480.webp.
 * A query string on the source (?v=2) is ignored, so cache-busting still works.
 */
export function variantSet(src: string, widths: number[] = [480, 800, 1200]): string {
  const clean = src.split("?")[0].replace(/\.(webp|jpe?g|png)$/i, "");
  return widths.map((w) => `${clean}-${w}.webp ${w}w`).join(", ");
}
