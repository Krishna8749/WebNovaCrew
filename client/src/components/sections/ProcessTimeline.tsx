import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, GitCommitHorizontal, Smartphone } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;
const AUTO_MS = 7000;
const TICK_MS = 50;

/*
 * One example client runs through every stage (the same dental clinic as the hero),
 * so each preview shows a real-looking artifact with real words in it.
 * All names and details are illustrative.
 */
const STEPS = [
  {
    no: "01",
    title: "Discover",
    desc: "We learn your business, your customers and the goal. You get a clear scope and plan before any code is written.",
    gets: ["Project scope", "Timeline", "Cost estimate"],
    file: "Proposal, Smile Studio.pdf",
    approval: "Dr. Rao approved the scope",
    waiting: "Waiting for Dr. Rao's review…",
    time: "Mon 11:40",
  },
  {
    no: "02",
    title: "Design",
    desc: "Wireframes, then polished screens. You see and click through the product early, while changes are still cheap.",
    gets: ["Wireframes", "Clickable prototype", "Design system"],
    file: "Patient app, booking flow",
    approval: "Dr. Rao approved the designs",
    waiting: "Waiting for Dr. Rao's review…",
    time: "Thu 18:05",
  },
  {
    no: "03",
    title: "Build",
    desc: "Short sprints with a working demo at the end of each one, so you can see progress as it happens.",
    gets: ["Sprint demos", "Test builds", "Code review"],
    file: "smile-studio-app, main",
    approval: "Dr. Rao tested build v0.4 on his phone",
    waiting: "Dr. Rao is testing the build…",
    time: "Tue 20:12",
  },
  {
    no: "04",
    title: "Launch & grow",
    desc: "We ship, set up tracking and search visibility, then keep improving based on real usage data.",
    gets: ["Go-live", "Analytics + SEO setup", "Support after launch"],
    file: "smilestudio.in, Search performance",
    approval: "smilestudio.in is live",
    waiting: "Going live…",
    time: "Launch day",
  },
];

/* ------------------------- Deliverable previews ------------------------- */

