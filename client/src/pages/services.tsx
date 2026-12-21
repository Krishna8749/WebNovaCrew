import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema, ServiceSchema, FAQSchema } from "@/components/seo/SchemaMarkup";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { useInkWave, INK_REST } from "@/components/ui/useInkWave";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { TechStackMarquee } from "@/components/sections/home/TechStackMarquee";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ContactFaq } from "@/components/sections/contact/ContactFaq";
import { SERVICES, SERVICES_FAQS, SERVICE_PHOTOS, MORE_SERVICES } from "@/data/services";

const ease = [0.22, 1, 0.36, 1] as const;

/*
 * Hero: centred headline whose letters swell in weight near the pointer (Bricolage is a
 * variable font), with one sweep of that wave on load. Below it, the six services are
 * dealt out as a fanned hand of photo cards rising from the bottom edge; hovering a card
 * lifts it and pushes its neighbours aside. Touch and reduced motion get static type.
 */
const H1_LINES = ["Web, app and growth", "services, under one roof."];
const FAN = [-25, -15, -5, 5, 15, 25];

function WaveHeading() {
  const ref = useRef<HTMLHeadingElement>(null);
  useInkWave(ref);
  return (
    <h1 ref={ref} className="font-display !text-[clamp(2.4rem,5.2vw,5rem)] !leading-[1.02] tracking-[-0.045em] text-ink" style={{ fontWeight: INK_REST }}>
      <span className="sr-only">{H1_LINES.join(" ")}</span>
      {H1_LINES.map((line, n) => (
        <span key={n} aria-hidden="true" className="lg:block lg:whitespace-nowrap">
          {Array.from(line).map((ch, k) => <span key={k} data-l="">{ch}</span>)}
          {n === 0 && " "}
        </span>
      ))}
    </h1>
  );
}

/*
 * Side shapes: one flat geometric shape per service, in its accent colour, filling the
 * empty sides of the hero. They drift a little against the pointer (parallax via the
 * --px/--py vars set on the section) and answer the fan: the hovered card's shape grows,
 * the rest fade back. Index matches SERVICES order. Large screens only.
 */
const SHAPES: { pos: string; size: string; radius: string; rotate: number; depth: number; ring?: boolean }[] = [
  { pos: "left-0 top-[19%]", size: "h-[230px] w-[230px]", radius: "0 100% 0 0", rotate: 0, depth: 18 },
  { pos: "left-[6.5%] top-[54%]", size: "h-[200px] w-[82px]", radius: "999px", rotate: -22, depth: 34 },
  { pos: "left-[13%] top-[82%]", size: "h-[68px] w-[68px]", radius: "999px", rotate: 0, depth: 46 },
  { pos: "right-0 top-[15%]", size: "h-[250px] w-[125px]", radius: "125px 0 0 125px", rotate: 0, depth: 18 },
  { pos: "right-[8%] top-[56%]", size: "h-[170px] w-[118px]", radius: "999px 999px 0 0", rotate: 12, depth: 30 },
  { pos: "right-[14%] top-[7%]", size: "h-[104px] w-[104px]", radius: "999px", rotate: 0, depth: 42, ring: true },
];

function SideShapes({ hover }: { hover: number | null }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), 1300); return () => clearTimeout(t); }, []);
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {SHAPES.map((sh, i) => {
        const c = SERVICES[i].accent;
        return (
          <div
            key={i}
            className={`absolute ${sh.pos} transition-transform duration-700 ease-out`}
            style={{ transform: `translate(calc(var(--px, 0) * ${-sh.depth}px), calc(var(--py, 0) * ${-sh.depth}px))` }}
          >
            <motion.div
              className={sh.size}
              style={{ borderRadius: sh.radius, ...(sh.ring ? { border: `22px solid ${c}` } : { backgroundColor: c }) }}
              initial={{ scale: 0, rotate: sh.rotate - 40, opacity: 0 }}
              animate={{ scale: hover === i ? 1.14 : 1, rotate: sh.rotate, opacity: hover === null || hover === i ? 1 : 0.28 }}
              transition={{ type: "spring", stiffness: 180, damping: 20, delay: ready ? 0 : 0.25 + i * 0.07 }}
            />
          </div>
        );
      })}
    </div>
  );
}

