import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Check, Copy, Info } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema } from "@/components/seo/SchemaMarkup";
import {
  ACCOUNTS,
  ADMIN,
  Answers,
  DESIGN,
  INTEGRATIONS,
  IS_PLACEHOLDER_DATA,
  PAYMENTS,
  PLATFORMS,
  URGENCY,
  estimate,
  inr,
} from "@/data/estimateModel";

const DEFAULTS: Answers = {
  platform: "both",
  accounts: "basic",
  payments: "one-time",
  admin: "basic",
  integrations: ["whatsapp"],
  design: "custom",
  urgency: "relaxed",
};

function readAnswers(): Answers {
  if (typeof window === "undefined") return DEFAULTS;
  const q = new URLSearchParams(window.location.search);
  const one = (key: string, list: { id: string }[], fallback: string) => {
    const v = q.get(key);
    return v && list.some((o) => o.id === v) ? v : fallback;
  };
  return {
    platform: one("platform", PLATFORMS, DEFAULTS.platform) as Answers["platform"],
    accounts: one("accounts", ACCOUNTS, DEFAULTS.accounts),
    payments: one("payments", PAYMENTS, DEFAULTS.payments),
    admin: one("admin", ADMIN, DEFAULTS.admin),
    design: one("design", DESIGN, DEFAULTS.design),
    urgency: one("urgency", URGENCY, DEFAULTS.urgency),
    integrations: (q.get("integrations") ?? DEFAULTS.integrations.join(","))
      .split(",")
      .filter((id) => INTEGRATIONS.some((o) => o.id === id)),
  };
}

