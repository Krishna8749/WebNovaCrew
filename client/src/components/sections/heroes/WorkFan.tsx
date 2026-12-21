import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";

export type WorkItem = {
  src: string;
  demo: string;
  sector: string;
  title: string;
  href: string;
};

const AUTO_MS = 2500;
const ease = [0.22, 1, 0.36, 1] as const;

/* Placeholder colours for the light hero. */
const SLOT = "!bg-surface !text-ink/40";

/**
 * Compact "hand of cards": small project thumbnails fanned out like playing cards.
 * The active card lifts, straightens and shows its name. Auto-cycles; hover takes over.
 */
export function WorkFan({ items }: { items: WorkItem[] }) {
  const [active, setActive] = useState(0);
  const hovering = useRef(false);
  const n = items.length;
  const mid = (n - 1) / 2;

  useEffect(() => {
    const t = setInterval(() => {
      if (!hovering.current) setActive((a) => (a + 1) % n);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [n]);

  const current = items[active];

  return (
    <div className="mx-auto flex max-w-[1760px] flex-col items-center gap-8 px-5 sm:px-8 md:flex-row md:justify-between lg:px-14 2xl:px-20">
      {/* Left: label */}
      <div className="max-w-xs text-center md:text-left">
        <p className="text-sm font-semibold text-ink">Selected work</p>
        <p className="mt-1 text-sm text-ink/60">Real products for clinics, real estate, agencies and startups.</p>
      </div>

      {/* Center: the fan */}
      <div className="flex flex-col items-center">
        <div
          className="relative flex h-[170px] items-end justify-center"
          onMouseLeave={() => (hovering.current = false)}
        >
          {items.map((it, i) => {
            const off = i - mid; // -2.5 .. 2.5
            const isActive = i === active;
            return (
              <motion.div
                key={i}
                onMouseEnter={() => {
                  hovering.current = true;
                  setActive(i);
                }}
                className="relative -mx-3 sm:-mx-2"
                style={{ zIndex: isActive ? 50 : 10 + i }}
                animate={{
                  rotate: isActive ? 0 : off * 6,
                  y: isActive ? -26 : Math.abs(off) * 6,
                  scale: isActive ? 1.12 : 1,
                }}
                transition={{ duration: 0.5, ease }}
              >
                <Link href={it.href} asChild>
                  <a
                    className={`block h-[118px] w-[88px] overflow-hidden rounded-2xl border shadow-[0_18px_36px_-16px_rgba(22,26,43,0.35)] transition-colors sm:h-[144px] sm:w-[112px] ${
                      isActive ? "border-brand" : "border-white"
                    }`}
                    aria-label={`${it.title} · ${it.sector}`}
                  >
                    <ImageSlot
                      src={it.src}
                      fallback={it.demo}
                      size="600 × 800"
                      compact
                      className={`h-full w-full text-[4rem] transition-[filter] duration-500 ${SLOT} ${isActive ? "" : "grayscale-[60%]"}`}
                    />
                  </a>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Caption for the active card */}
        <div className="relative mt-3 h-6 w-72 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.p
              key={active}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="absolute inset-x-0 top-0 whitespace-nowrap text-center text-sm"
            >
              <span className="font-semibold text-ink">{current.title}</span>
              <span className="ml-2 text-xs font-medium text-brand">{current.sector}</span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Right: link */}
      <Link href="/portfolio" asChild>
        <a className="group inline-flex items-center gap-2 font-semibold text-ink">
          See all work
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </a>
      </Link>
    </div>
  );
}
