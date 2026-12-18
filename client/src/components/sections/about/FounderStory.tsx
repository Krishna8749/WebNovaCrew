import { SectionHead } from "@/components/sections/home/SectionHead";
import founder from "@/assets/founder.jpg";

const ROLES = [
  { company: "Web Nova Crew", role: "Founder & CEO", note: "Web, app and AI development studio, Lucknow" },
  { company: "Estato", role: "Co-Founder", note: "AI-driven property renting & selling platform" },
  { company: "Ubiduby", role: "Partner", note: "Premium fashion brand" },
];

/** Portrait panel: the founder's photo in an arch like the hero photo. */
function Portrait() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[300px] lg:mx-0">
      <span className="absolute inset-0 translate-x-4 -translate-y-4 rounded-[50%_50%_28px_28px/40%_40%_28px_28px] border-[1.5px] border-brand/30" aria-hidden="true" />
      <div className="relative h-full w-full overflow-hidden rounded-[50%_50%_28px_28px/40%_40%_28px_28px] bg-brand">
        <img src={founder} alt="Sateesh Kumar Rawat, founder and CEO of Web Nova Crew" className="h-full w-full object-cover" />
      </div>
    </div>
  );
}

/** Meet our founder: portrait, a short professional bio and the companies he leads. */
export function FounderStory() {
  return (
    <section className="sect panel-y">
      <div className="wrap">
        <SectionHead title="Meet Our Founder" text="The person behind Web Nova Crew." />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-0">
          <div className="lg:col-span-4 lg:pr-12">
            <Portrait />
          </div>

          <div className="lg:col-span-8 lg:border-l lg:border-line lg:pl-12">
            <p className="text-sm font-medium text-ink/50">Founder &amp; CEO</p>
            <h3 className="mt-2 font-display text-[clamp(1.9rem,3vw,2.6rem)] font-semibold tracking-[-0.03em] text-ink">Sateesh Kumar Rawat</h3>
            <p className="mt-5 max-w-[42rem] text-[16.5px] leading-relaxed text-ink/65">
              Sateesh Kumar Rawat is the founder and CEO of Web Nova Crew, a web, app and AI development studio he started in Lucknow in 2023. He taught himself coding and app development in 2020 and now leads the studio. He is also the co-founder of Estato and a partner in the fashion brand Ubiduby.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {ROLES.map((r) => (
                <li key={r.company} className="rounded-[18px] bg-surface p-5 ring-1 ring-line">
                  <p className="font-display text-[17px] font-semibold text-ink">{r.company}</p>
                  <p className="mt-0.5 text-[13px] font-semibold text-brand">{r.role}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink/55">{r.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