function ServiceFan({ hover, setHover }: { hover: number | null; setHover: (i: number | null) => void }) {
  const [dealt, setDealt] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDealt(true), 1400); return () => clearTimeout(t); }, []);

  return (
    <ul className="relative mx-auto -mb-12 h-[230px] max-w-[60rem] sm:h-[320px] lg:-mb-16 lg:h-[380px]" onPointerLeave={() => setHover(null)}>
      {SERVICES.map((s, i) => {
        const spread = hover === null || hover === i ? 0 : i < hover ? -6 : 6;
        return (
          <motion.li
            key={s.slug}
            className="absolute bottom-0 left-1/2 -ml-[65px] h-[180px] w-[130px] sm:-ml-[95px] sm:h-[260px] sm:w-[190px] lg:-ml-[110px] lg:h-[300px] lg:w-[220px]"
            style={{ originX: 0.5, originY: 2.4, zIndex: hover === i ? 10 : i }}
            initial={{ rotate: 0, y: 140, opacity: 0 }}
            animate={{ rotate: FAN[i] + spread, y: hover === i ? -40 : 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 22, delay: dealt ? 0 : 0.35 + i * 0.08 }}
          >
            <Link href={`/services/${s.slug}`} asChild>
              <a
                className="group relative block h-full w-full overflow-hidden rounded-[22px] bg-surface shadow-[0_24px_50px_-24px_rgba(22,24,29,0.45)] outline-none ring-1 ring-black/5 focus-visible:ring-2 focus-visible:ring-brand"
                onPointerEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
              >
                <img src={SERVICE_PHOTOS[s.slug]} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: s.accent }} aria-hidden="true" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-3.5 pb-4 pt-14 text-left sm:px-4">
                  <span className="block font-display text-[14px] font-semibold leading-tight text-white sm:text-[18px]">{s.short}</span>
                </span>
              </a>
            </Link>
          </motion.li>
        );
      })}
    </ul>
  );
}

function Hero() {
  const [hover, setHover] = useState<number | null>(null);
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };
  return (
    <section className="relative overflow-hidden border-b border-line bg-tint pt-[72px]" onPointerMove={onMove}>
      <SideShapes hover={hover} />
      <div className="sect relative">
        <div className="wrap pt-14 sm:pt-20">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mx-auto text-center">
            <p className="text-sm font-medium text-ink/50">Services</p>
            <div className="mt-4"><WaveHeading /></div>
            <p className="mx-auto mt-6 max-w-[34rem] text-[17px] leading-relaxed text-ink/60">
              Six services that cover a product end to end: design it, build it for web and mobile, connect it, and help people find it.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#all-services" className="inline-flex h-[50px] items-center rounded-full bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-deep">
                Browse services
              </a>
              <Link href="/portfolio" asChild><a className="inline-flex h-[50px] items-center rounded-full border border-line bg-white px-7 font-semibold text-ink transition-colors hover:border-ink/30">See our work</a></Link>
            </div>
          </motion.div>

          <div className="mt-16 lg:mt-20">
            <ServiceFan hover={hover} setHover={setHover} />
          </div>
        </div>
      </div>
    </section>
  );
}


/*
 * All services: compact horizontal cards, two per row. Photo on the left with the
 * homepage's notched arrow corner; name, one-line promise and four included items as a
 * 2x2 set of tiles on the right. Hover (no lift, no shadow): the border and name take the
 * service colour and the tiles fill with its tint one after another.
 */
const NOTCH_CORNER = "radial-gradient(circle at 0 0, transparent 1.25rem, #ffffff calc(1.25rem + 0.5px))";

