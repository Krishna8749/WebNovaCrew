import { Link } from "wouter";
import { ArrowRight, Phone } from "lucide-react";

/**
 * Mid-page CTA shaped like a tear-off ticket: a stub on the left, a perforated
 * edge, and the call to book a discovery call on the right.
 */
export function TicketCTA() {
  return (
    <section className="sect pb-16 md:pb-24" aria-label="Book a discovery call">
      <div className="wrap">
        <div className="relative flex flex-col overflow-hidden rounded-[22px] border border-brand/15 bg-tint transition-transform duration-300 hover:-rotate-[0.4deg] sm:flex-row">
          {/* Stub */}
          <div className="flex items-center justify-between gap-4 px-6 py-5 sm:w-48 sm:flex-col sm:items-start sm:justify-center sm:py-8">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-brand">Admit one</span>
            <span className="font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-ink">No. 001</span>
            <span className="text-[13px] text-ink/55">Discovery call</span>
          </div>

          {/* Perforation: dashed line with half-circle notches cut at each end */}
          <div className="relative border-t-2 border-dashed border-brand/25 sm:border-l-2 sm:border-t-0" aria-hidden="true">
            <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-brand/15 bg-paper sm:-left-3 sm:-top-3" />
            <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-brand/15 bg-paper sm:-bottom-3 sm:-left-3 sm:right-auto sm:top-auto" />
          </div>

          {/* Main */}
          <div className="flex flex-1 flex-col gap-5 px-6 py-6 sm:px-10 sm:py-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
                Not sure which service you need?
              </h2>
              <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink/60">
                Book a short call. We'll look at your goals and send a written scope, quote and timeline.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/contact" asChild>
                <a className="group inline-flex h-12 items-center gap-2 rounded-full bg-brand pl-6 pr-2 font-semibold text-white transition-colors hover:bg-brand-deep">
                  Book a call
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Link>
              <a href="tel:+919872364476" className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 bg-white px-5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand">
                <Phone className="h-4 w-4" /> Call us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
