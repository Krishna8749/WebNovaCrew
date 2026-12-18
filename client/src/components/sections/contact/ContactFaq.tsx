import { useState } from "react";
import { Plus } from "lucide-react";

type Faq = { question: string; answer: string };

/** Plain accordion: heading on the left, questions on the right, one open at a time. */
export function ContactFaq({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="sect panel-y">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-0">
        <div className="lg:col-span-4 lg:pr-14">
          <h2 className="t-h2">Common questions</h2>
          <p className="t-lead mt-5">
            Something else on your mind?{" "}
            <a href="https://wa.me/919872364476" target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
              Ask us on WhatsApp
            </a>
            .
          </p>
        </div>
        <ul className="lg:col-span-8">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <li key={f.question} className="border-t border-line last:border-b">
                <button
                  type="button"
                  onClick={() => setOpen(on ? -1 : i)}
                  aria-expanded={on}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-[19px] font-semibold text-ink sm:text-[21px]">{f.question}</span>
                  <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ring-1 transition-[transform,background-color,color] duration-300 ${on ? "rotate-45 bg-brand text-white ring-brand" : "bg-white text-ink ring-line"}`}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <p className="max-w-[44rem] pb-6 pr-14 text-[16px] leading-relaxed text-ink/65">{f.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