function Avatar({ initials, tone = "ink" }: { initials: string; tone?: "ink" | "brand" }) {
  return (
    <span
      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold ${
        tone === "brand" ? "bg-brand text-white" : "bg-[#e3e8f2] text-ink/70"
      }`}
    >
      {initials}
    </span>
  );
}

/** Stage 1: the first page of the proposal, with the scope table. */
function ScopeDoc() {
  const rows: [string, string][] = [
    ["Website", "Home, Treatments, Doctors, Book a visit, Contact"],
    ["Patient app", "Android and iOS: booking, reminders, visit history"],
    ["AI agent", "WhatsApp receptionist that answers and books visits"],
    ["Integrations", "Google Calendar, WhatsApp Business, Razorpay"],
    ["Milestones", "Design, then 3 build sprints, then launch"],
  ];
  return (
    <div className="flex h-full justify-center px-5 pt-4">
      <div className="relative w-full max-w-[440px] overflow-hidden rounded-t-[4px] bg-white px-6 pt-5 shadow-[0_1px_2px_rgba(22,24,29,0.1),0_14px_32px_-14px_rgba(22,24,29,0.25)]">
        <div className="flex items-center justify-between border-b border-line pb-2.5 text-[9.5px] text-ink/45">
          <span className="font-semibold tracking-wide text-ink/70">WEB NOVA CREW TECHNOLOGIES</span>
          <span>Proposal v2</span>
        </div>
        <p className="mt-3 text-[15px] font-semibold text-ink">Scope of work: Smile Studio</p>
        <p className="text-[10.5px] text-ink/50">Dental clinic, Gomti Nagar, Lucknow</p>
        <table className="mt-3 w-full text-left text-[10.5px] leading-snug">
          <tbody>
            {rows.map(([k, v]) => (
              <tr key={k} className="border-t border-line align-top">
                <th className="w-[86px] py-1.5 pr-3 font-semibold text-ink/80">{k}</th>
                <td className="py-1.5 text-ink/65">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* The page continues */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent" />
      </div>
    </div>
  );
}

/** Stage 2: the booking screen on a design canvas, with client feedback. */
function DesignBoard() {
  return (
    <div className="bg-line-grid flex h-full items-center justify-center gap-5 px-5">
      {/* Phone screen */}
      <div className="relative h-[226px] w-[146px] shrink-0 overflow-hidden rounded-[22px] border-[5px] border-[#dde2ec] bg-white shadow-[0_14px_30px_-14px_rgba(22,24,29,0.35)]">
        <div className="flex justify-between px-3 pt-1.5 text-[7px] font-semibold text-ink/60">
          <span>9:41</span>
          <span>5G</span>
        </div>
        <div className="px-3 pt-2">
          <p className="text-[7.5px] text-ink/45">Good evening, Ananya</p>
          <p className="text-[12px] font-semibold leading-tight text-ink">Book a visit</p>
          <div className="relative mt-2 flex items-center gap-1.5 rounded-lg border border-line p-1.5">
            <span className="h-6 w-6 rounded-full bg-gradient-to-br from-[#f3d9c9] to-[#e0b89f]" />
            <span>
              <span className="block text-[8px] font-semibold text-ink">Dr. Meera Rao</span>
              <span className="block text-[6.5px] text-ink/50">Dentist, 8 yrs</span>
            </span>
            {/* Comment pin */}
            <span className="absolute -right-1.5 -top-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full rounded-bl-none bg-brand text-[7px] font-bold text-white">1</span>
          </div>
          <p className="mt-2 text-[7px] font-semibold text-ink/60">December</p>
          <div className="mt-1 grid grid-cols-3 gap-1 text-center text-[7px]">
            {["Thu 18", "Fri 19", "Sat 20"].map((d, i) => (
              <span key={d} className={`rounded-md py-1 ${i === 1 ? "bg-brand font-semibold text-white" : "border border-line text-ink/60"}`}>{d}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-3 gap-1 text-center text-[7px]">
            {["5:30 PM", "6:15 PM", "7:00 PM"].map((t, i) => (
              <span key={t} className={`rounded-md py-1 ${i === 1 ? "border border-brand font-semibold text-brand" : "border border-line text-ink/60"}`}>{t}</span>
            ))}
          </div>
          <span className="mt-3 block rounded-full bg-brand py-1.5 text-center text-[8px] font-semibold text-white">Confirm booking</span>
        </div>
      </div>

      {/* Comment thread */}
      <div className="hidden w-[210px] rounded-xl border border-line bg-white p-3 shadow-[0_10px_24px_-14px_rgba(22,24,29,0.3)] sm:block">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold text-ink/50">
          <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full rounded-bl-none bg-brand text-[7px] text-white">1</span>
          Comment
        </p>
        <div className="mt-2 flex gap-2">
          <Avatar initials="DR" />
          <div>
            <p className="text-[10px] font-semibold text-ink">Dr. Rao <span className="font-normal text-ink/40">2h</span></p>
            <p className="text-[10.5px] leading-snug text-ink/70">Can patients see the clinic address on this screen?</p>
          </div>
        </div>
        <div className="mt-2.5 flex gap-2 border-t border-line pt-2.5">
          <Avatar initials="NS" tone="brand" />
          <div>
            <p className="text-[10px] font-semibold text-ink">Neha, designer <span className="font-normal text-ink/40">1h</span></p>
            <p className="text-[10.5px] leading-snug text-ink/70">Added under the doctor's name in v3. Have a look.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Stage 3: the commit log and the test build. */
function BuildLog() {
  const commits = [
    { who: "AK", msg: "Send WhatsApp confirmation after booking", when: "2h" },
    { who: "RS", msg: "Fix OTP login on older Android phones", when: "5h" },
    { who: "AK", msg: "Admin: export bookings as CSV", when: "1d" },
    { who: "NV", msg: "Block clinic holidays in the calendar", when: "1d" },
  ];
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 px-5 py-3">
      <div className="overflow-hidden rounded-xl border border-line bg-white">
        {commits.map((c, i) => (
          <div key={c.msg} className={`flex items-center gap-2.5 px-3 py-2 text-[11px] ${i ? "border-t border-line" : ""}`}>
            <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0 text-ink/35" />
            <Avatar initials={c.who} />
            <span className="min-w-0 flex-1 truncate text-ink/80">{c.msg}</span>
            <Check className="h-3.5 w-3.5 shrink-0 text-[#1a9a5b]" strokeWidth={2.5} />
            <span className="w-5 shrink-0 text-right text-ink/40">{c.when}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 rounded-xl border border-line bg-white px-3 py-2.5">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
          <Smartphone className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[11.5px] font-semibold text-ink">Test build v0.4 is ready</span>
          <span className="block text-[10px] text-ink/50">Android link and iOS TestFlight sent to the clinic</span>
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-[10px] font-semibold text-ink/70">Install</span>
      </div>
    </div>
  );
}

/** Stage 4: search performance after launch and the Lighthouse report. */
function LaunchBoard() {
  const scores: [string, number][] = [["Performance", 97], ["Accessibility", 100], ["Best practices", 100], ["SEO", 100]];
  return (
    <div className="flex h-full flex-col justify-center gap-2.5 px-5 py-3">
      <div className="rounded-xl border border-line bg-white px-3.5 py-2.5">
        <div className="flex items-center justify-between text-[10.5px]">
          <span className="flex items-center gap-3">
            <span className="font-semibold text-ink">Total clicks</span>
            <span className="text-ink/40">Impressions</span>
          </span>
          <span className="text-ink/40">Last 8 weeks</span>
        </div>
        <svg viewBox="0 0 300 80" className="mt-1.5 h-[78px] w-full" fill="none" aria-hidden="true">
          {[20, 40, 60].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#e5e9f1" strokeWidth="1" />
          ))}
          <motion.path
            d="M0 74 L 38 71 L 76 68 L 114 62 L 152 55 L 190 49 L 228 36 L 266 28 L 300 18"
            stroke="#2f5bea"
            strokeWidth="2"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
        </svg>
        <div className="flex justify-between text-[8.5px] text-ink/35">
          {["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7", "Wk 8"].map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2 rounded-xl border border-line bg-white px-2 py-2.5">
        {scores.map(([label, v]) => (
          <div key={label} className="flex flex-col items-center gap-1">
            <span className="relative inline-flex h-9 w-9 items-center justify-center">
              <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden="true">
                <circle cx="18" cy="18" r="15.5" stroke="#e3f5ea" strokeWidth="3" fill="#f2fbf5" />
                <circle cx="18" cy="18" r="15.5" stroke="#1a9a5b" strokeWidth="3" fill="none" strokeDasharray={`${(v / 100) * 97.4} 97.4`} strokeLinecap="round" />
              </svg>
              <span className="relative text-[10px] font-semibold text-[#137a47]">{v}</span>
            </span>
            <span className="text-center text-[8.5px] leading-tight text-ink/55">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const PREVIEWS = [ScopeDoc, DesignBoard, BuildLog, LaunchBoard];

/** Footer of the top sheet: waiting for the client, then the client's approval. */
function ApprovalRow({ step }: { step: (typeof STEPS)[number] }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2600);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="flex h-12 items-center gap-2.5 border-t border-line px-4 text-[13px]">
      <Avatar initials="DR" />
      <span className="relative min-w-0 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={done ? "done" : "wait"}
            className={`block truncate ${done ? "font-semibold text-ink" : "text-ink/50"}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25 }}
          >
            {done ? step.approval : step.waiting}
          </motion.span>
        </AnimatePresence>
      </span>
      {done ? (
        <>
          <Check className="h-4 w-4 shrink-0 text-[#1a9a5b]" strokeWidth={2.5} />
          <span className="shrink-0 text-ink/40">{step.time}</span>
        </>
      ) : (
        <span className="flex shrink-0 gap-1" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink/25" style={{ animationDelay: `${i * 150}ms` }} />
          ))}
        </span>
      )}
    </div>
  );
}

