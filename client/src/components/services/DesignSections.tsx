import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { SERVICE_PHOTOS, type Service } from "@/data/services";
import { HeroActions, HeroShell, ease, iconFor, reveal } from "@/components/services/shared";

/*
 * UI/UX Design Services page: its own hero and "What we build".
 * Hero: the title starts as a wireframe (outline) and becomes the finished design (solid)
 * up to a handle that follows the pointer. Offerings: tilted artboards that straighten
 * and get selection handles on hover.
 */

export function DesignHero({ s }: { s: Service }) {
  const title = useRef<HTMLHeadingElement>(null);

  /* Intro: the design sweeps in from the left to a little past half. */
  useEffect(() => {
    const t = window.setTimeout(() => title.current?.style.setProperty("--split", "58%"), 350);
    return () => window.clearTimeout(t);
  }, []);
  const onMove = (e: React.PointerEvent<HTMLHeadingElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.dataset.live = "";
    el.style.setProperty("--split", `${Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)).toFixed(1)}%`);
  };

  return (
    <HeroShell s={s}>
      <h1
        ref={title}
        onPointerMove={onMove}
        className="wf relative mt-10 cursor-ew-resize select-none font-display !text-[clamp(3rem,9.6vw,9rem)] !font-semibold !leading-[0.95] tracking-[-0.055em]"
        style={{ "--split": "0%", "--c": s.accent } as React.CSSProperties}
      >
        <span className="sr-only">{s.name}</span>
        <span className="wf-outline block" aria-hidden="true">{s.name}</span>
        <span className="wf-solid absolute inset-0 block text-ink" aria-hidden="true">{s.name}</span>
        <span className="wf-handle absolute -bottom-3 -top-3 w-px bg-[var(--c)]" aria-hidden="true">
          <span className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-[var(--c)] bg-white shadow-[0_12px_24px_-14px_rgba(22,24,29,0.5)]" />
          <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--c)]" />
        </span>
      </h1>
      <p className="mt-6 flex justify-between text-[14px] font-semibold text-ink/50" aria-hidden="true">
        <span>Final design</span>
        <span>Wireframe</span>
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-center">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease }}>
          <p className="font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink">{s.tagline}</p>
          <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-ink/60">{s.summary}</p>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            {s.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-[15px] font-semibold text-ink/80">
                <span className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: s.accent }} aria-hidden="true">
                  <Check className="h-3 w-3" strokeWidth={3.5} />
                </span>
                {h}
              </li>
            ))}
          </ul>
          <HeroActions s={s} secondary="What we design" className="mt-9" />
        </motion.div>

        {/* The photo in an arch, with the same arch as an outline behind it */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25, ease }} className="relative mx-auto h-[340px] w-[270px] sm:h-[400px] sm:w-[320px]" aria-hidden="true">
          <span className="absolute inset-0 translate-x-5 translate-y-[-1.25rem] rounded-t-full border-[1.5px] border-b-0" style={{ borderColor: s.accent }} />
          <img src={SERVICE_PHOTOS[s.slug]} alt="" className="relative h-full w-full rounded-t-full object-cover" />
        </motion.div>
      </div>

      <style>{`
        .wf-outline { color: #fff; -webkit-text-stroke: max(.024em, 2.6px) rgba(22,24,29,.55); paint-order: stroke fill; clip-path: inset(-0.1em 0 -0.2em var(--split)); transition: clip-path 1.2s cubic-bezier(.22,1,.36,1); }
        .wf-solid { clip-path: inset(-0.1em calc(100% - var(--split)) -0.2em 0); transition: clip-path 1.2s cubic-bezier(.22,1,.36,1); }
        .wf-handle { left: var(--split); transition: left 1.2s cubic-bezier(.22,1,.36,1); }
        .wf[data-live] :is(.wf-outline, .wf-solid, .wf-handle) { transition-duration: .12s; transition-timing-function: linear; }
        @media (prefers-reduced-motion: reduce) { .wf-outline, .wf-solid, .wf-handle { transition: none; } }
      `}</style>
    </HeroShell>
  );
}

/* A small tilt for each artboard, so the set looks laid out by hand. */
const TILT = [-1.5, 1.2, -0.8, 1.4, -1.1, 0.8];

/*
 * What we build, design version: each offering is an artboard, slightly tilted. Hover
 * straightens it and selects it: brand outline with a handle on every corner.
 */
export function DesignOfferings({ s }: { s: Service }) {
  return (
    <section id="what-we-build" className="sect panel-y scroll-mt-20">
      <div className="wrap">
        <SectionHead title="What we design" text="From the first interview to a system your developers can build with." />
        <ul className="mt-14 grid gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3" style={{ "--c": s.accent, "--t": s.tint } as React.CSSProperties}>
          {s.offerings.map((o, i) => {
            const Icon = iconFor(o.title, o.icon);
            return (
              <motion.li key={o.title} {...reveal(i % 3)}>
                <div className="group relative transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:!rotate-0" style={{ rotate: `${TILT[i % TILT.length]}deg` }}>
                  <p className="mb-2 !text-[13.5px] font-semibold text-ink/45 transition-colors duration-300 group-hover:text-[var(--c)]" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
                  <div className="relative min-h-[250px] bg-white p-7 shadow-[0_26px_50px_-38px_rgba(22,24,29,0.5)] ring-1 ring-line transition-[box-shadow] duration-300 group-hover:ring-[1.5px] group-hover:ring-[var(--c)]">
                    {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((c) => (
                      <span key={c} className={`absolute ${c} h-2 w-2 border-[1.5px] border-[var(--c)] bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100`} aria-hidden="true" />
                    ))}
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--t)] text-[var(--c)] transition-colors duration-300 group-hover:bg-[var(--c)] group-hover:text-white" aria-hidden="true">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={1.9} />
                    </span>
                    <h3 className="mt-12 font-display !text-[22px] !font-semibold !leading-[1.15] tracking-[-0.02em] text-ink">{o.title}</h3>
                    <p className="mt-2.5 !text-[15px] leading-relaxed text-ink/60">{o.desc}</p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
