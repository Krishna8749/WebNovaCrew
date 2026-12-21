import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { variantSet } from "@/lib/images";
import { INDUSTRIES } from "./data";

const AUTO_MS = 4500;
const ease = [0.22, 1, 0.36, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

/** Option 1: a row of industry tabs, and one large image with a glass info card. */
export function IndustriesTabs() {
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const showcase = useRef<HTMLDivElement>(null);
  const n = INDUSTRIES.length;

  useEffect(() => {
    const t = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % n);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [n]);

  const ind = INDUSTRIES[active];
  const go = (d: number) => setActive((a) => (a + d + n) % n);

  // Hover spotlight: track the pointer in CSS variables (no re-render).
  const track = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = showcase.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
      {/* Tabs: a full-width bar, one cell per industry with a line between each.
          The blue block slides to the active cell; the lighter fill inside it is the timer. */}
      <div
        className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] bg-line ring-1 ring-line sm:grid-cols-3 lg:grid-cols-6"
        role="tablist"
        aria-label="Industries"
      >
          {INDUSTRIES.map((x, i) => {
            const on = i === active;
            return (
              <button
                key={x.name}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(i)}
                className={`relative flex items-center justify-center gap-2 bg-white px-4 py-3.5 text-sm font-semibold transition-colors duration-300 ${on ? "text-white" : "text-ink/60 hover:bg-brand-soft hover:text-brand"}`}
              >
                {on && (
                  <motion.span layoutId="industry-pill" className="absolute inset-0 overflow-hidden bg-brand" transition={{ type: "spring", stiffness: 380, damping: 32 }}>
                    <motion.span
                      key={`timer-${active}`}
                      className="absolute inset-y-0 left-0 w-full origin-left bg-white/15"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
                    />
                  </motion.span>
                )}
                <x.Icon className="relative h-4 w-4" />
                <span className="relative">{x.name}</span>
              </button>
            );
          })}
      </div>

      {/* Showcase */}
      <div ref={showcase} onMouseMove={track} className="group/show relative mt-4 overflow-hidden rounded-[12px] ring-1 ring-line [--mx:50%] [--my:50%]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={ind.name}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 0.5 }, scale: { duration: AUTO_MS / 1000 + 1, ease: "easeOut" } }}
          >
            <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/show:scale-[1.04]">
              <ImageSlot src={ind.image} srcSet={variantSet(ind.image, [480, 800])} sizes="(min-width: 640px) 60vw, 92vw" fallback={ind.demo} size="1400 × 900" className="aspect-[4/5] w-full sm:aspect-[16/8]" />
            </div>
          </motion.div>
        </AnimatePresence>
        {/* Soft blue wash from the bottom-left so the card always reads well */}
        <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_0%_100%,rgba(47,91,234,0.35),transparent_60%)]" />

        {/* Hover: a soft light and a blueprint grid that only show around the cursor */}
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/show:opacity-100"
          style={{ background: "radial-gradient(320px circle at var(--mx) var(--my), rgba(255,255,255,0.28), transparent 70%)" }}
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/show:opacity-100"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            WebkitMaskImage: "radial-gradient(220px circle at var(--mx) var(--my), #000, transparent 75%)",
            maskImage: "radial-gradient(220px circle at var(--mx) var(--my), #000, transparent 75%)",
          }}
          aria-hidden="true"
        />

        {/* Counter */}
        <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-white/85 px-3.5 py-1.5 font-mono text-[12px] text-ink/70 ring-1 ring-white backdrop-blur-md sm:right-6 sm:top-6">
          <span className="font-semibold text-brand">{pad(active + 1)}</span>
          <span className="h-px w-5 bg-ink/25" />
          {pad(n)}
        </div>

        {/* Prev / next */}
        <div className="absolute bottom-6 right-6 hidden gap-2 sm:flex">
          {[
            { d: -1, Icon: ArrowLeft, label: "Previous industry" },
            { d: 1, Icon: ArrowRight, label: "Next industry" },
          ].map(({ d, Icon, label }) => (
            <button
              key={d}
              type="button"
              aria-label={label}
              onClick={() => go(d)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/85 text-ink ring-1 ring-white backdrop-blur-md transition-colors hover:bg-brand hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>

        {/* Glass info card */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={ind.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.45, delay: 0.1, ease }}
            className="absolute bottom-4 left-4 right-4 overflow-hidden rounded-[16px] bg-white/90 p-5 text-ink shadow-[0_8px_24px_-16px_rgba(22,26,43,0.25)] ring-1 ring-white/70 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md sm:p-6"
          >
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-[#7C3AED] to-[#FF6B4A]" />
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-brand text-white shadow-[0_10px_20px_-10px_rgba(47,91,234,0.9)]">
                <ind.Icon className="h-5 w-5" />
              </span>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-brand">Industry {pad(active + 1)}</span>
                <h3 className="font-display !text-2xl !font-semibold leading-tight">{ind.name}</h3>
              </div>
            </div>
            <p className="mt-3 !text-[15px] leading-relaxed text-ink/70">{ind.desc}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {ind.builds.map((b, i) => (
                <motion.li
                  key={b}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.08, ease }}
                  className="flex items-center gap-2 rounded-full bg-brand-soft py-1 pl-1 pr-3 text-[13px] font-medium text-ink"
                >
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white font-mono text-[10px] font-semibold text-brand">{i + 1}</span>
                  {b}
                </motion.li>
              ))}
            </ul>
            <Link href="/contact" asChild>
              <a className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand">
                Plan your {ind.name.toLowerCase()} project
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </a>
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