function Choice({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: { id: string; label: string; note?: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map((o) => {
        const active = value === o.id;
        return (
          <label
            key={o.id}
            className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-2xl border px-4 py-3 transition-colors ${
              active ? "border-brand bg-brand/5" : "border-line bg-white hover:border-ink/25"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={o.id}
              checked={active}
              onChange={() => onChange(o.id)}
              className="mt-1 h-4 w-4 accent-[#2f5bff]"
            />
            <span>
              <span className="block text-[15px] font-medium text-ink">{o.label}</span>
              {o.note && <span className="mt-0.5 block text-[13px] leading-snug text-ink/60">{o.note}</span>}
            </span>
          </label>
        );
      })}
    </div>
  );
}

export default function AppCostCalculator() {
  const [answers, setAnswers] = useState<Answers>(DEFAULTS);
  const [copied, setCopied] = useState(false);

  useEffect(() => setAnswers(readAnswers()), []);

  const result = useMemo(() => estimate(answers), [answers]);
  const shareUrl = useMemo(() => {
    const q = new URLSearchParams();
    q.set("platform", answers.platform);
    q.set("accounts", answers.accounts);
    q.set("payments", answers.payments);
    q.set("admin", answers.admin);
    q.set("design", answers.design);
    q.set("urgency", answers.urgency);
    if (answers.integrations.length) q.set("integrations", answers.integrations.join(","));
    return `/tools/app-cost-calculator?${q.toString()}`;
  }, [answers]);

  const set = (patch: Partial<Answers>) => setAnswers((a) => ({ ...a, ...patch }));
  const toggleIntegration = (id: string) =>
    setAnswers((a) => ({
      ...a,
      integrations: a.integrations.includes(id)
        ? a.integrations.filter((x) => x !== id)
        : [...a.integrations, id],
    }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO
        title="App Development Cost and Timeline Calculator"
        description="Answer seven questions and get an indicative budget range and timeline for a website or mobile app, with the assumptions written out."
      />
      <LocalBusinessSchema />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://www.webnovacrew.com" },
          { name: "App cost calculator", url: "https://www.webnovacrew.com/tools/app-cost-calculator" },
        ]}
      />
      <Navbar />

      <section className="sect panel-y border-b border-line">
        <div className="wrap max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/55">Tools</p>
          <h1 className="mt-4 font-display !text-[clamp(2.1rem,4.2vw,3.6rem)] !font-medium !leading-[1.05] tracking-[-0.04em] text-ink">What will it cost to build?</h1>
          <p className="t-lead mt-5">
            Seven questions, then an indicative range and timeline. It is a planning number, not a quote: we confirm the
            scope on a call and send a written estimate with milestones.
          </p>
          {IS_PLACEHOLDER_DATA && (
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-[14px] leading-relaxed text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                <strong className="font-semibold">Example ranges.</strong> These figures are a placeholder shape for the
                estimate while we load our real delivery data. Treat them as a rough scale, not a price.
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="sect panel-y">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <fieldset className="border-0 p-0">
              <legend className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">1. What are you building?</legend>
              <div className="mt-4">
                <Choice name="platform" options={PLATFORMS} value={answers.platform} onChange={(id) => set({ platform: id as Answers["platform"] })} />
              </div>
            </fieldset>

            <fieldset className="mt-10 border-0 p-0">
              <legend className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">2. Who signs in?</legend>
              <div className="mt-4">
                <Choice name="accounts" options={ACCOUNTS} value={answers.accounts} onChange={(id) => set({ accounts: id })} />
              </div>
            </fieldset>

            <fieldset className="mt-10 border-0 p-0">
              <legend className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">3. How do people pay?</legend>
              <div className="mt-4">
                <Choice name="payments" options={PAYMENTS} value={answers.payments} onChange={(id) => set({ payments: id })} />
              </div>
            </fieldset>

            <fieldset className="mt-10 border-0 p-0">
              <legend className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">4. Do you need an admin panel?</legend>
              <div className="mt-4">
                <Choice name="admin" options={ADMIN} value={answers.admin} onChange={(id) => set({ admin: id })} />
              </div>
            </fieldset>

            <fieldset className="mt-10 border-0 p-0">
              <legend className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">5. Which integrations?</legend>
              <p className="mt-1 text-[14px] text-ink/60">Pick as many as apply.</p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {INTEGRATIONS.map((o) => {
                  const active = answers.integrations.includes(o.id);
                  return (
                    <label
                      key={o.id}
                      className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                        active ? "border-brand bg-brand/5" : "border-line bg-white hover:border-ink/25"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => toggleIntegration(o.id)}
                        className="h-4 w-4 accent-[#2f5bff]"
                      />
                      <span className="text-[15px] font-medium text-ink">{o.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset className="mt-10 border-0 p-0">
              <legend className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">6. How much design work?</legend>
              <div className="mt-4">
                <Choice name="design" options={DESIGN} value={answers.design} onChange={(id) => set({ design: id })} />
              </div>
            </fieldset>

            <fieldset className="mt-10 border-0 p-0">
              <legend className="font-display text-[1.15rem] font-semibold tracking-[-0.01em] text-ink">7. When do you need it?</legend>
              <div className="mt-4">
                <Choice name="urgency" options={URGENCY} value={answers.urgency} onChange={(id) => set({ urgency: id })} />
              </div>
            </fieldset>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-[26px] border border-line bg-white p-6 shadow-[0_20px_50px_-40px_rgba(22,24,29,0.5)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/55">Indicative range</p>
              <p className="mt-3 font-display text-[clamp(1.8rem,4vw,2.4rem)] font-semibold leading-tight text-ink">
                {inr(result.low)} – {inr(result.high)}
              </p>
              <p className="mt-2 text-[15px] text-ink/65">
                {result.weeksLow}–{result.weeksHigh} weeks · {result.team}
              </p>
              {IS_PLACEHOLDER_DATA && (
                <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-[13px] leading-snug text-amber-900">
                  Example figures, not a quote. Real project data is being loaded.
                </p>
              )}

              {result.drivers.length > 0 && (
                <>
                  <p className="mt-6 text-[13px] font-semibold uppercase tracking-wide text-ink/55">What moves this</p>
                  <ul className="mt-2 space-y-2 text-[14px] leading-relaxed text-ink/70">
                    {result.drivers.map((d) => (
                      <li key={d} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-7 flex flex-col gap-2">
                <Link href="/contact" asChild>
                  <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-deep">
                    Get a written estimate <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Link>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-5 text-[15px] font-semibold text-ink transition-colors hover:border-ink/30"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? "Link copied" : "Copy this estimate"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sect panel-y border-t border-line bg-white">
        <div className="wrap max-w-3xl">
          <h2 className="t-h2">How this estimate is built</h2>
          <p className="t-lead mt-4">
            Each answer adds a range of effort, not a fixed price. The range is wide on purpose: two apps with the same
            feature list can differ by weeks depending on how ready your content, accounts and approvals are on day one.
          </p>
          <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-ink/70">
            <li>Store review time for a new app is not in the build weeks. First submissions can take a few days.</li>
            <li>Payments need a merchant account, KYC and test transactions before the build can be signed off.</li>
            <li>An AI agent needs your real content, rules and examples before it can be built, not after.</li>
            <li>The quote we send after a call replaces this range. It lists the scope, the milestones and what is not included.</li>
          </ul>
          <p className="mt-8 text-[15px] text-ink/70">
            Prefer to talk it through? <Link href="/contact" asChild><a className="font-semibold text-brand underline-offset-4 hover:underline">Book a discovery call</a></Link>.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
