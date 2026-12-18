import type { Service } from "@/data/services";

export const service: Service = {
  slug: "ai-chatbot-development",
  name: "AI Chatbot Development",
  short: "AI chatbots",
  visual: "web",
  accent: "#2F5BEA",
  tint: "#eef3fe",
  tagline: "Chatbots and AI agents that answer, qualify and book.",
  summary:
    "We build AI chatbots for websites and WhatsApp that answer customer questions, qualify leads and hand over to your team. AI agents can also book appointments or update your CRM.",
  intro:
    "We are an AI chatbot development company in India, based in Lucknow, building website chatbots, WhatsApp chatbots, support and lead-qualification bots, and AI agents that take actions such as booking a slot or updating a CRM. Timelines run from 2 to 12 weeks, depending on channels, integrations and how much content the bot learns from.",
  highlights: ["Website and WhatsApp", "Trained on your content", "Human handover"],
  offerings: [
    { title: "Website chatbots", desc: "A chat widget that answers questions from your own pages, FAQs and product details.", icon: "MessageCircle" },
    { title: "WhatsApp chatbots", desc: "A bot on your WhatsApp Business number that replies to customers and collects details.", icon: "Smartphone" },
    { title: "Support bots", desc: "Answers common questions and passes harder cases to your team with the chat attached.", icon: "Headset" },
    { title: "Lead qualification bots", desc: "Asks the right questions, scores the enquiry and sends it to your sales team.", icon: "UserSearch" },
    { title: "AI agents", desc: "Agents that do tasks for you, such as booking a slot or updating a record.", icon: "Workflow" },
    { title: "Chatbot upkeep", desc: "We review conversations, fix wrong answers and keep the bot current after launch.", icon: "RefreshCw" },
  ],
  features: [
    "Answers from your own content",
    "Replies in English and Hindi",
    "Handover to a human",
    "Lead capture and scoring",
    "Appointment booking",
    "CRM and sheet updates",
    "Conversation history and reports",
    "Safe reply when the bot is unsure",
    "Website and WhatsApp channels",
  ],
  audience: [
    { title: "Businesses with repeat questions", desc: "Teams answering the same price, timing and availability questions all day, who want a bot to take the first pass." },
    { title: "Sales teams with slow follow-up", desc: "Companies that lose enquiries overnight and want a bot to qualify leads and book calls straight away." },
    { title: "Clinics, schools and service firms", desc: "Places that run on appointments and want bookings, reminders and basic queries handled through WhatsApp." },
    { title: "Online stores", desc: "Shops that want a bot to help with product questions, order status and returns on the website or WhatsApp." },
  ],
  reasons: [
    { title: "Bots and agents, built properly", desc: "We build the conversation, the connections to your systems and an admin view for your team." },
    { title: "Real products live on Google Play", desc: "Six Android apps we built are live on Google Play, so we have shipped real products." },
    { title: "Honest scope and a written quote", desc: "You get a written quote after a short discovery call, with no hidden charges and a list of what the bot handles." },
    { title: "You own it after payment", desc: "You own the source code, content and accounts once paid, with a support period and replies within 24 hours." },
  ],
  stack: [
    { name: "Python", group: "AI and backend" }, { name: "Node.js", group: "AI and backend" },
    { name: "React", group: "Chat interface" }, { name: "Next.js", group: "Chat interface" },
    { name: "PostgreSQL", group: "Data" }, { name: "Redis", group: "Data" },
    { name: "Google Cloud", group: "Cloud" }, { name: "Firebase", group: "Cloud" },
  ],
  process: [
    { title: "Discovery", desc: "We list the questions, tasks and channels the bot must handle." },
    { title: "Conversation design", desc: "We design the replies, the questions the bot asks and the handover rules." },
    { title: "Build and connect", desc: "We train the bot on your content and connect it to your tools." },
    { title: "Test", desc: "We test with real customer questions, including odd and unclear ones." },
    { title: "Launch and improve", desc: "We go live, review conversations and fix wrong answers during support." },
  ],
  faqs: [
    {
      question: "How much does AI chatbot development cost in India?",
      answer: "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does it take to build an AI chatbot?",
      answer: "A simple chatbot usually takes 2 to 3 weeks. Bots with custom training and integrations take 4 to 8 weeks, and larger projects with many systems can take 8 to 12 weeks. We confirm a timeline in the written quote once we know your scope.",
    },
    {
      question: "Can you build a WhatsApp chatbot for my business?",
      answer: "Yes. We build chatbots for the WhatsApp Business platform that answer common questions, collect customer details and hand over to your team. WhatsApp sets its own approval steps and messaging rules, so we review these with you during discovery.",
    },
    {
      question: "What is the difference between a chatbot and an AI agent?",
      answer: "A chatbot answers questions in a conversation. An AI agent goes further and takes actions, such as booking an appointment, creating a lead in your CRM or updating a record. Many projects start with a chatbot and add agent actions once the answers are reliable.",
    },
    {
      question: "Can the chatbot learn from my business information?",
      answer: "Yes. We train the bot on your own content, such as website pages, FAQs, product details and policies, so its answers come from your information. When it does not know something, it says so and passes the chat to your team.",
    },
    {
      question: "Will the chatbot work in Hindi?",
      answer: "Yes. We can build bots that reply in English, Hindi or both, depending on what your customers use. We test with real questions in each language, including mixed Hindi and English, before launch so you can judge the quality yourself.",
    },
    {
      question: "What happens when the chatbot cannot answer?",
      answer: "It tells the customer it is not sure and offers to connect them to a person, passing the conversation along so nobody repeats themselves. You choose the handover method: a message, an email or a notification to your team.",
    },
    {
      question: "Do you provide support after launch?",
      answer: "Yes. Every project includes a support period after launch. We review real conversations, correct wrong answers, add new questions and keep the bot working with your tools. We reply to messages within 24 hours, and ongoing upkeep can be agreed in writing.",
    },
  ],
  seo: {
    title: "AI Chatbot Development Company in India",
    description: "AI chatbot development company in India. Website and WhatsApp chatbots, support and lead bots, and AI agents that book and update your CRM. Get a quote.",
    keywords: "AI chatbot development company in India, AI chatbot development, WhatsApp chatbot development, website chatbot, lead qualification chatbot, customer support chatbot, AI chatbot for business, chatbot company Lucknow",
  },
};
