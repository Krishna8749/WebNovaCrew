import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Target, Sparkles } from "lucide-react";
import { SectionHead } from "@/components/sections/home/SectionHead";

const ease = [0.22, 1, 0.36, 1] as const;
const STEP_MS = 6000;

/* Each point has a picture, except leadership, which shows the founder's age as a big figure. */
const POINTS = [
  { title: "Youngest Innovation-Driven Leadership", desc: "Led by 20-year-old founder with international experience.", tag: "Leadership", color: "#2F5BEA", image: { src: "/images/services/web-app-development-who.webp", alt: "A product team collaborating in a bright studio" } },
  { title: "Lightning-Fast Development", desc: "We deliver projects faster without compromising quality.", tag: "Speed", color: "#1A9A5B", image: { src: "/images/home/service-websites.webp", alt: "A business website on a desktop screen" } },
  { title: "Pixel-Perfect UI/UX", desc: "Beautiful, modern designs with best UX practices.", tag: "Design", color: "#7C3AED", image: { src: "/images/home/service-mobile-apps.webp", alt: "A mobile app interface" } },
  { title: "AI-Powered Automation", desc: "Intelligent solutions that scale your business.", tag: "AI", color: "#FF6B4A", image: { src: "/images/home/service-ai-agents.webp", alt: "An AI agent workflow on a wide monitor" } },
  { title: "24×7 Support", desc: "Round-the-clock support for all our clients.", tag: "Support", color: "#2F5BEA", image: { src: "/images/home/service-chatbots.webp", alt: "A support chat interface" } },
];

const MISSION = [
  "Deliver high-quality, scalable digital solutions.",
  "Build AI-driven applications for real estate, e-commerce, and fashion industries.",
  "Empower individuals & startups with affordable technology.",
];

/** Mission (blue, three numbered lines, target rings) and vision (light, one big line, rising arcs). */
function MissionVision() {
  const still = useReducedMotion();
  return (
    <div className="mt-16 grid gap-3 lg:grid-cols-12">
      {/* Mission */}
      <article className="relative isolate overflow-hidden rounded-[28px] bg-brand p-7 text-white sm:p-10 lg:col-span-7">
        {/* Target rings, top right, with one pulse moving out */}
        <div className="absolute -right-24 -top-24 -z-10 h-[340px] w-[340px]" aria-hidden="true">
          {[1, 0.74, 0.48, 0.22].map((k) => (
            <span key={k} className="absolute rounded-full border border-white/15" style={{ inset: `${((1 - k) / 2) * 100}%` }} />
          ))}
          <span className="absolute inset-[44%] rounded-full bg-white/25" />
          {!still && (
            <motion.span
              className="absolute inset-0 rounded-full border-2 border-white/30"
              initial={{ scale: 0.2, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 0 }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut" }}
            />
          )}
        </div>
        {/* Outlined word */}
        <span
          className="pointer-events-none absolute -bottom-6 right-6 -z-10 select-none font-display text-[clamp(4.5rem,10vw,8rem)] font-semibold leading-none tracking-[-0.05em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.22)" }}
          aria-hidden="true"
        >
          Mission
        </span>

        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[13px] font-semibold">
          <Target className="h-4 w-4" /> Our Mission
        </span>
        <h3 className="mt-6 max-w-[26rem] font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.12] tracking-[-0.03em]">
          What we set out to do, every project.
        </h3>
        <ol className="mt-8 max-w-[34rem]">
          {MISSION.map((line, i) => (
            <li key={line} className="flex gap-5 border-t border-white/20 py-4 last:pb-0">
              <span className="pt-[3px] font-mono text-sm text-white/60">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[15.5px] leading-relaxed text-white/90">{line}</span>
            </li>
          ))}
        </ol>
      </article>

      {/* Vision */}
      <article className="relative isolate flex flex-col overflow-hidden rounded-[28px] bg-surface p-7 ring-1 ring-line sm:p-10 lg:col-span-5">
        {/* Rising arcs, like a sunrise over the skyline */}
        <svg className="absolute inset-x-0 bottom-0 -z-10 h-[55%] w-full" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
          {[190, 150, 110, 70].map((r, i) => (
            <motion.path
              key={r}
              d={`M${200 - r} 200 A${r} ${r} 0 0 1 ${200 + r} 200`}
              stroke="#2F5BEA"
              strokeOpacity={0.1 + i * 0.05}
              strokeWidth={1.5}
              strokeDasharray={i % 2 ? "4 6" : undefined}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: i * 0.15, ease: "easeOut" }}
            />
          ))}
          <circle cx="200" cy="200" r="34" fill="#2F5BEA" fillOpacity="0.12" />
        </svg>
        <span
          className="pointer-events-none absolute -bottom-6 left-6 -z-10 select-none font-display text-[clamp(4.5rem,10vw,8rem)] font-semibold leading-none tracking-[-0.05em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(47,91,234,0.16)" }}
          aria-hidden="true"
        >
          Vision
        </span>

        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-brand ring-1 ring-line">
          <Sparkles className="h-4 w-4" /> Our Vision
        </span>
        <p className="mt-6 font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.18] tracking-[-0.03em] text-ink">
          To become India's <span className="text-brand">No. 1</span> Web Development &amp; AI Automation agency, empowering businesses with future-ready technology.
        </p>
        <div className="min-h-[120px] flex-1" aria-hidden="true" />
      </article>
    </div>
  );
}

