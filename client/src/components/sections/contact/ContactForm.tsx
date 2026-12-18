import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronDown, Send, Phone, MessageCircle, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { LEAD_SERVICES, LEAD_BUDGETS } from "@/components/forms/LeadForm";
import { LIMITS, checkName, checkEmail, checkPhone, checkCompany, checkDetails, checkLinks } from "@shared/contact-validation";

type FieldKey = "name" | "email" | "phone" | "company" | "service" | "details" | "links";
const ORDER: FieldKey[] = ["name", "email", "phone", "company", "service", "details", "links"];
const CHECKS: Record<FieldKey, (v: string) => string | null> = {
  name: checkName,
  email: checkEmail,
  phone: checkPhone,
  company: checkCompany,
  service: (v) => (v ? null : "Please choose what you need."),
  details: checkDetails,
  links: checkLinks,
};

/** Error line under a field. */
function FieldError({ id, msg }: { id: string; msg?: string | null }) {
  if (!msg) return null;
  return <span id={id} role="alert" className="mt-1.5 block text-[13px] font-medium text-[#C8452B]">{msg}</span>;
}

const TIMELINES = ["As soon as possible", "Within 1 month", "1–3 months", "Just exploring"];

const NEXT_STEPS = [
  { title: "We reply within 24 hours", text: "With next steps and a realistic view of what it takes." },
  { title: "A short discovery call", text: "We go through your goals, features and integrations." },
  { title: "Written quote and timeline", text: "Milestones and price in writing. No hidden charges." },
];

const input =
  "h-12 w-full rounded-[12px] bg-white px-4 text-[15px] text-ink ring-1 ring-line placeholder:text-ink/35 transition-shadow focus:outline-none focus:ring-2 focus:ring-brand";

function Group({ n, title, hint, children }: { n: string; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-7 first:border-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <p className="flex items-baseline gap-3 font-display text-[18px] font-semibold text-ink" aria-hidden="true">
        <span className="font-mono text-sm font-normal text-brand">{n}</span>
        {title}
        {hint && <span className="text-[13px] font-normal text-ink/40">{hint}</span>}
      </p>
      <div className="mt-4">{children}</div>
    </fieldset>
  );
}

/**
 * Project enquiry form: details, what they need, budget, timeline and the project itself. Sends to /api/contact with the extra answers added to the message.
 */
