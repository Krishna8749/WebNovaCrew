import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { LAZZYBUY_PLATFORM } from "@/data/apps";
import { SERVICE_PHOTOS, type Service } from "@/data/services";
import { HeroActions, HeroShell, ease, iconFor, reveal } from "@/components/services/shared";

/*
 * E-Commerce Development page: its own hero and "What we build".
 * Hero: headline and copy side by side, a wide photo, and one order followed through
 * our own three LazzyBuy apps. Offerings: price tags hanging on a rail.
 */

/* What happens to an order, one step per LazzyBuy app (same order as LAZZYBUY_PLATFORM). */
const ORDER_STEPS = ["A customer orders", "The store packs it", "A rider delivers it"];

export function CommerceHero({ s }: { s: Service }) {
  return (
    <HeroShell s={s}>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h1 className="font-display !text-[clamp(2.8rem,6.2vw,5.8rem)] !font-semibold !leading-[0.98] tracking-[-0.05em] text-ink lg:col-span-7">{s.name}</h1>
        <div className="lg:col-span-5 lg:pb-2">
          <p className="font-display text-[clamp(1.2rem,1.8vw,1.45rem)] font-medium leading-snug tracking-[-0.02em] text-ink/75">{s.tagline}</p>
          <p className="mt-4 text-[16.5px] leading-relaxed text-ink/60">{s.summary}</p>
          <HeroActions s={s} className="mt-7" />
        </div>
      </motion.div>

      <div className="mt-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease }} className="relative h-[230px] overflow-hidden rounded-[30px] sm:h-[340px] lg:h-[430px]">
          <img src={SERVICE_PHOTOS[s.slug]} alt="" className="h-full w-full object-cover" />
          <p className="absolute left-4 top-4 mr-4 rounded-[18px] bg-white px-4 py-2 !text-[13.5px] font-semibold leading-snug text-ink sm:left-5 sm:top-5">LazzyBuy, our own platform: <br className="sm:hidden" />one order, three apps</p>
        </motion.div>

        {/* One order through the three LazzyBuy apps */}
        <ol className="relative z-10 mx-auto -mt-12 grid max-w-[1040px] gap-3 px-3 sm:-mt-16 sm:grid-cols-3 sm:px-6" style={{ "--c": s.accent } as React.CSSProperties}>
          {LAZZYBUY_PLATFORM.map((a, i) => (
            <motion.li key={a.slug} className="relative" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 + i * 0.12, ease }}>
              <Link href={`/portfolio/${a.slug}`} asChild>
                <a className="group block h-full rounded-[22px] bg-white p-5 shadow-[0_30px_60px_-40px_rgba(22,24,29,0.5)] ring-1 ring-line transition-[box-shadow] duration-300 hover:ring-[var(--c)]">
                  <span className="flex items-center gap-2.5 text-[13.5px] font-semibold text-ink/50">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--c)] text-[12.5px] text-white">{i + 1}</span>
                    Step {i + 1}
                  </span>
                  <span className="mt-3 block font-display text-[20px] font-semibold leading-tight tracking-[-0.02em] text-ink">{ORDER_STEPS[i]}</span>
                  <span className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                    <img src={a.icon} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-[13px] ring-1 ring-black/5 transition-transform duration-300 group-hover:-rotate-6" />
                    <span className="min-w-0">
                      <span className="block truncate text-[14.5px] font-semibold text-ink">{a.name}</span>
                      <span className="block truncate text-[13px] text-ink/55">{a.category}</span>
                    </span>
                  </span>
                </a>
              </Link>
              {i < ORDER_STEPS.length - 1 && (
                <span className="absolute -right-[22px] top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[var(--c)] ring-1 ring-line sm:inline-flex" aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </HeroShell>
  );
}

/*
 * What we build, commerce version: each kind of store is a price tag hanging from a rail.
 * Hover swings the tag from its string and fills it with the brand colour.
 */
export function CommerceOfferings({ s }: { s: Service }) {
  return (
    <section id="what-we-build" className="sect panel-y scroll-mt-20">
      <div className="wrap">
        <SectionHead title="What we build" text="From one branded store to a full marketplace. These are the e-commerce projects we take on most." />
        <ul className="tag-rail mt-14 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-3" style={{ "--c": s.accent, "--t": s.tint } as React.CSSProperties}>
          {s.offerings.map((o, i) => {
            const Icon = iconFor(o.title, o.icon);
            return (
              <motion.li key={o.title} {...reveal(i % 3)} className="group relative border-t border-ink/20 px-2 sm:px-3">
                <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/45" aria-hidden="true" />
                <div className="tag relative origin-top pt-10">
                  <span className="absolute left-1/2 top-0 z-10 h-[3.75rem] w-px bg-ink/30" aria-hidden="true" />
                  <div className="relative min-h-[270px] rounded-[28px] bg-white px-7 pb-7 pt-14 ring-1 ring-line transition-colors duration-300 group-hover:bg-[var(--c)] group-hover:ring-transparent">
                    <span className="absolute left-1/2 top-4 h-4 w-4 -translate-x-1/2 rounded-full bg-white ring-1 ring-ink/20" aria-hidden="true" />
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--t)] text-[var(--c)] transition-colors duration-300 group-hover:bg-white" aria-hidden="true">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={1.9} />
                    </span>
                    <h3 className="mt-10 font-display !text-[22px] !font-semibold !leading-[1.15] tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-white">{o.title}</h3>
                    <p className="mt-2.5 !text-[15px] leading-relaxed text-ink/60 transition-colors duration-300 group-hover:text-white/85">{o.desc}</p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
      <style>{`
        @keyframes tag-swing { 0%,100% { rotate: 0deg } 25% { rotate: 2.4deg } 60% { rotate: -1.4deg } 82% { rotate: .6deg } }
        .tag-rail li:hover .tag { animation: tag-swing .9s ease-in-out; }
        @media (prefers-reduced-motion: reduce) { .tag-rail li:hover .tag { animation: none; } }
      `}</style>
    </section>
  );
}