function AllServices() {
  return (
    <section id="all-services" className="sect panel-y scroll-mt-20">
      <div className="wrap">
        <SectionHead title="All services" text="Pick one, or combine them. Every service has its own page with what's included, the tools we use and how the project runs." />

        <ul className="mt-14 grid gap-5 lg:grid-cols-2">
          {SERVICES.map((s, i) => (
            <motion.li
              key={s.slug}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease }}
            >
              <Link href={`/services/${s.slug}`} asChild>
                <a
                  className="group flex h-full flex-col gap-2 rounded-[24px] bg-white p-2 outline-none ring-1 ring-line transition-[box-shadow] duration-300 hover:ring-[var(--c)] focus-visible:ring-2 focus-visible:ring-[var(--c)] sm:flex-row"
                  style={{ "--c": s.accent, "--t": s.tint } as React.CSSProperties}
                >
                  {/* Photo with the homepage's notched arrow corner */}
                  <div className="relative h-[190px] shrink-0 overflow-hidden rounded-[18px] sm:h-auto sm:w-[40%]">
                    <img src={SERVICE_PHOTOS[s.slug]} alt={s.name} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                    <span className="absolute bottom-0 right-0 rounded-tl-[1.25rem] bg-white pl-2 pt-2">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink transition-colors duration-300 group-hover:bg-[var(--c)] group-hover:text-white">
                        <ArrowUpRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:rotate-45" />
                      </span>
                    </span>
                    <span className="absolute bottom-[3.25rem] right-0 h-5 w-5" style={{ background: NOTCH_CORNER }} aria-hidden="true" />
                    <span className="absolute bottom-0 right-[3.25rem] h-5 w-5" style={{ background: NOTCH_CORNER }} aria-hidden="true" />
                  </div>

                  {/* Text */}
                  <div className="flex flex-1 flex-col px-4 pb-4 pt-3 sm:px-5 sm:py-5">
                    <h3 className="font-display !text-[1.4rem] !font-semibold !leading-[1.15] tracking-[-0.03em] text-ink transition-colors duration-300 group-hover:text-[var(--c)]">{s.name}</h3>
                    <p className="mt-1.5 !text-[14.5px] leading-relaxed text-ink/60">{s.tagline}</p>

                    <ul className="mt-auto grid grid-cols-2 gap-2 pt-5">
                      {s.offerings.slice(0, 4).map((o, k) => (
                        <li
                          key={o.title}
                          className="flex min-h-[54px] items-center rounded-[12px] bg-surface px-3 py-2 text-[13px] font-medium leading-snug text-ink/75 transition-colors duration-300 group-hover:bg-[var(--t)] group-hover:text-[var(--c)]"
                          style={{ transitionDelay: `${k * 70}ms` }}
                        >
                          {o.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                </a>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Sub-service and industry pages: a plain list, so each one is one click from /services. */
function MoreServices() {
  return (
    <section className="sect panel-y border-t border-line bg-tint-plain">
      <div className="wrap">
        <SectionHead title="More services" text="One page per platform, technology or industry." />
        <ul className="mt-12 grid gap-x-12 border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {MORE_SERVICES.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link href={s.path ?? `/services/${s.slug}`} asChild>
                <a className="group flex items-start justify-between gap-4 py-5">
                  <span>
                    <span className="block font-display text-[18px] font-semibold leading-snug tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-brand">{s.name}</span>
                    <span className="mt-1 block text-[14px] leading-relaxed text-ink/55">{s.tagline}</span>
                  </span>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/30 transition-[color,transform] duration-300 group-hover:rotate-45 group-hover:text-brand" />
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Services() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO
        title="Web Development & App Development Services"
        description="Web development, mobile app development, e-commerce, SEO, UI/UX design and backend services from Web Nova Crew in Lucknow, for businesses in India and Kuwait."
        keywords="web development services india, mobile app development company, ecommerce website development, SEO services lucknow, ui ux design services, backend api development, react development, flutter app development"
      />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        { name: "Services", url: "https://www.webnovacrew.com/services" },
      ]} />
      <ServiceSchema serviceName="Web & App Development Services" serviceDescription="Web development, mobile app development, e-commerce, SEO, UI/UX design and backend services" serviceUrl="https://www.webnovacrew.com/services" />
      <FAQSchema faqs={SERVICES_FAQS} />

      <Navbar />
      <Hero />
      <AllServices />
      <MoreServices />

      <section className="sect border-y border-line bg-tint-plain py-14 md:py-20">
        <div className="wrap"><ProcessTimeline /></div>
      </section>

      <TechStackMarquee />
      <div className="border-t border-line"><ContactFaq faqs={SERVICES_FAQS} /></div>
      <FinalCTA />
      <Footer />
    </div>
  );
}
