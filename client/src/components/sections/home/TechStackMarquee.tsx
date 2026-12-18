/* Tools we build with. Logos are the official marks, stored as SVG in /public/logos. */
type Tool = [name: string, file: string, group: string];

const ROW_A: Tool[] = [
  ["React", "react", "Web"], ["Next.js", "nextjs", "Web"], ["TypeScript", "typescript", "Web"], ["Tailwind CSS", "tailwind", "Web"],
  ["WordPress", "wordpress", "Web"], ["Shopify", "shopify", "E-commerce"], ["Flutter", "flutter", "Mobile"], ["Swift", "swift", "iOS"],
  ["Kotlin", "kotlin", "Android"], ["Figma", "figma", "Design"],
];
const ROW_B: Tool[] = [
  ["Node.js", "nodejs", "Backend"], ["Python", "python", "Backend"], ["Laravel", "laravel", "Backend"], ["PostgreSQL", "postgresql", "Database"],
  ["MongoDB", "mongodb", "Database"], ["Firebase", "firebase", "Cloud"], ["AWS", "aws", "Cloud"], ["OpenAI", "openai", "AI"],
  ["Claude", "claude", "AI"], ["LangChain", "langchain", "AI"], ["WhatsApp", "whatsapp", "Chatbots"],
];

function Row({ items, reverse }: { items: Tool[]; reverse?: boolean }) {
  // The list is rendered twice so the -50% marquee loops without a seam.
  return (
    <div
      className="flex w-max gap-4 animate-[marquee_50s_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
      style={reverse ? { animationDirection: "reverse" } : undefined}
    >
      {[...items, ...items].map(([name, file, group], i) => (
        <div
          key={i}
          aria-hidden={i >= items.length}
          className="flex items-center gap-4 rounded-[18px] border border-line bg-white py-3.5 pl-4 pr-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_18px_40px_-24px_rgba(47,91,234,0.5)]"
        >
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-surface">
            <img src={`/logos/${file}.svg`} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
          </span>
          <span className="whitespace-nowrap">
            <span className="block font-display text-[17px] font-semibold leading-tight text-ink">{name}</span>
            <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-ink/40">{group}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Tech stack band: a terminal-style heading over two counter-scrolling rows of real logos. */
export function TechStackMarquee() {
  return (
    <section className="border-t border-line py-14 md:py-20" aria-labelledby="stack-title">
      <div className="sect">
        <div className="wrap flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[13px] text-ink/45">
              <span className="text-brand">$</span> crew stack --list
            </p>
            <h2 id="stack-title" className="mt-3 font-display text-[clamp(1.7rem,2.6vw,2.3rem)] font-semibold leading-tight tracking-[-0.03em] text-ink">
              The tools behind every build
            </h2>
          </div>
          <p className="max-w-sm text-[15px] text-ink/60">We pick the stack per project, so you get what fits your product and budget.</p>
        </div>
      </div>

      {/* Full-bleed rows that fade out at both edges */}
      <ul className="sr-only">
        {[...ROW_A, ...ROW_B].map(([name]) => <li key={name}>{name}</li>)}
      </ul>
      <div className="group mt-10 space-y-4 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-hidden="true">
        <Row items={ROW_A} />
        <Row items={ROW_B} reverse />
      </div>
    </section>
  );
}
