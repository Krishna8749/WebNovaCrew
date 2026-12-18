import type { Service } from "@/data/services";

export const service: Service = {
  slug: "ui-ux-design",
  name: "UI/UX Design Services",
  short: "UI/UX Design",
  visual: "design",
  accent: "#E0458B",
  tint: "#fdeef5",
  tagline: "Screens your customers understand without being told what to do.",
  summary:
    "We research your users, map their journeys and design clear interfaces in Figma for websites, web apps and mobile apps, then hand them to developers with specs and check the built result.",
  intro:
    "Our UI/UX design services cover user research, wireframes, clickable Figma prototypes, visual design and design systems for websites and apps. We are a studio in Lucknow working with businesses in India and Kuwait. The price and timeline depend on the number of screens, how much research is needed and whether you want a design system.",
  highlights: ["Research-led design", "Figma prototypes", "Design systems"],
  offerings: [
    { title: "User research", desc: "We interview your users and study how they work so design starts from facts.", icon: "UserSearch" },
    { title: "Wireframes & prototypes", desc: "Clickable Figma flows let you test ideas before developers write any code.", icon: "LayoutTemplate" },
    { title: "Visual design", desc: "Finished screens in your brand colours and type, for web and mobile.", icon: "Palette" },
    { title: "Interaction design", desc: "Buttons, forms, loading and error states that behave the way people expect.", icon: "MousePointerClick" },
    { title: "Usability testing", desc: "Real people try the design, and we fix the steps where they get stuck.", icon: "ClipboardCheck" },
    { title: "Design systems", desc: "A shared set of components and rules your team can reuse on every new screen.", icon: "Component" },
  ],
  features: [
    "User flows and journey maps",
    "Low and high-fidelity wireframes",
    "Clickable Figma prototypes",
    "Responsive layouts",
    "Accessibility checks",
    "Component library",
    "Developer handoff files",
    "Design QA after the build",
  ],
  audience: [
    { title: "Founders with an app idea", desc: "We turn a rough idea into tested screens, so you know what to build before paying for development." },
    { title: "Teams with a confusing product", desc: "We find where users drop off in your site or app and redesign those steps." },
    { title: "Businesses rebuilding a website", desc: "We design the new structure and pages in Figma before the rebuild, so approvals happen on screen." },
    { title: "Developers who need designs", desc: "We deliver Figma files with components and specs your own developers can build from." },
  ],
  reasons: [
    { title: "Design and build in one studio", desc: "We also build web and mobile products, so designs are made with real development limits in mind." },
    { title: "You own the Figma files", desc: "Once the project is paid for, the design files and brand assets belong to you." },
    { title: "We check the built product", desc: "After development we review the live screens against the design and list anything that drifted." },
    { title: "A written quote and 24-hour replies", desc: "You receive a written quote after a short discovery call, and we reply to messages within 24 hours." },
  ],
  stack: [
    { name: "Figma", group: "Design" }, { name: "FigJam", group: "Design" },
    { name: "Maze", group: "Testing" }, { name: "Hotjar", group: "Testing" },
    { name: "Tokens", group: "Systems" }, { name: "Storybook", group: "Systems" },
  ],
  process: [
    { title: "Understand", desc: "We learn your goals, your users and what is not working today." },
    { title: "Map", desc: "We draw the user flows and the structure of every screen." },
    { title: "Wireframe & prototype", desc: "You click through a prototype, and we test it before polishing." },
    { title: "Visual design", desc: "We finish every screen in your brand, with all states covered." },
    { title: "Handoff & QA", desc: "Developers get specs, then we check the built product against them." },
  ],
  faqs: [
    {
      question: "What is the difference between UI and UX design?",
      answer:
        "UX design decides how a product works: the flow, structure and how easily someone completes a task. UI design decides how it looks: layout, colour, type and components. We do both together so the screens look right and work well.",
    },
    {
      question: "How much do UI/UX design services cost?",
      answer:
        "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does a UI/UX design project take?",
      answer:
        "It depends on scope. A few screens with one round of feedback move faster than a full app with research and testing. We give a timeline in the written quote and share work in stages so you can approve each step.",
    },
    {
      question: "How do I choose a UI/UX design company in India?",
      answer:
        "Look for a clear process you can follow, and ask to see how designs were tested. Ask which deliverables you receive, who owns the Figma files, how users are tested and whether the team can support developers during the build.",
    },
    {
      question: "Do you design in Figma?",
      answer:
        "Yes. You receive Figma files with clickable prototypes and a component library. Your developers can inspect spacing, colours and fonts directly, and the files are yours once the project is paid for.",
    },
    {
      question: "Can you redesign my existing website or app?",
      answer:
        "Yes. We review what is there, find where users struggle, and redesign it using your existing brand or a refreshed one. You see the new screens in Figma before anything is built.",
    },
    {
      question: "What is the difference between wireframes and prototypes?",
      answer:
        "A wireframe is a simple layout showing what goes where on each screen. A prototype links those screens so you can click through the flow like a real product. We use both before moving to final visual design.",
    },
    {
      question: "Can you hand the designs to my developers?",
      answer:
        "Yes. We prepare Figma files with components, spacing and states labelled for developers. If we build the product, we also review it afterwards and list any places where it differs from the design.",
    },
  ],
  seo: {
    title: "UI/UX Design Services in India",
    description:
      "UI/UX design services from a Lucknow studio: research, wireframes, Figma prototypes and design systems for websites and apps. The design files are yours.",
    keywords:
      "ui ux design services, ui ux design company in india, app ui ux design, figma prototype design, website ux design, design system, ui ux design lucknow",
  },
};
