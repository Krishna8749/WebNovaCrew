import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight, ShoppingBag, Store, Bike } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/seo/SchemaMarkup";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { APPS, LAZZYBUY_PLATFORM, type ShippedApp } from "@/data/apps";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------- Hero: a phone home screen with our apps on it ---------- */

function HomeScreen() {
  return (
    <div className="relative mx-auto w-[300px] sm:w-[330px]">
      {/* Phone */}
      <div className="relative rounded-[46px] bg-white p-3 ring-1 ring-line">
        <div className="relative overflow-hidden rounded-[36px] bg-[linear-gradient(160deg,#eef3fe_0%,#f7e8fb_55%,#e4f3e9_100%)] px-5 pb-6 pt-4">
          {/* Status bar */}
          <div className="flex items-center justify-between text-[12px] font-semibold text-ink">
            <span>9:41</span>
            <span className="h-[18px] w-[72px] rounded-full bg-ink/90" aria-hidden="true" />
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-2.5 w-4 rounded-[3px] ring-1 ring-ink/70" />
            </span>
          </div>
          <p className="mt-6 text-center font-display text-[34px] font-semibold tracking-[-0.03em] text-ink">Web Nova Crew</p>
          <p className="text-center text-[12px] font-medium text-ink/50">{APPS.length} apps on Google Play</p>

          {/* App grid */}
          <ul className="mt-7 grid grid-cols-3 gap-x-3 gap-y-5">
            {APPS.map((a, i) => (
              <motion.li
                key={a.slug}
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 22, delay: 0.35 + i * 0.08 }}
              >
                <Link href={`/portfolio/${a.slug}`} asChild>
                  <a className="group flex flex-col items-center gap-1.5">
                    <img src={a.icon} alt="" className="h-[60px] w-[60px] rounded-[16px] ring-1 ring-black/5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105" />
                    <span className="w-full truncate text-center text-[11px] font-medium text-ink/80">{a.name.replace("LazzyBuy ", "")}</span>
                  </a>
                </Link>
              </motion.li>
            ))}
          </ul>

          {/* Dock */}
          <div className="mx-auto mt-8 flex w-fit gap-3 rounded-[22px] bg-white/60 p-2.5 backdrop-blur-sm" aria-hidden="true">
            {APPS.slice(0, 4).map((a) => (
              <img key={a.slug} src={a.icon} alt="" className="h-11 w-11 rounded-[12px] ring-1 ring-black/5" />
            ))}
          </div>
          <span className="mx-auto mt-4 block h-1 w-24 rounded-full bg-ink/70" aria-hidden="true" />
        </div>
      </div>
      {/* Floating tag */}
      <motion.span
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.5, ease }}
        className="absolute -left-6 top-[38%] -rotate-6 rounded-full bg-brand px-3.5 py-1.5 text-[12px] font-semibold text-white ring-4 ring-[#f3f6fe] sm:-left-12"
      >
        Built by us
      </motion.span>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(180deg,#f8faff_0%,#eef3fe_100%)] pt-[72px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_20%_35%,rgba(255,255,255,0.95),transparent_70%)]" />
        <div className="absolute right-[2%] top-[12%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(47,91,234,0.12),transparent_65%)]" />
      </div>
      <div className="sect relative">
        <div className="wrap grid gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-0 lg:pb-24 lg:pt-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="text-center lg:col-span-7 lg:pr-16 lg:text-left">
            <p className="text-sm font-medium text-ink/50">Portfolio</p>
            <h1 className="mt-4 font-display !text-[clamp(2.3rem,4.6vw,4.4rem)] !font-medium !leading-[1.05] tracking-[-0.04em] text-ink">
              Apps we've built and <span className="font-semibold text-brand">shipped</span>.
            </h1>
            <p className="t-lead mx-auto mt-6 max-w-[32rem] lg:mx-0">
              {APPS.length} Android apps live on Google Play, from a Lucknow property app to a three-app shopping and delivery platform.
            </p>
            <ul className="mx-auto mt-8 grid max-w-md grid-cols-3 divide-x divide-line rounded-[20px] bg-white ring-1 ring-line lg:mx-0">
              {[
                { v: String(APPS.length), l: "Apps live" },
                { v: "3", l: "Apps, one platform" },
                { v: "5.0★", l: "Play Store ratings" },
              ].map((s) => (
                <li key={s.l} className="px-4 py-4 text-center">
                  <p className="font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-ink">{s.v}</p>
                  <p className="mt-1.5 text-[12px] text-ink/50">{s.l}</p>
                </li>
              ))}
            </ul>
          </motion.div>
          <div className="lg:col-span-5">
            <HomeScreen />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Work cards ---------- */

function AppCard({ app, index }: { app: ShippedApp; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease }}
    >
      <Link href={`/portfolio/${app.slug}`} asChild>
        <a className="group flex h-full flex-col overflow-hidden rounded-[28px] bg-white ring-1 ring-line transition-[box-shadow] duration-500 hover:ring-[color-mix(in_srgb,var(--a)_35%,transparent)]" style={{ "--a": app.accent } as React.CSSProperties}>
          {/* Stage */}
          <span className="relative flex aspect-[5/4] items-center justify-center overflow-hidden" style={{ backgroundColor: app.tint }}>
            {[1, 0.72, 0.46].map((k, i) => (
              <span
                key={k}
                className="absolute rounded-full border transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                style={{ width: `${k * 92}%`, aspectRatio: "1", borderColor: `color-mix(in srgb, ${app.accent} ${12 + i * 6}%, transparent)`, borderStyle: i === 1 ? "dashed" : "solid" }}
                aria-hidden="true"
              />
            ))}
            <img src={app.icon} alt={`${app.name} app icon`} className="relative h-28 w-28 rounded-[28px] ring-1 ring-black/5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:-rotate-3 group-hover:scale-105" loading="lazy" />
            <span className="absolute left-4 top-4 rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-ink">No. {String(index + 1).padStart(2, "0")}</span>
            <span className="absolute right-4 top-4 rounded-full bg-white/80 px-2.5 py-1 text-[11.5px] font-semibold" style={{ color: app.accent }}>{app.category}</span>
          </span>
          {/* Text */}
          <span className="flex flex-1 flex-col p-6">
            <span className="flex items-start justify-between gap-4">
              <span>
                <span className="block font-display text-[21px] font-semibold tracking-[-0.01em] text-ink">{app.name}</span>
                <span className="mt-1 block text-[14.5px] text-ink/55">{app.tagline}</span>
              </span>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 ring-line transition-colors group-hover:bg-[var(--a)] group-hover:text-white group-hover:ring-transparent">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </span>
            <span className="flex-1" aria-hidden="true" />
            <span className="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
              <span className="rounded-full bg-surface px-2.5 py-1 text-[12px] font-medium text-ink/70 ring-1 ring-line">Android</span>
              {app.stats.map((s) => (
                <span key={s} className="rounded-full bg-surface px-2.5 py-1 text-[12px] font-medium text-ink/70 ring-1 ring-line">{s}</span>
              ))}
            </span>
          </span>
        </a>
      </Link>
    </motion.li>
  );
}

