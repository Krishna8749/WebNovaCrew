import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { SectionHead } from "@/components/sections/home/SectionHead";

const ease = [0.22, 1, 0.36, 1] as const;
const inView = { initial: "hide", whileInView: "show", viewport: { once: true, margin: "-60px" } } as const;

/* ---------- Small working pieces, one per value ---------- */

/** Innovation: an AI agent that actually books, not just answers. */
function AgentChat() {
  const bubble = { hide: { opacity: 0, y: 8 }, show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: 0.2 + i * 0.5, duration: 0.4, ease } }) };
  return (
    <motion.div {...inView} className="flex h-full flex-col justify-center gap-2.5">
      <motion.p custom={0} variants={bubble} className="max-w-[78%] self-end rounded-[14px] rounded-br-[4px] bg-brand px-3.5 py-2 text-[13px] text-white">
        Can I book a site visit tomorrow?
      </motion.p>
      <motion.div custom={1} variants={bubble} className="max-w-[86%] rounded-[14px] rounded-bl-[4px] bg-white px-3.5 py-2.5 ring-1 ring-line">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#FF6B4A]">
          <Sparkles className="h-3 w-3" /> AI agent
        </span>
        <span className="mt-1 block text-[13px] text-ink">Booked for Tuesday, 11:00 AM. Confirmation sent on WhatsApp.</span>
      </motion.div>
      <motion.span custom={2} variants={bubble} className="ml-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#1A9A5B]/10 px-2.5 py-1 text-[11px] font-semibold text-[#1A9A5B]">
        <Check className="h-3 w-3" /> Added to calendar
      </motion.span>
    </motion.div>
  );
}

/** Quality: the three checks from the value itself, ticking off. */
function ReviewChecklist() {
  const rows = ["Code reviewed", "Tested on phones and desktop", "Optimized for speed"];
  return (
    <motion.ul {...inView} className="flex h-full flex-col justify-center">
      {rows.map((r, i) => (
        <li key={r} className="flex items-center justify-between gap-3 border-b border-line py-2.5 last:border-0">
          <span className="flex items-center gap-2.5 font-mono text-[12.5px] text-ink/70">
            <span className="text-ink/30">{String(i + 1).padStart(2, "0")}</span>
            {r}
          </span>
          <motion.span
            variants={{ hide: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { delay: 0.3 + i * 0.35, type: "spring", stiffness: 380, damping: 18 } } }}
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white"
          >
            <Check className="h-3 w-3" strokeWidth={3} />
          </motion.span>
        </li>
      ))}
    </motion.ul>
  );
}

