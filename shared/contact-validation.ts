/*
 * Contact form rules, shared by the browser form and the server so both check the
 * same things. Each check returns an error message, or null when the value is fine.
 */

export const LIMITS = { name: 100, company: 120, email: 254, phone: 20, details: 3000, links: 600, maxLinks: 3, maxUrlsInDetails: 3 };

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;
const HTML_RE = /<\s*\/?\s*[a-z!][^>]*>/i;
const URL_RE = /\b(?:https?:\/\/|www\.)\S+/gi;
const DANGEROUS_SCHEME_RE = /\b(?:javascript|data|vbscript|file):/i;
const LOOKS_LIKE_LINK_RE = /(?:https?:\/\/|www\.|\b[a-z0-9-]+\.(?:com|net|org|io|in|xyz|top|ru|link|click|ly)\b)/i;

/** Text that must stay plain: no HTML and no script-style links. */
function unsafeText(v: string): string | null {
  if (HTML_RE.test(v)) return "Please remove HTML or code from this field.";
  if (DANGEROUS_SCHEME_RE.test(v)) return "This field contains a link type we don't accept.";
  return null;
}

export function checkName(v: string): string | null {
  const s = v.trim();
  if (s.length < 2) return "Please enter your name.";
  if (s.length > LIMITS.name) return "Name is too long.";
  if (LOOKS_LIKE_LINK_RE.test(s)) return "Please enter a name, not a link.";
  // Letters in any script are fine; digits and symbols are not.
  if (/[\d<>@#$%^&*_=+{}[\]|\/:;"`~!?()]/.test(s)) return "Name can only use letters, spaces, dots, hyphens and apostrophes.";
  return null;
}

export function checkEmail(v: string): string | null {
  const s = v.trim();
  if (!s) return "Please enter your email.";
  if (s.length > LIMITS.email || !EMAIL_RE.test(s) || s.includes("..")) return "Please enter a valid email, like name@company.com.";
  return null;
}

/** Optional. When given: digits with an optional leading +, spaces, dashes or brackets; 7–15 digits. */
export function checkPhone(v: string): string | null {
  const s = v.trim();
  if (!s) return null;
  if (s.length > LIMITS.phone || !/^\+?[\d\s()-]+$/.test(s)) return "Use digits only, with an optional + and country code.";
  const digits = s.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return "Please enter a valid phone number (7–15 digits).";
  return null;
}

export function checkCompany(v: string): string | null {
  const s = v.trim();
  if (!s) return null;
  if (s.length > LIMITS.company) return "Company name is too long.";
  if (/https?:\/\/|www\./i.test(s)) return "Please enter a company name, not a link.";
  return unsafeText(s);
}

export function checkDetails(v: string): string | null {
  const s = v.trim();
  if (s.length < 20) return "Please add a few more details (at least 20 characters).";
  if (s.length > LIMITS.details) return `Please keep it under ${LIMITS.details} characters.`;
  const bad = unsafeText(s);
  if (bad) return bad;
  if ((s.match(URL_RE) ?? []).length > LIMITS.maxUrlsInDetails) return "Too many links here. Put reference sites in the links field below.";
  return null;
}

/** Splits the links field on spaces, commas or new lines. */
export function splitLinks(v: string): string[] {
  return v.split(/[\s,]+/).map((x) => x.trim()).filter(Boolean);
}

/** A link we accept: http(s) only, a real-looking host, no login details or odd ports. */
export function isSafeLink(raw: string): boolean {
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  let u: URL;
  try {
    u = new URL(withScheme);
  } catch {
    return false;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return false;
  if (u.username || u.password) return false;
  if (u.port && u.port !== "80" && u.port !== "443") return false;
  const host = u.hostname.toLowerCase();
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || host.startsWith("[")) return false; // bare IPs
  if (host.startsWith("xn--") || host.includes(".xn--")) return false; // look-alike (punycode) domains
  return /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host) && /\.[a-z]{2,}$/.test(host);
}

export function checkLinks(v: string): string | null {
  const s = v.trim();
  if (!s) return null;
  if (s.length > LIMITS.links) return "Too much text in the links field.";
  if (DANGEROUS_SCHEME_RE.test(s)) return "Only normal website links (http or https) are accepted.";
  const links = splitLinks(s);
  if (links.length > LIMITS.maxLinks) return `Please add up to ${LIMITS.maxLinks} links.`;
  const bad = links.find((l) => !isSafeLink(l));
  if (bad) return `"${bad.length > 40 ? bad.slice(0, 40) + "…" : bad}" doesn't look like a valid website link.`;
  return null;
}
