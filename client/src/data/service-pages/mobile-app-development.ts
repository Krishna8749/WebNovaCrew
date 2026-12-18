import type { Service } from "@/data/services";

export const service: Service = {
  slug: "mobile-app-development",
  name: "Mobile App Development",
  short: "App Development",
  visual: "mobile",
  accent: "#7C3AED",
  tint: "#f3edfe",
  tagline: "Mobile apps for your business, from first sketch to store listing.",
  summary:
    "We design, build and launch Android and iOS apps for businesses in India and Kuwait, using native code or Flutter and React Native, and we guide the store submission.",
  intro:
    "We design, build and launch mobile apps for Android, iOS or both. Web Nova Crew is a mobile app development company in Lucknow, working with businesses in India and Kuwait. You get a written quote after a short discovery call. Timelines run from about 7 days for a simple app to 2 to 3 months for a complex one, depending on screens, integrations and platforms.",
  highlights: ["Android and iOS", "Native or Flutter", "Store launch support"],
  offerings: [
    { title: "Android apps", desc: "Native Android apps in Kotlin, built for phones and published on Google Play.", icon: "Smartphone" },
    { title: "iOS apps", desc: "Native iPhone apps in Swift, prepared for review and release on the App Store.", icon: "TabletSmartphone" },
    { title: "Cross-platform apps", desc: "Flutter or React Native, so one codebase serves Android and iOS users.", icon: "Layers" },
    { title: "Progressive Web Apps", desc: "Installable web apps that work on any phone without a store download.", icon: "Globe" },
  ],
  features: [
    "Login and security",
    "Push notifications",
    "Payment gateway integration",
    "GPS and location services",
    "Real-time chat",
    "Analytics and reporting",
    "Offline mode",
    "Multi-language support",
    "Admin dashboard",
    "API development and integration",
  ],
  audience: [
    { title: "Founders with a first product", desc: "We scope a first version around the features that matter, so you can test the idea before spending more." },
    { title: "Shops and sellers going mobile", desc: "We build ordering, catalogue and payment apps, like the LazzyBuy platform, whose shopping, seller and delivery apps share the same orders." },
    { title: "Clinics and service businesses", desc: "We build booking, reminder and customer-account apps so people can reach you from their phone." },
    { title: "Teams leaving spreadsheets behind", desc: "We build internal apps with logins, roles and an admin dashboard, so staff work from one system." },
  ],
  reasons: [
    { title: "Apps live on Google Play", desc: "Six apps we built are live on Google Play, so you can open them and judge the work yourself." },
    { title: "Written quote, no hidden charges", desc: "You receive a written quote after a short discovery call, with no extra charges added later." },
    { title: "You own what you pay for", desc: "Once the project is paid for, the source code, designs and accounts belong to you." },
    { title: "Support period after launch", desc: "A support period follows the launch, and we reply to your messages within 24 hours." },
  ],
  stack: [
    { name: "Flutter", group: "Mobile" }, { name: "React Native", group: "Mobile" }, { name: "Kotlin", group: "Mobile" }, { name: "Swift", group: "Mobile" },
    { name: "Node.js", group: "Backend" }, { name: "Firebase", group: "Backend" },
    { name: "PostgreSQL", group: "Data" }, { name: "MongoDB", group: "Data" },
    { name: "Google Play", group: "Stores" }, { name: "App Store", group: "Stores" },
  ],
  process: [
    { title: "Discovery call", desc: "We learn your users, goals and the features the first version needs." },
    { title: "Design", desc: "Wireframes first, then full screens that you approve before any code is written." },
    { title: "Build", desc: "We build the app, backend and integrations, and show progress as we go." },
    { title: "Testing", desc: "We test on real devices and screen sizes, then fix what we find." },
    { title: "Launch and support", desc: "We prepare the store listing and submission, then support you after release." },
  ],
  faqs: [
    {
      question: "How much does mobile app development cost?",
      answer:
        "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does it take to develop a mobile app?",
      answer:
        "A simple app takes about 7 to 15 days, a standard business app 3 to 6 weeks and a complex app 2 to 3 months. The timeline depends on the number of screens, the integrations and the platforms, and on how quickly feedback comes back during design.",
    },
    {
      question: "How do I choose a mobile app development company?",
      answer:
        "Open the apps a company has published and judge them yourself, then ask for a written quote that lists the scope. Check who owns the source code and accounts, and what support follows launch. Six of our apps are live on Google Play for you to try.",
    },
    {
      question: "Should I build for Android, iOS or both?",
      answer:
        "Build for the platform most of your customers already use, and for both if they are split. A cross-platform build with Flutter or React Native serves both from one codebase. We can talk through your audience on the discovery call and recommend a starting point.",
    },
    {
      question: "Can you publish the app on Google Play and the App Store?",
      answer:
        "Yes. We prepare the listing, screenshots, descriptions and privacy details, and we submit the app. Both stores need a developer account, which we set up in your name. Google and Apple review every release, so we cannot promise approval or a date.",
    },
    {
      question: "Do I own the source code of my app?",
      answer:
        "Yes. Once the project is paid for, the source code, designs and accounts are yours. We hand over everything needed for another developer to continue the work, so you are never tied to us.",
    },
  ],
  seo: {
    title: "Mobile App Development Company | Android, iOS",
    description:
      "Mobile app development company for Android and iOS apps, from design to Play Store and App Store launch. Get a written quote.",
    keywords:
      "mobile app development company, mobile app development, android and ios app development, flutter app development, react native app development, app development process, mobile app development cost",
  },
};
