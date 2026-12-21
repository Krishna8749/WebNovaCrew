import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { variantSet } from "@/lib/images";

const ease = [0.22, 1, 0.36, 1] as const;

/*
 * Service images. Drop files with these exact names into client/public/images/home/
 * and they replace the temporary demo photos automatically.
 */
const SERVICES = [
  {
    no: "01",
    title: "Website Design & Development",
    text: "Fast, search-ready websites, online stores and web apps on Next.js, React, WordPress or Shopify, designed to turn visitors into enquiries.",
    tags: ["Next.js", "WordPress", "Shopify"],
    href: "/services/web-app-development",
    img: "/images/home/service-websites.webp",
    demo: "https://picsum.photos/id/48/1200/750",
  },
  {
    no: "02",
    title: "Mobile App Development",
    text: "iOS and Android apps built with Flutter, React Native or native code, with admin panels, payments and push notifications.",
    tags: ["iOS", "Android", "Flutter"],
    href: "/services/mobile-app-development",
    img: "/images/home/service-mobile-apps.webp",
    demo: "https://picsum.photos/id/0/1200/750",
  },
  {
    no: "03",
    title: "AI Agent Development",
    text: "Custom AI agents with defined skills that reply to leads, book appointments and update your CRM, so routine work gets handled automatically.",
    tags: ["AI agents", "Agent skills", "Automation"],
    href: "/services/ai-app-development",
    img: "/images/home/service-ai-agents.webp",
    demo: "https://picsum.photos/id/180/900/680",
  },
  {
    no: "04",
    title: "AI Chatbot Development",
    text: "WhatsApp and website chatbots trained on your business that answer customer questions and capture leads around the clock.",
    tags: ["WhatsApp bots", "Website chat", "Lead capture"],
    href: "/services/ai-chatbot-development",
    img: "/images/home/service-chatbots.webp",
    demo: "https://picsum.photos/id/160/900/680",
  },
  {
    no: "05",
    title: "SEO & AI Search Optimization",
    text: "SEO, AEO, GEO and LLM SEO that help your business get found on Google and be considered for answers from ChatGPT, Gemini and Perplexity.",
    tags: ["SEO", "AEO", "GEO", "LLM SEO"],
    href: "/contact",
    img: "/images/home/service-seo.webp",
    demo: "https://picsum.photos/id/119/900/680",
  },
];

/** Concave corner pieces around the notch, so the cut-out looks carved into the image (matches the card's surface). */
const CORNER = "radial-gradient(circle at 0 0, transparent 1.25rem, #f6f8fc calc(1.25rem + 0.5px))";

function ServiceCard({ s, big, i }: { s: (typeof SERVICES)[number]; big: boolean; i: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease }}
      className={big ? "lg:col-span-3" : "lg:col-span-2"}
    >
      <Link href={s.href} asChild>
        {/* A contained service panel: what we offer first, the picture underneath */}
        <a className="group flex h-full flex-col rounded-[24px] border border-line bg-surface p-2.5 transition-colors duration-300 hover:border-brand/40">
          {/* Text */}
          <div className="px-3.5 pb-5 pt-4 md:px-4">
            <h3 className="font-display !text-[1.4rem] !font-semibold tracking-tight text-ink transition-colors group-hover:text-brand md:!text-2xl">{s.title}</h3>
            <p className="mt-2 !text-[15px] leading-relaxed text-ink/65">{s.text}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {s.tags.map((t) => (
                <span key={t} className="rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-ink/60">
                  {t}
                </span>
              ))}
            </div>
            <span className="mt-5 inline-flex items-center gap-1 text-[14px] font-semibold text-brand">
              Explore service
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </div>

          {/* Image with a notched corner holding the arrow */}
          <div className="relative mt-auto overflow-hidden rounded-[18px]">
            <ImageSlot
              src={s.img}
              srcSet={variantSet(s.img, [480, 800])}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
              fallback={s.demo}
              size={big ? "1200 × 750" : "900 × 680"}
              className={`w-full transition-transform duration-700 group-hover:scale-[1.05] ${big ? "aspect-[16/10]" : "aspect-[4/3]"}`}
            />

            {/* Hover: a blue wash rises from the bottom */}
            <span
              className="pointer-events-none absolute inset-0 translate-y-full bg-gradient-to-t from-brand/55 via-brand/15 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              aria-hidden="true"
            />
            {/* Hover: one diagonal shine sweeps across */}
            <span
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent opacity-0 transition-[transform,opacity] duration-[900ms] ease-out group-hover:translate-x-[420%] group-hover:opacity-100"
              aria-hidden="true"
            />
            {/* Notch: a cut-out in the bottom-right corner, in the card's surface colour */}
            <span className="absolute bottom-0 right-0 rounded-tl-[1.25rem] bg-surface pl-2.5 pt-2.5">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </span>
            <span className="absolute bottom-[3.625rem] right-0 h-5 w-5" style={{ background: CORNER }} />
            <span className="absolute bottom-0 right-[3.625rem] h-5 w-5" style={{ background: CORNER }} />
          </div>
        </a>
      </Link>
    </motion.article>
  );
}

/** Services as five image cards (2 large, 3 small) with a notched corner and short SEO copy. */
export function ServicesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
      {SERVICES.map((s, i) => (
        <ServiceCard key={s.no} s={s} big={i < 2} i={i} />
      ))}
    </div>
  );
}
