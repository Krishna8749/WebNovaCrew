import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/*
 * "While you sleep": a phone lock screen at 3:12 AM with the Sleep focus on, where
 * notifications from clients' AI agents arrive one by one. The businesses and
 * details are illustrative examples.
 */

type Note = { app: string; role: string; badge: string; color: string; title: string; body: string; when: string };

/* In order of arrival; the last one lands on top of the stack. */
export const NIGHT_NOTES: Note[] = [
  {
    app: "LuxeKart",
    role: "AI support",
    badge: "L",
    color: "linear-gradient(140deg,#ff8f6b,#ff6b4a)",
    title: "Order #1042 paid",
    body: "Invoice emailed. Courier pickup booked for 10 AM.",
    when: "2:41 AM",
  },
  {
    app: "Skyline Homes",
    role: "AI sales agent",
    badge: "K",
    color: "linear-gradient(140deg,#9b6bf6,#7c3aed)",
    title: "New lead qualified",
    body: "3 BHK buyer. Site visit set for Sat, 11 AM.",
    when: "3:04 AM",
  },
  {
    app: "Smile Studio",
    role: "AI receptionist",
    badge: "S",
    color: "linear-gradient(140deg,#5b82f7,#2f5bea)",
    title: "Booked while you slept",
    body: "Priya booked a cleaning, Fri 6:15 PM. Reminder sent.",
    when: "now",
  },
];

function StatusIcons() {
  return (
    <span className="flex items-center gap-1.5 text-ink/80" aria-hidden="true">
      <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
        <rect x="0" y="7" width="3" height="4" rx="1" />
        <rect x="4.5" y="5" width="3" height="6" rx="1" />
        <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
        <rect x="13.5" y="0" width="3" height="11" rx="1" />
      </svg>
      <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
        <path d="M7.5 2.2c2.1 0 4 .8 5.4 2.1l1.1-1.1A9.2 9.2 0 0 0 7.5.6 9.2 9.2 0 0 0 1 3.2l1.1 1.1A7.6 7.6 0 0 1 7.5 2.2Zm0 3.2c1.2 0 2.3.5 3.1 1.2l1.1-1.1a6 6 0 0 0-8.4 0l1.1 1.1c.8-.7 1.9-1.2 3.1-1.2Zm0 3.2c-.4 0-.8.2-1.1.5l1.1 1.1 1.1-1.1c-.3-.3-.7-.5-1.1-.5Z" />
      </svg>
      <span className="relative inline-flex h-[11px] w-[24px] items-center rounded-[3.5px] border border-current p-[1.5px] opacity-90">
        <span className="h-full w-[70%] rounded-[1.5px] bg-current" />
        <span className="absolute -right-[3px] top-1/2 h-[4px] w-[1.5px] -translate-y-1/2 rounded-r-sm bg-current" />
      </span>
    </span>
  );
}

function Notification({ n }: { n: Note }) {
  return (
    <div className="flex gap-3 rounded-[22px] border border-white/70 bg-white/75 p-3 shadow-[0_10px_28px_-16px_rgba(22,24,29,0.35)] backdrop-blur-md">
      <span
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] font-display text-[15px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]"
        style={{ background: n.color }}
      >
        {n.badge}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate text-[12px] font-semibold text-ink/55">
            {n.app} · {n.role}
          </span>
          <span className="shrink-0 text-[11.5px] text-ink/40">{n.when}</span>
        </div>
        <p className="mt-0.5 text-[13.5px] font-semibold leading-tight text-ink">{n.title}</p>
        <p className="mt-0.5 text-[13px] leading-snug text-ink/70">{n.body}</p>
      </div>
    </div>
  );
}

/** `shown` notifications are visible, newest on top. */
export function NightPhone({ shown }: { shown: number }) {
  // The lock screen date is decorative. Rendering it during SSR would bake the
  // build date into the HTML and then mismatch on the client, so it fills in
  // after mount instead.
  const [date, setDate] = useState(" ");
  useEffect(() => {
    setDate(new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }));
  }, []);
  const visible = NIGHT_NOTES.slice(0, shown).reverse();

  return (
    <div
      className="relative h-[440px] w-[312px]"
      style={{ maskImage: "linear-gradient(180deg,#000 82%,transparent 100%)", WebkitMaskImage: "linear-gradient(180deg,#000 82%,transparent 100%)" }}
      aria-hidden="true"
    >
      <div className="absolute inset-x-0 top-0 h-[640px] overflow-hidden rounded-[50px] border-[7px] border-[#e3e7ef] shadow-[0_40px_90px_-40px_rgba(22,24,29,0.5),0_0_0_1px_rgba(22,24,29,0.06)]">
        {/* Wallpaper */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 60% at 50% 0%, #ffffff 0%, rgba(255,255,255,0) 60%), linear-gradient(165deg, #dfe7fd 0%, #eceffb 48%, #f4edfa 100%)",
          }}
        />
        {/* Status bar and island */}
        <div className="relative flex items-center justify-between px-7 pt-3.5 text-[13px] font-semibold text-ink/85">
          <span />
          <span className="absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-[#1d2130]" />
          <StatusIcons />
        </div>

        {/* Focus, date and time */}
        <div className="relative mt-6 flex flex-col items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-2.5 py-1 text-[12px] font-semibold text-ink/70 backdrop-blur">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#7C3AED" aria-hidden="true">
              <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
            </svg>
            Sleep
          </span>
          <p className="mt-2 text-[15px] font-medium text-ink/60">{date}</p>
          <p className="font-display text-[78px] font-semibold leading-[0.95] tracking-[-0.04em] text-ink/85">3:12</p>
        </div>

        {/* Notifications, newest on top */}
        <div className="relative mt-6 space-y-2 px-3">
          <AnimatePresence initial={false}>
            {visible.map((n) => (
              <motion.div
                key={n.app}
                layout
                initial={{ opacity: 0, y: -24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              >
                <Notification n={n} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
