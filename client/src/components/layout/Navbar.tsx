import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowUpRight, Phone, Mail, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "@/components/ui/Logo";
import { RumiDarwaza } from "./RumiDarwaza";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

/**
 * Header: a 72px bar that uses the same gutters as the home sections (.sect + .wrap),
 * so the logo lines up with the hero heading. Transparent at the top, fog glass once scrolled.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  // Compare without a trailing slash, so /blog/ lights up "Blog" like /blog does.
  const path = location.replace(/\/+$/, "") || "/";
  // Location pages open on a dark navy hero, where the dark logo is unreadable on
  // a transparent header, so those routes start with the solid header.
  const solidHeader = path.startsWith("/locations");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
          isScrolled || isMobileMenuOpen || solidHeader
            ? "border-b border-line bg-white/85 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="sect">
          <div>
            <div className="wrap flex h-[72px] items-center justify-between gap-6">
              <Link href="/" asChild>
                <a className="-ml-2 flex h-14 shrink-0 items-center lg:-ml-5" aria-label="Web Nova Crew home">
                  <Logo variant="header" />
                </a>
              </Link>

              <nav
                className="hidden items-center rounded-full bg-white/70 p-1 ring-1 ring-line backdrop-blur-md lg:flex"
                onMouseLeave={() => setHovered(null)}
              >
                {navLinks.map((link) => {
                  const active = path === link.href;
                  const lit = hovered ? hovered === link.href : active;
                  return (
                    <Link key={link.name} href={link.href} asChild>
                      <a
                        onMouseEnter={() => setHovered(link.href)}
                        className={`relative rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors duration-200 ${
                          lit ? "text-brand" : active ? "text-ink" : "text-ink/60"
                        }`}
                      >
                        {lit && (
                          <motion.span
                            layoutId="nav-pill"
                            className="absolute inset-0 rounded-full bg-brand-soft"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                          />
                        )}
                        <span className="relative">{link.name}</span>
                        {active && <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand" />}
                      </a>
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-3">
                {/* Lucknow chip: Rumi Darwaza and an "Aadab" card on hover */}
                <div className="group/lko relative hidden xl:block">
                  <span className="flex h-11 items-center gap-2 rounded-full bg-white/70 pl-2 pr-3.5 text-[13px] ring-1 ring-line backdrop-blur-md transition-colors group-hover/lko:ring-brand/30">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <RumiDarwaza className="h-[18px] w-[18px]" />
                    </span>
                    <span className="font-semibold text-ink">Lucknow</span>
                  </span>

                  <div className="invisible absolute right-0 top-full z-10 w-64 pt-2 opacity-0 transition-all duration-200 group-hover/lko:visible group-hover/lko:opacity-100">
                    <div className="relative overflow-hidden rounded-[18px] bg-white p-4 shadow-[0_24px_50px_-24px_rgba(22,26,43,0.35)] ring-1 ring-line">
                      <RumiDarwaza className="absolute -bottom-3 -right-3 h-24 w-24 text-brand/[0.08]" />
                      <p className="font-display text-lg font-semibold text-ink">Aadab from Lucknow</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-ink/60">The city of tehzeeb, now building websites, apps and AI agents.</p>
                      <a href="/contact" className="mt-3 flex items-center gap-1.5 text-[13px] font-semibold text-brand">
                        <MapPin className="h-3.5 w-3.5" /> Vikas Nagar, Ring Road
                      </a>
                    </div>
                  </div>
                </div>

                <Link href="/contact" asChild>
                  <a className="group hidden h-11 items-center gap-1.5 rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep sm:inline-flex">
                    Start a project
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Link>

                <button
                  className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
                  onClick={() => setIsMobileMenuOpen((o) => !o)}
                  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMobileMenuOpen}
                >
                  <span className={`absolute h-[2px] w-4 rounded bg-ink transition-transform duration-300 ${isMobileMenuOpen ? "rotate-45" : "-translate-y-[3px]"}`} />
                  <span className={`absolute h-[2px] w-4 rounded bg-ink transition-transform duration-300 ${isMobileMenuOpen ? "-rotate-45" : "translate-y-[3px]"}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-surface px-3 pb-3 pt-[84px] lg:hidden"
          >
            <div className="panel flex flex-1 flex-col px-6 py-6">
              <nav className="flex flex-col">
                {navLinks.map((link, i) => {
                  const active = path === link.href;
                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.03 + i * 0.04, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link href={link.href} asChild>
                        <a
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-between border-b border-line py-4"
                        >
                          <span className={`font-display text-[1.75rem] font-semibold tracking-tight ${active ? "text-brand" : "text-ink"}`}>{link.name}</span>
                          <ArrowUpRight className="h-5 w-5 text-ink/30" />
                        </a>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-auto space-y-4 pt-8">
                <Link href="/contact" asChild>
                  <a
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex h-[52px] items-center justify-center gap-2 rounded-full bg-brand text-base font-semibold text-white"
                  >
                    Start a project <ArrowUpRight className="h-5 w-5" />
                  </a>
                </Link>
                <div className="flex items-center gap-3 rounded-[16px] bg-brand-soft px-4 py-3 text-brand">
                  <RumiDarwaza className="h-7 w-7 shrink-0" />
                  <span className="text-[13px] font-semibold leading-snug">Aadab from Lucknow</span>
                </div>
                <div className="flex justify-between text-sm text-ink/60">
                  <a href="tel:+919872364476" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" /> +91 98723 64476
                  </a>
                  <a href="mailto:info@webnovacrew.com" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" /> Email us
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
