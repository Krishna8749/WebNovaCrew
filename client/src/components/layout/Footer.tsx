import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";

const COMPANY = [
  { name: "Home", href: "/" },
  { name: "About us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
  { name: "Cost calculator", href: "/tools/app-cost-calculator" },
];

const SERVICES = [
  { name: "Custom web development", href: "/services/web-app-development" },
  { name: "Mobile app development", href: "/services/mobile-app-development" },
  { name: "E-commerce solutions", href: "/services/ecommerce-app-development" },
  { name: "Flutter development", href: "/services/flutter-app-development" },
  { name: "React Native development", href: "/services/react-native-development" },
];

const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/61575876269804", Icon: Facebook },
  { label: "Twitter", href: "https://x.com/WebNovaCrew", Icon: Twitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/web-nova-crew", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/web_nova_crew", Icon: Instagram },
];

function ColTitle({ children }: { children: React.ReactNode }) {
  return <h4 className="!text-sm !font-medium text-ink/45">{children}</h4>;
}

/** Footer: open and full width, using the same gutters as the home sections. */
export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="sect pb-8 pt-14 md:pt-20">
        <div className="wrap">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <Logo variant="footer" className="!h-16" />
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ink/60">
                Web Nova Crew Technologies is a website and app development company in Lucknow. We build websites, mobile apps and AI agents for businesses across India and Kuwait.
              </p>
              <div className="mt-6 flex gap-2">
                {SOCIAL.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink/60 transition-colors hover:border-brand hover:text-brand"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <ColTitle>Company</ColTitle>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-0 text-[15px]">
                {COMPANY.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} asChild><a className="inline-flex min-h-11 items-center text-ink/80 transition-colors hover:text-brand">{l.name}</a></Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <ColTitle>Services</ColTitle>
              <ul className="mt-4 space-y-0 text-[15px]">
                {SERVICES.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} asChild><a className="inline-flex min-h-11 items-center text-ink/80 transition-colors hover:text-brand">{l.name}</a></Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <ColTitle>Studio</ColTitle>
              <address className="mt-5 space-y-3 text-[15px] not-italic text-ink/80">
                <p className="leading-relaxed">2nd Floor, Shree Plaza Complex, Vikas Nagar, Ring Road, Lucknow 226022, UP, India</p>
                <p><a href="tel:+919872364476" className="inline-flex min-h-11 items-center transition-colors hover:text-brand">+91 98723 64476</a></p>
                <p><a href="mailto:info@webnovacrew.com" className="inline-flex min-h-11 items-center transition-colors hover:text-brand">info@webnovacrew.com</a></p>
              </address>
              <Link href="/contact" asChild>
                <a className="group mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
                  Start a project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Link>
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-sm text-ink/50 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Web Nova Crew Technologies. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" asChild><a className="inline-flex min-h-11 items-center hover:text-ink">Privacy policy</a></Link>
              <Link href="/terms-of-service" asChild><a className="inline-flex min-h-11 items-center hover:text-ink">Terms of service</a></Link>
              <a href="/sitemap.xml" className="inline-flex min-h-11 items-center hover:text-ink">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
