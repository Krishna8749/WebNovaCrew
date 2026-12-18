import { memo, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PromptGlyph, IconWeb, IconApp, IconAgent, AgentFace, IconBell, TickBadge } from "./icons";

/*
 * "Brief -> Build": a client's idea is typed into a command bar, then a website,
 * a mobile app and an AI agent are designed, built and launched, live.
 * Each loop shows the next sector. All names and details are illustrative.
 *
 * Performance notes: no backdrop blur; only transforms/opacity animate; the typing
 * effects live in small components so they re-render alone.
 */

type Sector = {
  key: string;
  brief: string;
  brand: string;
  domain: string;
  heading: string;
  cta: string;
  screens: [string, string, string];
  highlightLabel: string;
  highlight: string;
  agentName: string;
  agentLine: string;
  notif: string;
};

export const SECTORS: Sector[] = [
  {
    key: "dental",
    brief: "A website, booking app and AI receptionist for my dental clinic.",
    brand: "Smile Studio",
    domain: "smilestudio.in",
    heading: "Healthy smiles, booked in a tap.",
    cta: "Book a visit",
    screens: ["Treatments", "Your visit", "Reminders"],
    highlightLabel: "Next visit",
    highlight: "Fri · 6:15 PM",
    agentName: "Aria · receptionist",
    agentLine: "You're booked with Dr. Rao, Friday 6:15 PM.",
    notif: "Appointment confirmed",
  },
  {
    key: "realestate",
    brief: "A listings site, buyer app and an AI agent that books site visits.",
    brand: "Skyline Homes",
    domain: "skylinehomes.in",
    heading: "Find your next home in Lucknow.",
    cta: "Book site visit",
    screens: ["Search", "Site visit", "Saved"],
    highlightLabel: "Site visit",
    highlight: "Sat · 2:30 PM",
    agentName: "Leo · sales agent",
    agentLine: "The 3 BHK is available. Visit booked, Saturday 2:30.",
    notif: "Site visit confirmed",
  },
  {
    key: "agency",
    brief: "A new website, client portal app and an AI agent that qualifies leads.",
    brand: "Pixel & Co.",
    domain: "pixelco.agency",
    heading: "Brands that people remember.",
    cta: "Book a call",
    screens: ["Projects", "Discovery call", "Files"],
    highlightLabel: "Discovery call",
    highlight: "Tue · 12:30 PM",
    agentName: "Max · lead agent",
    agentLine: "Great fit. I've booked your call with Meera, Tuesday.",
    notif: "Call booked",
  },
  {
    key: "startup",
    brief: "A landing page, mobile app and AI sales agent for our SaaS product.",
    brand: "Flowly",
    domain: "flowly.app",
    heading: "Automate the busywork in minutes.",
    cta: "Get a demo",
    screens: ["Flows", "Demo", "Reports"],
    highlightLabel: "Product demo",
    highlight: "Wed · 3:00 PM",
    agentName: "Nova · sales agent",
    agentLine: "Your trial is ready and the demo is set for Wednesday.",
    notif: "Demo booked",
  },
];

/** Words for the hero heading, in SECTORS order ("…apps for dental clinics"). */
export const SECTOR_WORDS = ["Dental Clinics", "Real Estate", "Agencies", "Startups"];

// Phases: 0 typing brief, 1 press build, 2 design (wireframes), 3 build (content), 4 live, 5 fade out
const PHASE_MS = [2600, 600, 1300, 1500, 3200, 600];
const ease = [0.22, 1, 0.36, 1] as const;

export const SCENE_W = 620;
export const SCENE_H = 560;

const TILE = "flex h-full flex-col rounded-3xl border border-line bg-white p-4 shadow-[0_18px_40px_-30px_rgba(22,24,29,0.35)] transition-[box-shadow,border-color] duration-300";
/* Selection ring for the tile that matches the service picked in the hero. */
const FOCUS = "!border-brand ring-2 ring-brand/20";

export type SceneFocus = "web" | "app" | "agent";

