import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import rajesh from "@/assets/clients/rajesh.jpg";
import priya from "@/assets/clients/priya.jpg";
import amit from "@/assets/clients/amit.jpg";
import sarah from "@/assets/clients/sarah.jpg";
import vikram from "@/assets/clients/vikram.jpg";
import michael from "@/assets/clients/michael.jpg";
import googleLogo from "@/assets/logos/google.svg";
import clutchLogo from "@/assets/logos/clutch.svg";

/* Client photos and the extra faces for the "trusted by" stack (bundled, so they work without a server restart). */
const IMG = { rajesh, priya, amit, sarah, vikram, michael };
const CROWD = Object.values(
  // Relative path on purpose: with the "@/" alias Vite builds a broken "e:/…" path on Windows.
  import.meta.glob<string>("../../assets/clients/crowd-*.jpg", { eager: true, import: "default" }),
);

interface Testimonial {
  name: string;
  role: string;
  company: string;
  image?: string;
  content: string;
  rating: number;
  location?: string;
}

interface TestimonialsSectionProps {
  title?: string;
  subtitle?: string;
  testimonials?: Testimonial[];
  className?: string;
  /** Use the home-page gutters (.sect / .wrap) instead of the default container. */
  inPanel?: boolean;
}

const defaultTestimonials: Testimonial[] = [
  {
    name: "Rajesh Kumar",
    image: IMG.rajesh,
    role: "CEO",
    company: "TechFlow India",
    content: "I was skeptical at first—we'd been burned by agencies before. But Web Nova Crew delivered a 300% increase in qualified leads within 90 days. Our website now generates ₹15 lakhs in monthly revenue. They're not just developers; they're growth partners.",
    rating: 5,
    location: "Delhi, India"
  },
  {
    name: "Priya Sharma",
    image: IMG.priya,
    role: "Founder",
    company: "EcoStyle Fashion",
    content: "Before Web Nova Crew, our e-commerce store converted at 0.8%. After their redesign? 3.2%. That's 4x more sales from the same traffic. The site loads in 1.8 seconds and looks stunning. Best ₹3 lakh investment I've ever made.",
    rating: 5,
    location: "Mumbai, India"
  },
  {
    name: "Dr. Amit Patel",
    image: IMG.amit,
    role: "Director",
    company: "HealthFirst Clinics",
    content: "We needed a HIPAA-compliant telemedicine app, and most agencies quoted 8-12 months. Web Nova Crew delivered in 5 months with zero security issues. Patient bookings increased 400%. They saved us from losing patients to competitors.",
    rating: 5,
    location: "Bangalore, India"
  },
  {
    name: "Sarah Johnson",
    image: IMG.sarah,
    role: "Marketing Head",
    company: "GlobalTech Solutions",
    content: "We were invisible on Google. Page 5 for our main keywords. Web Nova Crew got us to Page 1 in 4 months. Organic traffic is up 500%, and we've reduced our Google Ads spend by 60%. The ROI is insane.",
    rating: 5,
    location: "California, USA"
  },
  {
    name: "Vikram Singh",
    image: IMG.vikram,
    role: "Co-Founder",
    company: "PropEase Real Estate",
    content: "Our old website was embarrassing. Leads were going to competitors with better sites. Web Nova Crew built us a platform that handles 50,000+ listings and generates ₹2 crore in monthly transactions. Worth every rupee.",
    rating: 5,
    location: "Chandigarh, India"
  },
  {
    name: "Michael Chen",
    image: IMG.michael,
    role: "CTO",
    company: "FinanceHub",
    content: "We interviewed 15 agencies. Web Nova Crew was the only one that understood fintech security requirements. Our Flutter app now serves 100,000+ users with 99.99% uptime. They're our go-to for all development work.",
    rating: 5,
    location: "Singapore"
  }
];

const BADGES = ["100% project success", "Clients in 10+ countries"];

const AUTO_MS = 7000;
const ease = [0.22, 1, 0.36, 1] as const;

/** Client photo, or the first letter of the name when there is no photo. */
function Avatar({ t, size }: { t: Testimonial; size: string }) {
  return t.image ? (
    <img src={t.image} alt="" className={`${size} shrink-0 rounded-full object-cover ring-2 ring-white`} />
  ) : (
    <span className={`${size} inline-flex shrink-0 items-center justify-center rounded-full border border-line bg-white font-display font-semibold text-ink`}>
      {t.name.charAt(0)}
    </span>
  );
}

/**
 * Testimonials: one large quote at a time, with the client list beside it.
 * The list advances on its own every few seconds and pauses on hover or focus.
 */
