import { useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { INDUSTRIES } from "./data";

/**
 * Option 3: an editorial list of large industry names. On desktop, hovering a row shows
 * that industry's image, which follows the cursor; on mobile a thumbnail sits in the row.
 */
export function IndustriesList() {
  const [hover, setHover] = useState<number | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28 });
  const sy = useSpring(y, { stiffness: 260, damping: 28 });

  return (
    <div
      ref={boxRef}
      className="relative"
      onMouseMove={(e) => {
        const r = boxRef.current!.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setHover(null)}
    >
      {/* Floating image that follows the cursor (desktop) */}
      <motion.div
        className="pointer-events-none absolute left-0 top-0 z-20 hidden h-[220px] w-[300px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl shadow-[0_30px_60px_-25px_rgba(10,10,10,0.6)] lg:block"
        style={{ x: sx, y: sy }}
        animate={{ opacity: hover === null ? 0 : 1, scale: hover === null ? 0.85 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <AnimatePresence initial={false}>
          {hover !== null && (
            <motion.div key={hover} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ImageSlot src={INDUSTRIES[hover].image} fallback={INDUSTRIES[hover].demo} size="1400 × 900" className="h-full w-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <ul className="border-t border-ink/10">
        {INDUSTRIES.map((ind, i) => (
          <li key={ind.name} onMouseEnter={() => setHover(i)}>
            <Link href="/contact" asChild>
              <a className="group grid items-center gap-4 border-b border-ink/10 py-6 md:grid-cols-[auto_1fr_1.1fr_auto] md:gap-8 md:py-7">
                <span className="hidden font-mono text-sm text-ink/35 md:block">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex items-center gap-4">
                  <span className="h-14 w-20 shrink-0 overflow-hidden rounded-xl md:hidden">
                    <ImageSlot src={ind.image} fallback={ind.demo} size="1400 × 900" compact className="h-full w-full text-[2.5rem]" />
                  </span>
                  <span className="font-display text-[clamp(1.6rem,3.2vw,2.75rem)] font-semibold leading-none tracking-[-0.03em] text-ink transition-transform duration-300 group-hover:translate-x-2">
                    {ind.name}
                  </span>
                </span>
                <span className="text-[15px] leading-relaxed text-ink/60">
                  {ind.desc}
                  <span className="mt-1.5 block font-mono text-[11px] uppercase tracking-wide text-ink/40">{ind.builds.join(" · ")}</span>
                </span>
                <span className="hidden h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition-colors group-hover:bg-brand group-hover:text-white md:inline-flex">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
