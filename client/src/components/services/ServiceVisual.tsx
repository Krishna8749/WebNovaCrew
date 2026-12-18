import { motion } from "framer-motion";
import { Check, Search, ShoppingBag, CreditCard, Truck, Star, Smartphone, Database, Server } from "lucide-react";
import type { Service } from "@/data/services";

/*
 * One hero illustration per service, built from HTML so it stays sharp and on-brand.
 * Each shows the work itself: a site in a browser, apps on phones, a checkout, a search
 * result, a design canvas, an API call.
 */

const pop = (delay: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const } });
const frame = "rounded-[22px] bg-white ring-1 ring-line";

function Bar({ w, c = "bg-ink/10", h = "h-2" }: { w: string; c?: string; h?: string }) {
  return <span className={`block rounded-full ${h} ${c}`} style={{ width: w }} />;
}

/* ---------- Web: browser window + phone, same layout ---------- */
function WebVisual({ s }: { s: Service }) {
  return (
    <div className="relative h-[380px] w-[480px]">
      <motion.div {...pop(0.1)} className={`absolute left-0 top-6 h-[300px] w-[400px] overflow-hidden ${frame}`}>
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          {[0, 1, 2].map((i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-ink/10" />)}
          <span className="ml-3 flex-1 rounded-full bg-surface px-3 py-1 text-[11px] text-ink/45">yourbrand.com</span>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between"><Bar w="70px" c="bg-ink/80" h="h-2.5" /><span className="flex gap-3"><Bar w="30px" /><Bar w="30px" /><Bar w="30px" /></span></div>
          <div className="mt-7 grid grid-cols-5 gap-4">
            <div className="col-span-3 space-y-2.5">
              <Bar w="95%" c="bg-ink/80" h="h-4" /><Bar w="70%" c="bg-ink/80" h="h-4" />
              <Bar w="90%" /><Bar w="75%" />
              <span className="mt-3 inline-block rounded-full px-4 py-2 text-[11px] font-semibold text-white" style={{ backgroundColor: s.accent }}>Get started</span>
            </div>
            <div className="col-span-2 rounded-[14px]" style={{ backgroundColor: s.tint }} />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-14 rounded-[12px] bg-surface ring-1 ring-line" />)}
          </div>
        </div>
      </motion.div>
      <motion.div {...pop(0.35)} className="absolute bottom-0 right-0 h-[250px] w-[128px] overflow-hidden rounded-[26px] bg-white p-2 ring-1 ring-line">
        <div className="h-full overflow-hidden rounded-[20px] bg-surface p-3">
          <span className="mx-auto mb-3 block h-1.5 w-10 rounded-full bg-ink/15" />
          <Bar w="80%" c="bg-ink/80" h="h-2.5" /><span className="mt-1.5 block"><Bar w="60%" c="bg-ink/80" h="h-2.5" /></span>
          <div className="mt-3 h-16 rounded-[10px]" style={{ backgroundColor: s.tint }} />
          <span className="mt-3 block rounded-full py-1.5 text-center text-[9px] font-semibold text-white" style={{ backgroundColor: s.accent }}>Get started</span>
          <div className="mt-3 space-y-2"><Bar w="100%" /><Bar w="80%" /></div>
        </div>
      </motion.div>
      <motion.span {...pop(0.6)} className="absolute right-[110px] top-0 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-ink ring-1 ring-line">
        <span style={{ color: s.accent }}>●</span> Responsive
      </motion.span>
    </div>
  );
}

/* ---------- Mobile: two phones with our real app icons ---------- */
const APP_ICONS = ["estato", "lazzybuy", "expensay", "teradisk-player", "lazzybuy-seller", "lazzybuy-delivery"];
function Phone({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={`absolute w-[180px] rounded-[34px] bg-white p-2.5 ring-1 ring-line ${className}`}>
      <div className="relative h-[360px] overflow-hidden rounded-[26px] bg-surface">
        <span className="absolute left-1/2 top-2.5 h-4 w-14 -translate-x-1/2 rounded-full bg-ink/85" />
        {children}
      </div>
    </div>
  );
}
function MobileVisual({ s }: { s: Service }) {
  return (
    <div className="relative h-[400px] w-[440px]">
      <motion.div {...pop(0.1)}>
        <Phone className="left-6 top-4 -rotate-6">
          <div className="grid grid-cols-3 gap-3 px-4 pt-12">
            {APP_ICONS.map((n) => <img key={n} src={`/images/apps/${n}.png`} alt="" className="h-11 w-11 rounded-[12px] ring-1 ring-black/5" />)}
          </div>
          <div className="mx-4 mt-6 rounded-[14px] bg-white p-3 ring-1 ring-line">
            <Bar w="60%" c="bg-ink/70" /><span className="mt-2 block"><Bar w="85%" /></span>
          </div>
        </Phone>
      </motion.div>
      <motion.div {...pop(0.3)}>
        <Phone className="right-6 top-0 rotate-[5deg]">
          <div className="px-4 pt-11">
            <div className="flex items-center gap-2.5">
              <img src="/images/apps/expensay.png" alt="" className="h-9 w-9 rounded-[10px]" />
              <span className="space-y-1.5"><Bar w="60px" c="bg-ink/70" /><Bar w="40px" /></span>
            </div>
            <div className="mt-5 rounded-[16px] p-4 text-white" style={{ backgroundColor: s.accent }}>
              <span className="text-[10px] font-medium opacity-80">This month</span>
              <span className="mt-1 block font-display text-[22px] font-semibold">₹12,480</span>
            </div>
            <div className="mt-4 space-y-2.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2.5 rounded-[12px] bg-white p-2.5 ring-1 ring-line">
                  <span className="h-6 w-6 rounded-full" style={{ backgroundColor: s.tint }} /><Bar w="70px" /><span className="ml-auto"><Bar w="24px" c="bg-ink/60" /></span>
                </div>
              ))}
            </div>
          </div>
        </Phone>
      </motion.div>
      <motion.span {...pop(0.6)} className="absolute bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-[12px] font-semibold text-ink ring-1 ring-line">
        <Smartphone className="h-3.5 w-3.5" style={{ color: s.accent }} /> Android & iOS
      </motion.span>
    </div>
  );
}

