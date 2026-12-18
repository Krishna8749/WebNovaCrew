import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Round badge whose text runs around the edge and slowly turns. */
function SpinBadge() {
  return (
    <div className="relative h-[104px] w-[104px] rounded-full bg-paper" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_20s_linear_infinite] motion-reduce:animate-none">
        <defs>
          <path id="about-badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text className="fill-ink font-mono text-[8.4px] font-semibold tracking-[0.14em]">
          <textPath href="#about-badge-circle" textLength="230" lengthAdjust="spacing">WEB NOVA CREW • SINCE 2023 • LUCKNOW • </textPath>
        </text>
      </svg>
      <span className="absolute inset-[30px] flex items-center justify-center rounded-full bg-brand font-display text-[14px] font-bold text-white">
        NC
      </span>
    </div>
  );
}

/* Lucknow skyline in line art: minarets, domed halls and a Rumi Darwaza-style gate. */
const G = 210; // ground line
const dome = (cx: number, b: number, w: number, h: number) =>
  `M${cx - w / 2} ${b} C${cx - w / 2} ${b - h * 0.65} ${cx - w * 0.12} ${b - h * 0.72} ${cx} ${b - h} C${cx + w * 0.12} ${b - h * 0.72} ${cx + w / 2} ${b - h * 0.65} ${cx + w / 2} ${b} M${cx} ${b - h} V${b - h - 12}`;
const arch = (l: number, r: number, s: number, h: number, b = G) => {
  const c = (l + r) / 2;
  return `M${l} ${b} V${s} Q${l} ${s - h * 0.7} ${c} ${s - h} Q${r} ${s - h * 0.7} ${r} ${s} V${b}`;
};
const block = (l: number, r: number, t: number) => `M${l} ${G} V${t} H${r} V${G}`;
const minaret = (x: number, t: number) =>
  `${block(x - 7, x + 7, t)} M${x - 11} ${t + 30} H${x + 11} M${x - 11} ${t + 70} H${x + 11} ${dome(x, t, 18, 22)}`;
const arches = (l: number, r: number, n: number, s: number, h: number, b: number) => {
  const step = (r - l) / n;
  return Array.from({ length: n }, (_, i) => arch(l + i * step + 6, l + (i + 1) * step - 6, s, h, b)).join(" ");
};

const SKYLINE = [
  `M0 ${G} H1440`,
  minaret(40, 70),
  `${block(90, 330, 150)} ${dome(128, 150, 50, 44)} ${dome(210, 150, 84, 78)} ${dome(292, 150, 50, 44)}`,
  arches(100, 320, 5, 185, 18, G),
  minaret(380, 60),
  // The gate: big pointed opening, side turrets, a small pavilion on top
  `${block(470, 690, 92)} ${arch(535, 625, 175, 70)} ${dome(580, 92, 44, 32)} ${minaret(460, 70)} ${minaret(700, 70)}`,
  arches(480, 530, 1, 150, 20, 175),
  arches(630, 680, 1, 150, 20, 175),
  minaret(760, 82),
  `${block(810, 1070, 160)} ${dome(852, 160, 46, 38)} ${dome(940, 160, 92, 86)} ${dome(1028, 160, 46, 38)}`,
  arches(820, 1060, 6, 192, 16, G),
  minaret(1120, 72),
  `${block(1170, 1410, 176)} ${dome(1290, 176, 64, 46)}`,
  arches(1180, 1400, 6, 200, 14, G),
];

