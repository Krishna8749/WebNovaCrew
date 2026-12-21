import { useRef } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema, ServiceSchema, FAQSchema } from "@/components/seo/SchemaMarkup";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { ContactFaq } from "@/components/sections/contact/ContactFaq";
import { useInkWave, INK_REST } from "@/components/ui/useInkWave";
import { MobileHero, MobileOfferings } from "@/components/services/MobileSections";
import { MobileRest } from "@/components/services/MobileLowerSections";
import { WhoItsFor, WhyUs, slotImage } from "@/components/services/ExtraSections";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { CommerceHero, CommerceOfferings } from "@/components/services/CommerceSections";
import { SeoHero, SeoOfferings } from "@/components/services/SeoSections";
import { DesignHero, DesignOfferings } from "@/components/services/DesignSections";
import { BackendHero, BackendOfferings } from "@/components/services/BackendSections";
import { LOGO, Squiggle, ease, iconFor, reveal } from "@/components/services/shared";
import { SERVICES, SERVICE_PHOTOS, getService, type Service, type ServiceVisualKind } from "@/data/services";
import { APPS, LAZZYBUY_PLATFORM } from "@/data/apps";

/* Each service's signature shape, the same ones used on the /services hero. */
const FORM: Record<ServiceVisualKind, { w: number; h: number; radius: string; rotate: number; ring?: boolean }> = {
  web: { w: 300, h: 300, radius: "0 100% 0 0", rotate: 0 },
  mobile: { w: 140, h: 330, radius: "999px", rotate: -20 },
  commerce: { w: 290, h: 290, radius: "999px", rotate: 0 },
  seo: { w: 160, h: 320, radius: "999px 0 0 999px", rotate: 0 },
  design: { w: 220, h: 300, radius: "999px 999px 0 0", rotate: 10 },
  backend: { w: 280, h: 280, radius: "999px", rotate: 0, ring: true },
};

/** The page photo: the service photo, or a slot to fill for pages that have none yet. */
const photoFor = (s: Service) => SERVICE_PHOTOS[s.slug] ?? slotImage(s.slug, "hero");

/** White concave corners around a notch, so the cut-out looks carved into the photo (homepage card detail). */
const NOTCH_CORNER = "radial-gradient(circle at 0 0, transparent 1.25rem, #ffffff calc(1.25rem + 0.5px))";

/* ---------- Hero ---------- */

/*
 * Left: the service name in the ink-wave type, promise, summary and the three highlights.
 * Right: the service photo in a white frame with the homepage's notched corner, the
 * service's shape behind it in its accent, and two small cards with real facts in front.
 * The layers drift a little against the pointer (--px/--py on the header).
 */