const SHEET_STEP = 30; // px each approved sheet peeks out above the next (enough to read its header)
const SHEET_TOP = 2 * SHEET_STEP; // room for two sheets behind the top one

/* ------------------------------- Section ------------------------------- */

/**
 * "How we work", compact: heading and stage tabs on the left (auto-advancing, clickable),
 * and on the right what the client actually receives at that stage, for one example
 * project, ending with the client's approval that gates the next stage.
 */
export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    const t = setInterval(() => {
      if (paused.current) return;
      setProgress((p) => Math.min(1, p + TICK_MS / AUTO_MS));
    }, TICK_MS);
    return () => clearInterval(t);
  }, []);

  // When the bar is full, move to the next stage.
  useEffect(() => {
    if (progress < 1) return;
    setActive((a) => (a + 1) % STEPS.length);
    setProgress(0);
  }, [progress]);

  const select = (i: number) => {
    setActive(i);
    setProgress(0);
  };

  const step = STEPS[active];

  return (
    <div
      className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      {/* Left: heading, stage tabs, active stage */}
      <div className="text-center lg:col-span-5 lg:pr-12 lg:text-left">
        <h2 className="t-h2 !text-[clamp(1.75rem,2.6vw,2.4rem)]">Our website and app development process</h2>

        <div className="mx-auto mt-6 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-2xl lg:mx-0 border border-line bg-white p-1" role="tablist" aria-label="Process stages">
          {STEPS.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.no}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => select(i)}
                className={`relative h-9 overflow-hidden rounded-xl px-3 text-sm font-medium transition-colors ${on ? "bg-surface text-ink" : "text-ink/50 hover:text-ink"}`}
              >
                <span className={`mr-1.5 font-mono text-xs tabular-nums ${on ? "text-brand" : "text-ink/30"}`}>{s.no}</span>
                {s.title}
                {on && (
                  <span className="absolute inset-x-3 bottom-1 h-[2px] origin-left rounded-full bg-brand" style={{ transform: `scaleX(${progress})` }} />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative mt-5 min-h-[5.5rem]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3, ease }}>
              <p className="text-[15px] leading-relaxed text-ink/65">{step.desc}</p>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5 lg:justify-start">
                {step.gets.map((g) => (
                  <span key={g} className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink/65">
                    {g}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <Link href="/contact" asChild>
          <a className="group mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-brand">
            Book a discovery call
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Link>
      </div>

      {/* Right: a growing stack of sheets. Approved stages stay behind, peeking out. */}
      <div className="lg:col-span-7">
        <div className="relative" style={{ height: SHEET_TOP + 40 + 252 + 48 }}>
          <AnimatePresence initial={false}>
            {STEPS.map((s, i) => {
              const d = active - i;
              if (d < 0) return null;
              const top = d === 0;
              const Preview = PREVIEWS[i];
              return (
                <motion.div
                  key={s.no}
                  className="absolute inset-x-0 top-0 origin-top overflow-hidden rounded-[18px] border border-line bg-white"
                  style={{ zIndex: 10 - d }}
                  initial={{ y: SHEET_TOP + 40, opacity: 0 }}
                  animate={{ y: SHEET_TOP - d * SHEET_STEP, scale: 1 - d * 0.05, opacity: d > 2 ? 0 : 1 }}
                  exit={{ y: SHEET_TOP + 40, opacity: 0 }}
                  transition={{ duration: 0.5, ease }}
                >
                  <div className="flex h-10 items-center justify-between gap-4 border-b border-line px-4 text-xs">
                    <span className={`truncate font-medium ${top ? "text-ink/70" : "text-ink/45"}`}>{s.file}</span>
                    {top ? (
                      <span className="shrink-0 tabular-nums text-ink/40">Stage {s.no} of 04</span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e9f7ef] px-2 py-0.5 font-semibold text-[#137a47]">
                        <Check className="h-3 w-3" strokeWidth={3} /> Approved
                      </span>
                    )}
                  </div>
                  <div className="h-[252px] bg-surface">{top && <Preview />}</div>
                  {top ? <ApprovalRow step={s} /> : <div className="h-12 border-t border-line" />}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
