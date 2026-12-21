import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Guides, type HeroGeo } from "./HeroBackdrops";
import { NIGHT_NOTES } from "./NightPhone";
import { HeroShowcase } from "./HeroShowcase";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ease } from "./shared";

/*
 * Hero: the headline is edited live by the team, the way a design file is.
 * A designer makes "Websites" bold, a developer turns "apps" into code, and an
 * AI agent rewrites "for you" as "while you sleep". One sequence on load, then
 * the cursors leave and the finished headline stays. On the right, a phone at
 * 3:12 AM receives what clients' AI agents got done overnight.
 */

const ROLES = {
  designer: { label: "Designer", color: "#2F5BEA" },
  developer: { label: "Developer", color: "#7C3AED" },
  agent: { label: "AI agent", color: "#FF6B4A" },
} as const;
type Role = keyof typeof ROLES;

// Step at which each thing happens, and when each step starts (ms after load).
const STEP_AT = [0, 600, 1400, 2600, 3400, 4600, 5300, 5700, 7400];
const REWRITE = "while you sleep";
const TYPE_MS = 55;

const PILLARS: { role: Role; title: string; text: string }[] = [
  { role: "designer", title: "Design", text: "Interfaces people understand at first glance." },
  { role: "developer", title: "Development", text: "Fast, secure code that you own." },
  { role: "agent", title: "AI agents", text: "They answer, book and follow up, day and night." },
];

type Point = { x: number; y: number };

