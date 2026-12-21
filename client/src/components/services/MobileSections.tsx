import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { APPS } from "@/data/apps";
import type { Service } from "@/data/services";
import { HeroShell, ease, reveal } from "@/components/services/shared";

/*
 * Mobile App Development page: its own hero and "What we build", so this page does not
 * look like the other service pages. Built around the apps we actually shipped.
 */

/*
 * Hero: the title fills the width, and the word "App" is set as three app-icon tiles.
 * One tile at a time flips over to show a real app we shipped, then flips back; hovering
 * a tile flips it. Below: the store figures and a home-screen row of all six apps.
 */
const FLIP_EVERY = 2600;
const FLIP_HOLD = 1500;

export function MobileHero({ s }: { s: Service }) {
  const [before, word, after] = s.name.split(" "); // "Mobile", "App", "Development"
  const [shown, setShown] = useState([0, 1, 2]); // the app on the back of each tile
  const [on, setOn] = useState<number | null>(null); // the tile that is flipped
  const held = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let back = 0;
    const tick = window.setInterval(() => {
      if (held.current) return;
      const tile = n % word.length;
      const app = (n + word.length) % APPS.length;
      n++;
      setShown((v) => v.map((x, i) => (i === tile ? app : x)));
      setOn(tile);
      back = window.setTimeout(() => { if (!held.current) setOn(null); }, FLIP_HOLD);
    }, FLIP_EVERY);
    return () => { window.clearInterval(tick); window.clearTimeout(back); };
  }, [word.length]);

  const ratedFive = APPS.filter((a) => a.stats[0]?.startsWith("5.0")).length;

  return (
    <HeroShell s={s}>
      <h1 className="app-title mt-8 font-display !text-[clamp(2.9rem,11.4vw,10.6rem)] !font-semibold !leading-[0.97] tracking-[-0.055em] text-ink" style={{ "--c": s.accent } as React.CSSProperties}>
        <span className="sr-only">{s.name}</span>
        <span aria-hidden="true">
          <span className="block whitespace-nowrap">
            {before}{" "}
            {Array.from(word).map((ch, k) => (
              <motion.span
                key={k}
                className="app-tile"
                initial={{ scale: 0, rotate: -25 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 13, delay: 0.3 + k * 0.12 }}
                onPointerEnter={() => { held.current = true; setOn(k); }}
                onPointerLeave={() => { held.current = false; setOn(null); }}
              >
                <span className="app-flip" data-on={on === k ? "" : undefined}>
                  <span className="app-face bg-[var(--c)] text-white">{ch}</span>
                  <span className="app-face app-back"><img src={APPS[shown[k]].icon} alt="" /></span>
                </span>
              </motion.span>
            ))}
          </span>
          <span className="block">{after}</span>
        </span>
      </h1>

      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease }} className="mt-9 grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
        <p className="text-balance font-display text-[clamp(1.5rem,2.6vw,2.2rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink lg:col-span-6">{s.tagline}</p>
        <div className="lg:col-span-6 lg:pl-10">
          <p className="max-w-[34rem] text-[16.5px] leading-relaxed text-ink/60">{s.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/contact" asChild>
              <a className="inline-flex h-[52px] items-center gap-2 rounded-full px-7 font-semibold text-white transition-[filter] hover:brightness-110" style={{ backgroundColor: s.accent }}>
                Start a project <ArrowUpRight className="h-4 w-4" />
              </a>
            </Link>
            <a href="#apps-we-shipped" className="inline-flex h-[52px] items-center rounded-full border border-line bg-white px-7 font-semibold text-ink transition-colors hover:border-ink/30">
              See our apps
            </a>
          </div>
        </div>
      </motion.div>

      {/* Real figures from the store listings, and the six apps as a home-screen row */}
      <div className="mt-14 grid gap-9 border-t border-ink/15 pt-9 lg:grid-cols-12 lg:items-center">
        <dl className="grid grid-cols-3 gap-5 lg:col-span-5">
          {[
            { k: `${APPS.length} apps`, v: "built and live on Google Play" },
            { k: "5.0★", v: `rating on all ${ratedFive} reviewed apps` },
            { k: "2K+", v: "downloads across our apps" },
          ].map((x) => (
            <div key={x.k}>
              <dt className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-none tracking-[-0.03em]" style={{ color: s.accent }}>{x.k}</dt>
              <dd className="mt-2 max-w-[9.5rem] text-[14px] leading-snug text-ink/55">{x.v}</dd>
            </div>
          ))}
        </dl>
        <ul className="grid grid-cols-3 gap-y-6 sm:grid-cols-6 lg:col-span-7 lg:pl-6" aria-label="Apps we shipped">
          {APPS.map((a, i) => (
            <motion.li key={a.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.45 + i * 0.07, ease }}>
              <Link href={`/portfolio/${a.slug}`} asChild>
                <a className="app-home flex flex-col items-center gap-2.5 outline-none" title={`${a.name}, ${a.category}`}>
                  <img src={a.icon} alt="" width={76} height={76} className="app-jiggle h-[68px] w-[68px] rounded-[24%] shadow-[0_22px_40px_-24px_rgba(22,24,29,0.55)] ring-1 ring-black/5 lg:h-[76px] lg:w-[76px]" />
                  <span className="w-full max-w-[96px] truncate text-center text-[13.5px] font-semibold text-ink/75">{a.name}</span>
                </a>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>

      <style>{`
        .app-tile { display: inline-block; width: .8em; height: .8em; margin-inline: .035em; vertical-align: -.05em; perspective: 4em; cursor: pointer; }
        .app-flip { position: relative; display: block; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform .8s cubic-bezier(.3,1.35,.5,1); }
        .app-flip[data-on] { transform: rotateY(180deg); }
        .app-face { position: absolute; inset: 0; display: grid; place-items: center; overflow: hidden; border-radius: 24%; backface-visibility: hidden; -webkit-backface-visibility: hidden; box-shadow: 0 .14em .26em -.14em rgba(22,24,29,.55); }
        .app-face:first-child { font-size: .62em; line-height: 1; letter-spacing: 0; font-weight: 700; }
        .app-back { transform: rotateY(180deg); }
        .app-back img { width: 100%; height: 100%; object-fit: cover; }
        @keyframes app-jiggle { 0%,100% { transform: rotate(0) } 25% { transform: rotate(-4deg) } 75% { transform: rotate(4deg) } }
        .app-home:hover .app-jiggle, .app-home:focus-visible .app-jiggle { animation: app-jiggle .28s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .app-flip { transition: none; } .app-home:hover .app-jiggle { animation: none; } }
      `}</style>
    </HeroShell>
  );
}

/* Official platform marks (Simple Icons, CC0), inlined so no extra files are needed. */
const PLATFORM: Record<string, { path: string; color: string; builtWith: string; logos: string[]; tab: string }> = {
  "Android apps": { path: "M18.4395 5.5586c-.675 1.1664-1.352 2.3318-2.0274 3.498-.0366-.0155-.0742-.0286-.1113-.043-1.8249-.6957-3.484-.8-4.42-.787-1.8551.0185-3.3544.4643-4.2597.8203-.084-.1494-1.7526-3.021-2.0215-3.4864a1.1451 1.1451 0 0 0-.1406-.1914c-.3312-.364-.9054-.4859-1.379-.203-.475.282-.7136.9361-.3886 1.5019 1.9466 3.3696-.0966-.2158 1.9473 3.3593.0172.031-.4946.2642-1.3926 1.0177C2.8987 12.176.452 14.772 0 18.9902h24c-.119-1.1108-.3686-2.099-.7461-3.0683-.7438-1.9118-1.8435-3.2928-2.7402-4.1836a12.1048 12.1048 0 0 0-2.1309-1.6875c.6594-1.122 1.312-2.2559 1.9649-3.3848.2077-.3615.1886-.7956-.0079-1.1191a1.1001 1.1001 0 0 0-.8515-.5332c-.5225-.0536-.9392.3128-1.0488.5449zm-.0391 8.461c.3944.5926.324 1.3306-.1563 1.6503-.4799.3197-1.188.0985-1.582-.4941-.3944-.5927-.324-1.3307.1563-1.6504.4727-.315 1.1812-.1086 1.582.4941zM7.207 13.5273c.4803.3197.5506 1.0577.1563 1.6504-.394.5926-1.1038.8138-1.584.4941-.48-.3197-.5503-1.0577-.1563-1.6504.4008-.6021 1.1087-.8106 1.584-.4941z", color: "#3DDC84", builtWith: "Kotlin", logos: ["kotlin"], tab: "Android" },
  "iOS apps": { path: "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701", color: "#000000", builtWith: "Swift", logos: ["swift"], tab: "iOS" },
  "Cross-platform apps": { path: "M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z", color: "#02569B", builtWith: "Flutter and React Native", logos: ["flutter", "react"], tab: "Cross-platform" },
  "Progressive Web Apps": { path: "M20.5967 7.482L24 16.518h-2.5098l-.5816-1.6184h-3.2452l.6933-1.7532h2.0019l-.95-2.6597 1.1881-3.0047zm-8.111 0l1.7722 5.8393L16.75 7.482h2.4154l-3.6433 9.036h-2.3833l-1.6395-5.2366-1.7196 5.2366h-2.377l-1.233-2.1161 1.2144-3.7415 1.342 2.6609 1.9029-5.8393h1.8566zm-8.7453 0c1.0635 0 1.8713.3055 2.4234.9166a2.647 2.647 0 01.2806.3684l-1.0753 3.3128-.3847 1.1854c-.352.1006-.7533.1509-1.204.1509H2.2928v3.102H0V7.482zm-.5816 1.7532h-.866v2.4276h.8597c.5577 0 .9406-.1194 1.1485-.3582.1896-.215.2845-.5058.2845-.8724 0-.364-.1079-.6544-.3235-.8714-.2157-.217-.5834-.3256-1.1032-.3256z", color: "#5A0FC8", builtWith: "React and Next.js", logos: ["react", "nextjs"], tab: "PWA" },
};

/*
 * What we build, mobile version: the four platforms as a deck you flip through. The one
 * in front faces you, filled with the brand colour; the others stand at an angle behind
 * it. It advances by itself until you pick a card or a tab. On phones and tablets the
 * same cards sit in a row you swipe.
 */
const DECK_EVERY = 3600;

export function MobileOfferings({ s }: { s: Service }) {
  const n = s.offerings.length;
  const [active, setActive] = useState(0);
  const auto = useRef(true); // off for good once the visitor picks a platform
  const hovering = useRef(false);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 1024px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (auto.current && !hovering.current) setActive((v) => (v + 1) % n);
    }, DECK_EVERY);
    return () => window.clearInterval(t);
  }, [n]);
  const pick = (i: number) => { auto.current = false; setActive(i); };

  return (
    <section id="what-we-build" className="sect panel-y scroll-mt-20 overflow-x-clip">
      <div className="wrap" style={{ "--c": s.accent } as React.CSSProperties}>
        <SectionHead title="What we build" text="Native when it matters, one codebase when it saves you time. These are the apps we take on." />

        <motion.div {...reveal()} onPointerEnter={() => { hovering.current = true; }} onPointerLeave={() => { hovering.current = false; }}>
          <ul className="deck -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:mx-0 lg:mt-10 lg:block lg:overflow-visible lg:p-0">
            {s.offerings.map((o, i) => {
              const p = PLATFORM[o.title];
              // Place in the deck: 0 is in front, -1 behind it on the left, 1 and 2 on the right
              // (so the whole deck is shifted left a little to sit centred).
              const d = ((i - active + n + 1) % n) - 1;
              const side = Math.sign(d);
              const back = Math.abs(d) - 1;
              const on = d === 0;
              return (
                <li
                  key={o.title}
                  onClick={() => pick(i)}
                  className="w-[78%] shrink-0 snap-center sm:w-[46%]"
                  style={{ "--x": `${side * (285 + back * 200) - 92}px`, "--z": `${on ? 0 : -150 - back * 70}px`, "--ry": `${-side * 38}deg`, zIndex: 10 - Math.abs(d) } as React.CSSProperties}
                >
                  <div
                    data-on={on ? "" : undefined}
                    className={`relative flex h-full min-h-[430px] flex-col items-center rounded-[40px] px-7 pb-7 pt-5 text-center ring-1 transition-colors duration-500 ${
                      on ? "bg-[var(--c)] shadow-[0_44px_70px_-46px_rgba(47,91,234,0.9)] ring-transparent" : "bg-white shadow-[0_40px_70px_-52px_rgba(22,24,29,0.55)] ring-line"
                    }`}
                  >
                    <span className={`h-1.5 w-14 rounded-full transition-colors duration-500 ${on ? "bg-white/35" : "bg-line"}`} aria-hidden="true" />
                    <span className={`mt-11 inline-flex h-24 w-24 items-center justify-center rounded-[28px] transition-colors duration-500 ${on ? "bg-white" : "bg-surface"}`}>
                      <svg viewBox="0 0 24 24" className="platform-logo h-12 w-12" fill={p.color} aria-hidden="true"><path d={p.path} /></svg>
                    </span>
                    <h3 className={`mt-7 font-display !text-[24px] !font-semibold tracking-[-0.02em] transition-colors duration-500 ${on ? "text-white" : "text-ink"}`}>{o.title}</h3>
                    <p className={`mt-2.5 !text-[15px] leading-relaxed transition-colors duration-500 ${on ? "text-white/85" : "text-ink/60"}`}>{o.desc}</p>
                    <span className="min-h-5 flex-1" />
                    <p className={`flex items-center gap-2 !text-[13.5px] font-semibold transition-colors duration-500 ${on ? "text-white/85" : "text-ink/50"}`}>
                      <span className="flex gap-1.5" aria-hidden="true">
                        {p.logos.map((l) => (
                          <span key={l} className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-white ring-1 ring-line">
                            <img src={`/logos/${l}.svg`} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" loading="lazy" />
                          </span>
                        ))}
                      </span>
                      Built with {p.builtWith}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Tabs: the same choice for keyboards, and a label for what is in front */}
          <div className="mt-9 hidden justify-center gap-2 lg:flex">
            {s.offerings.map((o, i) => (
              <button
                key={o.title}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={i === active}
                className={`h-11 rounded-full px-5 text-[15px] font-semibold transition-colors duration-300 ${i === active ? "bg-[var(--c)] text-white" : "bg-white text-ink ring-1 ring-line hover:ring-ink/30"}`}
              >
                {PLATFORM[o.title].tab}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
      <style>{`
        @media (min-width: 1024px) {
          .deck { position: relative; height: 470px; perspective: 1500px; }
          .deck > li { position: absolute; left: 50%; top: 20px; width: 310px; margin-left: -155px; cursor: pointer; transform: translateX(var(--x)) translateZ(var(--z)) rotateY(var(--ry)); transition: transform .75s cubic-bezier(.22,1,.36,1); }
        }
        @keyframes logo-jiggle { 0%,100% { transform: rotate(0) } 25% { transform: rotate(-6deg) } 75% { transform: rotate(6deg) } }
        .deck [data-on] .platform-logo { animation: logo-jiggle .3s ease-in-out 3; }
        @media (prefers-reduced-motion: reduce) { .deck > li { transition: none; } .deck [data-on] .platform-logo { animation: none; } }
      `}</style>
    </section>
  );
}
