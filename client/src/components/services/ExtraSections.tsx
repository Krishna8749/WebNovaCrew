import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import type { Service } from "@/data/services";
import { Squiggle, reveal } from "@/components/services/shared";

/*
 * Two sections every service page has, driven by the page's content:
 *  - WhoItsFor: the answer-first intro and the kinds of business the service suits.
 *  - WhyUs: reasons to choose us, and the contact strip.
 * Both follow homepage patterns (Industries tabs, Why-us tiles) in the site's two colours
 * (blue and coral). The WhoItsFor image is a slot: drop a file with the shown name into
 * /public/images/services and it replaces the placeholder.
 */

/** Image for a slot on a service page, e.g. slotImage("flutter-app-development", "who"). */
export const slotImage = (slug: string, slot: string) => `/images/services/${slug}-${slot}.webp`;

const WHO_MS = 5000;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Same pattern as the homepage Industries tabs: the kinds of business as numbered tabs on
 * the left (the blue block slides to the active one and fills as a timer), and one image on
 * the right whose glass card shows the active audience. Rotates on its own, pauses on hover.
 */
export function WhoItsFor({ s }: { s: Service }) {
  const audience = s.audience ?? [];
  const n = audience.length;
  const [active, setActive] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % n);
    }, WHO_MS);
    return () => clearInterval(t);
  }, [n]);

  if (!n) return null;
  const a = audience[active];

  return (
    <section className="sect panel-y border-t border-line bg-tint-violet">
      <div
        className="wrap grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
      >
        <div>
          <h2 className="t-h2">Who this is <Squiggle>for</Squiggle></h2>
          {s.intro && <p className="t-lead mt-6">{s.intro}</p>}

          <div className="mt-9 grid gap-px overflow-hidden rounded-[12px] bg-line ring-1 ring-line" role="tablist" aria-label="Who this is for">
            {audience.map((x, i) => {
              const on = i === active;
              return (
                <button
                  key={x.title}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`relative flex items-center gap-4 bg-white px-5 py-4 text-left transition-colors duration-300 ${on ? "text-white" : "text-ink hover:bg-brand-soft hover:text-brand"}`}
                >
                  {on && (
                    <motion.span layoutId={`who-pill-${s.slug}`} className="absolute inset-0 overflow-hidden bg-brand" transition={{ type: "spring", stiffness: 380, damping: 32 }}>
                      <motion.span
                        key={`who-timer-${active}`}
                        className="absolute inset-y-0 left-0 w-full origin-left bg-white/15"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: WHO_MS / 1000, ease: "linear" }}
                      />
                    </motion.span>
                  )}
                  <span className={`relative font-mono text-[12px] font-semibold ${on ? "text-white/70" : "text-signal"}`}>{pad(i + 1)}</span>
                  <span className="relative flex-1 font-display text-[17px] font-semibold leading-snug">{x.title}</span>
                  <ArrowUpRight className={`relative h-4 w-4 shrink-0 transition-opacity ${on ? "opacity-100" : "opacity-0"}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Image with a glass card for the active audience */}
        <motion.div {...reveal(1)} className="relative overflow-hidden rounded-[12px] ring-1 ring-line">
          <ImageSlot src={slotImage(s.slug, "who")} size="1200 × 1200 px" className="aspect-[4/5] w-full sm:aspect-square" />
          <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_0%_100%,rgba(47,91,234,0.35),transparent_60%)]" aria-hidden="true" />

          <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 font-mono text-[12px] text-ink/70 ring-1 ring-white backdrop-blur-md">
            <span className="font-semibold text-brand">{pad(active + 1)}</span>
            <span className="h-px w-5 bg-ink/25" />
            {pad(n)}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-4 left-4 right-4 overflow-hidden rounded-[16px] bg-white/90 p-5 text-ink shadow-[0_8px_24px_-16px_rgba(22,26,43,0.25)] ring-1 ring-white/70 backdrop-blur-xl sm:p-6"
            >
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand to-signal" aria-hidden="true" />
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-brand">Built for</span>
              <h3 className="mt-1 font-display !text-[1.4rem] !font-semibold leading-tight">{a.title}</h3>
              <p className="mt-2 !text-[15px] leading-relaxed text-ink/70">{a.desc}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export function WhyUs({ s }: { s: Service }) {
  if (!s.reasons?.length) return null;
  return (
    <section className="sect panel-y border-t border-line">
      <div className="wrap">
        {/* Heading and intro side by side in equal halves, then the four promise tiles (the
            homepage "Why us" tiles) in a full-width 2x2 grid, joined at the centre by the crew badge. */}
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-16">
          <h2 className="t-h2">Why choose Web Nova Crew for {s.short}</h2>
          <p className="t-lead">A small studio in Lucknow. You talk to the people who build your project.</p>
        </div>

        <div className="mt-10 md:mt-12">
          <div className="relative grid gap-3 sm:grid-cols-2">
            {s.reasons.map((r, i) => (
              <motion.article
                key={r.title}
                {...reveal(i)}
                style={{ "--c": i % 2 ? "#FF6B4A" : "#2F5BEA" } as React.CSSProperties}
                className="group relative isolate flex flex-col gap-4 overflow-hidden rounded-[20px] bg-surface p-5 ring-1 ring-line transition-[box-shadow] duration-500 hover:ring-[color-mix(in_srgb,var(--c)_35%,transparent)] lg:flex-row"
              >
                {/* Colour wash that spreads out from behind the number on hover */}
                <span
                  className="absolute left-[42px] top-[42px] -z-10 h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[color-mix(in_srgb,var(--c)_9%,white)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[16]"
                  aria-hidden="true"
                />
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-white font-display text-[15px] font-bold text-[var(--c)] ring-1 ring-[color-mix(in_srgb,var(--c)_25%,transparent)] transition-colors duration-300 group-hover:bg-[var(--c)] group-hover:text-white" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display !text-[17px] !font-semibold !leading-snug text-ink transition-colors duration-300 group-hover:text-[var(--c)]">{r.title}</h3>
                  <p className="mt-1 !text-[14px] leading-relaxed text-ink/60">{r.desc}</p>
                </div>
              </motion.article>
            ))}

            {/* Centre badge where the four tiles meet */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 sm:block" aria-hidden="true">
              <span className="absolute inset-0 animate-[spin_14s_linear_infinite] rounded-full border border-dashed border-brand/40 motion-reduce:animate-none" />
              <span className="absolute inset-[6px] flex items-center justify-center rounded-full bg-brand font-display text-[13px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(47,91,234,0.9)] ring-4 ring-paper">
                NC
              </span>
            </div>
          </div>
        </div>

        {/* Contact strip: the homepage tear-off ticket shape, in soft coral (stub, perforation, main) */}
        <motion.div {...reveal()} className="relative mt-14 flex flex-col overflow-hidden rounded-[22px] border border-signal/20 bg-signal-soft transition-transform duration-300 hover:-rotate-[0.4deg] sm:flex-row">
          {/* Stub */}
          <div className="flex items-center justify-between gap-4 px-6 py-5 sm:w-48 sm:flex-col sm:items-start sm:justify-center sm:py-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">Reply in</span>
            <span className="font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-ink">24 hrs</span>
            <span className="text-[13px] text-ink/55">Written quote</span>
          </div>

          {/* Perforation: dashed line with half-circle notches cut at each end */}
          <div className="relative border-t-2 border-dashed border-signal/30 sm:border-l-2 sm:border-t-0" aria-hidden="true">
            <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-signal/20 bg-paper" />
            <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-signal/20 bg-paper sm:-bottom-3 sm:-left-3 sm:right-auto sm:top-auto" />
          </div>

          {/* Main */}
          <div className="flex flex-1 flex-col gap-5 px-6 py-6 sm:px-10 sm:py-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-display !text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">Have a project in mind?</p>
              <p className="mt-2 max-w-xl !text-[15px] leading-relaxed text-ink/60">Tell us what you need. We reply within 24 hours, and you get a written quote after a short call.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/contact" asChild>
                <a className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand pl-6 pr-2 font-semibold text-white transition-colors hover:bg-brand-deep">
                  Get a quote
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Link>
              <a href="https://wa.me/919872364476" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2.5 rounded-full border border-ink/15 bg-white px-5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand">
                <img src="/logos/whatsapp.svg" alt="" width={20} height={20} className="h-5 w-5" /> WhatsApp us
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
