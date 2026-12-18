import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const ease = [0.22, 1, 0.36, 1] as const;

export type LegalSection = { id: string; title: string; body: ReactNode };

/* Text blocks used inside a section */
export const P = ({ children }: { children: ReactNode }) => (
  <p className="mt-4 text-[16px] leading-relaxed text-ink/70 first:mt-0">{children}</p>
);
export const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="mt-8 font-display text-[19px] font-semibold tracking-[-0.01em] text-ink">{children}</h3>
);
export const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="mt-4 space-y-2.5">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-3 text-[16px] leading-relaxed text-ink/70">
        <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
export const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-ink">{children}</strong>;

const CONTACT = [
  { icon: Mail, label: "Email", value: "info@webnovacrew.com", href: "mailto:info@webnovacrew.com" },
  { icon: Phone, label: "Phone", value: "+91 98723 64476", href: "tel:+919872364476" },
  { icon: MapPin, label: "Address", value: "2nd Floor, Shree Plaza Complex, Vikas Nagar, Ring Road, Lucknow 226022, UP, India" },
];

/**
 * Legal page (privacy, terms): a light hero like the blog, then numbered sections with a
 * sticky list of contents on the left, ending with the contact details.
 */
export function LegalPage({
  label,
  title,
  intro,
  updated,
  sections,
  contactText,
}: {
  label: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  contactText: string;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line bg-[linear-gradient(180deg,#f8faff_0%,#eef3fe_100%)] pt-[72px]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_20%_35%,rgba(255,255,255,0.95),transparent_70%)]" />
          <div className="absolute right-[-8%] top-[8%] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(47,91,234,0.12),transparent_65%)]" />
        </div>
        <div className="sect relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="wrap pb-16 pt-14 text-center sm:pt-20 lg:pb-20 lg:pt-24 lg:text-left"
          >
            <p className="text-sm font-medium text-ink/50">{label} · Last updated {updated}</p>
            <h1 className="mt-4 font-display !text-[clamp(2.3rem,4.6vw,4.4rem)] !font-medium !leading-[1.05] tracking-[-0.04em] text-ink">
              {title}
            </h1>
            <p className="t-lead mx-auto mt-6 max-w-[36rem] lg:mx-0">{intro}</p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="sect panel-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-0">
          {/* Contents */}
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block lg:pr-10">
            <div className="sticky top-28">
              <p className="text-sm font-medium text-ink/50">On this page</p>
              <ol className="mt-4 space-y-1 border-l border-line">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px flex gap-3 border-l-2 border-transparent py-1.5 pl-4 text-[14px] text-ink/60 transition-colors hover:border-brand hover:text-brand"
                    >
                      <span className="tabular-nums text-ink/35">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          {/* Sections */}
          <div className="lg:col-span-9 lg:border-l lg:border-line lg:pl-12">
            <div className="max-w-[46rem]">
              {sections.map((s, i) => (
                <article key={s.id} id={s.id} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold tabular-nums text-brand">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 font-display text-[clamp(1.5rem,2.2vw,1.9rem)] font-semibold tracking-[-0.025em] text-ink">{s.title}</h2>
                  <div className="mt-5">{s.body}</div>
                </article>
              ))}

              {/* Contact */}
              <div id="contact" className="scroll-mt-28 rounded-[20px] bg-surface p-6 ring-1 ring-line sm:p-8">
                <h2 className="font-display text-[clamp(1.5rem,2.2vw,1.9rem)] font-semibold tracking-[-0.025em] text-ink">Contact us</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-ink/70">{contactText}</p>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                  {CONTACT.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className={`flex items-start gap-3 ${label === "Address" ? "sm:col-span-2" : ""}`}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand ring-1 ring-line">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span>
                        <span className="block text-[13px] text-ink/50">{label}</span>
                        {href ? (
                          <a href={href} className="font-medium text-ink transition-colors hover:text-brand">{value}</a>
                        ) : (
                          <span className="font-medium text-ink">{value}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