export function TestimonialsSection({
  title = "What Our Clients Say",
  subtitle = "Don't just take our word for it. Here's what business owners and executives say about working with Web Nova Crew.",
  testimonials = defaultTestimonials,
  className = "",
  inPanel = false,
}: TestimonialsSectionProps) {
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  const n = testimonials.length;

  useEffect(() => {
    if (n < 2) return;
    const t = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % n);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [n]);

  if (n === 0) return null;
  const t = testimonials[Math.min(active, n - 1)];

  return (
    <section className={`${inPanel ? "sect panel-y" : "bg-white px-4 py-20 md:py-28"} ${className}`}>
      <div className={inPanel ? "wrap" : "mx-auto max-w-6xl"}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="t-h2 lg:col-span-7">{title}</h2>
          <p className="t-lead lg:col-span-5 lg:pl-10">{subtitle}</p>
        </div>

        <div
          className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-0"
          onMouseEnter={() => (paused.current = true)}
          onMouseLeave={() => (paused.current = false)}
          onFocus={() => (paused.current = true)}
          onBlur={() => (paused.current = false)}
        >
          {/* Featured quote */}
          <figure className="rounded-[20px] border border-line bg-white p-6 sm:p-10 lg:col-span-7 lg:mr-10">
            <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-signal text-signal" />
              ))}
            </div>
            {/* Every quote, avatar and name sits in the same grid cell and only the active one
                is visible, so the card keeps the height of the longest quote: no layout shift. */}
            <div className="mt-6 grid">
              {testimonials.map((x, i) => (
                <motion.blockquote
                  key={x.name}
                  aria-hidden={i !== active}
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0, y: i === active ? 0 : 8 }}
                  transition={{ duration: 0.4, ease }}
                  className={`[grid-area:1/1] font-display text-[clamp(1.3rem,2vw,1.75rem)] font-medium leading-[1.4] tracking-[-0.015em] text-ink ${i === active ? "" : "pointer-events-none"}`}
                >
                  “{x.content}”
                </motion.blockquote>
              ))}
            </div>
            <figcaption className="mt-8 grid border-t border-line pt-6">
              {testimonials.map((x, i) => (
                <motion.div
                  key={x.name}
                  aria-hidden={i !== active}
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0 }}
                  transition={{ duration: 0.35, ease }}
                  className="flex items-center gap-4 [grid-area:1/1]"
                >
                  <motion.span
                    initial={false}
                    animate={{ scale: i === active ? 1 : 0.7 }}
                    transition={{ duration: 0.35, ease }}
                    className="h-14 w-14 shrink-0"
                  >
                    <Avatar t={x} size="h-14 w-14 shadow-[0_8px_20px_-10px_rgba(22,24,29,0.5)]" />
                  </motion.span>
                  <span>
                    <span className="block font-semibold text-ink">{x.name}</span>
                    <span className="block text-sm text-ink/55">
                      {x.role}, {x.company}
                      {x.location ? `, ${x.location}` : ""}
                    </span>
                  </span>
                </motion.div>
              ))}
            </figcaption>
          </figure>

          {/* Client list */}
          <div className="lg:col-span-5" role="tablist" aria-label="Client testimonials">
            {testimonials.map((x, i) => {
              const on = i === active;
              return (
                <button
                  key={x.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={`relative flex w-full items-center justify-between gap-4 border-t border-line py-4 pl-5 text-left transition-colors last:border-b ${
                    on ? "text-ink" : "text-ink/45 hover:text-ink"
                  }`}
                >
                  <span className={`absolute left-0 top-1/2 h-6 w-[2px] -translate-y-1/2 rounded-full transition-colors ${on ? "bg-brand" : "bg-transparent"}`} />
                  <span className="flex items-center gap-3">
                    <span className={`transition-all ${on ? "" : "opacity-60 grayscale"}`}>
                      <Avatar t={x} size="h-9 w-9 text-sm" />
                    </span>
                    <span className="font-semibold">{x.name}</span>
                  </span>
                  <span className="text-sm">{x.company}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-line pt-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Client faces stacked, the count, and the two proof points */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex shrink-0 -space-x-3">
              {[...testimonials.filter((x) => x.image).map((x) => x.image!), ...CROWD].slice(0, 10).map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  style={{ zIndex: 20 - i }}
                  className={`relative h-11 w-11 rounded-full object-cover ring-[3px] ring-white transition-transform duration-200 hover:-translate-y-1 ${i > 5 ? "hidden sm:block" : ""}`}
                />
              ))}
              <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand text-[12px] font-semibold text-white ring-[3px] ring-white">
                40+
              </span>
            </div>
            <div>
              <p className="text-[15px] text-ink/60">
                Trusted by <span className="font-semibold text-ink">50+ businesses</span> across India and globally
              </p>
              <ul className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                {BADGES.map((b) => (
                  <li key={b} className="inline-flex items-center gap-1.5 text-[13px] text-ink/55">
                    <Check className="h-3.5 w-3.5 text-brand" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Review platforms with their official logos */}
          <div className="flex shrink-0 flex-wrap gap-3">
            <div className="flex h-[60px] items-center gap-3 rounded-[16px] border border-line bg-white pl-3 pr-5">
              <img src={googleLogo} alt="Google" width={30} height={30} className="h-[30px] w-[30px]" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-lg font-semibold leading-none text-ink">4.9</span>
                  <span className="flex" aria-label="4.9 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#FBBC04] text-[#FBBC04]" />
                    ))}
                  </span>
                </div>
                <span className="text-[12px] text-ink/50">Google reviews</span>
              </div>
            </div>
            <a
              href="https://clutch.co/profile/web-nova-crew-technologies"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-[60px] items-center gap-3 rounded-[16px] border border-line bg-white pl-4 pr-5 transition-colors hover:border-ink/25"
            >
              <img src={clutchLogo} alt="Clutch" width={70} height={20} className="h-5 w-auto" />
              <span className="h-7 w-px bg-line" />
              <span className="text-[13px] font-semibold leading-tight text-ink">
                Top rated
                <span className="block text-[12px] font-normal text-ink/50">on Clutch</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
