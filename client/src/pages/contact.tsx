import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SEO } from "@/components/seo/Head";
import { LocalBusinessSchema, BreadcrumbSchema, FAQSchema } from "@/components/seo/SchemaMarkup";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ContactFaq } from "@/components/sections/contact/ContactFaq";

const ADDRESS = "2nd Floor, Shree Plaza Complex, Vikas Nagar, Ring Road, Lucknow 226022, UP, India";
const MAP_QUERY = encodeURIComponent("Shree Plaza Complex, Vikas Nagar, Ring Road, Lucknow 226022");

/* Answers as on the home page. */
const faqs = [
  { question: "How soon will you reply?", answer: "Within 24 hours, with next steps and a realistic view of what it takes. On weekdays during studio hours, calls and WhatsApp usually get the fastest reply." },
  { question: "How much does a project cost?", answer: "It depends on the number of pages, the features and the integrations you need, such as payments or bookings. After a short discovery call we send a written quote. There are no hidden charges: anything extra is agreed with you before work starts." },
  { question: "How long does it take to build a website?", answer: "The timeline depends on scope: a business website is usually quicker than an online store, web app or AI agent. After the discovery call you get a written timeline with milestones." },
  { question: "Will I own the code and the design?", answer: "Yes. Once the project is paid for, the source code, designs and all accounts belong to you." },
];

export default function Contact() {
  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      <SEO
        title="Contact Us - Get a Free Quote"
        description="Contact Web Nova Crew for web development, app development, and SEO services. Get a free consultation and custom quote within 24 hours. Call +91 98723 64476 or email info@webnovacrew.com"
        keywords="contact web development company, hire web developers india, get website quote, app development consultation, web design inquiry, free website consultation"
      />
      <LocalBusinessSchema />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://www.webnovacrew.com" },
        { name: "Contact", url: "https://www.webnovacrew.com/contact" },
      ]} />
      <FAQSchema faqs={faqs} />

      <Navbar />
      <ContactHero />
      <ContactForm />

      {/* VISIT */}
      <section className="sect panel-y bg-tint-plain">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
          <div className="lg:col-span-5 lg:pr-14">
            <h2 className="t-h2">Visit the studio</h2>
            <p className="t-lead mt-5">Come and talk about your project in person. A quick call before you visit helps us make sure the right person is in.</p>
            <ul className="mt-8">
              <li className="flex gap-4 border-t border-line py-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <p className="text-sm text-ink/45">Address</p>
                  <p className="font-semibold text-ink">{ADDRESS}</p>
                </div>
              </li>
              <li className="flex gap-4 border-y border-line py-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                <div>
                  <p className="text-sm text-ink/45">Studio hours</p>
                  <p className="font-semibold text-ink">Mon–Fri, 9am–6pm IST</p>
                </div>
              </li>
            </ul>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:text-brand"
            >
              Get directions <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[28px] bg-white p-2 ring-1 ring-line">
              <iframe
                src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                className="block h-[340px] w-full rounded-[22px] sm:h-[420px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Web Nova Crew studio on Google Maps"
              />
            </div>
          </div>
        </div>
      </section>

      <ContactFaq faqs={faqs} />

      <Footer />
    </div>
  );
}