function Hero({ s }: { s: Service }) {
  const title = useRef<HTMLHeadingElement>(null);
  useInkWave(title);
  const f = FORM[s.visual];
  const tools = s.stack.slice(0, 3).map((t) => t.name).join(", ");
  const drift = (d: number) => ({ transform: `translate(calc(var(--px, 0) * ${-d}px), calc(var(--py, 0) * ${-d}px))` });
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  return (
    <header className="relative overflow-hidden border-b border-line pt-[72px]" style={{ background: `linear-gradient(180deg, #ffffff 0%, ${s.tint} 100%)` }} onPointerMove={onMove}>
      <div className="sect relative">
        <div className="wrap pb-16 pt-8 sm:pt-10 lg:pb-24">
          <Link href="/services" asChild>
            <a className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink/55 transition-colors hover:text-ink">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> All services
            </a>
          </Link>

          <div className="mt-10 grid gap-16 lg:mt-12 lg:grid-cols-12 lg:items-center lg:gap-10">
            {/* Copy */}
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="lg:col-span-6">
              <h1 ref={title} className="font-display !text-[clamp(2.6rem,5vw,4.6rem)] !leading-[1.02] tracking-[-0.045em] text-ink" style={{ fontWeight: INK_REST }}>
                <span className="sr-only">{s.name}</span>
                <span aria-hidden="true">{Array.from(s.name).map((ch, k) => <span key={k} data-l="">{ch}</span>)}</span>
              </h1>
              <p className="mt-6 font-display text-[clamp(1.2rem,1.8vw,1.45rem)] font-medium leading-snug tracking-[-0.02em] text-ink/75">{s.tagline}</p>
              <p className="mt-4 max-w-[34rem] text-[16.5px] leading-relaxed text-ink/60">{s.summary}</p>

              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
                {s.highlights.map((h, i) => (
                  <li key={h} className="flex items-center gap-2 text-[15px] font-semibold text-ink/80">
                    <span className={`inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full text-white ${i % 2 ? "bg-signal" : "bg-brand"}`} aria-hidden="true">
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/contact" asChild>
                  <a className="inline-flex h-[52px] items-center gap-2 rounded-full px-7 font-semibold text-white transition-[filter] hover:brightness-110" style={{ backgroundColor: s.accent }}>
                    Start a project <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Link>
                <a href="#what-we-build" className="inline-flex h-[52px] items-center rounded-full border border-line bg-white px-7 font-semibold text-ink transition-colors hover:border-ink/30">
                  What we build
                </a>
              </div>
            </motion.div>

            {/* Visual */}
            <div className="relative mx-auto h-[360px] w-full max-w-[560px] sm:h-[440px] lg:col-span-6 lg:h-[500px]" aria-hidden="true">
              <div className="absolute right-0 top-0 transition-transform duration-700 ease-out" style={drift(26)}>
                <motion.div
                  className="origin-center scale-[0.62] sm:scale-[0.8] lg:scale-100"
                  initial={{ opacity: 0, rotate: f.rotate - 60 }}
                  animate={{ opacity: 1, rotate: f.rotate }}
                  transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.15 }}
                >
                  <span className="block" style={{ width: f.w, height: f.h, borderRadius: f.radius, ...(f.ring ? { border: `52px solid ${s.accent}` } : { backgroundColor: s.accent }) }} />
                </motion.div>
              </div>

              <motion.div
                className="absolute bottom-0 left-[6%] right-[8%] top-[13%]"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease }}
              >
                <div className="h-full transition-transform duration-700 ease-out" style={drift(10)}>
                  <div className="relative h-full rounded-[30px] bg-white p-2 shadow-[0_40px_80px_-48px_rgba(22,24,29,0.45)] ring-1 ring-line">
                    <div className="relative h-full overflow-hidden rounded-[23px]">
                      <ImageSlot src={photoFor(s)} size="1200 × 1100 px" className="h-full w-full" />
                      <span className="absolute bottom-0 right-0 rounded-tl-[1.25rem] bg-white pl-2.5 pt-2.5">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full text-white" style={{ backgroundColor: s.accent }}>
                          <ArrowUpRight className="h-5 w-5" />
                        </span>
                      </span>
                      <span className="absolute bottom-[3.625rem] right-0 h-5 w-5" style={{ background: NOTCH_CORNER }} />
                      <span className="absolute bottom-0 right-[3.625rem] h-5 w-5" style={{ background: NOTCH_CORNER }} />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Fact cards */}
              <motion.div className="absolute -left-2 top-[4%] sm:-left-6" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.55, ease }}>
                <div className="rounded-[18px] bg-white px-4 py-3.5 shadow-[0_24px_50px_-30px_rgba(22,24,29,0.45)] ring-1 ring-line transition-transform duration-700 ease-out" style={drift(38)}>
                  <p className="text-[12.5px] font-medium text-ink/50">Built with</p>
                  <p className="mt-0.5 text-[14.5px] font-semibold text-ink">{tools}</p>
                </div>
              </motion.div>
              <motion.div className="absolute -left-2 bottom-[10%] sm:-left-10" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.7, ease }}>
                <div className="flex items-center gap-3.5 rounded-[18px] bg-white py-3 pl-3 pr-5 shadow-[0_24px_50px_-30px_rgba(22,24,29,0.45)] ring-1 ring-line transition-transform duration-700 ease-out" style={drift(48)}>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] font-display text-[22px] font-semibold text-white" style={{ backgroundColor: s.accent }}>{s.offerings.length}</span>
                  <span className="text-[13.5px] font-semibold leading-snug text-ink">Kinds of project<br /><span className="font-medium text-ink/50">we take on</span></span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ---------- Sections ---------- */

/*
 * What we build: a bento where each card has its own character, all content visible, and
 * every offering has its icon. 1st: large, with the service photo. 2nd: solid accent with
 * the service shape cropped off its corner. 3rd: service tint. The rest: white cards in one
 * row with a faint large icon that fill with the tint on hover. No lift, no added shadow.
 */
