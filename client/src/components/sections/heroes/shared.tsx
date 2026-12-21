import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

/*
 * Hero images. Drop files with these exact names into
 * client/public/images/home/ and they replace the placeholders automatically.
 */
export const HERO_IMAGES = {
  app: "/images/home/hero-app.jpg",
  web: "/images/home/hero-web.jpg",
  ai: "/images/home/hero-ai.jpg",
  work1: "/images/home/work-1.jpg",
  work2: "/images/home/work-2.jpg",
  work3: "/images/home/work-3.jpg",
};

export const SERVICES = [
  { no: "01", title: "App Development", short: "Apps", line: "iOS, Android, Flutter, React Native", href: "/services/mobile-app-development", image: HERO_IMAGES.app },
  { no: "02", title: "Website Development", short: "Websites", line: "Business sites, stores, web apps", href: "/services/web-app-development", image: HERO_IMAGES.web },
  { no: "03", title: "AI Agent Development", short: "AI Agents", line: "Agents, skills, chatbots", href: "/services/ai-app-development", image: HERO_IMAGES.ai },
];

export const ease = [0.22, 1, 0.36, 1] as const;

export function HeroButtons({ dark = false }: { dark?: boolean }) {
  const primary = dark
    ? "bg-white text-ink hover:bg-white/90"
    : "bg-brand text-white hover:bg-brand-deep";
  const secondary = dark
    ? "border border-white/20 text-white hover:border-white"
    : "border border-line bg-white text-ink hover:border-ink/30";
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Link href="/contact" asChild>
        <a className={`group inline-flex items-center justify-center gap-2 h-[52px] rounded-full px-7 font-semibold transition-colors ${primary}`}>
          Start a project
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </Link>
      <Link href="/portfolio" asChild>
        <a className={`inline-flex items-center justify-center gap-2 h-[52px] rounded-full px-7 font-semibold transition-colors ${secondary}`}>
          See our work
        </a>
      </Link>
    </div>
  );
}
