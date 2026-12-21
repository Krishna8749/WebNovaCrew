import { Link } from "wouter";
import { ArrowUpRight } from "lucide-react";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { variantSet } from "@/lib/images";
import { Squiggle } from "@/components/services/shared";

/*
 * Home: the kinds of website we build, with one image slot. Drop a file named
 * websites-we-build.webp into /public/images/home to replace the placeholder.
 */
const TYPES: { title: string; text: string; href?: string }[] = [
  { title: "Business websites", text: "Company, clinic, school and service websites that are easy to read on a phone and set up for Google from the first day." },
  { title: "Online stores", text: "Shopify, WooCommerce or custom stores with payments, shipping and stock in one place.", href: "/services/ecommerce-app-development" },
  { title: "Web apps and portals", text: "Dashboards, booking systems and SaaS products built with React and Next.js.", href: "/services/web-app-development" },
  { title: "Redesign and migration", text: "An old or slow website rebuilt on a modern stack, with your content and page URLs carried across." },
];

export function WebsitesWeBuild() {
  return (
    <section className="sect panel-y border-t border-line bg-tint-warm">
      <div className="wrap grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative mr-4 sm:mr-5">
          <span className="absolute inset-0 translate-x-4 translate-y-4 rounded-[30px] bg-signal sm:translate-x-5 sm:translate-y-5" aria-hidden="true" />
          <div className="relative rounded-[30px] border-[1.5px] border-signal bg-white p-2">
            <ImageSlot src="/images/home/websites-we-build.webp" srcSet={variantSet("/images/home/websites-we-build.webp", [480, 800])} sizes="(min-width: 1024px) 50vw, 92vw" size="1200 × 960 px" className="aspect-[5/4] w-full rounded-[22px]" />
          </div>
        </div>

        <div>
          <h2 className="t-h2">Websites We Design and <Squiggle>Build</Squiggle></h2>
          <p className="t-lead mt-5 max-w-[40rem]">
            Every website we build is mobile-first and SEO-friendly: fast pages, clean code and the structure Google and AI search need to understand your business.
          </p>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2">
            {TYPES.map((t, i) => (
              <li key={t.title} className={`pop p-5 ${i % 3 === 0 ? "" : "pop-coral"}`}>
                <h3 className="font-display !text-[19px] !font-semibold !leading-snug tracking-[-0.01em] text-ink">
                  {t.href ? (
                    <Link href={t.href} asChild>
                      <a className="group inline-flex items-center gap-1.5 transition-colors hover:text-brand">
                        {t.title} <ArrowUpRight className="h-4 w-4 text-ink/35 transition-colors group-hover:text-brand" />
                      </a>
                    </Link>
                  ) : t.title}
                </h3>
                <p className="mt-1.5 !text-[15px] leading-relaxed text-ink/60">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
