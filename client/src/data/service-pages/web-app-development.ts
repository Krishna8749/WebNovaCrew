import type { Service } from "@/data/services";

export const service: Service = {
  slug: "web-app-development",
  name: "Custom Web Development",
  short: "Web Development",
  visual: "web",
  accent: "#2F5BEA",
  tint: "#eef3fe",
  tagline: "Browser-based software for the work your business does daily.",
  summary:
    "We build web applications for businesses in India and Kuwait: dashboards, customer portals, SaaS products and installable PWAs, made with React, Next.js and Node.js and handed over with the source code.",
  intro:
    "Web Nova Crew is a web application development company in Lucknow. We build software that runs in the browser: dashboards, customer portals, booking tools, SaaS products and installable PWAs. The timeline depends on the number of user roles, screens and integrations, and you get a written quote after a short discovery call.",
  highlights: ["React & Next.js", "Roles and dashboards", "Source code is yours"],
  offerings: [
    { title: "Progressive Web Apps", desc: "Web apps your customers can install on a phone and use with a weak connection.", icon: "TabletSmartphone" },
    { title: "Single Page Applications", desc: "Fast React interfaces that update without reloading the page.", icon: "AppWindow" },
    { title: "Business & enterprise apps", desc: "Internal tools with logins, user roles, approval flows and reporting dashboards.", icon: "BarChart3" },
    { title: "SaaS platforms", desc: "Subscription products where many customers share one system with separate data.", icon: "Cloud" },
    { title: "Company websites", desc: "Business sites and landing pages that load quickly and can be edited by your team.", icon: "Globe" },
    { title: "Redesign & migration", desc: "Move an old site or tool to a current stack and keep its URLs.", icon: "RefreshCw" },
  ],
  features: [
    "Login and role-based access",
    "Admin dashboard and reports",
    "Payment gateway integration",
    "Third-party API integration",
    "Search and filtering",
    "Email and SMS notifications",
    "Real-time updates",
    "Multi-language support",
    "Responsive on every screen",
    "SEO-ready page structure",
  ],
  audience: [
    { title: "Founders with a first product", desc: "We build the first working version of a SaaS idea so you can test it with real users." },
    { title: "Businesses running on spreadsheets", desc: "We replace shared sheets and WhatsApp follow-ups with one app that tracks orders, staff or customers." },
    { title: "Clinics, schools and service firms", desc: "We build booking, records and customer portals with the right access for each type of user." },
    { title: "Companies with ageing software", desc: "We rebuild slow or hard-to-change software on a modern stack and move your data across safely." },
  ],
  reasons: [
    { title: "A written quote before work starts", desc: "After a short discovery call you receive a written quote with the scope, so there are no hidden charges later." },
    { title: "You own the code and designs", desc: "Once the project is paid for, the source code, designs and accounts belong to you." },
    { title: "Apps live on Google Play", desc: "We have built six Android apps that are live on Google Play, so we plan for what happens after launch." },
    { title: "A small team you can reach", desc: "We are a small Lucknow studio. You talk to the people building your app, and we reply within 24 hours." },
  ],
  stack: [
    { name: "React", group: "Frontend" }, { name: "Next.js", group: "Frontend" }, { name: "TypeScript", group: "Frontend" },
    { name: "Node.js", group: "Backend" }, { name: "Laravel", group: "Backend" },
    { name: "PostgreSQL", group: "Data" }, { name: "MongoDB", group: "Data" },
    { name: "AWS", group: "Cloud" }, { name: "Vercel", group: "Cloud" }, { name: "Docker", group: "Cloud" },
  ],
  process: [
    { title: "Discovery", desc: "We agree goals, users, features and the technical plan in writing." },
    { title: "Design", desc: "You review wireframes and screens before any code is written." },
    { title: "Build", desc: "We develop the frontend, backend and integrations and show progress as we go." },
    { title: "Testing", desc: "We check the app on real devices and browsers and fix what breaks." },
    { title: "Launch & support", desc: "We deploy the app, then stay on for fixes during the support period." },
  ],
  faqs: [
    {
      question: "What is the difference between a web app and a website?",
      answer:
        "A website mainly shares information, while a web app lets users do things: log in, manage data, pay or work together. Web apps run in the browser like websites but have accounts, databases and workflows behind them.",
    },
    {
      question: "How much does web application development cost?",
      answer:
        "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does it take to build a web application?",
      answer:
        "Simple web apps take about 15 to 30 days, standard business applications 6 to 10 weeks, and complex enterprise or SaaS platforms 3 to 6 months. Features, integrations and how quickly you approve designs set the final date.",
    },
    {
      question: "How do I choose a web application development company?",
      answer:
        "Ask to see live products, not only screenshots, and ask who will write your code. Check that the quote lists scope and ownership of the source code. Agree how support works after launch before you sign.",
    },
    {
      question: "Can you build a Progressive Web App (PWA)?",
      answer:
        "Yes. A PWA is a web app that can be installed on a phone or computer, keeps working with a weak connection and can send notifications. It suits businesses that want an app-like experience without publishing to a store.",
    },
    {
      question: "Which technology do you use to build web apps?",
      answer:
        "We build interfaces in React and Next.js with TypeScript, and the backend in Node.js or Laravel. Data sits in PostgreSQL or MongoDB. We pick the combination that suits your product and the developers who will maintain it.",
    },
    {
      question: "Do I own the source code of my web app?",
      answer:
        "Yes. Once the project is paid for, the source code, designs and hosting accounts belong to you. You can move to another developer or bring the work in-house at any time.",
    },
    {
      question: "Do you provide hosting and support after launch?",
      answer:
        "Yes. We deploy on AWS, Vercel or another cloud platform you choose, and every project includes a support period after launch for bug fixes. Longer maintenance and new features can be agreed separately.",
    },
  ],
  seo: {
    title: "Web Application Development Company in India",
    description:
      "Web application development company in Lucknow: React and Next.js web apps, SaaS, dashboards and PWAs. Written quote, you own the code.",
    keywords:
      "web application development company, web app development company india, custom web application development, saas development, pwa development, react web app development, next.js development",
  },
};
