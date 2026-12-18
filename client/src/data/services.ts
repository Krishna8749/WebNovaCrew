/*
 * Service pages: the type every page's content follows, and the lists built from ./service-pages.
 */

export type ServiceVisualKind = "web" | "mobile" | "commerce" | "seo" | "design" | "backend";

export type Service = {
  slug: string;
  /** Page URL, when it is not /services/<slug>. */
  path?: string;
  name: string;
  short: string;
  visual: ServiceVisualKind;
  accent: string;
  tint: string;
  tagline: string;
  summary: string;
  /** Answer-first paragraph: what the service is, who it is for and what decides the timeline. */
  intro: string;
  highlights: string[];
  /** icon: a name from ICONS in components/services/shared.tsx. */
  offerings: { title: string; desc: string; icon?: string }[];
  features: string[];
  /** Who the service is for: business types or situations. */
  audience: { title: string; desc: string }[];
  /** Why choose us for this service. Facts only. */
  reasons: { title: string; desc: string }[];
  stack: { name: string; group: string }[];
  process: { title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
  seo: { title: string; description: string; keywords: string };
};

/** Photo for each service, shared by the services list and the service pages. */
export const SERVICE_PHOTOS: Record<string, string> = {
  "web-app-development": "/images/home/service-websites.webp",
  "mobile-app-development": "/images/home/service-mobile-apps.webp",
  "ecommerce-app-development": "/images/home/industry-ecommerce.webp?v=2",
  "seo-digital-marketing": "/images/home/service-seo.webp",
  "ui-ux-design": "/images/home/service-chatbots.webp",
  "backend-api-development": "/images/home/service-ai-agents.webp",
};

/*
 * Page content lives in ./service-pages/<slug>.ts, one file per page. The six core services
 * are listed on /services in the order below; every other file is an extra service page
 * (it has its own URL but is not listed on /services).
 */
const PAGES = Object.values(import.meta.glob<{ service: Service }>("./service-pages/*.ts", { eager: true })).map((m) => m.service);
const CORE = ["web-app-development", "mobile-app-development", "ecommerce-app-development", "seo-digital-marketing", "ui-ux-design", "backend-api-development"];

/** The six core services. */
export const SERVICES: Service[] = CORE.map((slug) => PAGES.find((p) => p.slug === slug)!);
/** Sub-service and industry pages. */
export const MORE_SERVICES: Service[] = PAGES.filter((p) => !CORE.includes(p.slug));

export const getService = (slug: string) => PAGES.find((s) => s.slug === slug);

/* FAQs for the /services overview page. */
export const SERVICES_FAQS = [
  { question: "What types of websites can you build?", answer: "Company websites, online stores, SaaS platforms, web applications, landing pages, blogs, and portals for education, healthcare and real estate, among others." },
  { question: "Can you redesign my existing website?", answer: "Yes. We review your current site, find what holds it back, and rebuild it with a modern, SEO-friendly design, migrating content without losing your search traffic." },
  { question: "Do you build native or cross-platform apps?", answer: "Both. For most projects we recommend Flutter, which runs on Android and iOS from one codebase. For apps that need deep device features, we build natively in Kotlin and Swift." },
  { question: "Can you integrate third-party services?", answer: "Yes: payment gateways (Razorpay, Stripe, KNET), CRMs, email and SMS tools, analytics, shipping providers and custom APIs." },
  { question: "Do you provide hosting and maintenance?", answer: "Yes. We host on AWS, Google Cloud or Vercel and handle domains, SSL, CDN, email setup, security updates and ongoing improvements." },
];
