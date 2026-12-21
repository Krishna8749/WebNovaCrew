import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema, FAQSchema } from "@/components/seo/SchemaMarkup";
import { HomeHero } from "@/components/sections/HomeHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { IntroStatement } from "@/components/sections/IntroStatement";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { StatsRedline } from "@/components/sections/home/StatsRedline";
import { TicketCTA } from "@/components/sections/home/TicketCTA";
import { TechStackMarquee } from "@/components/sections/home/TechStackMarquee";
import { PromptCTA } from "@/components/sections/home/PromptCTA";
import { FaqChat } from "@/components/sections/home/FaqChat";
import { WhyUsBento } from "@/components/sections/home/WhyUsBento";
import { IndustriesChooser } from "@/components/sections/industries/IndustriesChooser";
import CircularGallery from "@/components/ui/CircularGallery";
import { SectionHead } from "@/components/sections/home/SectionHead";
import { FinalCTA } from "@/components/sections/home/FinalCTA";
import { TestimonialsSection } from "@/components/sections/Testimonials";

export default function Home() {
  const work = [
    { title: "Estato", category: "Real Estate · Android App", desc: "Lucknow property app to buy, sell and rent homes, with locality filters and a wishlist.", image: "/images/apps/estato-card.webp" },
    { title: "Lazzybuy", category: "Quick Commerce · Android App", desc: "Shopping app for daily essentials with quick delivery, coupons and live order tracking.", image: "/images/apps/lazzybuy-card.webp" },
    { title: "LazzyBuy Seller", category: "Vendor App · Android", desc: "Store dashboard for grocery sellers: orders, products, stock and earnings.", image: "/images/apps/lazzybuy-seller-card.webp" },
    { title: "LazzyBuy Delivery Partner", category: "Delivery App · Android", desc: "Rider app to go online, accept orders, deliver and track earnings.", image: "/images/apps/lazzybuy-delivery-card.webp" },
    { title: "TeraDisk Player", category: "Video Player · Android App", desc: "Paste a video link to stream it or download it for offline viewing.", image: "/images/apps/teradisk-player-card.webp" },
    { title: "Expensay", category: "Finance · Android App", desc: "Voice expense tracker: say an entry in English or Hindi, check it, then save.", image: "/images/apps/expensay-card.webp" },  ];

  const faqs = [
    {
      question: "What does a website development company in Lucknow do?",
      answer: "It plans, designs, builds and launches websites for local businesses, then keeps them fast, secure and easy to find on Google. At Web Nova Crew Technologies we also build the mobile apps and AI agents that connect to those websites.",
    },
    {
      question: "How do I choose a website developer in Lucknow?",
      answer: "Check three things: live work close to what you need, who will build your project, and what you own at the end. Ask for a written scope, quote and timeline before you pay anything, and make sure the code, design and accounts will be in your name.",
    },
    {
      question: "How much does website development cost in Lucknow?",
      answer: "It depends on the number of pages, the features and the integrations you need, such as payments or bookings. After a short discovery call we send a written quote. There are no hidden charges: anything extra is agreed with you before work starts.",
    },
    {
      question: "Do you build mobile apps as well as websites?",
      answer: "Yes. We build Android and iOS apps, natively or with Flutter and React Native, and take them to the stores. Six apps we built are live on Google Play, including Estato and Lazzybuy.",
    },
    {
      question: "What is an AI agent, and how is it different from a chatbot?",
      answer: "A chatbot answers questions, while an AI agent can also take actions: book an appointment, create an order, update your CRM or send a follow-up. We build agents with custom skills so they work inside the tools you already use.",
    },
    {
      question: "Will I own the code and the design?",
      answer: "Yes. Once the project is paid for, the source code, designs and all accounts belong to you.",
    },
  ];

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO
        title="Website Development Company in Lucknow"
        description="Web Nova Crew Technologies is a website development company in Lucknow. We also build mobile apps, AI agents and chatbots for businesses in India and Kuwait."
        keywords="website development company in Lucknow, web design company Lucknow, app development company Lucknow, AI agent development, AI chatbot development, SEO company Lucknow, website development Kuwait"
      />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[{ name: "Home", url: "https://www.webnovacrew.com" }]} />
      <FAQSchema faqs={faqs} />

      <Navbar />
      <HomeHero />

      {/* Open, full-width sections; white and fog alternate. */}
      <div>
        <IntroStatement />
        <StatsRedline />

        {/* SERVICES */}
        <section id="services" className="sect panel-y scroll-mt-24">
          <div className="wrap">
            <SectionHead
              title="Website, App and AI Agent Development Services in Lucknow"
              text="Website development first, then mobile apps, AI agents and chatbots, plus the search work that helps customers find you. We work with businesses in Lucknow, across India and in Kuwait."
            />
            <div className="mt-14">
              <ServicesGrid />
            </div>
          </div>
        </section>

        <TicketCTA />

        {/* PROCESS */}
        <section className="sect bg-tint-plain py-14 md:py-20">
          <div className="wrap">
            <ProcessTimeline />
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="sect panel-y">
          <div className="wrap">
            <SectionHead
              title="Selected Website and App Projects"
              center
              aside={
                <Link href="/portfolio" asChild>
                  <a className="group inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:text-brand">
                    View all projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Link>
              }
            />
          </div>
          {/* Projects on a curved, draggable gallery (click a card to open it) */}
          <div className="relative mt-10 h-[420px] sm:h-[520px]">
            <CircularGallery
              items={work.map((w) => ({
                image: w.image,
                text: w.title,
                description: `${w.category}. ${w.desc}`,
                alt: `${w.title}, ${w.category}`,
              }))}
              bend={2}
              textColor="#16181d"
              borderRadius={0.05}
              font="600 26px 'Bricolage Grotesque'"
              itemAspect={0.8}
              gap={0.22}
              shadow={0.18}
              fadeEdges={0.1}
              scrollEase={0.06}
              autoScroll={0.3}
            />
          </div>
        </section>

        <TechStackMarquee />

        {/* INDUSTRIES */}
        <section id="industries" className="sect panel-y scroll-mt-24 bg-tint-glow">
          <div className="wrap">
            <SectionHead
              title="Websites, Apps and AI for Your Industry"
              center
              text="Apps, websites and AI tools shaped around how each of these businesses runs."
            />
            <div className="mt-14">
              <IndustriesChooser />
            </div>
          </div>
        </section>

        {/* WHY US */}
        <WhyUsBento />

        <PromptCTA />

        {/* TESTIMONIALS */}
        <TestimonialsSection inPanel className="bg-tint-plain" />

        {/* FAQ: a chat, questions on the left and the reply on the right */}
        <section className="sect panel-y">
          <div className="wrap">
            <SectionHead
              title="Website Development Company in Lucknow: Common Questions"
              text={
                <>
                  Pick a question to see our answer. Can't find yours?{" "}
                  <Link href="/contact" asChild><a className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">Talk to us</a></Link>.
                </>
              }
            />
            <div className="mt-12">
              <FaqChat faqs={faqs} />
            </div>

          </div>
        </section>

        <FinalCTA />
      </div>

      <Footer />
    </div>
  );
}
