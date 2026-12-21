import { Link } from "wouter";
import { motion } from "framer-motion";
import { Star, Trophy } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema, FAQSchema } from "@/components/seo/SchemaMarkup";
import { aboutFAQs } from "@/components/sections/FAQ";
import { StatsRedline } from "@/components/sections/home/StatsRedline";
import { FaqChat } from "@/components/sections/home/FaqChat";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { WhyDifferent } from "@/components/sections/about/WhyDifferent";
import { ValuesInPractice } from "@/components/sections/about/ValuesInPractice";
import { IndustriesMosaic } from "@/components/sections/about/IndustriesMosaic";
import { FounderStory } from "@/components/sections/about/FounderStory";

const STATS = [
  { value: 50, suffix: "+", label: "Projects delivered", tag: "projects" },
  { value: 25, suffix: "+", label: "Team members", tag: "team" },
  { value: 10, suffix: "+", label: "Countries served", tag: "reach" },
  { value: 100, suffix: "%", label: "Client satisfaction", tag: "clients" },
];

const MILESTONES = [
  { year: "2020", title: "Learning in Lockdown", desc: "During the COVID-19 lockdown, our founder learned coding and app development." },
  { year: "2023", title: "Founded in Lucknow", desc: "Web Nova Crew was established in Lucknow, Uttar Pradesh, and delivered projects for its first 10 clients." },
  { year: "2024", title: "Team & 50+ Projects", desc: "Grew to 20+ skilled developers and designers, and passed 50 successful project deliveries." },
  { year: "2025", title: "Ubiduby Launch", desc: "Partnered with Radhika Gupta to launch Ubiduby, a premium fashion brand." },
];

const BADGES = ["Top Rated on Clutch", "Best Web Agency 2024", "ISO Certified", "Google Partner"];

export default function About() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO
        title="About Us - Best Web Development Company in India"
        description="Web Nova Crew is India's leading web and mobile app development agency based in Lucknow, UP. 25+ expert developers, 50+ projects delivered, 100% client satisfaction. Learn about our team, values, and mission."
        keywords="about web nova crew, web development company india, app development agency hardoi, best web developers india, software company uttar pradesh, IT company UP"
      />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        { name: "About Us", url: "https://www.webnovacrew.com/about" },
      ]} />
      <FAQSchema faqs={aboutFAQs} />

      <Navbar />

      <AboutHero />

      <StatsRedline stats={STATS} />

      <WhyDifferent />

      <ValuesInPractice />

      <IndustriesMosaic />

      <FounderStory />

      {/* JOURNEY */}
      <section className="sect panel-y bg-tint-grid">
        <div className="wrap">
          <SectionHead title="Milestones & Achievements" text="How the studio has grown since it started in Lucknow." />
          <ol className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MILESTONES.map((m, i) => (
              <motion.li
                key={m.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-[20px] bg-white p-6 ring-1 ring-line"
              >
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                  <span className="h-px flex-1 bg-brand/20" />
                </div>
                <p className="mt-5 font-display text-4xl font-semibold tracking-[-0.04em] text-brand">{m.year}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{m.title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-ink/60">{m.desc}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* RECOGNITION */}
      <section className="sect panel-y">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
          <div className="lg:col-span-6 lg:pr-12">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-brand-soft text-brand">
              <Trophy className="h-6 w-6" />
            </span>
            <h2 className="t-h2 mt-6">Award-Winning Excellence</h2>
            <p className="t-lead mt-5">
              Recognized as a top web development company in India. Our commitment to quality and client success has earned us industry recognition and a 4.9/5 rating from our clients.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {BADGES.map((b) => (
              <li key={b} className="flex items-center gap-3 rounded-[16px] bg-surface px-5 py-5 font-semibold text-ink ring-1 ring-line">
                <Star className="h-4 w-4 shrink-0 text-brand" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="sect panel-y bg-tint-fade">
        <div className="wrap">
          <SectionHead
            title="Frequently Asked Questions About Web Nova Crew"
            text={
              <>
                Learn more about our company, team, and how we work with clients. Can't find yours?{" "}
                <Link href="/contact" asChild><a className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">Talk to us</a></Link>.
              </>
            }
          />
          <div className="mt-12">
            <FaqChat faqs={aboutFAQs} />
          </div>
        </div>
      </section>

      <FinalCTA
        title="Ready to work with us?"
        text="Let's discuss your project and see how we can help transform your digital presence."
      />

      <Footer />
    </div>
  );
}
