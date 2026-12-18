import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";

/* Figures already stated elsewhere on the site (About page, contact promise, FAQ). */
const STATS = [
  { value: 50, suffix: "+", label: "Projects delivered", tag: "projects" },
  { value: 10, suffix: "+", label: "Countries served", tag: "reach" },
  { value: 24, suffix: "h", label: "Reply to every enquiry", tag: "response" },
  { value: 100, suffix: "%", label: "Code and design owned by you", tag: "ownership" },
];

/** Number that counts up once the row scrolls into view. */
function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    const controls = animate(0, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [run, to]);
  return <>{n}</>;
}

/**
 * Stats as design-tool redlines: each figure sits under a dimension line that draws
 * itself across the cell, like a measurement on a Figma canvas.
 */
export function StatsRedline({ stats = STATS }: { stats?: typeof STATS }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="sect bg-tint-grid py-12 md:py-16" aria-label="Web Nova Crew in numbers">
      <div ref={ref} className="wrap grid grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.tag}
            className={`px-4 py-6 sm:px-8 ${i % 2 ? "border-l border-brand/15" : ""} ${i > 1 ? "border-t border-brand/15 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            {/* Dimension line with end ticks and a measurement tag */}
            <div className="relative flex h-5 items-center" aria-hidden="true">
              <span className="h-3 w-px bg-brand" />
              <motion.span
                className="h-px flex-1 origin-left bg-brand"
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: "easeOut" }}
              />
              <span className="h-3 w-px bg-brand" />
              <motion.span
                className="absolute left-1/2 -translate-x-1/2 rounded-[4px] bg-brand px-1.5 py-0.5 font-mono text-[10px] leading-none text-white"
                initial={{ opacity: 0, y: 4 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + i * 0.12 }}
              >
                {s.tag}
              </motion.span>
            </div>

            <p className="mt-5 font-display text-[clamp(2.4rem,4.4vw,3.6rem)] font-semibold leading-none tracking-[-0.04em] text-ink">
              <span className="sr-only">{s.value}{s.suffix}</span>
              <span aria-hidden="true">
                <CountUp to={s.value} run={inView} />
                <span className="text-brand">{s.suffix}</span>
              </span>
            </p>
            <p className="mt-2 text-[14px] leading-snug text-ink/60">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