/** Types `text` out character by character while `active`; shows it whole otherwise. */
function Typewriter({ text, active, speed = 30, caret = false }: { text: string; active: boolean; speed?: number; caret?: boolean }) {
  const [n, setN] = useState(active ? 0 : text.length);

  useEffect(() => {
    if (!active) {
      setN(text.length);
      return;
    }
    setN(0);
    const t = setInterval(() => setN((c) => (c < text.length ? c + 1 : c)), speed);
    return () => clearInterval(t);
  }, [active, text, speed]);

  return (
    <>
      {text.slice(0, n)}
      {caret && active && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-signal" />}
    </>
  );
}

function Status({ phase }: { phase: number }) {
  const live = phase >= 4;
  const label = phase <= 1 ? "Queued" : phase === 2 ? "Designing" : phase === 3 ? "Building" : "Live";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide transition-colors duration-300 ${
        live ? "bg-brand-soft text-brand-deep" : "bg-surface text-ink/50"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${live ? "bg-brand" : "animate-pulse bg-signal"}`} />
      {label}
    </span>
  );
}

function TileHeader({ no, title, Icon, phase }: { no: string; title: string; Icon: (p: { className?: string }) => React.ReactElement; phase: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wide text-ink/55">
        <Icon className="h-4 w-4 text-ink/60" />
        {no} · {title}
      </span>
      <Status phase={phase} />
    </div>
  );
}

/** Dashed wireframe box shown during the design phase. */
function Wire({ className = "" }: { className?: string }) {
  return <span className={`block rounded-md border border-dashed border-ink/20 ${className}`} />;
}

/* --------------------------------- Tiles --------------------------------- */

const WebsiteTile = memo(function WebsiteTile({ s, phase, focused = false }: { s: Sector; phase: number; focused?: boolean }) {
  const built = phase >= 3;
  return (
    <div className={`${TILE} ${focused ? FOCUS : ""}`}>
      <TileHeader no="01" title="Website" Icon={IconWeb} phase={phase} />
      <div className="relative mt-3 flex-1 overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait" initial={false}>
          {built ? (
            <motion.div
              key={`${s.key}-site`}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease }}
              className="absolute inset-0 bg-surface p-4 text-ink"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[13px] font-bold">{s.brand}</span>
                <span className="font-mono text-[9px] text-ink/40">{s.domain}</span>
              </div>
              <p className="mt-4 max-w-[230px] font-display text-[22px] font-semibold leading-[1.05] tracking-tight">{s.heading}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="rounded-full bg-brand px-3 py-1.5 text-[10px] font-semibold text-white">{s.cta}</span>
                <span className="rounded-full border border-ink/15 bg-white px-2 py-1 text-[9px] font-semibold">Book online</span>
              </div>
              <span className="absolute bottom-4 right-4 top-12 w-[110px] rounded-xl bg-gradient-to-br from-[#ecede8] to-[#d6d9d0]" />
            </motion.div>
          ) : (
            <motion.div
              key="wire"
              initial={{ opacity: 0 }}
              animate={{ opacity: phase >= 2 ? 1 : 0.35 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 space-y-3 p-4"
            >
              <div className="flex justify-between">
                <Wire className="h-3 w-20" />
                <Wire className="h-3 w-12" />
              </div>
              <Wire className="h-5 w-48" />
              <Wire className="h-5 w-36" />
              <Wire className="h-6 w-24 rounded-full" />
              <Wire className="absolute bottom-4 right-4 top-12 w-[110px]" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});

const FAN = [
  { x: -32, r: -8, z: 1 },
  { x: 0, r: 0, z: 3 },
  { x: 32, r: 8, z: 2 },
];

const AppTile = memo(function AppTile({ s, phase, focused = false }: { s: Sector; phase: number; focused?: boolean }) {
  const built = phase >= 3;
  const live = phase >= 4;
  return (
    <div className={`${TILE} ${focused ? FOCUS : ""}`}>
      <TileHeader no="02" title="App" Icon={IconApp} phase={phase} />
      <div className="relative mt-3 flex flex-1 items-center justify-center">
        {FAN.map((f, i) => (
          <motion.div
            key={i}
            className="absolute h-[256px] w-[122px] overflow-hidden rounded-[1.6rem] border border-line bg-white p-2.5 shadow-[0_20px_40px_-18px_rgba(22,26,43,0.35)] will-change-transform"
            style={{ zIndex: f.z }}
            animate={built ? { x: f.x, rotate: f.r, opacity: 1 } : { x: 0, rotate: 0, opacity: phase >= 2 ? 0.9 : 0.4 }}
            transition={{ duration: 0.7, ease, delay: built ? i * 0.08 : 0 }}
          >
            <span className="mx-auto block h-3 w-10 rounded-full bg-ink/10" />
            {built ? (
              <motion.div key={`${s.key}-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 + i * 0.08 }}>
                <p className="mt-2 text-[8px] text-ink/40">{s.brand}</p>
                <p className="font-display text-[12px] font-semibold text-ink">{s.screens[i]}</p>
                {i === 1 ? (
                  <div className={`mt-2 rounded-xl p-2 transition-colors duration-300 ${live ? "bg-brand text-white" : "bg-surface text-ink"}`}>
                    <p className={`text-[7.5px] ${live ? "text-white/70" : "text-ink/45"}`}>{s.highlightLabel}</p>
                    <p className="font-display text-[11px] font-semibold">{s.highlight}</p>
                  </div>
                ) : (
                  <div className="mt-2 h-14 rounded-xl bg-surface" />
                )}
                <div className="mt-2 space-y-1.5">
                  {[0, 1, 2].map((r) => (
                    <div key={r} className="flex items-center gap-1.5 rounded-lg bg-surface p-1.5">
                      <span className="h-4 w-4 rounded-md bg-ink/[0.07]" />
                      <span className="h-1.5 flex-1 rounded bg-ink/10" />
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="mt-3 space-y-2">
                <Wire className="h-2.5 w-16" />
                <Wire className="h-14 w-full" />
                <Wire className="h-5 w-full" />
                <Wire className="h-5 w-full" />
              </div>
            )}
          </motion.div>
        ))}

        <AnimatePresence>
          {live && (
            <motion.div
              key={`${s.key}-notif`}
              initial={{ y: -14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.25, duration: 0.45, ease }}
              className="absolute top-1 z-10 flex items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2 shadow-[0_16px_30px_-14px_rgba(22,26,43,0.3)]"
            >
              <IconBell className="h-3.5 w-3.5 text-signal" />
              <span className="text-[10px] font-semibold text-ink">{s.notif}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
});

