import type { Service } from "@/data/services";

export const service: Service = {
  slug: "backend-api-development",
  name: "Backend & API Development",
  short: "Backend & API",
  visual: "backend",
  accent: "#0E8FA8",
  tint: "#e6f6f9",
  tagline: "The server side of your product: APIs, data and cloud.",
  summary:
    "We build the APIs, databases and cloud setup that web and mobile apps depend on, with documentation and tests, for businesses in India and Kuwait.",
  intro:
    "Web Nova Crew is a backend development company in Lucknow. We build the server side of web and mobile products: REST and GraphQL APIs, databases, third-party integrations, cloud deployment and automated releases. The timeline depends on how much data you handle, how many systems must connect and how many users the system must serve.",
  highlights: ["REST & GraphQL", "Node.js & Python", "AWS & Google Cloud"],
  offerings: [
    { title: "API development", desc: "REST and GraphQL APIs with documentation, so web and mobile apps share one backend.", icon: "Plug" },
    { title: "Database design", desc: "PostgreSQL and MongoDB structures shaped around how your business uses its data.", icon: "Database" },
    { title: "Cloud deployment", desc: "Servers on AWS or Google Cloud set up with backups, security and monitoring.", icon: "CloudUpload" },
    { title: "Microservices", desc: "Large systems split into smaller services that can be changed and scaled separately.", icon: "Boxes" },
    { title: "Integrations", desc: "Payments, CRMs, messaging and other third-party services connected to your system.", icon: "Link2" },
    { title: "DevOps & CI/CD", desc: "Automated tests and releases, so updates reach users without manual steps.", icon: "GitBranch" },
  ],
  features: [
    "Authentication and user roles",
    "Input validation and rate limiting",
    "Background jobs and queues",
    "Caching for faster responses",
    "Logging and monitoring",
    "Scheduled database backups",
    "API documentation",
    "Load testing before launch",
  ],
  audience: [
    { title: "Founders building an app", desc: "We build the API and database behind your web or mobile app, so the frontend team has a stable base." },
    { title: "Businesses with disconnected tools", desc: "We connect your billing, CRM, website and messaging tools so data moves without manual copying." },
    { title: "Teams with a fragile backend", desc: "We review the existing code, fix the weak parts and add tests and documentation where they are missing." },
    { title: "Agencies and product teams", desc: "We take on the backend and cloud work while your team focuses on design and the frontend." },
  ],
  reasons: [
    { title: "APIs documented before they ship", desc: "We agree endpoints and responses in writing first, so frontend and backend work stay in step." },
    { title: "You own the code and accounts", desc: "Once the project is paid for, the source code, documentation and cloud accounts belong to you." },
    { title: "Proof from live apps", desc: "Three of our Google Play apps (Lazzybuy, LazzyBuy Seller and LazzyBuy Delivery Partner) run on one shared set of orders." },
    { title: "A written quote, no hidden charges", desc: "After a short discovery call you receive a written quote, and we reply to questions within 24 hours." },
  ],
  stack: [
    { name: "Node.js", group: "Runtime" }, { name: "Python", group: "Runtime" },
    { name: "PostgreSQL", group: "Data" }, { name: "MongoDB", group: "Data" }, { name: "Redis", group: "Data" },
    { name: "AWS", group: "Cloud" }, { name: "Google Cloud", group: "Cloud" }, { name: "Docker", group: "Cloud" },
  ],
  process: [
    { title: "Model", desc: "We map your data, your users and the jobs the system must do." },
    { title: "Design the API", desc: "We write the endpoints and documentation before building anything." },
    { title: "Build", desc: "We develop the services, database and integrations, with tests alongside." },
    { title: "Deploy", desc: "We set up the cloud, automated releases, monitoring and backups." },
    { title: "Support", desc: "We fix issues and tune performance during the support period after launch." },
  ],
  faqs: [
    {
      question: "What is backend development?",
      answer:
        "Backend development is the work that happens on the server: storing data, checking logins, running business rules and answering requests from your website or app. Users never see it, but every feature of the frontend relies on it.",
    },
    {
      question: "How much does backend development cost?",
      answer:
        "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does a backend project take?",
      answer:
        "It depends on scope. A single API with a small database takes less time than a system with many integrations and user roles. The written quote includes a timeline, and we share working endpoints in stages.",
    },
    {
      question: "REST or GraphQL: which should I use?",
      answer:
        "REST is simple, widely supported and fits most products. GraphQL suits apps that pull varied data from many sources in one request. We recommend one after looking at your app, your frontend team and how the data will be used.",
    },
    {
      question: "Do I need microservices?",
      answer:
        "Usually not at the start. One well-organised application is easier to build and run for a new product. Microservices make sense when separate parts of the system need to scale or change independently, and we can split them later.",
    },
    {
      question: "Which cloud do you deploy on?",
      answer:
        "Mostly AWS and Google Cloud, with Vercel for web frontends. We choose based on your budget, your existing accounts and how much traffic you expect. The cloud accounts are created in your name so you stay in control.",
    },
    {
      question: "How do you secure an API?",
      answer:
        "We require authentication, check user permissions on every request, validate incoming data and limit how often a client can call the API. Traffic runs over HTTPS, and secrets stay out of the code. Logging helps spot misuse.",
    },
    {
      question: "Can you work on my existing backend?",
      answer:
        "Yes. We can review, fix, extend or migrate an existing backend, and add documentation and tests where they are missing. We start with a short review so the quote reflects what is really in the code.",
    },
  ],
  seo: {
    title: "Backend Development Company in India",
    description:
      "Backend development company in Lucknow: API development services, database design, cloud deployment and CI/CD. Written quote, you own the code.",
    keywords:
      "backend development company, api development services, backend development services india, rest api development, graphql api development, node.js backend development, cloud deployment aws",
  },
};
