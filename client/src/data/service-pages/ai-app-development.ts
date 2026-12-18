import type { Service } from "@/data/services";

export const service: Service = {
  slug: "ai-app-development",
  name: "AI App Development",
  short: "AI apps",
  visual: "web",
  accent: "#2F5BEA",
  tint: "#eef3fe",
  tagline: "Mobile and web apps with useful AI features built in.",
  summary:
    "We add AI to mobile and web apps: voice input, recommendations, image recognition, summaries and assistants. We build new AI apps and add features to apps you already run.",
  intro:
    "We are an AI app development company in Lucknow that builds mobile and web apps with AI features inside them, such as voice input, recommendations, image recognition, summaries and in-app assistants. Most take 30 to 90 days, depending on the features, the data available and how many systems the app connects to.",
  highlights: ["Voice and image AI", "New or existing apps", "Written quote"],
  offerings: [
    { title: "Voice input", desc: "Let users speak instead of type, in English, Hindi or both, inside your app.", icon: "Mic" },
    { title: "Recommendations", desc: "Suggest products, content or next steps based on what each user does.", icon: "Sparkles" },
    { title: "Image recognition", desc: "Read photos, receipts, documents or products so users type less.", icon: "Camera" },
    { title: "Summaries and search", desc: "Summarise long text and let users search your content by meaning.", icon: "Search" },
    { title: "In-app assistants", desc: "A helper inside the app that answers questions and guides users through tasks.", icon: "Bot" },
    { title: "AI for existing apps", desc: "We add one AI feature to an app you already run, without a rebuild.", icon: "Plug" },
  ],
  features: [
    "Voice input in English and Hindi",
    "Photo and document reading",
    "Personalised recommendations",
    "Text summaries and smart search",
    "Assistants trained on your content",
    "Works inside Android and web apps",
    "Admin view of AI results",
    "Clear fallback when AI is unsure",
    "Source code and accounts handed over",
  ],
  audience: [
    { title: "Founders with an AI app idea", desc: "People with a product in mind who need a team to design, build and launch it." },
    { title: "Businesses with an existing app", desc: "Owners who want to add voice, recommendations or an assistant without rebuilding the whole product." },
    { title: "Retail and on-demand businesses", desc: "Shops and delivery services that want product suggestions, smarter search and less typing for customers." },
    { title: "Teams with paperwork to cut", desc: "Companies where staff retype data from photos, forms or calls, and want the app to read it instead." },
  ],
  reasons: [
    { title: "A live AI app on Google Play", desc: "Expensay, our voice expense tracker, lets users add expenses by speaking in English or Hindi." },
    { title: "We build the whole app", desc: "The AI feature, the app around it and the backend come from one team, so nothing is handed between vendors." },
    { title: "Honest about what AI can do", desc: "We tell you before we build whether a feature is realistic with the data and budget you have." },
    { title: "You own what we build", desc: "After full payment you own the source code, designs and accounts, with a support period after launch." },
  ],
  stack: [
    { name: "Python", group: "AI and backend" }, { name: "Node.js", group: "AI and backend" },
    { name: "Flutter", group: "Apps" }, { name: "React", group: "Apps" }, { name: "Kotlin", group: "Apps" },
    { name: "Firebase", group: "Data and cloud" }, { name: "Google Cloud", group: "Data and cloud" }, { name: "PostgreSQL", group: "Data and cloud" },
  ],
  process: [
    { title: "Discovery", desc: "We agree what the AI should do, the data it needs and how to judge it." },
    { title: "Prototype", desc: "A small working version of the AI feature is tested on real examples." },
    { title: "Build", desc: "We build the app, the AI feature and the backend, with regular demos." },
    { title: "Test", desc: "We test with real inputs, including mistakes, accents and poor photos." },
    { title: "Launch and support", desc: "We release the app, watch results and fix issues during the support period." },
  ],
  faqs: [
    {
      question: "What is AI app development?",
      answer: "AI app development means building mobile or web apps that include AI features, such as voice input, recommendations, image recognition, summaries or an assistant. The AI is one part of the product, built alongside the screens, backend and data the app needs to be useful.",
    },
    {
      question: "How much does AI app development cost?",
      answer: "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does it take to build an AI app?",
      answer: "Most AI apps take 30 to 90 days. A single feature added to an existing app is usually quicker, while custom models or many integrations take longer. We give a firm timeline in the written quote once we have seen your scope.",
    },
    {
      question: "Can you add AI to my existing app?",
      answer: "Yes. We can add a voice feature, recommendations, image reading, summaries or an assistant to an app you already run. We first review how it is built to check the feature fits, then agree the scope and price in writing before starting work.",
    },
    {
      question: "Which AI features can you build?",
      answer: "We build voice input, product or content recommendations, image and document recognition, summaries, smart search and in-app assistants. If your idea sits outside these, tell us on a discovery call and we will say honestly whether it is realistic.",
    },
    {
      question: "Do you have an AI app live that I can try?",
      answer: "Yes. Expensay is our voice expense tracker on Google Play. You add expenses by speaking, in English or Hindi, so you can see how voice input feels in a real app.",
    },
    {
      question: "How is this different from an AI chatbot?",
      answer: "This page covers AI features inside apps, such as voice, images and recommendations. An AI chatbot is a conversation channel on your website or WhatsApp that answers customers. Some projects need both, and we can build them together or separately.",
    },
    {
      question: "Who owns the app and the AI work?",
      answer: "You do. Once the project is paid for, you own the source code, designs and accounts. We include a support period after launch for fixes, and we reply to messages within 24 hours.",
    },
  ],
  seo: {
    title: "AI App Development Company in Lucknow",
    description: "AI app development company in Lucknow. We add voice input, recommendations, image recognition and assistants to mobile and web apps. Get a written quote.",
    keywords: "AI app development company, AI app development, AI mobile app development, add AI to existing app, voice input app, image recognition app, AI app development Lucknow, AI app development India",
  },
};
