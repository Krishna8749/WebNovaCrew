import type { Service } from "@/data/services";

export const service: Service = {
  slug: "real-estate-app-development",
  name: "Real Estate App Development",
  short: "real estate apps",
  visual: "web",
  accent: "#2F5BEA",
  tint: "#eef3fe",
  tagline: "Property apps that bring buyers, owners and agents together.",
  summary:
    "We build property listing apps, rental apps, agent tools and property management software for builders, brokers and property portals in India and Kuwait, with search, maps and an admin panel included.",
  intro:
    "Web Nova Crew is a real estate app development company in Lucknow. We build apps where people list, search, compare and enquire about homes, plus the agent and admin tools behind them. The timeline depends on how many user types you have, such as buyers, owners and agents, and on the features you add.",
  highlights: ["Listings and search", "Agent tools", "Live on Google Play"],
  offerings: [
    { title: "Property listing apps", desc: "Apps to buy, sell and rent homes, with photos, filters and enquiry buttons.", icon: "Home" },
    { title: "Rental apps", desc: "Long-term and short-term rental listings with availability, visit booking and owner contact.", icon: "Calendar" },
    { title: "Agent and broker tools", desc: "Lead tracking, follow-up reminders and listing management for agents and brokers.", icon: "Users" },
    { title: "Property management apps", desc: "Tenant records, rent tracking and maintenance requests for landlords and managers.", icon: "Building2" },
    { title: "Real estate marketplaces", desc: "One platform for buyers, sellers and agents, with approvals and an admin panel.", icon: "Handshake" },
    { title: "Commercial property apps", desc: "Listings for offices, shops and industrial space, with size and location filters.", icon: "Briefcase" },
  ],
  features: [
    "Search with price, area and type filters",
    "Map view with locality search",
    "Saved properties and saved searches",
    "Photo and video galleries per listing",
    "Enquiry and call-back buttons",
    "Property visit booking and reminders",
    "Agent and owner dashboards",
    "Listing approval by an admin",
    "Push notifications for new listings",
    "Admin panel with leads and listing reports",
  ],
  audience: [
    { title: "Builders and developers", desc: "Companies that want to show projects, units and prices in one app and collect buyer enquiries.", },
    { title: "Brokers and agencies", desc: "Teams that need to manage listings, track leads and follow up with buyers without spreadsheets.", },
    { title: "Founders of property portals", desc: "Startups building a local listing platform for buying, selling and renting in one city.", },
    { title: "Landlords and property managers", desc: "Owners of several properties who want tenant records, rent tracking and maintenance requests in one place.", },
  ],
  reasons: [
    { title: "We built a property app", desc: "Estato lets people buy, sell and rent homes in Lucknow, and it is live on Google Play.", },
    { title: "Local market knowledge", desc: "We are based in Lucknow, so filters and locality search can match how people here describe where they want to live.", },
    { title: "You own what we build", desc: "Once the project is paid for, the source code, designs and accounts are yours, with no hidden charges.", },
    { title: "Written quote, clear scope", desc: "After a short discovery call you get a written quote, and we reply to every message within 24 hours.", },
  ],
  stack: [
    { name: "Flutter", group: "Mobile" }, { name: "React Native", group: "Mobile" },
    { name: "Next.js", group: "Web" }, { name: "React", group: "Web" },
    { name: "Node.js", group: "Backend" }, { name: "PostgreSQL", group: "Backend" }, { name: "Firebase", group: "Backend" },
    { name: "Google Maps", group: "Maps and location" },
  ],
  process: [
    { title: "Discovery call", desc: "We learn your users and listings, then send a written quote." },
    { title: "Design", desc: "Search, listing and enquiry screens, signed off by you before building." },
    { title: "Build", desc: "App, backend, maps and admin panel, shown to you as we go." },
    { title: "Testing", desc: "Search, filters and enquiries are checked on real phones and browsers." },
    { title: "Launch and support", desc: "We publish the app, then support you through a post-launch period." },
  ],
  faqs: [
    { question: "How much does real estate app development cost?", answer: "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges." },
    { question: "How long does it take to build a real estate app?", answer: "A basic listing app takes about 15 to 20 days, an advanced app with agent tools and a CRM dashboard 30 to 45 days, and a larger platform 60 to 90 days. The range depends on features and integrations." },
    { question: "What features should a real estate app have?", answer: "At minimum: listings with photos, search filters, a map view, saved properties, enquiry buttons, push notifications and an admin panel. Agent dashboards, visit booking and lead tracking are common additions once the basics work." },
    { question: "Can you build a property portal like 99acres or MagicBricks?", answer: "We can build a listing portal around your own market and rules, with buyer, owner and agent accounts and an admin panel. We agree the scope together during the discovery call, before you receive a written quote." },
    { question: "Do you have a real estate app you have built before?", answer: "Yes. Estato is our property app for buying, selling and renting homes in Lucknow, with filters for each locality. It is live on Google Play, and we can walk you through how it works." },
    { question: "Can the app work for both Android and iPhone?", answer: "Yes. We build with Flutter or React Native, so one codebase covers both. Our own published apps are on Google Play, and we can add the App Store release to your project." },
    { question: "Can you build a CRM for my agents and brokers?", answer: "Yes. An agent CRM tracks leads, follow-ups and listings in one place. It can sit inside the property app or run as a separate web dashboard. We agree the exact scope in the quote." },
    { question: "Do you support the app after launch?", answer: "Yes. Every project includes a support period after launch for fixes and questions. Longer support and new features can be agreed in writing, and we reply to messages within 24 hours." },
  ],
  seo: {
    title: "Real Estate App Development Company",
    description:
      "Real estate app development company in Lucknow: property listing apps, rental apps and agent CRM. Our Estato app is live on Google Play. Get a written quote.",
    keywords:
      "real estate app development company, real estate app development, property listing app development, rental app development, real estate crm development, property management app, real estate app lucknow",
  },
};
