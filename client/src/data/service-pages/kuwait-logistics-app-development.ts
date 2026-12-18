import type { Service } from "@/data/services";

export const service: Service = {
  slug: "kuwait-logistics-app-development",
  path: "/locations/kuwait-logistics-app-development",
  name: "Logistics App Development Kuwait",
  short: "logistics apps",
  visual: "web",
  accent: "#2F5BEA",
  tint: "#eef3fe",
  tagline: "Driver, dispatch and tracking apps for Kuwait delivery teams.",
  summary:
    "We build delivery and fleet tracking apps for courier and retail teams in Kuwait: driver app, dispatch panel, live order status and proof of delivery, in two languages. Our Lucknow studio serves Kuwait teams by call, video and email.",
  intro:
    "Logistics app development in Kuwait means the software around a delivery: a driver app, a dispatch panel for your team and live order status for customers. Projects usually take 35 to 75 days, depending on how many vehicles, branches and systems you connect. Our LazzyBuy Delivery Partner rider app is live on Google Play in India.",
  highlights: ["Driver app", "Live order status", "Proof of delivery"],
  offerings: [
    { title: "Driver app", desc: "Drivers see their jobs, navigate to each stop and update status in one tap.", icon: "Smartphone" },
    { title: "Dispatch panel", desc: "Your team assigns orders, watches progress and reassigns jobs from a web screen.", icon: "ClipboardCheck" },
    { title: "Live tracking", desc: "Drivers' phone locations appear on a map, with order status for customers.", icon: "MapPin" },
    { title: "Proof of delivery", desc: "Drivers capture a photo or signature when the parcel is handed over.", icon: "Camera" },
    { title: "Customer tracking page", desc: "Customers follow their delivery from a link or inside your own app.", icon: "Link2" },
    { title: "Cash and reports", desc: "Track cash on delivery per driver and see deliveries by day and route.", icon: "Receipt" },
  ],
  features: [
    "Driver app with daily job list",
    "Live driver location on a map",
    "Photo and signature proof of delivery",
    "Assign and reassign orders from a panel",
    "Delivery zones and time slots",
    "Customer updates by push or message",
    "Kuwait address entry with map pin",
    "Cash on delivery tracking per driver",
    "Arabic and English driver screens",
    "Reports by driver, day and area",
  ],
  audience: [
    {
      title: "Courier and delivery companies",
      desc: "Teams moving parcels across Kuwait who need to assign jobs, follow drivers and prove each delivery was made.",
    },
    {
      title: "Retailers with their own fleet",
      desc: "Shops and online stores that deliver orders themselves and want drivers, dispatch and customers on one system.",
    },
    {
      title: "Distributors and wholesalers",
      desc: "Suppliers delivering to business customers on regular routes who need signed proof and a record of each drop.",
    },
    {
      title: "Delivery startups",
      desc: "Founders launching an on-demand delivery service who need customer, driver and dispatch apps built together.",
    },
  ],
  reasons: [
    {
      title: "A rider app already live",
      desc: "LazzyBuy Delivery Partner is on Google Play in India and works with the LazzyBuy Seller and Lazzybuy apps on the same orders.",
    },
    {
      title: "Arabic driver screens",
      desc: "Driver, customer and dispatch screens work in Arabic and English, and the Arabic side reads right to left.",
    },
    {
      title: "A written quote in KWD",
      desc: "After a short discovery call you get a written quote with the price in KWD and no hidden charges.",
    },
    {
      title: "You own the system",
      desc: "Source code, designs and accounts belong to you once the project is paid for, with a support period after launch.",
    },
  ],
  stack: [
    { name: "Flutter", group: "Mobile" },
    { name: "Kotlin", group: "Mobile" },
    { name: "Node.js", group: "Backend" },
    { name: "PostgreSQL", group: "Backend" },
    { name: "Redis", group: "Backend" },
    { name: "Google Cloud", group: "Cloud" },
    { name: "Firebase", group: "Cloud" },
    { name: "Docker", group: "Cloud" },
  ],
  process: [
    { title: "Operations review", desc: "We map how a job moves from order to doorstep today." },
    { title: "Design", desc: "Driver, dispatch and customer screens in both languages for your approval." },
    { title: "Build", desc: "Driver app, dispatch panel and tracking, shown to you in stages." },
    { title: "Field test", desc: "Your drivers try the app on real routes before launch." },
    { title: "Launch and support", desc: "We help you roll out to drivers and support you afterwards." },
  ],
  faqs: [
    {
      question: "How much does logistics app development cost in Kuwait?",
      answer:
        "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does it take to build a delivery tracking app?",
      answer:
        "Most logistics apps take 35 to 75 days. A starter system is usually 35 to 45 days, a business fleet system 45 to 55 days and an advanced build 55 to 75 days. The time depends on vehicles, branches and any warehouse or ERP system we connect.",
    },
    {
      question: "Can you build a delivery and fleet tracking app with live location?",
      answer:
        "Yes. The driver app shares the phone's location while a job is active, and your dispatch panel shows drivers on a map. Live tracking needs a mobile data connection and the driver's permission. If you use hardware trackers in vehicles, we check what data the tracker supplier offers first.",
    },
    {
      question: "How do you handle Kuwait addresses?",
      answer:
        "We let customers pin their location on a map and also enter area, block, street and house details. Kuwait addresses are usually written with those parts, so drivers get both a pin and a readable address. We set this up with you during design.",
    },
    {
      question: "Can the app track cash on delivery?",
      answer:
        "Yes. The driver marks each cash order as collected, and the panel adds up cash per driver and per shift. Your accounts team can compare it with what the driver hands in. KNET and card payments can be taken in the order flow too, through your payment provider.",
    },
    {
      question: "Can proof of delivery include a photo or signature?",
      answer:
        "Yes. The driver captures a photo or a customer signature when handing over, and the app stores it with the time and the order. You can open it from the panel when a customer asks whether the parcel arrived, and send it on as evidence.",
    },
    {
      question: "Do you build only the driver app, or the dispatch panel too?",
      answer:
        "We build both, and a customer tracking screen if you need one. Most projects have three parts: the driver app, the dispatch panel and the customer view. We can start with the driver app and add the rest later if you want to spread the cost.",
    },
    {
      question: "Can you support a Kuwait team from India?",
      answer:
        "Yes, we work with Kuwait teams from our Lucknow studio, by phone, video call and email. We reply within 24 hours, quote in KWD and agree scope in writing. Field tests are run by your drivers, and we fix what they find.",
    },
  ],
  seo: {
    title: "Logistics App Development Kuwait",
    description:
      "Logistics app development for Kuwait: driver app, dispatch panel, live tracking and proof of delivery in Arabic and English. Ask for a quote.",
    keywords:
      "logistics app development Kuwait, delivery tracking app Kuwait, fleet tracking app Kuwait, driver app Kuwait, courier app Kuwait, dispatch software Kuwait, proof of delivery app",
  },
};
