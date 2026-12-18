import type { Service } from "@/data/services";

export const service: Service = {
  slug: "erp-crm-development",
  name: "Custom ERP & CRM Development",
  short: "ERP and CRM",
  visual: "web",
  accent: "#2F5BEA",
  tint: "#eef3fe",
  tagline: "Business software built around how your team already works.",
  summary:
    "We build custom ERP and CRM software for inventory, sales, billing, HR and reporting, so your team works from one system instead of spreadsheets. Built for businesses in India and Kuwait.",
  intro:
    "We are a custom ERP and CRM software development company in Lucknow. We build one system for the work your team repeats every day: leads, stock, billing, staff records and reports. The timeline depends on how many modules you need, how many people use them and what it must connect to.",
  highlights: ["Built to your process", "You own the code", "Modules added later"],
  offerings: [
    { title: "Custom ERP systems", desc: "One system that joins stock, sales, purchases, billing and reports for your operations.", icon: "Layers" },
    { title: "CRM and sales tracking", desc: "Lead capture, pipeline stages, follow-up reminders and a customer history for every contact.", icon: "Handshake" },
    { title: "Inventory management", desc: "Stock levels, purchase orders and warehouse records that stay current as you sell.", icon: "Package" },
    { title: "HR and payroll", desc: "Employee records, attendance and salary processing, with access limited by role.", icon: "Users" },
    { title: "Billing and invoicing", desc: "Invoices, payments and expenses recorded once and visible to everyone who needs them.", icon: "Receipt" },
    { title: "Reports and dashboards", desc: "Sales, stock and team figures on one screen, built around the numbers you review.", icon: "BarChart3" },
  ],
  features: [
    "Role-based logins and permissions",
    "Lead and contact management",
    "Sales pipeline with follow-up reminders",
    "Stock, purchase and vendor records",
    "Invoices, payments and expenses",
    "Attendance and payroll records",
    "Custom reports and dashboards",
    "Connections to your existing tools",
    "Email and SMS notifications",
    "Mobile access for field teams",
  ],
  audience: [
    { title: "Distributors and traders", desc: "Businesses tracking stock, orders and customer payments across spreadsheets, who want one record that stays correct.", },
    { title: "Service and sales teams", desc: "Teams that lose leads between phones and sheets, and need a pipeline with reminders and history.", },
    { title: "Growing multi-branch firms", desc: "Companies adding branches or staff, who need shared records, roles and reports in one place.", },
    { title: "Businesses outgrowing packaged software", desc: "Owners whose process does not fit off-the-shelf tools and who want to avoid paying per user.", },
  ],
  reasons: [
    { title: "Built for your process", desc: "We map how your team works first, then build the modules around that process.", },
    { title: "You own the code", desc: "Once the project is paid for, the source code, designs and accounts are yours, with no hidden charges.", },
    { title: "Start small, add modules", desc: "You can launch with one module, such as CRM or inventory, and add the rest as the business needs it.", },
    { title: "Written quote, clear scope", desc: "After a short discovery call you get a written quote, and we reply to every message within 24 hours.", },
  ],
  stack: [
    { name: "Laravel", group: "Backend" }, { name: "Node.js", group: "Backend" }, { name: "Python", group: "Backend" },
    { name: "React", group: "Frontend" }, { name: "Vue.js", group: "Frontend" },
    { name: "PostgreSQL", group: "Database" }, { name: "MySQL", group: "Database" },
  ],
  process: [
    { title: "Discovery and mapping", desc: "We map your workflows and modules, then send a written quote." },
    { title: "Design", desc: "Screens and data structure, signed off by you before building." },
    { title: "Build in phases", desc: "One module at a time, shown to you and your team as we go." },
    { title: "Testing and training", desc: "Your team tests with real data, and we train them to use it." },
    { title: "Launch and support", desc: "We go live, then support you through a post-launch period." },
  ],
  faqs: [
    { question: "How much does custom ERP and CRM software cost?", answer: "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges." },
    { question: "How long does it take to build a custom ERP?", answer: "A basic CRM takes about 30 to 45 days, a multi-module ERP 60 to 90 days and a full enterprise suite 120 to 180 days. We build in phases, so your team can start using the first modules early." },
    { question: "What is the difference between ERP and CRM?", answer: "A CRM manages customers: leads, follow-ups, sales stages and contact history. An ERP covers the wider operation: inventory, purchases, finance, HR and reports. Many businesses need both, and we can build them as one connected system." },
    { question: "Should I build custom software or buy a ready ERP?", answer: "Ready software such as SAP or Odoo works when your process is standard. Custom software suits businesses with their own workflows, specific integrations or a wish to avoid per-user licence fees. We help you decide during discovery." },
    { question: "Can you connect the new system to our existing software?", answer: "Usually yes. We connect through APIs to accounting tools, payment gateways, messaging services and other software you already use. We check what each tool allows during scoping, before we quote." },
    { question: "Can we start with one module and add more later?", answer: "Yes. Many clients start with a CRM or inventory module and add billing, HR or reports later. We design the data structure from the start, so new modules join the system without a rebuild." },
    { question: "Do I own the source code?", answer: "Yes. Once the project is paid for, the source code, designs and accounts belong to you. You are free to host it where you like and to hire another team later." },
    { question: "Do you support the software after launch?", answer: "Yes. Every project includes a support period after launch for fixes and training questions. Longer support and new modules can be agreed in writing, and we reply to messages within 24 hours." },
  ],
  seo: {
    title: "Custom ERP & CRM Software Development",
    description:
      "Custom ERP and CRM software development company in Lucknow: inventory, sales, billing and HR in one system you own. Get a quote.",
    keywords:
      "custom erp and crm software development company, custom erp software development, crm software development, inventory management software, hr payroll software, billing software development, erp development lucknow",
  },
};
