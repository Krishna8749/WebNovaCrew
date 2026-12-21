import { Link } from "wouter";
import { ArrowRight, KeyRound, LifeBuoy, Search, Users } from "lucide-react";

const REASONS = [
  { icon: Users, color: "#2F5BEA", tag: "1 contact", title: "One Team, Start to Finish", desc: "Strategy, design, development, AI and search in one team, with one point of contact." },
  { icon: Search, color: "#7C3AED", tag: "SEO + AI search", title: "Built to Be Found", desc: "Technical SEO and clean structure that help Google and AI search read and cite you." },
  { icon: KeyRound, color: "#1A9A5B", tag: "Owner: you", title: "You Own Everything", desc: "Once the project is paid for, the source code, designs and accounts are yours." },
  { icon: LifeBuoy, color: "#FF6B4A", tag: "After go-live", title: "Support After Launch", desc: "We stay on to fix, improve and add features as you grow." },
];

/**
 * "Why choose us": four compact promise tiles in a 2x2 grid, joined at the centre by a
 * crew badge with a slowly turning dashed ring.
 */
export function WhyUsBento() {
  return (
    <section className="sect panel-y">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
        <div className="lg:col-span-4 lg:pr-12">
          <h2 className="t-h2">Why Businesses in Lucknow Choose Web Nova Crew</h2>
          <p className="t-lead mt-5">Four things that stay the same on every project, whatever its size.</p>
          <Link href="/about" asChild>
            <a className="group mt-6 inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:text-brand">
              More about the studio <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Link>
        </div>

        <div className="relative grid gap-3 sm:grid-cols-2 lg:col-span-8">
          {REASONS.map(({ icon: Icon, color, tag, title, desc }) => (
            <article
              key={title}
              style={{ "--c": color } as React.CSSProperties}
              className="group relative isolate flex flex-col gap-4 overflow-hidden lg:flex-row rounded-[20px] bg-surface p-5 ring-1 ring-line transition-[box-shadow] duration-500 hover:ring-[color-mix(in_srgb,var(--c)_35%,transparent)]"
            >
              {/* Colour wash that spreads out from behind the icon on hover */}
              <span
                className="absolute left-[42px] top-[42px] -z-10 h-12 w-12 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[color-mix(in_srgb,var(--c)_9%,white)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[16]"
                aria-hidden="true"
              />
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] bg-white text-[var(--c)] ring-1 ring-[color-mix(in_srgb,var(--c)_25%,transparent)] transition-colors duration-300 group-hover:bg-[var(--c)] group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-[color-mix(in_srgb,var(--c)_10%,white)] px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--c)] transition-colors duration-300 group-hover:bg-white">
                  {tag}
                </span>
                <h3 className="mt-2 font-display text-[17px] font-semibold leading-snug text-ink transition-colors duration-300 group-hover:text-[var(--c)]">{title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-ink/60">{desc}</p>
              </div>
            </article>
          ))}

          {/* Centre badge where the four tiles meet */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[60px] w-[60px] -translate-x-1/2 -translate-y-1/2 sm:block" aria-hidden="true">
            <span className="absolute inset-0 animate-[spin_14s_linear_infinite] rounded-full border border-dashed border-brand/40 motion-reduce:animate-none" />
            <span className="absolute inset-[6px] flex items-center justify-center rounded-full bg-brand font-display text-[13px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(47,91,234,0.9)] ring-4 ring-paper">
              NC
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
