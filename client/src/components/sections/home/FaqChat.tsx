import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Faq = { question: string; answer: string };

/**
 * FAQ as a chat: questions on the left, and the picked one plays out on the right
 * as a message and a reply. Every answer stays in the page (stacked in one grid
 * cell), so search engines read them all and the panel never changes height.
 */
export function FaqChat({ faqs }: { faqs: Faq[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Questions */}
      <div className="lg:col-span-5" role="tablist" aria-label="Common questions" aria-orientation="vertical">
        {faqs.map((f, i) => {
          const on = i === active;
          return (
            <button
              key={f.question}
              type="button"
              role="tab"
              id={`faq-tab-${i}`}
              aria-selected={on}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setActive(i)}
              className={`group flex w-full items-start gap-4 border-t border-line py-5 text-left last:border-b ${on ? "text-ink" : "text-ink/50 hover:text-ink"}`}
            >
              <span className={`mt-0.5 font-mono text-[12px] transition-colors ${on ? "text-brand" : "text-ink/30"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-display text-[17px] font-semibold leading-snug">{f.question}</span>
              <ArrowUpRight className={`mt-1 h-4 w-4 shrink-0 transition-all ${on ? "rotate-45 text-brand" : "text-ink/25 group-hover:text-ink/60"}`} />
            </button>
          );
        })}
      </div>

      {/* Chat panel */}
      <div className="lg:col-span-7">
        <div className="rounded-[24px] border border-line bg-surface p-5 sm:p-8">
          <div className="flex items-center gap-2 border-b border-line pb-4 text-[13px] text-ink/50">
            <span className="h-2 w-2 rounded-full bg-[#1A9A5B]" />
            Web Nova Crew · usually replies within 24 hours
          </div>

          <div className="mt-6 grid">
            {faqs.map((f, i) => {
              const on = i === active;
              return (
                <motion.div
                  key={f.question}
                  id={`faq-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`faq-tab-${i}`}
                  aria-hidden={!on}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0 }}
                  transition={{ duration: 0.25 }}
                  className={`space-y-4 [grid-area:1/1] ${on ? "" : "pointer-events-none"}`}
                >
                  {/* Visitor's message */}
                  <motion.p
                    initial={false}
                    animate={{ y: on ? 0 : 10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="ml-auto max-w-[85%] rounded-[18px] rounded-br-[6px] bg-brand px-4 py-3 text-[15px] font-medium leading-snug text-white"
                  >
                    {f.question}
                  </motion.p>
                  {/* Our reply */}
                  <motion.div
                    initial={false}
                    animate={{ y: on ? 0 : 10 }}
                    transition={{ duration: 0.35, delay: on ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                    className="flex items-end gap-3"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white font-display text-[12px] font-bold text-brand ring-1 ring-line">
                      NC
                    </span>
                    <p className="max-w-[88%] rounded-[18px] rounded-bl-[6px] bg-white px-4 py-3 text-[15px] leading-relaxed text-ink/75 ring-1 ring-line">
                      {f.answer}
                    </p>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
            <span className="text-[13px] text-ink/45">Have a different question?</span>
            <Link href="/contact" asChild>
              <a className="text-[14px] font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
                Ask us directly
              </a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