/* ---------- LazzyBuy: one platform, three apps ---------- */

const PLATFORM_ROLES = [
  { icon: ShoppingBag, who: "Customers", does: "order essentials and track them live" },
  { icon: Store, who: "Stores", does: "see incoming orders and manage stock" },
  { icon: Bike, who: "Riders", does: "accept orders and deliver them" },
];

function Platform() {
  return (
    <section className="sect panel-y border-y border-line bg-tint-plain">
      <div className="wrap">
        <SectionHead title="One platform, three apps" text="LazzyBuy is a full quick-commerce system: a shopping app, a store app and a rider app that work on the same orders." />
        <div className="relative mt-14">
          {/* Connector line behind the three cards (desktop) */}
          <svg className="pointer-events-none absolute inset-x-[16%] top-[76px] hidden h-4 w-[68%] lg:block" viewBox="0 0 680 16" preserveAspectRatio="none" fill="none" aria-hidden="true">
            <motion.path d="M0 8 H680" stroke="#1a7a4a" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 7" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }} />
          </svg>
          <ol className="relative grid gap-4 lg:grid-cols-3">
            {LAZZYBUY_PLATFORM.map((app, i) => {
              const role = PLATFORM_ROLES[i];
              const Icon = role.icon;
              return (
                <li key={app.slug}>
                  <Link href={`/portfolio/${app.slug}`} asChild>
                    <a className="group flex h-full flex-col items-center rounded-[28px] bg-white p-8 text-center ring-1 ring-line transition-[box-shadow] hover:ring-[#1a7a4a]/35">
                      <span className="font-mono text-[12px] font-semibold text-[#1a7a4a]">Step {i + 1}</span>
                      <img src={app.icon} alt={`${app.name} app icon`} className="mt-4 h-24 w-24 rounded-[24px] ring-4 ring-[#eef3fe] transition-transform duration-500 group-hover:-translate-y-1" />
                      <span className="mt-6 font-display text-[20px] font-semibold text-ink">{app.name}</span>
                      <span className="mt-2 inline-flex items-center gap-2 text-[14.5px] text-ink/60">
                        <Icon className="h-4 w-4 text-[#1a7a4a]" />
                        <span><span className="font-semibold text-ink">{role.who}</span> {role.does}</span>
                      </span>
                    </a>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO
        title="Portfolio - Apps We've Built and Shipped"
        description="Android apps built by Web Nova Crew and live on Google Play: Estato, the LazzyBuy shopping, seller and delivery apps, TeraDisk Player and Expensay."
        keywords="app development portfolio, android apps lucknow, mobile app projects, quick commerce app, real estate app lucknow, flutter apps"
      />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        { name: "Portfolio", url: "https://www.webnovacrew.com/portfolio" },
      ]} />

      <Navbar />
      <Hero />

      <section className="sect panel-y">
        <div className="wrap">
          <SectionHead title="Selected work" text="Every app here is live on Google Play. Open one to see what it does and how it fits together." />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {APPS.map((a, i) => <AppCard key={a.slug} app={a} index={i} />)}
          </ul>
        </div>
      </section>

      <Platform />
      <FinalCTA />
      <Footer />
    </div>
  );
}
