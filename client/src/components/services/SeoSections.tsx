import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { SectionHead } from "@/components/sections/home/SectionHead";
import type { Service } from "@/data/services";
import { HeroActions, HeroShell, ease, iconFor, reveal } from "@/components/services/shared";

/*
 * SEO & Digital Marketing page: its own hero and "What we build".
 * Hero: type only. "Get found" stays, the place changes (Google, Maps, AI search), and the
 * matching column below fills its bar while it is on. Offerings: a ranked list, like results.
 */

const PLACES: { phrase: string; title: string; text: string; logos?: string[] }[] = [
  { phrase: "on Google.", title: "Google Search", text: "Pages built to rank for the searches your customers actually type.", logos: ["google"] },
  { phrase: "in Maps.", title: "Google Maps", text: "A Business Profile and local pages that show up for searches near you." },
  { phrase: "in AI search.", title: "AI search", text: "Content structured so ChatGPT, Claude and Google's AI answers can find and cite you.", logos: ["openai", "claude"] },
];
const TURN_MS = 2600;

export function SeoHero({ s }: { s: Service }) {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setOn((v) => (v + 1) % PLACES.length), TURN_MS);
    return () => window.clearInterval(t);
  }, [held]);

  return (
    <HeroShell s={s}>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
        <h1 className="mt-10 font-display !font-semibold tracking-[-0.055em] text-ink">
          <span className="block !text-[19px] !leading-none tracking-[-0.01em] text-ink/55">{s.name}</span>
          <span className="sr-only">: {s.tagline}</span>
          <span className="mt-4 block text-[clamp(3.2rem,10.5vw,9.5rem)] leading-[0.94]" aria-hidden="true">
            <span className="block">Get found</span>
            <span className="block h-[1.02em] overflow-hidden" style={{ color: s.accent }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={on} className="block" initial={{ y: "0.6em", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-0.6em", opacity: 0 }} transition={{ duration: 0.38, ease }}>
                  {PLACES[on].phrase}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </h1>

        <div className="mt-8 grid gap-7 lg:grid-cols-12 lg:items-end">
          <p className="max-w-[38rem] text-[17px] leading-relaxed text-ink/65 lg:col-span-7">{s.summary}</p>
          <HeroActions s={s} secondary="What we do" className="lg:col-span-5 lg:justify-end" />
        </div>
      </motion.div>

      {/* The three places; the one in the headline fills its bar */}
      <ul className="mt-14 grid sm:grid-cols-3" style={{ "--c": s.accent } as React.CSSProperties} onPointerLeave={() => setHeld(false)}>
        {PLACES.map((p, i) => (
          <li
            key={p.title}
            className={`relative border-t border-ink/15 py-7 sm:px-7 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-l-line"}`}
            onPointerEnter={() => { setOn(i); setHeld(true); }}
          >
            <span
              className={`absolute inset-x-0 -top-px h-[3px] origin-left bg-[var(--c)] ${on === i ? "scale-x-100 transition-transform ease-linear" : "scale-x-0"}`}
              style={on === i && !held ? { transitionDuration: `${TURN_MS}ms` } : undefined}
              aria-hidden="true"
            />
            <span className="flex h-11 items-center gap-2" aria-hidden="true">
              {p.logos ? (
                p.logos.map((l) => (
                  <span key={l} className="inline-flex h-11 w-11 items-center justify-center rounded-[13px] bg-white ring-1 ring-line">
                    <img src={`/logos/${l}.svg`} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
                  </span>
                ))
              ) : (
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-[13px] bg-white text-[var(--c)] ring-1 ring-line"><MapPin className="h-[22px] w-[22px]" strokeWidth={1.9} /></span>
              )}
            </span>
            <h2 className={`mt-5 font-display !text-[22px] !font-semibold !leading-tight tracking-[-0.02em] transition-colors duration-300 ${on === i ? "text-[var(--c)]" : "text-ink"}`}>{p.title}</h2>
            <p className="mt-2 max-w-[22rem] !text-[15.5px] leading-relaxed text-ink/60">{p.text}</p>
          </li>
        ))}
      </ul>
    </HeroShell>
  );
}

/*
 * What we build, SEO version: the work as a ranked list, one full-width row each.
 * Hover tints the row, turns its number blue and nudges it along.
 */
export function SeoOfferings({ s }: { s: Service }) {
  return (
    <section id="what-we-build" className="sect panel-y scroll-mt-20">
      <div className="wrap">
        <SectionHead title="What we do" text="The work that gets a site found, done in order of impact." />
        <ol className="mt-12 border-t border-ink/15" style={{ "--c": s.accent, "--t": s.tint } as React.CSSProperties}>
          {s.offerings.map((o, i) => {
            const Icon = iconFor(o.title, o.icon);
            return (
              <motion.li key={o.title} {...reveal(i)} className="group relative isolate border-b border-line">
                <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[var(--t)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" aria-hidden="true" />
                <div className="grid items-center gap-x-6 gap-y-2 py-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 sm:grid-cols-12 sm:py-7 lg:group-hover:translate-x-5">
                  <span className="font-display text-[clamp(2.2rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.04em] text-ink/20 transition-colors duration-300 group-hover:text-[var(--c)] sm:col-span-1" aria-hidden="true">{i + 1}</span>
                  <h3 className="font-display !text-[clamp(1.35rem,2vw,1.7rem)] !font-semibold !leading-[1.15] tracking-[-0.02em] text-ink sm:col-span-5 lg:col-span-4">{o.title}</h3>
                  <p className="!text-[16px] leading-relaxed text-ink/60 sm:col-span-6 lg:col-span-6">{o.desc}</p>
                  <span className="hidden justify-self-end pr-5 text-ink/30 transition-colors duration-300 group-hover:text-[var(--c)] lg:col-span-1 lg:block" aria-hidden="true">
                    <Icon className="h-7 w-7" strokeWidth={1.6} />
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