/** Icon tile; tone "light" sits on white/tint cards, "onAccent" on the solid accent card. */
function IconTile({ title, icon, tone = "light" }: { title: string; icon?: string; tone?: "light" | "onAccent" }) {
  const Icon = iconFor(title, icon);
  return (
    <span
      className={`inline-flex h-12 w-12 items-center justify-center rounded-[14px] transition-[background-color,color,rotate] duration-300 group-hover:-rotate-6 ${
        tone === "onAccent" ? "bg-white/15 text-white group-hover:bg-white group-hover:text-[var(--c)]" : "bg-[var(--t)] text-[var(--c)] group-hover:bg-[var(--c)] group-hover:text-white"
      }`}
      aria-hidden="true"
    >
      <Icon className="h-[22px] w-[22px]" strokeWidth={1.9} />
    </span>
  );
}

/** Large faint copy of the icon in a card corner. */
function GhostIcon({ title, icon, className = "" }: { title: string; icon?: string; className?: string }) {
  const Icon = iconFor(title, icon);
  return <Icon className={`pointer-events-none absolute -bottom-9 -right-9 -z-10 h-32 w-32 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-12 group-hover:scale-110 ${className}`} strokeWidth={1.2} aria-hidden="true" />;
}

const SPAN_REST: Record<number, string> = { 1: "lg:col-span-12", 2: "lg:col-span-6", 3: "lg:col-span-4" };

