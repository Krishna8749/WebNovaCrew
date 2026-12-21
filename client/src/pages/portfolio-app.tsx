import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { BreadcrumbSchema } from "@/components/seo/SchemaMarkup";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { APPS, LAZZYBUY_PLATFORM, getApp, playUrl, type ShippedApp } from "@/data/apps";

const ease = [0.22, 1, 0.36, 1] as const;

/** Google Play mark (simple, not the official badge). */
function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path d="M4 3.5v17a.8.8 0 0 0 1.2.7l14.6-8.5a.8.8 0 0 0 0-1.4L5.2 2.8A.8.8 0 0 0 4 3.5Z" fill="currentColor" />
    </svg>
  );
}

/** Phone showing the app's splash: its icon on its own colour, with the features floating beside it. */
function PhoneStage({ app }: { app: ShippedApp }) {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[290px]">
      <div className="rounded-[44px] bg-white p-3 ring-1 ring-black/5">
        <div className="relative flex aspect-[9/18] flex-col items-center justify-center overflow-hidden rounded-[34px]" style={{ backgroundColor: app.tint }}>
          <span className="absolute top-3 h-[18px] w-[72px] rounded-full bg-ink/90" aria-hidden="true" />
          {[1, 0.7, 0.42].map((k, i) => (
            <span key={k} className="absolute rounded-full border" style={{ width: `${k * 150}%`, aspectRatio: "1", borderColor: `color-mix(in srgb, ${app.accent} ${10 + i * 6}%, transparent)`, borderStyle: i === 1 ? "dashed" : "solid" }} aria-hidden="true" />
          ))}
          <motion.img
            src={app.icon}
            alt={`${app.name} app icon`}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.25 }}
            className="relative h-28 w-28 rounded-[28px] ring-1 ring-black/5"
          />
          <p className="relative mt-5 font-display text-[20px] font-semibold text-ink">{app.name.replace(" Delivery Partner", "")}</p>
          <span className="absolute bottom-3 h-1 w-24 rounded-full bg-ink/60" aria-hidden="true" />
        </div>
      </div>
      {/* Features as floating chips (desktop) */}
      {app.features.slice(0, 3).map((f, i) => (
        <motion.span
          key={f}
          initial={{ opacity: 0, x: i % 2 ? 12 : -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 + i * 0.15, duration: 0.5, ease }}
          className={`absolute hidden w-max max-w-[210px] items-center gap-2 rounded-[14px] bg-white py-2 pl-2.5 pr-3.5 text-[13px] font-semibold leading-snug text-ink ring-1 ring-line lg:inline-flex ${
            ["-left-44 top-[16%]", "-right-48 top-[42%]", "-left-40 top-[68%]"][i]
          }`}
        >
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: app.accent }}>
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
          <span>{f}</span>
        </motion.span>
      ))}
    </div>
  );
}