/* ---------- Commerce: product card, cart and checkout steps ---------- */
function CommerceVisual({ s }: { s: Service }) {
  const steps = [{ i: ShoppingBag, l: "Cart" }, { i: CreditCard, l: "Pay" }, { i: Truck, l: "Delivered" }];
  return (
    <div className="relative h-[390px] w-[460px]">
      <motion.div {...pop(0.1)} className={`absolute left-0 top-0 w-[230px] p-3 ${frame}`}>
        <div className="aspect-square rounded-[16px]" style={{ background: `linear-gradient(140deg, ${s.tint}, #ffffff)` }}>
          <div className="flex h-full items-center justify-center"><ShoppingBag className="h-16 w-16" style={{ color: s.accent }} strokeWidth={1.2} /></div>
        </div>
        <div className="mt-3 px-1">
          <span className="flex gap-0.5">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3 w-3 fill-current" style={{ color: s.accent }} />)}</span>
          <span className="mt-2 block"><Bar w="80%" c="bg-ink/75" h="h-2.5" /></span>
          <div className="mt-3 flex items-center justify-between">
            <span className="font-display text-[18px] font-semibold text-ink">₹1,499</span>
            <span className="rounded-full px-3 py-1.5 text-[11px] font-semibold text-white" style={{ backgroundColor: s.accent }}>Add to cart</span>
          </div>
        </div>
      </motion.div>
      <motion.div {...pop(0.3)} className={`absolute right-0 top-16 w-[220px] p-4 ${frame}`}>
        <p className="text-[12px] font-semibold text-ink">Checkout</p>
        <div className="mt-3 space-y-2">
          {["UPI", "Card", "KNET", "COD"].map((m, i) => (
            <div key={m} className={`flex items-center justify-between rounded-[10px] px-3 py-2 text-[12px] ring-1 ${i === 0 ? "font-semibold text-ink" : "text-ink/60 ring-line"}`} style={i === 0 ? { boxShadow: `inset 0 0 0 1.5px ${s.accent}` } : undefined}>
              {m}{i === 0 && <Check className="h-3.5 w-3.5" style={{ color: s.accent }} strokeWidth={3} />}
            </div>
          ))}
        </div>
      </motion.div>
      <motion.ol {...pop(0.5)} className="absolute bottom-0 left-6 right-6 flex items-center justify-between rounded-full bg-white px-5 py-3 ring-1 ring-line">
        {steps.map(({ i: Icon, l }, idx) => (
          <li key={l} className="flex items-center gap-2 text-[12px] font-semibold text-ink">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full text-white" style={{ backgroundColor: s.accent }}><Icon className="h-3.5 w-3.5" /></span>
            {l}
            {idx < steps.length - 1 && <span className="ml-2 hidden h-px w-8 bg-line sm:block" />}
          </li>
        ))}
      </motion.ol>
    </div>
  );
}