function Offerings({ s }: { s: Service }) {
  const f = FORM[s.visual];
  const [first, second, third, ...rest] = s.offerings;
  const vars = { "--c": s.accent, "--t": s.tint } as React.CSSProperties;
  const title = "font-display !text-[22px] !font-semibold !leading-[1.15] tracking-[-0.02em]";
  const desc = "mt-2.5 !text-[15px] leading-relaxed";

  return (
    <section id="what-we-build" className="sect panel-y scroll-mt-20">
      <div className="wrap">
        <SectionHead title={<>What we <Squiggle>build</Squiggle></>} text="Every project starts from your business, not a template. This is the work we take on most." />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12" style={vars}>
          {/* 1: feature card with the photo */}
          <motion.li {...reveal(0)} className="group flex flex-col rounded-[28px] bg-white p-2 ring-1 ring-line transition-[box-shadow] duration-300 hover:ring-[var(--c)] sm:col-span-2 lg:col-span-7 lg:row-span-2">
            <div className="px-6 pb-6 pt-6 sm:px-8 sm:pt-8">
              <IconTile title={first.title} icon={first.icon} />
              <h3 className={`${title} mt-6 !text-[clamp(1.6rem,2.4vw,2.1rem)] text-ink transition-colors duration-300 group-hover:text-[var(--c)]`}>{first.title}</h3>
              <p className={`${desc} max-w-[30rem] text-ink/60`}>{first.desc}</p>
            </div>
            <div className="relative mt-auto h-[220px] overflow-hidden rounded-[22px] sm:h-[260px] lg:h-auto lg:flex-1">
              <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"><ImageSlot src={photoFor(s)} size="1200 × 1100 px" className="h-full w-full" /></div>
            </div>
          </motion.li>

          {/* 2: solid accent with the service shape */}
          {second && (
            <motion.li {...reveal(1)} className="group relative isolate flex min-h-[230px] flex-col overflow-hidden rounded-[28px] p-7 text-white sm:p-8 lg:col-span-5" style={{ backgroundColor: s.accent }}>
              <span
                className="absolute -bottom-24 -right-24 -z-10 opacity-20 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-[25deg] group-hover:scale-110"
                style={{ width: f.w, height: f.h, borderRadius: f.radius, rotate: `${f.rotate}deg`, ...(f.ring ? { border: "52px solid #fff" } : { backgroundColor: "#fff" }) }}
                aria-hidden="true"
              />
              <IconTile title={second.title} icon={second.icon} tone="onAccent" />
              <span className="min-h-8 flex-1" />
              <h3 className={`${title} text-white`}>{second.title}</h3>
              <p className={`${desc} max-w-[24rem] text-white/80`}>{second.desc}</p>
            </motion.li>
          )}

          {/* 3: service tint */}
          {third && (
            <motion.li {...reveal(2)} className="group relative isolate flex min-h-[230px] flex-col overflow-hidden rounded-[28px] bg-signal-soft p-7 ring-1 ring-transparent transition-[box-shadow] duration-300 [--c:var(--color-signal)] hover:ring-[var(--c)] sm:p-8 lg:col-span-5">
              <GhostIcon title={third.title} icon={third.icon} className="text-[var(--c)] opacity-[0.08]" />
              <span className="[--t:#ffffff]"><IconTile title={third.title} icon={third.icon} /></span>
              <span className="min-h-8 flex-1" />
              <h3 className={`${title} text-ink transition-colors duration-300 group-hover:text-[var(--c)]`}>{third.title}</h3>
              <p className={`${desc} max-w-[24rem] text-ink/60`}>{third.desc}</p>
            </motion.li>
          )}

          {/* The rest: white cards, tint flood on hover */}
          {rest.map((o, i) => (
            <motion.li
              key={o.title}
              {...reveal(i)}
              className={`group relative isolate overflow-hidden rounded-[28px] bg-white p-7 ring-1 ring-line transition-[box-shadow] duration-300 hover:ring-[var(--c)] sm:p-8 ${SPAN_REST[rest.length] ?? "lg:col-span-4"}`}
            >
              <span className="absolute left-7 top-7 -z-10 h-6 w-6 scale-0 rounded-full bg-[var(--t)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[40] sm:left-8 sm:top-8" aria-hidden="true" />
              <GhostIcon title={o.title} icon={o.icon} className="text-[var(--c)] opacity-[0.06]" />
              <IconTile title={o.title} icon={o.icon} />
              <h3 className={`${title} mt-7 text-ink transition-colors duration-300 group-hover:text-[var(--c)]`}>{o.title}</h3>
              <p className={`${desc} pr-12 text-ink/60`}>{o.desc}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Included({ s }: { s: Service }) {
  const f = FORM[s.visual];
  return (
    <section className="sect panel-y border-y border-line bg-tint-plain">
      <div className="wrap grid gap-6 lg:grid-cols-2">
        <div className="pop !rounded-[28px] p-7 hover:!translate-x-0 hover:!translate-y-0 hover:!shadow-[5px_5px_0_0_var(--pop)] sm:p-10">
          <h2 className="t-h2">What's <Squiggle>included</Squiggle></h2>
          <ul className="mt-9 grid gap-x-8 sm:grid-cols-2">
            {s.features.map((ft, i) => (
              <li key={ft} className="flex items-start gap-3 border-t border-line py-3.5 text-[15.5px] text-ink/80">
                <span className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white ${i % 2 ? "bg-signal" : "bg-brand"}`}><Check className="h-3 w-3" strokeWidth={3} /></span>
                {ft}
              </li>
            ))}
          </ul>
        </div>
        {/* Quote card, with the service shape cropped off its corner */}
        <div className="relative isolate flex flex-col overflow-hidden rounded-[28px] p-7 text-white sm:p-10" style={{ backgroundColor: s.accent }}>
          <span className="absolute -right-10 -top-10 -z-10 h-36 w-36 rounded-full bg-signal" aria-hidden="true" />
          <span
            className="absolute -bottom-16 -right-16 -z-10 opacity-20"
            style={{ width: f.w, height: f.h, borderRadius: f.radius, rotate: `${f.rotate}deg`, ...(f.ring ? { border: "52px solid #fff" } : { backgroundColor: "#fff" }) }}
            aria-hidden="true"
          />
          <p className="text-[15px] font-medium text-white/75">Before we start</p>
          <p className="mt-2 font-display text-[clamp(2.2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em]">A written quote</p>
          <p className="mt-5 text-[15px] leading-relaxed text-white/85">After a short discovery call you get the scope, the timeline and the cost in writing, with no hidden charges.</p>
          <span className="flex-1" />
          <Link href="/contact" asChild>
            <a className="group mt-8 inline-flex h-12 items-center justify-between gap-4 self-start rounded-full bg-white pl-6 pr-1.5 font-semibold text-ink">
              Get a quote
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-signal text-white transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
            </a>
          </Link>
        </div>
      </div>
    </section>
  );
}

/*
 * Tools we use: one card per group, the tools set in a dock of real logos. Hovering a
 * logo magnifies it and, a little, its neighbours (CSS only). Official marks live in
 * /public/logos (Simple Icons, CC0, in brand colour); tools without a published mark
 * get their initials instead of an invented logo.
 */
function Stack({ s }: { s: Service }) {
  const groups = Array.from(new Set(s.stack.map((t) => t.group)));
  return (
    <section className="sect panel-y">
      <div className="wrap">
        <SectionHead title="Tools we use" text="Proven tools, chosen for your project rather than out of habit." />
        <div className={`mt-12 grid gap-4 sm:grid-cols-2 ${groups.length === 3 ? "lg:grid-cols-3" : ""}`}>
          {groups.map((g, gi) => {
            const tools = s.stack.filter((t) => t.group === g);
            return (
              <motion.div key={g} {...reveal(gi)} className="flex flex-col rounded-[28px] bg-surface p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display !text-[20px] !font-semibold tracking-[-0.02em] text-ink">{g}</h3>
                  <span className="text-[13.5px] text-ink/45">{tools.length} {tools.length === 1 ? "tool" : "tools"}</span>
                </div>
                <ul className="stack-dock mt-6 flex flex-1 flex-wrap items-end justify-center gap-x-5 gap-y-5 rounded-[22px] bg-white px-5 pb-4 pt-7 ring-1 ring-line">
                  {tools.map((t) => (
                    <li key={t.name} className="flex w-[76px] flex-col items-center gap-2.5">
                      <span className="dock-tile flex h-16 w-16 items-center justify-center rounded-[18px] bg-surface ring-1 ring-line">
                        {LOGO[t.name] ? (
                          <img src={`/logos/${LOGO[t.name]}.svg`} alt="" width={34} height={34} className="h-[34px] w-[34px] object-contain" loading="lazy" />
                        ) : (
                          <span className="font-display text-[19px] font-bold tracking-[-0.03em]" style={{ color: s.accent }} aria-hidden="true">
                            {t.name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2)}
                          </span>
                        )}
                      </span>
                      <span className="text-center text-[13px] font-semibold leading-tight text-ink/70">{t.name}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
      <style>{`
        .stack-dock .dock-tile { transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s; transform-origin: 50% 100%; }
        .stack-dock li:hover .dock-tile { transform: translateY(-6px) scale(1.28); box-shadow: 0 14px 28px -18px rgba(22,24,29,.45); }
        .stack-dock li:hover + li .dock-tile, .stack-dock li:has(+ li:hover) .dock-tile { transform: translateY(-2px) scale(1.1); }
        @media (prefers-reduced-motion: reduce) { .stack-dock .dock-tile { transition: none; } }
      `}</style>
    </section>
  );
}

function Process({ s }: { s: Service }) {
  return (
    <section className="sect panel-y border-y border-line" style={{ backgroundColor: `color-mix(in srgb, ${s.tint} 60%, white)` }}>
      <div className="wrap">
        <h2 className="t-h2">How the project <Squiggle>runs</Squiggle></h2>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-5 md:gap-4 md:pb-10">
                    {s.process.map((p, i) => (
            <motion.li key={p.title} {...reveal(i)} className={`pop relative flex gap-4 p-5 md:block ${i % 2 ? "pop-coral md:translate-y-10" : ""}`}>
              <span className={`relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-[16px] font-semibold text-white ${i % 2 ? "bg-signal" : "bg-brand"}`}>
                {i + 1}
              </span>
              <span className="md:mt-5 md:block">
                <span className="block font-display text-[18px] font-semibold text-ink">{p.title}</span>
                <span className="mt-1.5 block text-[14.5px] leading-relaxed text-ink/60">{p.desc}</span>
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Real apps we shipped, as proof for the app and commerce services. */
function Proof({ s }: { s: Service }) {
  const apps = s.visual === "commerce" ? LAZZYBUY_PLATFORM : s.visual === "mobile" ? APPS : [];
  if (!apps.length) return null;
  return (
    <section id="apps-we-shipped" className="sect panel-y scroll-mt-20">
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="t-h2">{s.visual === "commerce" ? "Our own commerce platform" : "Apps we've shipped"}</h2>
          <Link href="/portfolio" asChild><a className="group inline-flex items-center gap-2 font-semibold text-ink hover:text-brand">See the portfolio <ArrowUpRight className="h-4 w-4" /></a></Link>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((a) => (
            <li key={a.slug}>
              <Link href={`/portfolio/${a.slug}`} asChild>
                <a className="group flex items-center gap-4 rounded-[22px] p-4 ring-1 ring-line transition-[box-shadow] hover:ring-ink/20" style={{ backgroundColor: a.tint }}>
                  <img src={a.icon} alt="" className="h-14 w-14 shrink-0 rounded-[16px] ring-1 ring-black/5 transition-transform group-hover:-rotate-3" />
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-ink">{a.name}</span>
                    <span className="block truncate text-[13px] text-ink/55">{a.category}, {a.stats[0]}</span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-ink/35" />
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Other services: photo cards with the homepage notch, no prices. */
function OtherServices({ s }: { s: Service }) {
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  return (
    <section className="sect panel-y border-t border-line bg-tint-plain">
      <div className="wrap">
        <h2 className="t-h2">Other services</h2>
        <ul className={`mt-10 grid gap-4 sm:grid-cols-2 ${others.length > 5 ? "lg:grid-cols-6" : "lg:grid-cols-5"}`}>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/services/${o.slug}`} asChild>
                <a
                  className="group flex h-full flex-col rounded-[22px] bg-white p-2 ring-1 ring-line transition-[box-shadow] duration-300 hover:ring-[var(--c)]"
                  style={{ "--c": o.accent } as React.CSSProperties}
                >
                  <span className="relative block h-[130px] overflow-hidden rounded-[16px]">
                    <img src={SERVICE_PHOTOS[o.slug]} alt="" className="h-full w-full object-cover" loading="lazy" />
                    <span className="absolute bottom-0 right-0 rounded-tl-[1rem] bg-white pl-2 pt-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink transition-colors duration-300 group-hover:bg-[var(--c)] group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                      </span>
                    </span>
                    <span className="absolute bottom-[2.75rem] right-0 h-4 w-4" style={{ background: "radial-gradient(circle at 0 0, transparent 1rem, #ffffff calc(1rem + 0.5px))" }} aria-hidden="true" />
                    <span className="absolute bottom-0 right-[2.75rem] h-4 w-4" style={{ background: "radial-gradient(circle at 0 0, transparent 1rem, #ffffff calc(1rem + 0.5px))" }} aria-hidden="true" />
                  </span>
                  <span className="px-3 pb-3 pt-4 font-display text-[16.5px] font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-[var(--c)]">{o.name}</span>
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

type Section = (props: { s: Service }) => React.ReactNode;
/* Rest, when set, replaces the shared sections below "What we build"; it places its children (the "why us" section) before its FAQ. */
type RestSection = (props: { s: Service; children?: React.ReactNode }) => React.ReactNode;
const VARIANT: Record<ServiceVisualKind, { Hero: Section; Offerings: Section; Rest?: RestSection }> = {
  web: { Hero, Offerings },
  mobile: { Hero: MobileHero, Offerings: MobileOfferings, Rest: MobileRest },
  commerce: { Hero: CommerceHero, Offerings: CommerceOfferings },
  seo: { Hero: SeoHero, Offerings: SeoOfferings },
  design: { Hero: DesignHero, Offerings: DesignOfferings },
  backend: { Hero: BackendHero, Offerings: BackendOfferings },
};

export function ServiceDetailPage({ slug }: { slug: string }) {
  const found = getService(slug);
  if (!found) return null;
  // Service pages differ in layout and style, never in colour: every page uses the brand blue.
  const s: Service = { ...found, accent: "#2F5BEA", tint: "#eef3fe" };
  const V = VARIANT[s.visual];
  const url = `https://www.webnovacrew.com${s.path ?? `/services/${s.slug}`}`;
  const parent = s.path?.startsWith("/locations") ? { name: "Locations", url: "https://www.webnovacrew.com/locations" } : { name: "Services", url: "https://www.webnovacrew.com/services" };
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO title={s.seo.title} description={s.seo.description} keywords={s.seo.keywords} />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        parent,
        { name: s.name, url },
      ]} />
      <ServiceSchema serviceName={s.name} serviceDescription={s.summary} serviceUrl={url} />
      <FAQSchema faqs={s.faqs} />

      <Navbar />
      {/* Each service gets its own hero and "What we build"; the rest is shared unless the page has its own. */}
      <V.Hero s={s} />
      <V.Offerings s={s} />
      <WhoItsFor s={s} />
      {V.Rest ? <V.Rest s={s}><WhyUs s={s} /></V.Rest> : (
        <>
          <Included s={s} />
          <Stack s={s} />
          <Process s={s} />
          <Proof s={s} />
          <WhyUs s={s} />
          <div className="border-t border-line"><ContactFaq faqs={s.faqs} /></div>
          <OtherServices s={s} />
        </>
      )}
      <FinalCTA />
      <Footer />
    </div>
  );
}
