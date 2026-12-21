import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, BellRing, ChartLine, CreditCard, Languages, LayoutDashboard, Lock, MapPin, MessageCircle, Plug, WifiOff,
  type LucideIcon,
} from "lucide-react";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { APPS } from "@/data/apps";
import { SERVICES, SERVICE_PHOTOS, type Service } from "@/data/services";
import { LOGO, ease, reveal } from "@/components/services/shared";

/*
 * Mobile App Development page, everything below "What we build". Each section borrows
 * one thing from a phone: features as home-screen icons, the tools in a dock, the steps
 * as stairs up to the stores, our apps as a store chart, questions as a list with the
 * answer beside it, and the other services set inline in large type.
 */

/* ---------- What's included: features as home-screen icons ---------- */

const FEATURE_ICON: Record<string, LucideIcon> = {
  "Login and security": Lock, "Push notifications": BellRing, "Payment gateway integration": CreditCard, "GPS and location services": MapPin,
  "Real-time chat": MessageCircle, "Analytics and reporting": ChartLine, "Offline mode": WifiOff, "Multi-language support": Languages,
  "Admin dashboard": LayoutDashboard, "API development and integration": Plug,
};

function Included({ s }: { s: Service }) {
  return (
    <section className="sect panel-y border-y border-line bg-tint-plain">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="t-h2">What's included</h2>
          <p className="t-lead mt-5">The features most apps need, ready to build into yours.</p>
          <div className="mt-9 border-t border-ink/15 pt-8">
            <p className="!text-[15px] font-medium text-ink/55">Before we start</p>
            <p className="mt-1.5 font-display !text-[clamp(2.2rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--c)]">A written quote</p>
            <p className="mt-4 max-w-[22rem] !text-[15px] leading-relaxed text-ink/60">After a short discovery call you get the scope, the timeline and the cost in writing, with no hidden charges.</p>
            <Link href="/contact" asChild>
              <a className="group mt-7 inline-flex h-12 items-center gap-4 rounded-full bg-[var(--c)] pl-6 pr-1.5 font-semibold text-white">
                Get a quote
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[var(--c)] transition-transform group-hover:rotate-45"><ArrowUpRight className="h-4 w-4" /></span>
              </a>
            </Link>
          </div>
        </div>

        <ul className="grid grid-cols-2 content-center gap-x-4 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5 lg:pl-6">
          {s.features.map((ft, i) => {
            const Icon = FEATURE_ICON[ft] ?? Plug;
            return (
              <motion.li key={ft} {...reveal(i % 5)} className="m-icon flex flex-col items-center gap-3.5 text-center">
                <span className="m-jiggle inline-flex h-[84px] w-[84px] items-center justify-center rounded-[24%] bg-white text-[var(--c)] shadow-[0_22px_40px_-28px_rgba(22,24,29,0.5)] ring-1 ring-line transition-colors duration-300" aria-hidden="true">
                  <Icon className="h-8 w-8" strokeWidth={1.7} />
                </span>
                <span className="max-w-[9rem] text-[14.5px] font-semibold leading-snug text-ink/80">{ft}</span>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Tools we use: one dock ---------- */

function Stack({ s }: { s: Service }) {
  const groups = Array.from(new Set(s.stack.map((t) => t.group)));
  return (
    <section className="sect panel-y">
      <div className="wrap">
        <SectionHead title="Tools we use" text="Proven tools, chosen for your project rather than out of habit." />
        <motion.div {...reveal()} className="mt-14 flex justify-center">
          <div className="m-dock inline-flex max-w-full flex-wrap items-end justify-center gap-y-7 rounded-[36px] bg-surface px-3 pb-5 pt-5 ring-1 ring-line sm:px-5">
            {groups.map((g, gi) => (
              <div key={g} className={`px-4 sm:px-5 ${gi > 0 ? "sm:border-l sm:border-line" : ""}`}>
                <p className="text-center !text-[13px] font-semibold text-ink/45">{g}</p>
                <ul className="mt-5 flex items-end justify-center gap-3">
                  {s.stack.filter((t) => t.group === g).map((t) => (
                    <li key={t.name} className="flex w-[68px] flex-col items-center gap-2.5">
                      <span className="dock-tile flex h-16 w-16 items-center justify-center rounded-[18px] bg-white ring-1 ring-line">
                        <img src={`/logos/${LOGO[t.name]}.svg`} alt="" width={34} height={34} className="h-[34px] w-[34px] object-contain" loading="lazy" />
                      </span>
                      <span className="whitespace-nowrap text-[12.5px] font-semibold text-ink/70">{t.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- How the project runs: stairs up to the stores ---------- */

function Process({ s }: { s: Service }) {
  const last = s.process.length - 1;
  return (
    <section className="sect panel-y border-y border-line" style={{ backgroundColor: `color-mix(in srgb, ${s.tint} 60%, white)` }}>
      <div className="wrap">
        <SectionHead title="How the project runs" text="Five steps, from the first call to your app live in the stores." />
        <ol className="mt-14 grid gap-8 md:grid-cols-5 md:items-end md:gap-4">
          {s.process.map((p, i) => (
            <motion.li
              key={p.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.16, ease }}
              className="flex gap-4 md:block"
            >
              <motion.span
                className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-[24%] font-display text-[20px] font-semibold ring-1 ring-line"
                initial={{ backgroundColor: "#ffffff", color: s.accent }}
                whileInView={{ backgroundColor: s.accent, color: "#ffffff" }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.3 }}
              >
                {i + 1}
              </motion.span>
              <div className="md:mt-5">
                <h3 className="font-display !text-[19px] !font-semibold !leading-snug tracking-[-0.01em] text-ink">{p.title}</h3>
                <p className="mt-1.5 !text-[14.5px] leading-relaxed text-ink/60">{p.desc}</p>
              </div>
              {/* The stair under the step; the last one is the stores */}
              <div
                className={`mt-6 hidden items-end justify-center gap-2 rounded-t-[22px] pb-4 md:flex ${i === last ? "bg-[var(--c)]" : "bg-white ring-1 ring-line"}`}
                style={{ height: 34 + i * 38 }}
                aria-hidden="true"
              >
                {i === last && ["googleplay", "appstore"].map((l) => (
                  <span key={l} className="inline-flex h-11 w-11 items-center justify-center rounded-[13px] bg-white">
                    <img src={`/logos/${l}.svg`} alt="" width={24} height={24} className="h-6 w-6 object-contain" loading="lazy" />
                  </span>
                ))}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Apps we've shipped: a store chart ---------- */

function Proof() {
  return (
    <section id="apps-we-shipped" className="sect panel-y scroll-mt-20">
      <div className="wrap">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="t-h2">Apps we've shipped</h2>
          <Link href="/portfolio" asChild><a className="group inline-flex items-center gap-2 font-semibold text-ink hover:text-brand">See the portfolio <ArrowUpRight className="h-4 w-4" /></a></Link>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-x-14 border-t border-ink/15 md:grid-cols-2">
          {APPS.map((a, i) => (
            <motion.li key={a.slug} {...reveal(i % 2)} className="min-w-0 border-b border-line">
              <Link href={`/portfolio/${a.slug}`} asChild>
                <a className="m-icon group flex items-center gap-4 py-5 sm:gap-5">
                  <span className="w-6 shrink-0 font-display text-[22px] font-semibold text-ink/30 transition-colors duration-300 group-hover:text-[var(--c)]" aria-hidden="true">{i + 1}</span>
                  <img src={a.icon} alt="" width={72} height={72} className="m-jiggle h-16 w-16 shrink-0 rounded-[24%] ring-1 ring-black/5 sm:h-[72px] sm:w-[72px]" loading="lazy" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[19px] font-semibold tracking-[-0.01em] text-ink">{a.name}</span>
                    <span className="block truncate text-[14.5px] text-ink/60">{a.tagline}</span>
                    <span className="mt-0.5 block truncate text-[13px] text-ink/45">{a.category} · {a.stats.join(" · ")}</span>
                  </span>
                  <span className="hidden h-9 shrink-0 items-center rounded-full bg-[var(--t)] px-5 sm:inline-flex text-[13.5px] font-bold tracking-[0.02em] text-[var(--c)] transition-colors duration-300 group-hover:bg-[var(--c)] group-hover:text-white">VIEW</span>
                </a>
              </Link>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Common questions: the list, with the answer beside it ---------- */

function Faq({ s }: { s: Service }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="sect panel-y border-t border-line">
      <div className="wrap">
        <SectionHead
          title="Common questions"
          text={<>Something else on your mind?{" "}<a href="https://wa.me/919872364476" target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">Ask us on WhatsApp</a>.</>}
        />
        {/* Below lg each answer opens under its question; from lg it shows in the panel on the right. */}
        <ul className="relative mt-12 lg:min-h-[430px]">
          {s.faqs.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.question} className="border-t border-line last:border-b lg:w-[45%]">
                <button type="button" onClick={() => setOpen(i)} aria-expanded={on} className="flex w-full items-center gap-4 py-5 text-left">
                  <span className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[24%] font-display text-[15px] font-semibold transition-colors duration-300 ${on ? "bg-[var(--c)] text-white" : "bg-surface text-ink/50"}`} aria-hidden="true">{i + 1}</span>
                  <span className={`flex-1 font-display text-[18px] font-semibold leading-snug transition-colors duration-300 sm:text-[20px] ${on ? "text-[var(--c)]" : "text-ink"}`}>{f.question}</span>
                  <ArrowRight className={`hidden h-5 w-5 shrink-0 text-[var(--c)] transition-[opacity,translate] duration-300 lg:block ${on ? "opacity-100" : "-translate-x-2 opacity-0"}`} aria-hidden="true" />
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:absolute lg:inset-y-0 lg:right-0 lg:w-[50%] lg:!grid-rows-[1fr] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 lg:pointer-events-none"}`}>
                  <div className="overflow-hidden lg:flex lg:flex-col lg:justify-center lg:rounded-[40px] lg:bg-[var(--t)] lg:px-12 lg:py-10">
                    <p className="hidden !text-[15px] font-semibold text-[var(--c)] lg:block">{f.question}</p>
                    <p className="pb-6 pl-14 !text-[16px] leading-relaxed text-ink/65 lg:mt-4 lg:p-0 lg:font-display lg:!text-[clamp(1.2rem,1.65vw,1.5rem)] lg:leading-[1.45] lg:tracking-[-0.01em] lg:text-ink">{f.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Other services: set inline in large type ---------- */

function Others({ s }: { s: Service }) {
  const others = SERVICES.filter((o) => o.slug !== s.slug);
  return (
    <section className="sect panel-y border-t border-line bg-tint-plain">
      <div className="wrap">
        <h2 className="font-display !text-[19px] !font-semibold !leading-none tracking-[-0.01em] text-ink/55">Other services</h2>
        <ul className="mt-7 font-display text-[clamp(1.8rem,4.4vw,3.8rem)] font-semibold leading-[1.25] tracking-[-0.04em] text-ink">
          {others.map((o, i) => (
            <li key={o.slug} className="inline">
              <Link href={`/services/${o.slug}`} asChild>
                <a className="group transition-colors duration-300 hover:text-[var(--c)]">
                  {/* The photo stays on the same line as the first word of its name */}
                  <span className="whitespace-nowrap">
                    <img src={SERVICE_PHOTOS[o.slug]} alt="" className="mr-[0.22em] inline-block h-[0.95em] w-[0.95em] rounded-[24%] object-cover align-[-0.14em] ring-1 ring-black/5 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" loading="lazy" />
                    {o.name.split(" ")[0]}
                  </span>{" "}
                  {o.name.split(" ").slice(1).join(" ")}
                </a>
              </Link>
              {i < others.length - 1 && <span className="mx-[0.32em] text-[var(--c)]" aria-hidden="true">/</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- All of them, in page order ---------- */

export function MobileRest({ s, children }: { s: Service; children?: React.ReactNode }) {
  return (
    <div style={{ "--c": s.accent, "--t": s.tint } as React.CSSProperties}>
      <Included s={s} />
      <Stack s={s} />
      <Process s={s} />
      <Proof />
      {children}
      <Faq s={s} />
      <Others s={s} />
      <style>{`
        @keyframes m-jiggle { 0%,100% { transform: rotate(0) } 25% { transform: rotate(-4deg) } 75% { transform: rotate(4deg) } }
        .m-icon:hover .m-jiggle { animation: m-jiggle .28s ease-in-out infinite; }
        li.m-icon:hover .m-jiggle { background-color: var(--c); color: #fff; }
        .m-dock .dock-tile { transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s; transform-origin: 50% 100%; }
        .m-dock li:hover .dock-tile { transform: translateY(-6px) scale(1.3); box-shadow: 0 14px 28px -18px rgba(22,24,29,.45); }
        .m-dock li:hover + li .dock-tile, .m-dock li:has(+ li:hover) .dock-tile { transform: translateY(-2px) scale(1.12); }
        @media (prefers-reduced-motion: reduce) { .m-icon:hover .m-jiggle { animation: none; } .m-dock .dock-tile { transition: none; } }
      `}</style>
    </div>
  );
}