export function ContactForm() {
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [details, setDetails] = useState("");
  const [links, setLinks] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: people never see or fill it
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string | null>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const values: Record<FieldKey, string> = { name, email, phone, company, service, details, links };
  const check = (k: FieldKey, v = values[k]) => setErrors((e) => ({ ...e, [k]: CHECKS[k](v) }));
  /** Re-check as they type, but only once a field has shown an error. */
  const recheck = (k: FieldKey, v: string) => { if (errors[k]) check(k, v); };
  const props = (k: FieldKey) => ({
    id: `cf-${k}`,
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `cf-${k}-err` : undefined,
    onBlur: () => check(k),
  });
  const ring = (k: FieldKey) => (errors[k] ? " !ring-2 !ring-[#C8452B]" : "");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = Object.fromEntries(ORDER.map((k) => [k, CHECKS[k](values[k])])) as Record<FieldKey, string | null>;
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const serviceLabels = LEAD_SERVICES.find((s) => s.value === service)?.label ?? service;
    const budgetLabel = LEAD_BUDGETS.find((b) => b.value === budget)?.label ?? (budget === "unsure" ? "Not sure yet" : "Not specified");
    const extra = [
      company && `Company: ${company}`,
      timeline && `Timeline: ${timeline}`,
      links && `References: ${links}`,
    ].filter(Boolean).join("\n");

    setSending(true);
    try {
      await apiRequest("POST", "/api/contact", {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim() || null,
        service: serviceLabels,
        budget: budgetLabel,
        message: extra ? `${details}\n\n${extra}` : details,
        subject: `New Lead Enquiry: ${serviceLabels}`,
        website,
      });
      setSent(true);
      toast({ title: "Enquiry sent", description: "Thank you! We'll get back to you within 24 hours." });
    } catch (err) {
      const status = err instanceof Error ? err.message.slice(0, 3) : "";
      toast({
        title: "Could not send",
        description:
          status === "429" ? "Too many enquiries from your connection. Please try again in a few minutes, or reach us on WhatsApp."
          : status === "400" ? "Some details didn't pass our checks. Please review the form and try again."
          : "Please check your connection and try again, or reach us on WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setSending(false);
    }
  }

  function reset() {
    setName(""); setEmail(""); setPhone(""); setCompany(""); setService("");
    setBudget(""); setTimeline(""); setDetails(""); setLinks(""); setErrors({}); setSent(false);
  }

  return (
    <section id="enquiry" className="sect panel-y scroll-mt-20">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-0">
        {/* Left: intro, next steps, direct lines */}
        <div className="lg:col-span-4 lg:pr-14">
          <div className="lg:sticky lg:top-28">
            <h2 className="t-h2">Start your project</h2>
            <p className="t-lead mt-5">Tell us what you need, your budget and your timeline. The more we know, the better our first reply.</p>

            <p className="mt-10 text-[12px] font-semibold uppercase tracking-[0.08em] text-ink/45">What happens next</p>
            <ol className="mt-3">
              {NEXT_STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4 border-t border-line py-4 last:border-b">
                  <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-semibold text-ink">{s.title}</p>
                    <p className="mt-0.5 text-[14px] text-ink/55">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-8 text-[14px] text-ink/55">Prefer to talk?</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { icon: Phone, label: "Call", href: "tel:+919872364476" },
                { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/919872364476" },
                { icon: Mail, label: "Email", href: "mailto:info@webnovacrew.com" },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-ink ring-1 ring-line transition-colors hover:text-brand hover:ring-brand/40">
                  <Icon className="h-4 w-4 text-brand" /> {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: the form */}
        <div className="lg:col-span-8">
          <div className="rounded-[28px] bg-surface p-5 ring-1 ring-line sm:p-8 lg:p-10">
            {sent ? (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
                <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#1A9A5B] text-white">
                  <Check className="h-8 w-8" strokeWidth={3} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-ink">Thanks, {name.split(" ")[0]}. We've got it.</h3>
                <p className="mx-auto mt-3 max-w-md text-ink/60">We'll reply to {email} within 24 hours with next steps.</p>
                <button type="button" onClick={reset} className="mt-8 font-semibold text-brand hover:underline">Send another enquiry</button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="relative space-y-8">
                <Group n="01" title="Your details">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label><span className="sr-only">Full name</span><input {...props("name")} className={input + ring("name")} value={name} onChange={(e) => { setName(e.target.value); recheck("name", e.target.value); }} placeholder="Full name *" autoComplete="name" maxLength={LIMITS.name} required /><FieldError id="cf-name-err" msg={errors.name} /></label>
                    <label><span className="sr-only">Email</span><input {...props("email")} className={input + ring("email")} type="email" inputMode="email" value={email} onChange={(e) => { setEmail(e.target.value); recheck("email", e.target.value); }} placeholder="Email *" autoComplete="email" maxLength={LIMITS.email} required /><FieldError id="cf-email-err" msg={errors.email} /></label>
                    <label><span className="sr-only">Phone or WhatsApp</span><input {...props("phone")} className={input + ring("phone")} type="tel" inputMode="tel" value={phone} onChange={(e) => { const v = e.target.value.replace(/[^\d+\s()-]/g, ""); setPhone(v); recheck("phone", v); }} placeholder="Phone or WhatsApp, e.g. +91 98765 43210" autoComplete="tel" maxLength={LIMITS.phone} /><FieldError id="cf-phone-err" msg={errors.phone} /></label>
                    <label><span className="sr-only">Company or business name</span><input {...props("company")} className={input + ring("company")} value={company} onChange={(e) => { setCompany(e.target.value); recheck("company", e.target.value); }} placeholder="Company / business name" autoComplete="organization" maxLength={LIMITS.company} /><FieldError id="cf-company-err" msg={errors.company} /></label>
                  </div>
                </Group>

                <Group n="02" title="What do you need? *">
                  <label className="block">
                    <span className="sr-only">Service</span>
                    <span className="relative block">
                      <select {...props("service")} className={`${input} appearance-none pr-10${ring("service")}`} value={service} onChange={(e) => { setService(e.target.value); check("service", e.target.value); }} required>
                        <option value="">Select a service</option>
                        {LEAD_SERVICES.map((s) => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
                    </span>
                    <FieldError id="cf-service-err" msg={errors.service} />
                  </label>
                </Group>

                <Group n="03" title="Budget & timeline">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-medium text-ink/55">Budget</span>
                      <span className="relative block">
                        <select className={`${input} appearance-none pr-10`} value={budget} onChange={(e) => setBudget(e.target.value)}>
                          <option value="">Select a budget</option>
                          {LEAD_BUDGETS.map((b) => (
                            <option key={b.value} value={b.value}>{b.label}</option>
                          ))}
                          <option value="unsure">Not sure yet</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
                      </span>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-medium text-ink/55">When do you want to start?</span>
                      <span className="relative block">
                        <select className={`${input} appearance-none pr-10`} value={timeline} onChange={(e) => setTimeline(e.target.value)}>
                          <option value="">Select a timeline</option>
                          {TIMELINES.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
                      </span>
                    </label>
                  </div>
                </Group>

                <Group n="04" title="Project details *">
                  <label className="block">
                    <span className="sr-only">Project details</span>
                    <textarea
                      {...props("details")}
                      className={`${input} h-auto min-h-[150px] resize-y py-3${ring("details")}`}
                      value={details}
                      onChange={(e) => { setDetails(e.target.value); recheck("details", e.target.value); }}
                      maxLength={LIMITS.details}
                      placeholder="What should it do, who is it for, and anything you already have (design, content, a current website)?"
                      required
                    />
                    <span className="mt-1 flex justify-between gap-4 text-[12px] text-ink/40">
                      <FieldError id="cf-details-err" msg={errors.details} />
                      <span className="ml-auto shrink-0 pt-1.5">{details.length}/{LIMITS.details}</span>
                    </span>
                  </label>
                  <label className="mt-3 block">
                    <span className="sr-only">Reference links</span>
                    <input {...props("links")} className={input + ring("links")} type="text" inputMode="url" value={links} onChange={(e) => { setLinks(e.target.value); recheck("links", e.target.value); }} placeholder="Reference website links, up to 3 (optional)" maxLength={LIMITS.links} />
                    <FieldError id="cf-links-err" msg={errors.links} />
                  </label>
                  {/* Honeypot for bots: hidden from people and screen readers */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} name="website" /></label>
                  </div>
                </Group>

                <div className="flex flex-col-reverse items-start gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[13px] text-ink/45">We reply within 24 hours. Your details stay with us.</p>
                  <button
                    type="submit"
                    disabled={sending}
                    className="group flex h-[56px] w-full items-center justify-between gap-6 rounded-full bg-brand pl-7 pr-2 font-semibold text-white transition-colors hover:bg-brand-deep disabled:opacity-70 sm:w-auto"
                  >
                    {sending ? "Sending…" : "Send enquiry"}
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
