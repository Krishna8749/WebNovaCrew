/**
 * App cost and timeline model.
 *
 * IMPORTANT: every number in this file is a PLACEHOLDER. It is a plausible shape
 * for the estimate, not Web Nova Crew's delivery record. Replace the ranges with
 * the real figures from 15-25 delivered projects (actual weeks, team size and
 * price band, including the ones that slipped) before this page is published.
 * Until then the page labels every figure as an example.
 */

export const IS_PLACEHOLDER_DATA = true;

export type PlatformId = "website" | "android" | "ios" | "both" | "webapp-mobile";

export interface Option {
  id: string;
  label: string;
  note?: string;
  low: number;
  high: number;
  weeks: number;
}

export const PLATFORMS: Option[] = [
  { id: "website", label: "Website or web app", note: "Marketing site, store or dashboard", low: 60000, high: 140000, weeks: 3 },
  { id: "android", label: "Android app", note: "One store, one codebase", low: 150000, high: 300000, weeks: 6 },
  { id: "ios", label: "iOS app", note: "One store, one codebase", low: 170000, high: 330000, weeks: 6 },
  { id: "both", label: "Android and iOS", note: "Cross-platform, Flutter or React Native", low: 220000, high: 430000, weeks: 8 },
  { id: "webapp-mobile", label: "Web app and mobile app", note: "Shared backend, two front ends", low: 340000, high: 650000, weeks: 11 },
];

export const ACCOUNTS: Option[] = [
  { id: "none", label: "No accounts", low: 0, high: 0, weeks: 0 },
  { id: "basic", label: "Phone or email sign-in", low: 25000, high: 45000, weeks: 1 },
  { id: "roles", label: "Roles and permissions", note: "Admin, staff, customer", low: 55000, high: 95000, weeks: 2 },
];

export const PAYMENTS: Option[] = [
  { id: "none", label: "No payments", low: 0, high: 0, weeks: 0 },
  { id: "one-time", label: "One-time payments", note: "Razorpay, UPI, cards", low: 35000, high: 60000, weeks: 1 },
  { id: "subscriptions", label: "Subscriptions or EMIs", low: 60000, high: 110000, weeks: 2 },
  { id: "payouts", label: "Payouts to sellers or riders", low: 90000, high: 160000, weeks: 3 },
];

export const ADMIN: Option[] = [
  { id: "none", label: "No admin panel", low: 0, high: 0, weeks: 0 },
  { id: "basic", label: "Basic admin", note: "See and edit records", low: 40000, high: 75000, weeks: 2 },
  { id: "advanced", label: "Operations dashboard", note: "Reports, exports, roles", low: 80000, high: 150000, weeks: 3 },
];

export const INTEGRATIONS: Option[] = [
  { id: "whatsapp", label: "WhatsApp", low: 20000, high: 35000, weeks: 1 },
  { id: "maps", label: "Maps and location", low: 30000, high: 55000, weeks: 1 },
  { id: "crm", label: "CRM or ERP", low: 50000, high: 90000, weeks: 2 },
  { id: "ai", label: "AI agent or chatbot", low: 60000, high: 120000, weeks: 2 },
  { id: "push", label: "Push notifications", low: 15000, high: 25000, weeks: 1 },
  { id: "analytics", label: "Analytics and reporting", low: 25000, high: 50000, weeks: 1 },
];

export const DESIGN: Option[] = [
  { id: "template", label: "Template-led", note: "Fast, consistent, lower cost", low: 0, high: 0, weeks: 0 },
  { id: "custom", label: "Custom design", note: "Designed for your product", low: 45000, high: 90000, weeks: 2 },
  { id: "motion", label: "Custom design with motion", note: "Interaction and animation work", low: 90000, high: 170000, weeks: 3 },
];

export const URGENCY: Option[] = [
  { id: "relaxed", label: "No fixed date", low: 0, high: 0, weeks: 0 },
  { id: "fixed", label: "Fixed launch date", note: "Sequenced to a date you name", low: 0, high: 0, weeks: 0 },
  { id: "urgent", label: "As soon as possible", note: "Parallel tracks, more people", low: 0, high: 0, weeks: 0 },
];

export interface Answers {
  platform: PlatformId;
  accounts: string;
  payments: string;
  admin: string;
  integrations: string[];
  design: string;
  urgency: string;
}

export interface Estimate {
  low: number;
  high: number;
  weeksLow: number;
  weeksHigh: number;
  team: string;
  drivers: string[];
}

const pick = (list: Option[], id: string) => list.find((o) => o.id === id) ?? list[0];

export function estimate(a: Answers): Estimate {
  const platform = pick(PLATFORMS, a.platform);
  const accounts = pick(ACCOUNTS, a.accounts);
  const payments = pick(PAYMENTS, a.payments);
  const admin = pick(ADMIN, a.admin);
  const design = pick(DESIGN, a.design);
  const chosen = INTEGRATIONS.filter((i) => a.integrations.includes(i.id));

  const addOns = [accounts, payments, admin, design, ...chosen];
  let low = platform.low + addOns.reduce((s, o) => s + o.low, 0);
  let high = platform.high + addOns.reduce((s, o) => s + o.high, 0);

  let weeks = platform.weeks + addOns.reduce((s, o) => s + o.weeks, 0);

  // Bigger builds carry more coordination cost than a straight sum suggests.
  if (addOns.filter((o) => o.low > 0).length >= 5) {
    low = Math.round(low * 1.1);
    high = Math.round(high * 1.1);
    weeks += 1;
  }
  if (a.urgency === "urgent") {
    low = Math.round(low * 1.15);
    high = Math.round(high * 1.2);
    weeks = Math.max(3, Math.round(weeks * 0.75));
  }

  const weeksLow = Math.max(2, Math.round(weeks * 0.85));
  const weeksHigh = Math.max(weeksLow + 2, Math.round(weeks * 1.35));

  const team = [
    design.low > 0 ? "1 designer" : null,
    weeks > 12 ? "2 engineers" : "1-2 engineers",
    weeks > 8 ? "1 QA" : null,
  ].filter(Boolean).join(", ");

  const drivers: string[] = [];
  if (payments.id !== "none") drivers.push("Payments add reconciliation, refunds and testing against real transactions.");
  if (a.integrations.includes("ai")) drivers.push("An AI agent needs your content and rules before it can be built, not after.");
  if (a.admin === "advanced") drivers.push("An operations dashboard usually grows once your team starts using it.");
  if (a.urgency === "urgent") drivers.push("An urgent launch compresses the timeline but not the review time, so it costs more.");
  if (a.design === "motion") drivers.push("Motion work is the part most often underestimated in app quotes.");

  return { low, high, weeksLow, weeksHigh, team, drivers };
}

export const inr = (n: number) => "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n);
