const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * Formats an ISO date the same way on the server and in the browser. toLocaleDateString
 * depends on the runtime's locale data and time zone, which is exactly the kind of
 * difference that breaks hydration on a prerendered page.
 */
export function formatDate(iso: string, style: "short" | "long" = "long"): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const months = style === "short" ? MONTHS_SHORT : MONTHS_LONG;
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
