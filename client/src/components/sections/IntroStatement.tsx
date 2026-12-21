import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";

const STATEMENT =
  "We’re Web Nova Crew Technologies, a design and engineering studio building websites, mobile apps and AI agents for businesses around the world. We design, build and launch them, then help people find them on Google and in AI search, with one team from start to finish.";

/** One word that goes from light grey to full ink as its slice of the scroll passes. */
function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

/* Figma-style cursors with name tags, drifting slowly on their own paths. */
const CURSORS = [
  { label: "Designer", color: "#2F5BEA", pos: "left-[8%] top-[20%]", path: { x: [0, 60, 20, 0], y: [0, 30, -20, 0] }, dur: 11, mobile: false },
  { label: "Developer", color: "#7C3AED", pos: "right-[9%] top-[26%]", path: { x: [0, -50, -10, 0], y: [0, 40, 10, 0] }, dur: 13, mobile: false },
  { label: "AI Agent", color: "#FF6B4A", pos: "left-[14%] bottom-[16%]", path: { x: [0, 40, 70, 0], y: [0, -30, 10, 0] }, dur: 12, mobile: false },
  { label: "SEO", color: "#1A9A5B", pos: "right-[15%] bottom-[14%]", path: { x: [0, -40, 20, 0], y: [0, -20, -40, 0] }, dur: 10, mobile: false },
];

function TeamCursor({ label, color, pos, path, dur, mobile }: (typeof CURSORS)[number]) {
  return (
    <motion.div
      className={`absolute ${pos} ${mobile ? "" : "hidden md:block"}`}
      animate={path}
      transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" className="drop-shadow-[0_4px_8px_rgba(22,26,43,0.2)]" aria-hidden="true">
        <path d="M4 2.5l15.5 8.8-6.9 1.9-3 6.6L4 2.5Z" fill={color} stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <span className="ml-4 mt-0.5 inline-block whitespace-nowrap rounded-full rounded-tl-sm px-2.5 py-1 text-xs font-semibold text-white shadow-[0_8px_20px_-8px_rgba(22,26,43,0.35)]" style={{ backgroundColor: color }}>
        {label}
      </span>
    </motion.div>
  );
}

/**
 * Full-width "who we are" statement between the hero and Services. It fills in word
 * by word as it scrolls through the viewport. Screen readers get the plain sentence.
 */
export function IntroStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = STATEMENT.split(" ");

  return (
    <section className="sect relative overflow-hidden bg-paper py-24 md:py-32" aria-labelledby="intro-label">
      {/* Decorative background (purely visual) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* Large concentric rings behind the text */}
        <div className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.05]" />
        <div className="absolute left-1/2 top-1/2 h-[980px] w-[980px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/[0.045]" />
        {/* Live team cursors drifting around the statement */}
        {CURSORS.map((c) => (
          <TeamCursor key={c.label} {...c} />
        ))}
      </div>

      <div className="wrap relative text-center">
        <h2 id="intro-label" className="!text-sm !font-medium text-ink/50">
          A studio for websites, apps and AI agents
        </h2>
        <p
          ref={ref}
          className="mx-auto mt-6 max-w-[1040px] font-display !text-[clamp(1.6rem,2.8vw,2.8rem)] !font-semibold !leading-[1.22] tracking-[-0.03em] text-ink"
        >
          <span className="sr-only">{STATEMENT}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
            ))}
          </span>
        </p>
        <Link href="/about" asChild>
          <a className="group mt-10 inline-flex items-center gap-2 font-semibold text-ink">
            More about us
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-white">
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </a>
        </Link>
      </div>
    </section>
  );
}