/* ---------- SEO: a search result page with your result on top ---------- */
function SeoVisual({ s }: { s: Service }) {
  return (
    <div className="relative h-[380px] w-[460px]">
      <motion.div {...pop(0.1)} className={`absolute inset-x-0 top-0 p-5 ${frame}`}>
        <div className="flex items-center gap-3 rounded-full bg-surface px-4 py-2.5 ring-1 ring-line">
          <Search className="h-4 w-4 text-ink/40" />
          <span className="text-[13px] text-ink">best clinic near me</span>
        </div>
        <div className="mt-5 rounded-[16px] p-4 ring-2" style={{ backgroundColor: s.tint, ["--tw-ring-color" as string]: s.accent }}>
          <span className="flex items-center gap-2 text-[11px] text-ink/55">
            <span className="h-5 w-5 rounded-full" style={{ backgroundColor: s.accent }} /> yourbrand.com
          </span>
          <span className="mt-1.5 block font-display text-[16px] font-semibold" style={{ color: s.accent }}>Your Clinic: Book an Appointment Online</span>
          <span className="mt-2 block space-y-1.5"><Bar w="95%" /><Bar w="70%" /></span>
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="mt-4 space-y-2 px-1 opacity-60"><Bar w="35%" /><Bar w="75%" c="bg-ink/35" h="h-2.5" /><Bar w="90%" /></div>
        ))}
      </motion.div>
      <motion.div {...pop(0.45)} className="absolute -bottom-2 right-4 flex items-center gap-3 rounded-[16px] bg-white px-4 py-3 ring-1 ring-line">
        <svg viewBox="0 0 80 32" className="h-8 w-20" aria-hidden="true">
          <motion.path d="M2 28 L18 22 L32 24 L46 14 L60 12 L78 3" fill="none" stroke={s.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.7 }} />
        </svg>
        <span className="text-[12px] font-semibold text-ink">Organic traffic</span>
      </motion.div>
    </div>
  );
}

