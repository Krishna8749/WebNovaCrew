import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, Clock, IndianRupee, Heart, Laptop, GraduationCap, Coffee, Plane, Mail } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/seo/SchemaMarkup";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { departments, getActiveJobs, getJobsByDepartment } from "@/data/jobs";

const ease = [0.22, 1, 0.36, 1] as const;

const BENEFITS = [
  { icon: IndianRupee, color: "#2F5BEA", title: "Competitive Salary", desc: "Industry-leading compensation with annual reviews." },
  { icon: Heart, color: "#FF6B4A", title: "Health Insurance", desc: "Comprehensive coverage for you and your family." },
  { icon: Laptop, color: "#7C3AED", title: "Latest Equipment", desc: "MacBook Pro and all the tools you need." },
  { icon: GraduationCap, color: "#1A9A5B", title: "Learning Budget", desc: "₹50,000/year for courses and conferences." },
  { icon: Coffee, color: "#2F5BEA", title: "Flexible Hours", desc: "Work when you're most productive." },
  { icon: Plane, color: "#FF6B4A", title: "Team Retreats", desc: "Annual team outings and celebrations." },
];

const PRINCIPLES = [
  { title: "Hybrid by default", text: "Our hybrid work model gives you flexibility while keeping strong team connections. We trust you to manage your time and deliver." },
  { title: "Room to grow", text: "Whether you're experienced or just starting out, you get mentorship, real client work and a supportive team to learn from." },
  { title: "Open communication", text: "We value innovation, collaboration and continuous learning. The best ideas come from different perspectives and honest talk." },
];

const DEPT_COLOR: Record<string, string> = { Engineering: "#2F5BEA", Design: "#7C3AED", Marketing: "#FF6B4A", Operations: "#1A9A5B" };

/* ---------- Hero ---------- */