/** The picture side: every slide stays mounted and cross-fades, so switching never flashes. */
function Stage({ active }: { active: number }) {
  const p = POINTS[active];
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-surface ring-1 ring-line">
      {POINTS.map((pt, i) => (
        <div
          key={pt.title}
          className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
          aria-hidden={i !== active}
        >
          {pt.image ? (
            <img src={pt.image.src} alt={pt.image.alt} className="h-full w-full object-cover" loading="lazy" decoding="async" />
          ) : (
            /* Leadership: big figure on a blue panel with the same rings as the hero */
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-brand text-white">
              <span className="absolute h-[70%] w-[70%] rounded-full border border-white/15" aria-hidden="true" />
              <span className="absolute h-[100%] w-[100%] rounded-full border border-dashed border-white/15" aria-hidden="true" />
              <span className="relative font-display text-[clamp(6rem,14vw,11rem)] font-semibold leading-none tracking-[-0.06em]">20</span>
              <span className="relative mt-2 text-[15px] font-medium text-white/80">year-old founder</span>
            </div>
          )}
        </div>
      ))}

      {/* Caption chip, bottom left */}
      <div className="absolute bottom-4 left-4 right-4 flex sm:bottom-5 sm:left-5">
        <AnimatePresence mode="wait">
          <motion.span
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-ink ring-1 ring-line"
          >
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} aria-hidden="true" />
            {p.tag}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Slide counter, top right */}
      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-ink sm:right-5 sm:top-5">
        {String(active + 1).padStart(2, "0")} / {String(POINTS.length).padStart(2, "0")}
      </span>
    </div>
  );
}

/**
 * "Why we are different": a numbered list on the left drives a picture on the right.
 * It moves on by itself every few seconds; hovering, focusing or tapping a point
 * takes over and stops the rotation.
 */
export function WhyDifferent() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const still = useReducedMotion();
  const playing = auto && !still;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % POINTS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, playing]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section className="sect panel-y">
      <div className="wrap">
        <SectionHead
          title="Why We Are Different"
          text={`In a crowded market of "me-too" agencies, Web Nova Crew stands out through rigor and results. We combine the agility of a startup with the process discipline of an enterprise.`}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
          {/* Picture first on mobile, right on desktop */}
          <div className="lg:order-2 lg:col-span-6 lg:pl-12">
            <Stage active={active} />
          </div>

          <ol className="lg:order-1 lg:col-span-6">
            {POINTS.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.title} className="relative border-t border-line last:border-b">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    onFocus={() => pick(i)}
                    aria-pressed={on}
                    className="group flex w-full gap-5 py-5 text-left sm:gap-6"
                  >
                    <span className={`w-7 shrink-0 pt-[3px] font-mono text-sm transition-colors duration-300 ${on ? "text-brand" : "text-ink/35"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-display text-[19px] font-semibold leading-snug transition-colors duration-300 sm:text-[21px] ${on ? "text-ink" : "text-ink/45 group-hover:text-ink/70"}`}>
                        {p.title}
                      </span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-2 text-[15px] leading-relaxed text-ink/60">{p.desc}</span>
                        </span>
                      </span>
                    </span>
                  </button>
                  {/* Progress line on the active point while it rotates */}
                  {on && (
                    <motion.span
                      key={`${i}-${playing}`}
                      className="absolute -top-px left-0 h-[2px] origin-left bg-brand"
                      style={{ width: "100%" }}
                      initial={{ scaleX: playing ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: playing ? STEP_MS / 1000 : 0.3, ease: "linear" }}
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <MissionVision />
      </div>
    </section>
  );
}