/* 30 bars; each has its own fixed peak so the wave looks natural. */
const BARS = Array.from({ length: 30 }, (_, i) => 0.35 + ((i * 37) % 60) / 100);

const AgentTile = memo(function AgentTile({ s, phase, focused = false }: { s: Sector; phase: number; focused?: boolean }) {
  const live = phase >= 4;
  const built = phase >= 3;
  return (
    <div className={`${TILE} ${focused ? FOCUS : ""}`}>
      <TileHeader no="03" title="AI agent" Icon={IconAgent} phase={phase} />
      <div className="mt-3 flex flex-1 items-center gap-4">
        <AgentFace className="h-12 w-12 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold text-ink/80">{built ? s.agentName : "Training on your business…"}</p>
          {/* Voice waveform: fixed-height bars, only scaleY animates (GPU) */}
          <div className="mt-2 flex h-7 items-center gap-[3px]">
            {BARS.map((peak, i) => (
              <motion.span
                key={i}
                className="h-7 w-[3px] origin-center rounded-full bg-ink/50 will-change-transform"
                initial={false}
                animate={live ? { scaleY: [0.15, peak, 0.15] } : { scaleY: 0.12 }}
                transition={live ? { duration: 0.9 + (i % 4) * 0.15, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2 flex min-h-[18px] items-center gap-1.5 text-[12px] leading-snug text-ink">
        {live ? (
          <>
            <span>
              <Typewriter key={s.key} text={s.agentLine} active={live} speed={26} />
            </span>
            <TickBadge className="h-3.5 w-3.5 shrink-0" />
          </>
        ) : (
          <span className="text-ink/35">Waiting for launch…</span>
        )}
      </p>
    </div>
  );
});

/* --------------------------------- Scene --------------------------------- */

type BuildSceneProps = {
  onSectorChange?: (index: number) => void;
  /** Show this sector (controlled from outside). */
  sector?: number;
  /** Keep replaying the current sector instead of moving to the next one. */
  hold?: boolean;
  /** Highlight one output tile. */
  focus?: SceneFocus;
};

export function BuildScene({ onSectorChange, sector, hold = false, focus }: BuildSceneProps = {}) {
  const [phase, setPhase] = useState(0);
  const [sc, setSc] = useState(0);
  const s = SECTORS[sc];

  useEffect(() => {
    const t = setTimeout(() => {
      if (phase === PHASE_MS.length - 1) {
        if (!hold) setSc((n) => (n + 1) % SECTORS.length);
        setPhase(0);
      } else {
        setPhase((p) => p + 1);
      }
    }, PHASE_MS[phase]);
    return () => clearTimeout(t);
  }, [phase, hold]);

  // A sector picked from outside restarts the build on that sector.
  useEffect(() => {
    if (sector === undefined) return;
    setSc((cur) => {
      if (cur !== sector) setPhase(0);
      return sector;
    });
  }, [sector]);

  useEffect(() => {
    onSectorChange?.(sc);
  }, [sc, onSectorChange]);

  const progress = [0, 0.05, 0.35, 0.7, 1, 1][phase];
  const fading = phase === PHASE_MS.length - 1;

  return (
    <motion.div
      className="relative flex flex-col gap-4"
      style={{ width: SCENE_W, height: SCENE_H }}
      animate={{ opacity: fading ? 0.35 : 1 }}
      transition={{ duration: 0.4 }}
      aria-hidden="true"
    >
      {/* Brief / command bar */}
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-2 pl-3 shadow-[0_14px_36px_-22px_rgba(22,24,29,0.3)]">
        <PromptGlyph className="h-7 w-7 shrink-0" />
        <p className="min-w-0 flex-1 truncate text-[14px] text-ink">
          <Typewriter key={s.key} text={s.brief} active={phase === 0} speed={32} caret />
        </p>
        <span
          className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-xl px-4 text-[13px] font-semibold transition-[background-color,color,transform] duration-200 ${
            phase >= 1 ? "bg-brand text-white" : "bg-surface text-ink/50"
          } ${phase === 1 ? "scale-90" : "scale-100"}`}
        >
          Build
          <kbd className={`rounded-md border px-1.5 font-mono text-[11px] ${phase >= 1 ? "border-white/30" : "border-ink/15"}`}>↵</kbd>
        </span>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-3 px-1 font-mono text-[10px] uppercase tracking-wide">
        {["Design", "Build", "Launch"].map((label, i) => (
          <span key={label} className={`transition-colors duration-300 ${phase >= [2, 3, 4][i] ? "text-ink" : "text-ink/30"}`}>
            {label}
          </span>
        ))}
        <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10">
          <span
            className="absolute inset-y-0 left-0 w-full origin-left rounded-full bg-brand transition-transform duration-700 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </span>
        <span className="w-8 text-right text-ink/50">{Math.round(progress * 100)}%</span>
      </div>

      {/* Output tiles */}
      <div className="grid flex-1 grid-cols-[220px_1fr] gap-4">
        <AppTile s={s} phase={phase} focused={focus === "app"} />
        <div className="grid grid-rows-[1.25fr_1fr] gap-4">
          <WebsiteTile s={s} phase={phase} focused={focus === "web"} />
          <AgentTile s={s} phase={phase} focused={focus === "agent"} />
        </div>
      </div>
    </motion.div>
  );
}