function Hero() {
  const active = getActiveJobs();
  const counts = departments
    .filter((d) => d !== "All")
    .map((d) => ({ d, n: active.filter((j) => j.department === d).length }))
    .filter((x) => x.n > 0);

  return (
    <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(180deg,#f8faff_0%,#eef3fe_100%)] pt-[72px]">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_20%_35%,rgba(255,255,255,0.95),transparent_70%)]" />
        <div className="absolute right-[-8%] top-[8%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(47,91,234,0.12),transparent_65%)]" />
      </div>

      <div className="sect relative">
        <div className="wrap grid gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:items-center lg:gap-0 lg:pb-24 lg:pt-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="text-center lg:col-span-7 lg:pr-16 lg:text-left">
            <p className="inline-flex items-center gap-2 text-sm font-medium text-ink/55">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1A9A5B] opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1A9A5B]" />
              </span>
              We're hiring in Lucknow
            </p>
            <h1 className="mt-4 font-display !text-[clamp(2.3rem,4.6vw,4.4rem)] !font-medium !leading-[1.05] tracking-[-0.04em] text-ink">
              Build your career at <span className="font-semibold text-brand">Web Nova Crew</span>.
            </h1>
            <p className="t-lead mx-auto mt-6 max-w-[32rem] lg:mx-0">
              Work on exciting projects, learn from a hands-on team and grow your career with us.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <a href="#openings" className="group inline-flex h-[52px] items-center gap-2 rounded-full bg-brand px-7 font-semibold text-white transition-colors hover:bg-brand-deep">
                View open roles <ArrowRight className="h-4 w-4 rotate-90 transition-transform group-hover:translate-y-0.5" />
              </a>
              <Link href="/about" asChild>
                <a className="inline-flex h-[52px] items-center rounded-full border border-line bg-white px-7 font-semibold text-ink transition-colors hover:border-ink/30">About the studio</a>
              </Link>
            </div>
          </motion.div>

          {/* Open roles board, built from the jobs data */}
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15, ease }} className="lg:col-span-5">
            <div className="rounded-[28px] bg-white p-3 ring-1 ring-line">
              <div className="flex items-end justify-between rounded-[20px] bg-surface px-5 py-5">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/45">Open roles</p>
                  <p className="mt-1 font-display text-[56px] font-semibold leading-none tracking-[-0.05em] text-ink">{active.length}</p>
                </div>
                <ul className="flex flex-wrap justify-end gap-1.5">
                  {counts.map(({ d, n }) => (
                    <li key={d} className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-ink ring-1 ring-line">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: DEPT_COLOR[d] ?? "#2F5BEA" }} />
                      {d} · {n}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="mt-1">
                {active.slice(0, 3).map((j) => (
                  <li key={j.id}>
                    <Link href={`/careers/${j.slug}`} asChild>
                      <a className="group flex items-center justify-between gap-4 rounded-[16px] px-4 py-3.5 transition-colors hover:bg-surface">
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-ink transition-colors group-hover:text-brand">{j.title}</span>
                          <span className="block text-[13px] text-ink/50">{j.department} · {j.experience}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                      </a>
                    </Link>
                  </li>
                ))}
              </ul>
              <a href="#openings" className="mx-4 mb-2 mt-1 flex items-center justify-between border-t border-line pt-3.5 text-[14px] font-semibold text-brand">
                See all {active.length} roles <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Page ---------- */

export default function Careers() {
  const [dept, setDept] = useState("All");
  const list = getJobsByDepartment(dept);
  const active = getActiveJobs();

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO
        title="Careers - Join Web Nova Crew"
        description="Join Web Nova Crew in Lucknow. We're hiring React developers, Flutter developers, UI/UX designers and more, with a hybrid work model, learning budget and room to grow."
        keywords="web development jobs lucknow, react developer jobs lucknow, flutter developer careers, UI/UX designer jobs, tech jobs uttar pradesh, software engineer openings"
      />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        { name: "Careers", url: "https://www.webnovacrew.com/careers" },
      ]} />

      <Navbar />
      <Hero />

      {/* BENEFITS */}
      <section className="sect panel-y">
        <div className="wrap">
          <SectionHead title="What you get" text="We believe happy people do their best work. Here's what comes with every role." />
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, color, title, desc }, i) => (
              <motion.li
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease }}
                style={{ "--c": color } as React.CSSProperties}
                className="group relative isolate flex items-start gap-5 overflow-hidden rounded-[22px] bg-surface p-6 ring-1 ring-line transition-[box-shadow] duration-500 hover:ring-[color-mix(in_srgb,var(--c)_35%,transparent)]"
              >
                <span className="absolute left-[46px] top-[46px] -z-10 h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[color-mix(in_srgb,var(--c)_9%,white)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[14]" aria-hidden="true" />
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-white text-[var(--c)] ring-1 ring-[color-mix(in_srgb,var(--c)_25%,transparent)] transition-colors duration-300 group-hover:bg-[var(--c)] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-[18px] font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-ink/60">{desc}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="sect panel-y border-y border-line bg-tint-plain">
        <div className="wrap">
          <SectionHead title="How we work" text="The culture you would be joining." />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[24px] bg-line ring-1 ring-line md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="flex flex-col bg-white p-7 sm:p-9">
                <span className="font-display text-[64px] font-semibold leading-none tracking-[-0.05em] text-brand/15">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/60">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section id="openings" className="sect panel-y scroll-mt-20">
        <div className="wrap">
          <SectionHead title="Open positions" text={`${active.length} roles open right now. Pick one to see the full description and apply.`} />

          {/* Department filter */}
          <div className="mt-12 inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-surface p-1 ring-1 ring-line" role="tablist" aria-label="Filter by department">
            {departments.map((d) => {
              const on = dept === d;
              const n = d === "All" ? active.length : active.filter((j) => j.department === d).length;
              return (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setDept(d)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${on ? "text-white" : "text-ink/60 hover:text-ink"}`}
                >
                  {on && <motion.span layoutId="dept-pill" className="absolute inset-0 rounded-full bg-brand" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
                  <span className="relative">{d} <span className={on ? "text-white/70" : "text-ink/35"}>{n}</span></span>
                </button>
              );
            })}
          </div>

          {/* Job rows */}
          <ul className="mt-8 border-t border-line">
            {list.map((j) => (
              <li key={j.id} className="border-b border-line">
                <Link href={`/careers/${j.slug}`} asChild>
                  <a className="group grid gap-3 py-6 transition-colors md:grid-cols-12 md:items-center md:gap-6 md:px-4 md:hover:bg-surface">
                    <span className="md:col-span-5">
                      <span className="flex items-center gap-3">
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: DEPT_COLOR[j.department] ?? "#2F5BEA" }} aria-hidden="true" />
                        <span className="font-display text-[20px] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-brand">{j.title}</span>
                      </span>
                      <span className="mt-1 block pl-5 text-[13.5px] text-ink/50">{j.department} · {j.type}</span>
                    </span>
                    <span className="flex flex-wrap gap-x-5 gap-y-1.5 pl-5 text-[14px] text-ink/65 md:col-span-6 md:pl-0">
                      <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-ink/35" />{j.location.replace(", UP, India", "")}</span>
                      <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-ink/35" />{j.experience}</span>
                      <span className="inline-flex items-center gap-1.5"><IndianRupee className="h-4 w-4 text-ink/35" />{j.salary.replace("₹", "")}</span>
                    </span>
                    <span className="hidden justify-end md:col-span-1 md:flex">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-line transition-colors group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                  </a>
                </Link>
              </li>
            ))}
          </ul>
          {list.length === 0 && <p className="py-12 text-center text-ink/50">No openings in this department right now. Check back soon.</p>}
        </div>
      </section>

      {/* DON'T SEE YOUR ROLE */}
      <section className="sect pb-20 md:pb-28">
        <div className="wrap">
          <div className="relative isolate overflow-hidden rounded-[32px] bg-brand px-7 py-12 text-white sm:px-12 sm:py-16">
            <span className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full border border-white/15" aria-hidden="true" />
            <span className="absolute -right-10 -top-10 -z-10 h-52 w-52 rounded-full border border-dashed border-white/20" aria-hidden="true" />
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <h2 className="font-display text-[clamp(2rem,3.6vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Don't see your role?</h2>
                <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-white/80">
                  We're always looking for exceptional people. Send us your resume and tell us how you'd like to contribute.
                </p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <a href="mailto:careers@webnovacrew.com" className="group inline-flex h-[56px] items-center gap-3 rounded-full bg-white pl-6 pr-2 font-semibold text-ink transition-colors hover:bg-white/90">
                  <Mail className="h-4 w-4 text-brand" /> careers@webnovacrew.com
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