function CursorGlyph({ color, size = 22 }: { color: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="drop-shadow-[0_3px_6px_rgba(22,24,29,0.2)]" aria-hidden="true">
      <path d="M4 2.5l15.5 8.8-6.9 1.9-3 6.6L4 2.5Z" fill={color} stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** A teammate's cursor with a name tag. Glides in from its own side, fades out in place. */
function Cursor({ role, from, to }: { role: Role; from: Point; to: Point }) {
  const r = ROLES[role];
  return (
    <motion.div
      // Hidden on phones: the name tag sits over the headline there and clipped the
      // word "work" at 390px. The headline still animates, only the cursor tag is gone.
      className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
      initial={{ x: from.x, y: from.y, opacity: 0 }}
      animate={{ x: to.x, y: to.y, opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      transition={{ x: { duration: 0.8, ease }, y: { duration: 0.8, ease }, opacity: { duration: 0.25 } }}
      aria-hidden="true"
    >
      <CursorGlyph color={r.color} />
      <span
        className="ml-4 inline-block whitespace-nowrap rounded-full rounded-tl-sm px-2.5 py-1 font-sans text-[12px] font-semibold tracking-normal text-white"
        style={{ backgroundColor: r.color }}
      >
        {r.label}
      </span>
    </motion.div>
  );
}

/** Selection box with corner handles, in the colour of whoever is editing. */
function Selection({ show, color }: { show: boolean; color: string }) {
  const handle = "absolute h-[7px] w-[7px] border-[1.5px] bg-white";
  return (
    <AnimatePresence>
      {show && (
        <motion.span
          className="pointer-events-none absolute -inset-x-[0.08em] bottom-[0.04em] top-[0.14em] border-[1.5px]"
          style={{ borderColor: color }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
        >
          {["-left-[4px] -top-[4px]", "-right-[4px] -top-[4px]", "-bottom-[4px] -left-[4px]", "-bottom-[4px] -right-[4px]"].map((p) => (
            <span key={p} className={`${handle} ${p}`} style={{ borderColor: color }} />
          ))}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export function HeroKinetic() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const wWeb = useRef<HTMLSpanElement>(null);
  const wApps = useRef<HTMLSpanElement>(null);
  const wFor = useRef<HTMLSpanElement>(null);
  const [pts, setPts] = useState<{ web: Point; apps: Point; for: Point; size: Point } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lineMarks = useRef<(HTMLSpanElement | null)[]>([]);
  const visual = useRef<HTMLSpanElement>(null);
  const cluster = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<HeroGeo | null>(null);


  // Geometry for the backdrop: real baselines, the headline's line boxes and the pieces (large screens only).
  useLayoutEffect(() => {
    const measure = () => {
      const sec = section.current?.getBoundingClientRect();
      const h1 = heading.current;
      const text = visual.current;
      if (!sec || !h1 || !text || window.innerWidth < 1024) {
        setGeo(null);
        return;
      }
      const marks = lineMarks.current.filter(Boolean) as HTMLSpanElement[];
      if (marks.length !== 3) return;
      const rel = (r: DOMRect) => ({ x: r.left - sec.left, y: r.top - sec.top, w: r.width, h: r.height });
      const range = document.createRange();
      range.selectNodeContents(text);
      const p = cluster.current?.getBoundingClientRect();
      setGeo({
        // +2px: the zero-height marker sits a hair above the rendered baseline.
        lines: marks.map((m) => m.getBoundingClientRect().top - sec.top + 2),
        fs: parseFloat(getComputedStyle(h1).fontSize),
        text: rel(range.getBoundingClientRect()),
        pieces: p ? rel(p) : null,
        w: sec.width,
        h: sec.height,
      });
    };
    measure();
    document.fonts?.ready.then(measure);
    const ro = new ResizeObserver(measure);
    if (section.current) ro.observe(section.current);
    return () => ro.disconnect();
  }, [step >= 8]);

  // Run the sequence once (or jump to the end when reduced motion is preferred).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(STEP_AT.length - 1);
      setTyped(REWRITE.length);
      return;
    }
    const timers = STEP_AT.map((at, i) => setTimeout(() => setStep(i), at));
    return () => timers.forEach(clearTimeout);
  }, []);

  // Once the agent starts writing "while you sleep", the night's notifications arrive one by one.
  const [notes, setNotes] = useState(0);
  useEffect(() => {
    if (step < 7) return;
    if (step >= STEP_AT.length - 1 && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setNotes(NIGHT_NOTES.length);
      return;
    }
    const timers = NIGHT_NOTES.map((_, i) => setTimeout(() => setNotes((n) => Math.max(n, i + 1)), 300 + i * 900));
    return () => timers.forEach(clearTimeout);
  }, [step >= 7]);

  // The AI agent types its rewrite.
  useEffect(() => {
    if (step < 7 || typed >= REWRITE.length) return;
    const t = setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
    return () => clearTimeout(t);
  }, [step, typed]);

  // Where each word sits right now (words change width as they are edited).
  useLayoutEffect(() => {
    const measure = () => {
      const s = stage.current?.getBoundingClientRect();
      if (!s) return;
      const at = (el: HTMLElement | null): Point => {
        const r = el?.getBoundingClientRect();
        return r ? { x: r.right - s.left - 10, y: r.bottom - s.top - r.height * 0.35 } : { x: 0, y: 0 };
      };
      setPts({ web: at(wWeb.current), apps: at(wApps.current), for: at(wFor.current), size: { x: s.width, y: s.height } });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [step, typed]);

  const size = pts?.size ?? { x: 800, y: 300 };

  const bold = step >= 2;
  const coded = step >= 4;
  const struck = step >= 6;
  const rewritten = step >= 7;

  return (
    <section ref={section} className="relative overflow-hidden border-b border-line bg-[#f4f6fb] pt-[72px]">
      {/* Background: soft daylight from the top right, a white clearing behind the copy, paper grain */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 82% 18%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0) 65%), radial-gradient(55% 60% at 18% 40%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 70%), linear-gradient(180deg, rgba(47,91,234,0) 60%, rgba(47,91,234,0.05) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />
      {/* Typographic construction lines under the headline (desktop) */}
      {geo && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Guides geo={geo} />
        </div>
      )}

      <div className="sect relative">
        <div className="wrap pb-16 pt-14 sm:pt-20 lg:pb-20 lg:pt-24">
          {/* Headline, edited live */}
          <div ref={stage} className="relative lg:min-h-[400px] xl:min-h-[420px]">
            <h1 ref={heading} className="font-display !text-[clamp(2.5rem,6vw,5.5rem)] !font-medium !leading-[1.04] tracking-[-0.04em] text-ink text-center lg:pr-[36%] lg:text-left">
              <span className="sr-only">Website Development Company in Lucknow. We build websites, mobile apps and AI agents for businesses worldwide.</span>
              <span ref={visual} aria-hidden="true">
                <span ref={(el) => { lineMarks.current[0] = el; }} className="inline-block h-0 w-0 align-baseline" />
                <span ref={wWeb} className="relative inline-block">
                  <span style={{ fontWeight: bold ? 800 : 500, transition: "font-weight 700ms cubic-bezier(0.22,1,0.36,1)" }}>Websites</span>,
                  <Selection show={step === 2} color={ROLES.designer.color} />
                </span>{" "}
                <span ref={wApps} className="relative inline-block">
                  {coded ? (
                    <motion.span
                      className="text-[0.86em] font-normal tracking-[-0.05em]"
                      style={{ fontFamily: "ui-monospace, 'SF Mono', Consolas, 'Liberation Mono', monospace", color: ROLES.developer.color }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      &lt;apps/&gt;
                    </motion.span>
                  ) : (
                    "apps"
                  )}
                  <Selection show={step === 4} color={ROLES.developer.color} />
                </span>{" "}
                and{" "}
                <br className="hidden lg:inline" />
                <span ref={(el) => { lineMarks.current[1] = el; }} className="inline-block h-0 w-0 align-baseline" />AI agents that work{" "}
                <br className="hidden lg:inline" />
                <span ref={(el) => { lineMarks.current[2] = el; }} className="inline-block h-0 w-0 align-baseline" />
                <span ref={wFor} className="relative inline-block whitespace-nowrap">
                  {rewritten ? (
                    <>
                      {REWRITE.slice(0, typed)}
                      {typed < REWRITE.length && <span className="ml-1 inline-block h-[0.8em] w-[3px] translate-y-[0.08em] animate-pulse" style={{ backgroundColor: ROLES.agent.color }} />}
                    </>
                  ) : (
                    <span className="relative">
                      for you
                      <motion.span
                        className="absolute left-0 right-0 top-[55%] h-[0.07em] origin-left"
                        style={{ backgroundColor: ROLES.agent.color }}
                        initial={false}
                        animate={{ scaleX: struck ? 1 : 0 }}
                        transition={{ duration: 0.35, ease }}
                      />
                    </span>
                  )}
                  <Selection show={step === 6 || (step === 7 && typed < REWRITE.length)} color={ROLES.agent.color} />
                </span>
                .
              </span>
            </h1>

            {/* Lead and actions, right under the headline */}
            <div className="mt-8 text-center lg:max-w-[60%] lg:text-left">
                <p className="t-lead mx-auto max-w-[30rem] lg:mx-0">
                  A senior design and engineering team building websites, mobile apps and AI agents for businesses around the world.
                </p>
                <div className="mt-8 flex flex-row justify-center gap-3 lg:justify-start">
                  <Link href="/contact" asChild>
                    <a className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-brand px-5 font-semibold sm:px-7 text-white transition-colors hover:bg-brand-deep">
                      Start a project
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Link>
                  <Link href="/portfolio" asChild>
                    <a className="inline-flex h-[52px] items-center justify-center rounded-full border border-line bg-white px-5 font-semibold sm:px-7 text-ink transition-colors hover:border-ink/30">
                      See our work
                    </a>
                  </Link>
                </div>
            </div>

            {/* Same showcase below lg, scaled down to fit the screen width */}
            <div className="relative mx-auto mt-10 h-[263px] w-[347px] lg:hidden sm:h-[423px] sm:w-[558px]">
              <div className="absolute left-0 top-0 origin-top-left scale-[0.56] sm:scale-[0.9]">
                <HeroShowcase notes={notes} />
              </div>
            </div>

            {/* "While you sleep": the night's notifications from clients' AI agents (desktop) */}
            <div ref={cluster} className="absolute -right-16 -top-6 hidden origin-top-right scale-[0.72] lg:block xl:scale-[0.9] 2xl:scale-100">
              <HeroShowcase notes={notes} />
            </div>

            {pts && (
              <AnimatePresence>
                {step >= 1 && step < 3 && <Cursor key="designer" role="designer" from={{ x: -30, y: size.y + 30 }} to={pts.web} />}
                {step >= 3 && step < 5 && <Cursor key="developer" role="developer" from={{ x: pts.apps.x + 160, y: -40 }} to={pts.apps} />}
                {step >= 5 && step < 8 && <Cursor key="agent" role="agent" from={{ x: pts.for.x + 220, y: size.y + 30 }} to={pts.for} />}
              </AnimatePresence>
            )}
          </div>

          {/* Supporting row */}
          <div className="mt-10 border-line lg:mt-14 lg:border-t lg:pt-10">
            <ul className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-[20px] bg-white/80 ring-1 ring-line backdrop-blur lg:gap-12 lg:divide-x-0 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:ring-0 lg:backdrop-blur-none">
              {PILLARS.map((p) => (
                <li key={p.role} className="px-2 py-4 text-center sm:px-4 lg:p-0 lg:text-left">
                  <span className="flex flex-col items-center gap-1.5 lg:flex-row lg:gap-2">
                    <CursorGlyph color={ROLES[p.role].color} />
                    <span className="font-display text-[14px] font-semibold text-ink sm:text-base lg:text-lg">{p.title}</span>
                  </span>
                  <p className="mt-1 text-[12px] leading-snug text-ink/55 sm:text-[13px] lg:mt-2 lg:text-[15px] lg:leading-relaxed lg:text-ink/60">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