/* ---------- UI/UX: design canvas, wireframe to final ---------- */
function DesignVisual({ s }: { s: Service }) {
  return (
    <div className="relative h-[380px] w-[480px]">
      <motion.div {...pop(0.1)} className="absolute left-0 top-8 w-[200px]">
        <p className="mb-1.5 font-mono text-[10.5px] text-ink/45">Wireframe</p>
        <div className="h-[260px] rounded-[18px] border-[1.5px] border-dashed border-ink/25 bg-white p-4">
          <Bar w="60%" c="bg-ink/20" h="h-3" />
          <div className="mt-4 h-20 rounded-[10px] border border-dashed border-ink/25" />
          <div className="mt-4 space-y-2"><Bar w="90%" c="bg-ink/15" /><Bar w="70%" c="bg-ink/15" /></div>
          <div className="mt-5 h-8 rounded-full border border-dashed border-ink/25" />
        </div>
      </motion.div>
      <motion.svg {...pop(0.3)} viewBox="0 0 60 20" className="absolute left-[205px] top-[150px] h-5 w-14" fill="none" aria-hidden="true">
        <path d="M2 10 H52 M44 3 L54 10 L44 17" stroke={s.accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
      <motion.div {...pop(0.45)} className="absolute right-0 top-0 w-[210px]">
        <p className="mb-1.5 font-mono text-[10.5px] text-ink/45">Final</p>
        <div className={`relative h-[290px] p-4 ${frame}`}>
          <Bar w="60%" c="bg-ink/80" h="h-3" />
          <div className="mt-4 h-24 rounded-[12px]" style={{ background: `linear-gradient(135deg, ${s.accent}, ${s.tint})` }} />
          <div className="mt-4 space-y-2"><Bar w="90%" /><Bar w="70%" /></div>
          {/* The button is selected, as on a design canvas */}
          <span className="relative mt-5 block">
            <span className="block rounded-full py-2.5 text-center text-[11px] font-semibold text-white" style={{ backgroundColor: s.accent }}>Continue</span>
            <span className="pointer-events-none absolute -inset-[5px] border-[1.5px]" style={{ borderColor: s.accent }}>
              {["-left-[4px] -top-[4px]", "-right-[4px] -top-[4px]", "-bottom-[4px] -left-[4px]", "-bottom-[4px] -right-[4px]"].map((pos) => (
                <span key={pos} className={`absolute h-[7px] w-[7px] border-[1.5px] bg-white ${pos}`} style={{ borderColor: s.accent }} />
              ))}
            </span>
          </span>
        </div>
      </motion.div>
      <motion.div {...pop(0.7)} className="absolute bottom-0 left-8 flex gap-1.5 rounded-full bg-white p-2 ring-1 ring-line">
        {[s.accent, "#16181d", s.tint, "#2F5BEA", "#ffffff"].map((c) => <span key={c} className="h-6 w-6 rounded-full ring-1 ring-black/10" style={{ backgroundColor: c }} />)}
      </motion.div>
    </div>
  );
}

/* ---------- Backend: request/response and the path it takes ---------- */
function BackendVisual({ s }: { s: Service }) {
  return (
    <div className="relative h-[380px] w-[470px]">
      <motion.div {...pop(0.1)} className={`absolute left-0 right-8 top-0 overflow-hidden ${frame}`}>
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 font-mono text-[12px]">
          <span className="rounded-[6px] px-1.5 py-0.5 font-semibold text-white" style={{ backgroundColor: s.accent }}>GET</span>
          <span className="text-ink/70">/api/orders/1042</span>
          <span className="ml-auto rounded-full bg-[#1A9A5B]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1A9A5B]">200 OK · 84 ms</span>
        </div>
        <pre className="bg-[#f8fafd] px-5 py-4 font-mono text-[12.5px] leading-[1.7] text-ink/80">
{`{
  "id": 1042,
  "status": `}<span style={{ color: s.accent }}>"out_for_delivery"</span>{`,
  "items": 3,
  "total": 1499,
  "rider": { "eta_min": 12 }
}`}
        </pre>
      </motion.div>
      <motion.ol {...pop(0.4)} className="absolute bottom-2 left-4 right-4 flex items-center justify-between">
        {[{ i: Smartphone, l: "App" }, { i: Server, l: "API" }, { i: Database, l: "Database" }].map(({ i: Icon, l }, idx) => (
          <li key={l} className="flex flex-1 items-center">
            <span className="flex flex-col items-center gap-1.5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-white ring-1 ring-line"><Icon className="h-5 w-5" style={{ color: s.accent }} /></span>
              <span className="text-[11.5px] font-semibold text-ink/70">{l}</span>
            </span>
            {idx < 2 && (
              <svg viewBox="0 0 100 8" className="mx-2 mb-6 h-2 flex-1" preserveAspectRatio="none" aria-hidden="true">
                <motion.path d="M0 4 H100" stroke={s.accent} strokeWidth="2" strokeDasharray="4 6" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.6 + idx * 0.3 }} />
              </svg>
            )}
          </li>
        ))}
      </motion.ol>
    </div>
  );
}

const VISUALS = { web: WebVisual, mobile: MobileVisual, commerce: CommerceVisual, seo: SeoVisual, design: DesignVisual, backend: BackendVisual };

/** The bare illustration at its natural size (about 480 x 400), for callers that scale it themselves. */
export function ServiceArt({ service }: { service: Service }) {
  const V = VISUALS[service.visual];
  return <V s={service} />;
}

/** The illustration, scaled to fit narrow screens. */
export function ServiceVisual({ service }: { service: Service }) {
  const V = VISUALS[service.visual];
  return (
    <div className="relative mx-auto h-[300px] w-[340px] sm:h-[400px] sm:w-[480px]" aria-hidden="true">
      <div className="absolute left-0 top-0 origin-top-left scale-[0.7] sm:scale-100">
        <V s={service} />
      </div>
    </div>
  );
}
