import { useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Shuffle } from "lucide-react";

/* Each blank in the brief and the options a tap cycles through. */
const SLOTS = {
  what: { label: "what you need", options: ["website", "mobile app", "AI agent", "WhatsApp chatbot", "online store"] },
  who: { label: "your business", options: ["clinic", "restaurant", "real estate firm", "school", "shop", "startup"] },
  goal: { label: "the goal", options: ["take bookings online", "bring in more leads", "sell online", "answer customers 24/7", "rank on Google"] },
  when: { label: "the timeline", options: ["this month", "in 2–3 months", "later this year"] },
};
type Slot = keyof typeof SLOTS;

const WHATSAPP = "919872364476";

/** A tappable blank: shows the current option and flips to the next one on click. */
function Blank({ slot, index, onNext }: { slot: Slot; index: number; onNext: () => void }) {
  const value = SLOTS[slot].options[index];
  return (
    <button
      type="button"
      onClick={onNext}
      aria-label={`Change ${SLOTS[slot].label}, now ${value}`}
      className="group relative mx-1 inline-flex translate-y-[-0.06em] items-center gap-1 overflow-hidden rounded-[12px] bg-brand-soft px-3 align-baseline text-brand ring-1 ring-brand/20 transition-colors hover:bg-brand hover:text-white"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block whitespace-nowrap"
        >
          {value}
        </motion.span>
      </AnimatePresence>
      <ChevronDown className="h-[0.6em] w-[0.6em] opacity-60 transition-transform group-hover:rotate-180" />
    </button>
  );
}

/**
 * "Tell us" CTA as a fill-in-the-blanks brief. Visitors tap the blue words to shape
 * a one-line project brief, then send it straight to WhatsApp or use the full form.
 */
export function PromptCTA() {
  const [pick, setPick] = useState<Record<Slot, number>>({ what: 0, who: 0, goal: 0, when: 0 });
  const next = (s: Slot) => setPick((p) => ({ ...p, [s]: (p[s] + 1) % SLOTS[s].options.length }));
  const shuffle = () =>
    setPick((p) => {
      const out = { ...p };
      (Object.keys(SLOTS) as Slot[]).forEach((s) => {
        const n = SLOTS[s].options.length;
        out[s] = (p[s] + 1 + Math.floor(Math.random() * (n - 1))) % n; // always a different option
      });
      return out;
    });

  const v = (s: Slot) => SLOTS[s].options[pick[s]];
  const article = /^[aeiou]/i.test(v("what")) ? "an" : "a";
  const brief = `Hi Web Nova Crew, I need ${article} ${v("what")} for my ${v("who")} that can ${v("goal")}. I'd like to launch ${v("when")}.`;

  return (
    <section className="sect pb-16 md:pb-24" aria-labelledby="brief-title">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[28px] border border-brand/15 bg-tint-grid px-6 py-10 sm:px-12 md:py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="brief-title" className="font-mono text-[13px] text-ink/50">
              <span className="text-brand">●</span> Tell us what you want to build. Tap the blue words to change them.
            </h2>
            <button
              type="button"
              onClick={shuffle}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-[13px] font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <Shuffle className="h-3.5 w-3.5" /> Shuffle
            </button>
          </div>

          {/* The brief itself */}
          <p className="mt-8 max-w-[1000px] font-display text-[clamp(1.5rem,3.1vw,2.6rem)] font-semibold leading-[1.55] tracking-[-0.03em] text-ink">
            Hi, I need {article}
            <Blank slot="what" index={pick.what} onNext={() => next("what")} />
            for my
            <Blank slot="who" index={pick.who} onNext={() => next("who")} />
            that can
            <span className="whitespace-nowrap">
              <Blank slot="goal" index={pick.goal} onNext={() => next("goal")} />.
            </span>{" "}
            I'd like to launch
            <span className="whitespace-nowrap">
              <Blank slot="when" index={pick.when} onNext={() => next("when")} />.
            </span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(brief)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[54px] items-center gap-3 rounded-full bg-brand pl-6 pr-2 font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              <img src="/logos/whatsapp.svg" alt="" className="h-5 w-5 rounded-full bg-white p-0.5" />
              Send this brief on WhatsApp
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
            <Link href="/contact" asChild>
              <a className="text-[15px] font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
                or write a longer brief
              </a>
            </Link>
            <span className="text-[13px] text-ink/45">We reply within 24 hours.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
