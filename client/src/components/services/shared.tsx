import { Link } from "wouter";
import {
  AppWindow, ArrowLeft, ArrowUpRight, BarChart3, Bell, Bot, Boxes, Braces, Briefcase, Building2, Calendar, Camera, Car, ChartLine,
  ClipboardCheck, Cloud, CloudUpload, Component, CreditCard, Database, FileText, GitBranch, Globe, GraduationCap, Handshake, Headset,
  Home, Languages, Layers, LayoutTemplate, Link2, Lock, Map, MapPin, MessageCircle, Mic, MousePointerClick, Package, Palette, PenLine,
  Plug, Receipt, RefreshCw, Search, SearchCheck, Shirt, ShoppingBasket, ShoppingCart, Smartphone, Sparkles, Stethoscope, Store,
  TabletSmartphone, Truck, UserSearch, Users, Utensils, Workflow, Wrench, Zap,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/data/services";

/* Pieces shared by the service detail pages: icons, logos and the hero frame. */

export const ease = [0.22, 1, 0.36, 1] as const;
export const reveal = (i = 0) => ({ initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-40px" }, transition: { duration: 0.5, delay: i * 0.07, ease } });

/* An icon for each offering, by its title (titles are unique per service). */
const OFFER_ICON: Record<string, LucideIcon> = {
  "Progressive Web Apps": AppWindow, "Single Page Applications": Zap, "Business & enterprise apps": Building2, "SaaS platforms": Cloud,
  "Company websites": Globe, "Redesign & migration": RefreshCw, "Android apps": Smartphone, "iOS apps": TabletSmartphone,
  "Cross-platform apps": Layers, "Single-vendor store": Store, "Multi-vendor marketplace": Handshake, "B2B e-commerce": Briefcase,
  "Grocery & quick commerce": ShoppingBasket, "Fashion & lifestyle": Shirt, "Shopify & WooCommerce": ShoppingCart,
  "Technical SEO audits": SearchCheck, "On-page optimisation": FileText, "Local SEO": MapPin, "Content strategy": PenLine,
  "Link building & outreach": Link2, "Analytics & reporting": ChartLine, "User research": UserSearch,
  "Wireframes & prototypes": LayoutTemplate, "Visual design": Palette, "Interaction design": MousePointerClick,
  "Usability testing": ClipboardCheck, "Design systems": Component, "API development": Braces, "Database design": Database,
  "Cloud deployment": CloudUpload, "Microservices": Boxes, "Integrations": Plug, "DevOps & CI/CD": GitBranch,
};
/* Icons an offering can name in its data (offerings[].icon). */
const ICONS: Record<string, LucideIcon> = {
  AppWindow, BarChart3, Bell, Bot, Boxes, Braces, Briefcase, Building2, Calendar, Camera, Car, ChartLine, ClipboardCheck, Cloud,
  CloudUpload, Component, CreditCard, Database, FileText, GitBranch, Globe, GraduationCap, Handshake, Headset, Home, Languages, Layers,
  LayoutTemplate, Link2, Lock, Map, MapPin, MessageCircle, Mic, MousePointerClick, Package, Palette, PenLine, Plug, Receipt, RefreshCw,
  Search, SearchCheck, Shirt, ShoppingBasket, ShoppingCart, Smartphone, Sparkles, Stethoscope, Store, TabletSmartphone, Truck,
  UserSearch, Users, Utensils, Workflow, Wrench, Zap,
};
/** The icon an offering names, else the one mapped to its title, else a default. */
export const iconFor = (title: string, icon?: string) => (icon && ICONS[icon]) || OFFER_ICON[title] || Sparkles;

/* Official marks in /public/logos (Simple Icons, CC0, in brand colour), by tool name. */
export const LOGO: Record<string, string> = {
  React: "react", "Next.js": "nextjs", TypeScript: "typescript", "Node.js": "nodejs", Laravel: "laravel", PostgreSQL: "postgresql",
  MongoDB: "mongodb", AWS: "aws", Vercel: "vercel", Docker: "docker", Flutter: "flutter", "React Native": "react", Kotlin: "kotlin",
  Swift: "swift", Firebase: "firebase", "Google Play": "googleplay", "App Store": "appstore", Shopify: "shopify", WooCommerce: "woocommerce",
  Razorpay: "razorpay", Stripe: "stripe", "Search Console": "searchconsole", "Analytics 4": "googleanalytics", "Business Profile": "google",
  PageSpeed: "pagespeed", Semrush: "semrush", Figma: "figma", FigJam: "figma", Maze: "maze", Hotjar: "hotjar", Storybook: "storybook",
  Python: "python", Redis: "redis", "Google Cloud": "googlecloud",
};

/** A hand-drawn coral line under a word in a heading. */
export function Squiggle({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg className="absolute -bottom-[0.2em] left-0 h-[0.3em] w-full text-signal" viewBox="0 0 120 12" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M2 8c14-7 24 5 38-1s24-7 38-1 26 4 40-2" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

/** Hero frame every service page shares: white-to-tint background and the back link. */
export function HeroShell({ s, children }: { s: Service; children: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-line pt-[72px]" style={{ background: `linear-gradient(180deg, #ffffff 0%, ${s.tint} 100%)` }}>
      <div className="sect relative">
        <div className="wrap pb-16 pt-8 sm:pt-10 lg:pb-20">
          <Link href="/services" asChild>
            <a className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink/55 transition-colors hover:text-ink">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> All services
            </a>
          </Link>
          {children}
        </div>
      </div>
    </header>
  );
}

/** The two hero buttons. */
export function HeroActions({ s, secondary = "What we build", className = "" }: { s: Service; secondary?: string; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <Link href="/contact" asChild>
        <a className="inline-flex h-[52px] items-center gap-2 rounded-full px-7 font-semibold text-white transition-[filter] hover:brightness-110" style={{ backgroundColor: s.accent }}>
          Start a project <ArrowUpRight className="h-4 w-4" />
        </a>
      </Link>
      <a href="#what-we-build" className="inline-flex h-[52px] items-center rounded-full border border-line bg-white px-7 font-semibold text-ink transition-colors hover:border-ink/30">
        {secondary}
      </a>
    </div>
  );
}
