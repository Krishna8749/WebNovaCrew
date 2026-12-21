import { Link } from "wouter";
import { motion } from "framer-motion";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { APPS } from "@/data/apps";
import type { Service } from "@/data/services";
import { HeroActions, HeroShell, LOGO, ease, iconFor, reveal } from "@/components/services/shared";

/*
 * Backend & API Development page: its own hero and "What we build".
 * Hero: a line across the page. Above it, what people see (the apps we shipped); below
 * it, the backend: the title, the copy and the tools in its three layers.
 * Offerings: an open grid of cells split by hairlines, each with its route.
 */

export function BackendHero({ s }: { s: Service }) {
  const groups = Array.from(new Set(s.stack.map((t) => t.group)));
  return (
    <HeroShell s={s}>
      {/* Above the line: the apps people see */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
        <p className="!text-[15px] font-semibold text-ink/55">What people see</p>
        <ul className="flex flex-wrap gap-2.5">
          {APPS.map((a) => (
            <li key={a.slug}>
              <Link href={`/portfolio/${a.slug}`} asChild>
                <a aria-label={a.name} title={a.name} className="block transition-transform duration-300 hover:-translate-y-1">
                  <img src={a.icon} alt="" width={48} height={48} className="h-12 w-12 rounded-[24%] ring-1 ring-black/5" />
                </a>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* The line */}
      <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4" style={{ color: s.accent }}>
        <motion.span className="h-0 w-full min-w-0 origin-left sm:w-auto sm:flex-1 border-t-[1.5px] border-dashed border-current" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, delay: 0.2, ease }} aria-hidden="true" />
        <p className="shrink-0 rounded-full bg-white px-4 py-1.5 !text-[13.5px] font-semibold ring-1 ring-line">Everything below this line is the backend</p>
        <motion.span className="hidden h-0 w-24 origin-left border-t-[1.5px] border-dashed border-current sm:block" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.5, delay: 0.9, ease }} aria-hidden="true" />
      </div>

      {/* Below the line: the backend */}
      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3, ease }} className="lg:col-span-7">
          <h1 className="font-display !text-[clamp(2.8rem,6.2vw,5.8rem)] !font-semibold !leading-[0.98] tracking-[-0.05em] text-ink">{s.name}</h1>
          <p className="mt-6 font-display text-[clamp(1.2rem,1.8vw,1.45rem)] font-medium leading-snug tracking-[-0.02em] text-ink/75">{s.tagline}</p>
          <p className="mt-4 max-w-[34rem] text-[16.5px] leading-relaxed text-ink/60">{s.summary}</p>
          <HeroActions s={s} className="mt-9" />
        </motion.div>

        <dl className="lg:col-span-5">
          {groups.map((g, i) => (
            <motion.div key={g} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 + i * 0.12, ease }} className="flex items-center justify-between gap-4 border-t border-ink/15 py-4 last:border-b">
              <dt className="font-display text-[20px] font-semibold tracking-[-0.02em] text-ink">{g}</dt>
              <dd className="flex gap-2">
                {s.stack.filter((t) => t.group === g).map((t) => (
                  <span key={t.name} title={t.name} className="inline-flex h-11 w-11 items-center justify-center rounded-[13px] bg-white ring-1 ring-line transition-transform duration-300 hover:-translate-y-1">
                    <img src={`/logos/${LOGO[t.name]}.svg`} alt={t.name} width={24} height={24} className="h-6 w-6 object-contain" />
                  </span>
                ))}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </HeroShell>
  );
}

/* The route each offering would sit under, set in mono above its title. */
const ROUTE: Record<string, string> = {
  "API development": "/api", "Database design": "/data", "Cloud deployment": "/cloud",
  "Microservices": "/services", "Integrations": "/integrations", "DevOps & CI/CD": "/deploy",
};

/*
 * What we build, backend version: no cards. One open grid, cells split by hairlines,
 * each cell with its route in mono. Hover tints the cell and turns its icon.
 */
export function BackendOfferings({ s }: { s: Service }) {
  return (
    <section id="what-we-build" className="sect panel-y scroll-mt-20">
      <div className="wrap">
        <SectionHead title="What we build" text="The parts of a product nobody sees, built so the parts people do see keep working." />
        <motion.ul {...reveal()} className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3" style={{ "--c": s.accent, "--t": s.tint } as React.CSSProperties}>
          {s.offerings.map((o) => {
            const Icon = iconFor(o.title, o.icon);
            return (
              <li key={o.title} className="group flex min-h-[250px] flex-col bg-white p-7 transition-colors duration-300 hover:bg-[var(--t)] sm:p-9">
                <span className="flex items-center justify-between">
                  <span className="font-mono text-[15px] font-bold text-[var(--c)]">{ROUTE[o.title]}</span>
                  <Icon className="h-7 w-7 text-ink/30 transition-[color,rotate] duration-300 group-hover:-rotate-12 group-hover:text-[var(--c)]" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-14 font-display !text-[22px] !font-semibold !leading-[1.15] tracking-[-0.02em] text-ink">{o.title}</h3>
                <p className="mt-2.5 !text-[15px] leading-relaxed text-ink/60">{o.desc}</p>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
