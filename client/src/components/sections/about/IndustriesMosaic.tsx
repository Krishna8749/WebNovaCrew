import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHead } from "@/components/sections/home/SectionHead";

/* Every industry gets a photo, a line and what we usually build for it. */
const INDUSTRIES = [
  { name: "Real Estate", line: "Listing portals, agent apps and chatbots that qualify buyers around the clock.", builds: ["Listing portal", "Agent app", "Lead chatbot"], image: "/images/home/industry-real-estate.webp?v=2" },
  { name: "Fashion & Lifestyle", line: "Online stores and lookbooks for clothing and lifestyle brands.", builds: ["Online store", "Lookbook"], image: "/images/home/industry-ecommerce.webp?v=2" },
  { name: "Education", line: "Learning apps, admission funnels and AI tutors.", builds: ["Learning app", "Admissions site", "AI tutor"], image: "/images/home/industry-education.webp?v=2" },
  { name: "Health & Clinics", line: "Online booking, patient apps and reminders that bring patients back.", builds: ["Booking website", "Patient app", "Reminders"], image: "/images/home/industry-healthcare.webp?v=2" },
  { name: "E-Commerce", line: "Stores, apps and shopping assistants that help improve conversion and repeat orders.", builds: ["Online store", "Shopping app", "AI assistant"], image: "/images/home/service-websites.webp" },
  { name: "Startups", line: "MVP apps and launch websites, built to grow with you.", builds: ["MVP app", "Launch website"], image: "/images/home/service-mobile-apps.webp" },
  { name: "Local Businesses", line: "Websites, ordering and WhatsApp bots for shops and restaurants.", builds: ["Website", "Ordering", "WhatsApp bot"], image: "/images/home/industry-restaurants.webp?v=2" },
  { name: "Technology", line: "Dashboards, SaaS products and AI tools for tech teams.", builds: ["Dashboard", "SaaS product", "AI tool"], image: "/images/home/service-seo.webp" },
];

/**
 * Industries as one even grid of cards: photo on top, then the name, a line on what
 * we do for that industry and the things we usually build.
 */
export function IndustriesMosaic() {
  return (
    <section className="sect panel-y bg-tint-glow">
      <div className="wrap">
        <SectionHead
          title="Industries We Serve"
          center
          aside={
            <Link href="/#industries" asChild>
              <a className="group inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:text-brand">
                See what we build for each <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Link>
          }
        />

        <ul className="mt-12 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => (
            <motion.li
              key={ind.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-surface">
                <img
                  src={ind.image}
                  alt={`${ind.name}: a project we would build`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-display text-[19px] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-brand">
                {ind.name}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink/60">{ind.line}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {ind.builds.map((b) => (
                  <li key={b} className="rounded-full bg-white px-2.5 py-1 text-[12px] font-medium text-ink/70 ring-1 ring-line">{b}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