export default function PortfolioApp() {
  const { slug } = useParams<{ slug: string }>();
  const app = getApp(slug || "");

  if (!app) {
    return (
      <div className="min-h-screen bg-paper font-sans text-ink">
        <Navbar />
        <div className="sect pb-24 pt-40 text-center">
          <h1 className="t-h2">Project not found</h1>
          <Link href="/portfolio" asChild><a className="mt-8 inline-flex h-12 items-center rounded-full bg-brand px-6 font-semibold text-white">Back to portfolio</a></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const index = APPS.findIndex((a) => a.slug === app.slug);
  const next = APPS[(index + 1) % APPS.length];
  const onPlatform = app.platform === "lazzybuy";

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO title={`${app.name} - ${app.category} App`} description={app.desc} keywords={`${app.name}, ${app.category} app, android app, app development lucknow`} />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        { name: "Portfolio", url: "https://www.webnovacrew.com/portfolio" },
        { name: app.name, url: `https://www.webnovacrew.com/portfolio/${app.slug}` },
      ]} />

      <Navbar />

      {/* HERO in the app's own colour */}
      <header className="relative overflow-hidden border-b border-line pt-[72px]" style={{ background: `linear-gradient(180deg, #ffffff 0%, ${app.tint} 100%)` }}>
        <div className="sect relative">
          <div className="wrap pb-16 pt-10 sm:pt-14 lg:pb-20">
            <Link href="/portfolio" asChild>
              <a className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink/60 transition-colors hover:text-brand">
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> All work
              </a>
            </Link>
            <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-0">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="text-center lg:col-span-6 lg:text-left">
                <p className="inline-flex items-center gap-2 text-[14px] font-semibold" style={{ color: app.accent }}>
                  <span className="font-mono text-ink/40">No. {String(index + 1).padStart(2, "0")}</span>
                  <span className="h-1 w-1 rounded-full bg-ink/25" />
                  {app.category}
                </p>
                <h1 className="mt-4 font-display !text-[clamp(2.4rem,5vw,4.6rem)] !font-semibold !leading-[1.02] tracking-[-0.04em] text-ink">{app.name}</h1>
                <p className="mt-4 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium tracking-[-0.02em] text-ink/70">{app.tagline}</p>
                <ul className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {["Android", ...app.stats].map((s) => (
                    <li key={s} className="rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-ink/75 ring-1 ring-line">{s}</li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
                  <a
                    href={playUrl(app)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-[52px] items-center gap-2.5 rounded-full px-7 font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: app.accent }}
                  >
                    <PlayMark /> View on Google Play
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </motion.div>
              <div className="lg:col-span-6">
                <PhoneStage app={app} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* OVERVIEW */}
      <section className="sect panel-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-7 lg:pr-16">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/45">About the app</p>
            <p className="mt-4 font-display text-[clamp(1.4rem,2.3vw,1.9rem)] font-medium leading-[1.35] tracking-[-0.02em] text-ink">{app.desc}</p>
          </div>
          <dl className="lg:col-span-5">
            {[
              { k: "Platform", v: "Android, on Google Play" },
              { k: "Category", v: app.category },
              { k: "On the store", v: app.stats.join(" · ") },
              { k: "Built by", v: "Web Nova Crew, Lucknow" },
            ].map((r) => (
              <div key={r.k} className="flex items-baseline justify-between gap-6 border-t border-line py-4 last:border-b">
                <dt className="text-[14px] text-ink/50">{r.k}</dt>
                <dd className="text-right text-[15px] font-semibold text-ink">{r.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FEATURES */}
      <section className="sect panel-y border-y border-line" style={{ backgroundColor: `color-mix(in srgb, ${app.tint} 55%, white)` }}>
        <div className="wrap">
          <h2 className="t-h2">What it does</h2>
          <ol className={`mt-12 grid gap-4 sm:grid-cols-2 ${app.features.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {app.features.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
                className="flex flex-col rounded-[24px] bg-white p-7 ring-1 ring-line"
              >
                <span className="font-display text-[44px] font-semibold leading-none tracking-[-0.05em]" style={{ color: `color-mix(in srgb, ${app.accent} 30%, transparent)` }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-8 font-display text-[19px] font-semibold leading-snug text-ink">{f}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* PLATFORM (LazzyBuy apps) */}
      {onPlatform && (
        <section className="sect panel-y">
          <div className="wrap">
            <h2 className="t-h2">Part of the LazzyBuy platform</h2>
            <p className="t-lead mt-4 max-w-2xl">Three apps on the same orders: customers shop, stores pack, riders deliver.</p>
            <ol className="mt-10 grid gap-3 md:grid-cols-3">
              {LAZZYBUY_PLATFORM.map((p, i) => {
                const current = p.slug === app.slug;
                return (
                  <li key={p.slug}>
                    <Link href={`/portfolio/${p.slug}`} asChild>
                      <a className={`group flex items-center gap-4 rounded-[22px] p-4 ring-1 transition-colors ${current ? "bg-[#e4f3e9] ring-[#1a7a4a]/40" : "bg-white ring-line hover:ring-[#1a7a4a]/35"}`} aria-current={current ? "page" : undefined}>
                        <img src={p.icon} alt="" className="h-14 w-14 shrink-0 rounded-[16px] ring-1 ring-black/5" />
                        <span className="min-w-0">
                          <span className="block font-mono text-[11px] font-semibold text-[#1a7a4a]">Step {i + 1}{current ? " · You're here" : ""}</span>
                          <span className="block font-semibold leading-snug text-ink">{p.name}</span>
                          <span className="mt-0.5 block text-[13px] leading-snug text-ink/60">{p.tagline}</span>
                        </span>
                      </a>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      )}

      {/* NEXT PROJECT */}
      <section className={`sect ${onPlatform ? "pb-20" : "py-20"}`}>
        <div className="wrap">
          <Link href={`/portfolio/${next.slug}`} asChild>
            <a className="group relative flex flex-col items-start gap-6 overflow-hidden rounded-[32px] p-8 ring-1 ring-line transition-[box-shadow] sm:flex-row sm:items-center sm:justify-between sm:p-12" style={{ backgroundColor: next.tint }}>
              <span className="flex items-center gap-5">
                <img src={next.icon} alt="" className="h-20 w-20 rounded-[22px] ring-1 ring-black/5 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
                <span>
                  <span className="block text-[13px] font-semibold uppercase tracking-[0.08em] text-ink/45">Next project</span>
                  <span className="mt-1 block font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-none tracking-[-0.03em] text-ink">{next.name}</span>
                  <span className="mt-2 block text-[15px] text-ink/60">{next.tagline}</span>
                </span>
              </span>
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-5 w-5" />
              </span>
            </a>
          </Link>
        </div>
      </section>

      <FinalCTA />
      <Footer />
    </div>
  );
}