function Skyline() {
  return (
    <svg
      className="absolute inset-x-0 bottom-0 h-[150px] w-full text-brand sm:h-[210px]"
      viewBox="0 0 1440 214"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
    >
      {SKYLINE.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="currentColor"
          strokeOpacity={0.28}
          strokeWidth={1.4}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.4, delay: 0.2 + i * 0.08, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

/** Background: one soft blue wash, light from the top left, paper grain and the skyline. */
function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#f8faff_0%,#eef3fe_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_20%_30%,rgba(255,255,255,0.95),transparent_70%)]" />
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <Skyline />
    </div>
  );
}

/*
 * Arch echoes: the photo's arch repeated outward, like gateways one behind another.
 * Drawn in a 1100 x 900 box whose bottom centre is the bottom centre of the photo
 * (the photo is 360 x 450 in these units).
 */
const ECHOES = [1, 2, 3, 4, 5, 6].map((i) => {
  const w = 360 + i * 110;
  const h = 450 + i * 72;
  const r = w / 2;
  return { d: `M${550 - r} 900 V${900 - h + r} A${r} ${r} 0 0 1 ${550 + r} ${900 - h + r} V900`, i };
});

function ArchEchoes() {
  return (
    <svg className="absolute bottom-0 left-1/2 -z-10 w-[306%] max-w-none -translate-x-1/2" viewBox="0 0 1100 900" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="echo-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2F5BEA" stopOpacity="1" />
          <stop offset="1" stopColor="#2F5BEA" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      {ECHOES.map(({ d, i }) => (
        <motion.path
          key={i}
          d={d}
          stroke="url(#echo-fade)"
          strokeOpacity={0.3 - i * 0.04}
          strokeWidth={1.3}
          strokeDasharray={i % 2 === 0 ? "5 7" : undefined}
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.3 + i * 0.12, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

export function AboutHero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-[#f5f8fe] pt-[72px]">
      <Backdrop />

      <div className="sect relative">
        <div className="wrap grid gap-12 pb-40 pt-14 sm:pb-52 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-56 lg:pt-20">
          {/* Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-center lg:col-span-7 lg:pr-4 lg:text-left"
          >
            <p className="text-sm font-medium text-ink/50">About us</p>
            <h1 className="mt-4 font-display !text-[clamp(2.1rem,4vw,3.9rem)] !font-medium !leading-[1.08] tracking-[-0.035em] lg:max-w-none text-ink">
              Web &amp; App Development Company in{" "}
              <span className="relative inline-block font-semibold text-brand">
                Lucknow
                <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand/40" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 9C50 3 150 3 198 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
            <p className="t-lead mx-auto mt-8 max-w-[30rem] lg:mx-0">
              Since 2023 we've designed and built websites, mobile apps and AI agents for businesses in India and abroad.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-ink/60 lg:justify-start">
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand" /> Lucknow, UP, India</li>
              <li className="flex items-center gap-2"><Calendar className="h-4 w-4 text-brand" /> Est. 2023</li>
            </ul>
          </motion.div>

          {/* Photo inside a Lucknow-style arch, with its arch echoed outward behind it and two round insets. Flat, no shadows. */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="relative mx-auto w-[260px] sm:w-[340px] lg:col-span-5 lg:mr-8 lg:w-[360px] lg:justify-self-end"
          >
            <div className="relative isolate aspect-[4/5]">
              <ArchEchoes />
              <img
                src="/images/home/service-ai-agents.webp"
                alt="An AI agent workflow on a wide monitor"
                className="relative h-full w-full rounded-[50%_50%_28px_28px/40%_40%_28px_28px] object-cover object-[28%_50%]"
              />
              {/* Round insets, ringed in the page colour */}
              <img
                src="/images/home/service-mobile-apps.webp"
                alt="A mobile app interface"
                className="absolute -left-10 top-[38%] h-24 w-24 rounded-full object-cover ring-[6px] ring-[#f3f6fe] sm:-left-14 sm:h-32 sm:w-32"
              />
              <img
                src="/images/home/service-websites.webp"
                alt="A business website on a desktop screen"
                className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full object-cover ring-[6px] ring-[#f3f6fe] sm:-right-10 sm:h-32 sm:w-32"
              />
              <div className="absolute -bottom-8 -left-6 scale-[0.75] sm:-left-8 sm:scale-90">
                <SpinBadge />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
