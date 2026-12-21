import { Link } from "wouter";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const CONTACT_ROWS = [
  { label: "Call", value: "+91 98723 64476", href: "tel:+919872364476" },
  { label: "Email", value: "info@webnovacrew.com", href: "mailto:info@webnovacrew.com" },
  { label: "Studio", value: "Vikas Nagar, Ring Road, Lucknow", href: "/contact" },
];

/** Closing call to action: big line on the left, button and contact rows on the right. */
export function FinalCTA({
  title = "Have an idea? Let's build it.",
  text = "Tell us what you want to build. We'll reply within 24 hours with next steps and a realistic view of what it takes.",
}: { title?: string; text?: string }) {
  return (
    <section className="sect panel-y bg-tint-corner">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-0">
        <div className="lg:col-span-7 lg:pr-16">
          <h2 className="font-display !text-[clamp(2.4rem,5vw,4.5rem)] !font-semibold !leading-[1.0] tracking-[-0.04em] text-ink">
            {title}
          </h2>
          <p className="t-lead mt-6 max-w-xl">{text}</p>
        </div>
        <div className="lg:col-span-5">
          <Link href="/contact" asChild>
            <a className="group flex h-[60px] items-center justify-between rounded-full bg-brand pl-7 pr-2 font-semibold text-white transition-colors hover:bg-brand-deep">
              Start a project
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          </Link>
          <ul className="mt-6">
            {CONTACT_ROWS.map((r) => (
              <li key={r.label} className="border-t border-line last:border-b">
                <a href={r.href} className="group flex items-center justify-between gap-4 py-5">
                  <span>
                    <span className="block text-sm text-ink/45">{r.label}</span>
                    <span className="block font-semibold text-ink transition-colors group-hover:text-brand">{r.value}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition-colors group-hover:text-brand" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