/** Client success: a written timeline with milestones. */
function MilestoneTrack() {
  const steps = ["Discovery", "Design", "Build", "Launch"];
  return (
    <motion.div {...inView} className="flex h-full flex-col justify-center">
      <div className="flex items-center justify-between text-[11px] font-semibold text-ink/45">
        <span>Your project timeline</span>
        <span className="rounded-full bg-white px-2 py-0.5 ring-1 ring-line">In writing</span>
      </div>
      <div className="relative mt-6">
        <span className="absolute left-[6px] right-[6px] top-[5px] h-[2px] bg-line" />
        <motion.span
          className="absolute left-[6px] top-[5px] h-[2px] origin-left bg-[#FF6B4A]"
          style={{ width: "calc(66% - 6px)" }}
          variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { delay: 0.3, duration: 1.2, ease } } }}
        />
        <ol className="relative flex justify-between">
          {steps.map((s, i) => (
            <li key={s} className="flex flex-col items-center gap-2 first:items-start last:items-end">
              <motion.span
                className="h-3 w-3 rounded-full border-2 bg-white"
                variants={{ hide: { borderColor: "#e5e9f1" }, show: { borderColor: i < 3 ? "#FF6B4A" : "#e5e9f1", backgroundColor: i < 2 ? "#FF6B4A" : "#ffffff", transition: { delay: 0.3 + i * 0.4 } } }}
              />
              <span className={`text-[12px] font-semibold ${i < 3 ? "text-ink" : "text-ink/40"}`}>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </motion.div>
  );
}

/** Collaboration: four skills, one person to talk to. */
function OneContact() {
  const roles = [
    { k: "D", label: "Design", c: "#2F5BEA" },
    { k: "</>", label: "Development", c: "#7C3AED" },
    { k: "AI", label: "AI", c: "#FF6B4A" },
    { k: "S", label: "SEO", c: "#1A9A5B" },
  ];
  return (
    <motion.div {...inView} className="flex h-full items-center justify-between gap-3">
      <ul className="grid grid-cols-2 gap-2">
        {roles.map((r, i) => (
          <motion.li
            key={r.label}
            variants={{ hide: { opacity: 0, x: -6 }, show: { opacity: 1, x: 0, transition: { delay: 0.15 + i * 0.12 } } }}
            className="flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 ring-1 ring-line"
          >
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 font-mono text-[10px] font-bold text-white" style={{ backgroundColor: r.c }}>
              {r.k}
            </span>
            <span className="text-[12px] font-semibold text-ink">{r.label}</span>
          </motion.li>
        ))}
      </ul>
      {/* Lines meeting at one contact */}
      <svg className="h-16 w-8 shrink-0 text-[#1A9A5B]" viewBox="0 0 32 64" fill="none" aria-hidden="true">
        <motion.path d="M0 14 C16 14 16 32 32 32 M0 50 C16 50 16 32 32 32" stroke="currentColor" strokeWidth="1.5" variants={{ hide: { pathLength: 0 }, show: { pathLength: 1, transition: { delay: 0.7, duration: 0.6 } } }} />
      </svg>
      <motion.div
        variants={{ hide: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1, transition: { delay: 1.1 } } }}
        className="shrink-0 rounded-[14px] bg-white px-3 py-2.5 text-center ring-1 ring-[#1A9A5B]/40"
      >
        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#1A9A5B]">You talk to</span>
        <span className="block text-[13px] font-semibold text-ink">1 contact</span>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Section ---------- */

const VALUES = [
  {
    title: "Innovation First",
    desc: "We stay ahead of technology trends to deliver cutting-edge solutions that give your business a competitive edge.",
    practice: "AI agents that book, reply and follow up inside the tools you already use.",
    color: "#2F5BEA",
    Demo: AgentChat,
  },
  {
    title: "Quality Obsessed",
    desc: "Every line of code is reviewed, tested, and optimized. We don't compromise on quality, ever.",
    practice: "Nothing goes live until it passes all three checks.",
    color: "#7C3AED",
    Demo: ReviewChecklist,
  },
  {
    title: "Client Success",
    desc: "Your success is our success. We measure our performance by the results we deliver for your business.",
    practice: "A written quote and a timeline with milestones before work starts. No hidden charges.",
    color: "#FF6B4A",
    Demo: MilestoneTrack,
  },
  {
    title: "Collaborative Spirit",
    desc: "We work as an extension of your team, maintaining transparent communication throughout the project.",
    practice: "Design, development, AI and SEO in one team, with one point of contact for you.",
    color: "#1A9A5B",
    Demo: OneContact,
  },
];

/**
 * Values, each with the thing it turns into on a real project: a small working piece
 * on top, then the value, then one line on what the client actually gets.
 */
export function ValuesInPractice() {
  return (
    <section className="sect panel-y bg-tint-plain">
      <div className="wrap">
        <SectionHead
          title="What Drives Us Every Day"
          text="Our core values shape how we work, collaborate, and deliver exceptional results for our clients. Here is what each one looks like on your project."
        />
        <div className="mt-14 grid gap-3 md:grid-cols-2">
          {VALUES.map(({ title, desc, practice, color, Demo }, i) => (
            <article key={title} className="flex flex-col rounded-[24px] bg-white p-3 ring-1 ring-line">
              <div className="h-[184px] rounded-[18px] bg-surface px-5 py-4">
                <Demo />
              </div>
              <div className="flex flex-1 flex-col px-4 pb-4 pt-6 sm:px-5">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm text-ink/35">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">{title}</h3>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{desc}</p>
                <div className="flex-1" />
                <p className="mt-5 flex gap-2.5 border-t border-line pt-4 text-[14.5px] font-medium text-ink">
                  <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: color }} aria-hidden="true" />
                  <span>
                    <span className="text-ink/45">On your project: </span>
                    {practice}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
