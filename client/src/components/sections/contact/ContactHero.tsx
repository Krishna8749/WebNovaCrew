import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const CHANNELS = [
  { icon: Phone, label: "Call", value: "+91 98723 64476", href: "tel:+919872364476", color: "#2F5BEA" },
  { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: "https://wa.me/919872364476", color: "#1A9A5B", external: true },
  { icon: Mail, label: "Email", value: "info@webnovacrew.com", href: "mailto:info@webnovacrew.com", color: "#7C3AED" },
];

/** Lucknow time, and whether the studio is open (Mon–Fri, 9am–6pm IST). */
function useStudioStatus() {
  // Empty until mount: the server cannot know the visitor's "now", and rendering
  // the build time here is what used to break hydration.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  if (!now) return { open: null as boolean | null, time: "", weekday: "" };
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const hour = Number(get("hour"));
  const weekday = get("weekday");
  const open = !["Sat", "Sun"].includes(weekday) && hour >= 9 && hour < 18;
  const time = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true }).format(now);
  return { open, time, weekday };
}

/**
 * A dashed flight path under the copy: a paper plane loops once and climbs to the
 * studio card, the way a message travels to us. Desktop only.
 */
function FlightPath() {
  const d = "M-20 612 C 200 604 330 596 430 602 C 540 610 566 540 504 522 C 444 506 448 600 562 592 C 680 584 724 420 784 346";
  return (
    <svg className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
      <motion.path
        d={d}
        stroke="#2F5BEA"
        strokeOpacity={0.28}
        strokeWidth={1.5}
        strokeDasharray="2 8"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.2, delay: 0.4, ease: "easeInOut" }}
      />
      {/* Paper plane at the end of the path, pointing up and right */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4, duration: 0.4 }} transform="translate(790 338) rotate(-52)">
        <path d="M0 0 L-22 -9 L-17 0 L-22 9 Z" fill="#2F5BEA" fillOpacity="0.85" />
        <path d="M-17 0 L0 0" stroke="#ffffff" strokeWidth="1.2" />
      </motion.g>
    </svg>
  );
}

export function ContactHero() {
  const { open, time, weekday } = useStudioStatus();

  return (
    <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(180deg,#f8faff_0%,#eef3fe_100%)] pt-[72px]">
      {/* Softness: white light behind the copy, a gentle blue glow behind the studio card */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_20%_35%,rgba(255,255,255,0.95),transparent_70%)]" />
        <div className="absolute right-[-10%] top-[10%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(47,91,234,0.14),transparent_65%)]" />
        <div className="absolute bottom-[-30%] left-[25%] h-[480px] w-[700px] rounded-full bg-[radial-gradient(ellipse,rgba(47,91,234,0.07),transparent_65%)]" />
      </div>
      <FlightPath />

      <div className="sect relative">
        <div className="wrap grid gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-0 lg:pb-24 lg:pt-24">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-center lg:col-span-7 lg:pr-16 lg:text-left"
          >
            <p className="text-sm font-medium text-ink/50">Contact us</p>
            <h1 className="mt-4 font-display !text-[clamp(2.3rem,4.6vw,4.4rem)] !font-medium !leading-[1.05] tracking-[-0.04em] text-ink">
              Tell us what you want to <span className="font-semibold text-brand">build</span>.
            </h1>
            <p className="t-lead mx-auto mt-6 max-w-[30rem] lg:mx-0">
              Share a few details and we'll reply within 24 hours with next steps and a realistic view of what it takes.
            </p>
            <a
              href="#enquiry"
              className="group mt-8 inline-flex h-[52px] items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Start your project
              <ArrowUpRight className="h-4 w-4 rotate-90 transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>

          {/* Studio status and direct channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="lg:col-span-5"
          >
            <div className="rounded-[28px] bg-white p-3 ring-1 ring-line">
              <div className="flex items-center justify-between gap-4 rounded-[20px] bg-surface px-5 py-4">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/45">Lucknow studio</p>
                  <p className="mt-1 font-display text-[26px] font-semibold leading-none tracking-[-0.03em] text-ink">
                    {time || "—"} <span className="text-[14px] font-medium tracking-normal text-ink/45">IST{weekday ? ` · ${weekday}` : ""}</span>
                  </p>
                </div>
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] font-semibold ${open === true ? "bg-[#1A9A5B]/10 text-[#1A9A5B]" : "bg-ink/[0.06] text-ink/60"}`}>
                  <span className="relative flex h-2 w-2">
                    {open === true && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1A9A5B] opacity-60 motion-reduce:animate-none" />}
                    <span className={`relative inline-flex h-2 w-2 rounded-full ${open === true ? "bg-[#1A9A5B]" : "bg-ink/35"}`} />
                  </span>
                  {open === null ? "Studio hours" : open ? "Open now" : "Closed now"}
                </span>
              </div>
              <p className="px-5 pb-1 pt-3 text-[13px] text-ink/50">
                {open ? "We're at our desks. Calls and WhatsApp get the fastest reply." : "Mon–Fri, 9am–6pm IST. Leave a message and we'll reply the next working day."}
              </p>

              <ul className="mt-2">
                {CHANNELS.map(({ icon: Icon, label, value, href, color, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 rounded-[18px] px-4 py-3.5 transition-colors hover:bg-surface"
                    >
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] text-white" style={{ backgroundColor: color }}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12.5px] text-ink/45">{label}</span>
                        <span className="block truncate font-semibold text-ink transition-colors group-hover:text-brand">{value}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
