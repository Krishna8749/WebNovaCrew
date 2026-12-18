import type { Service } from "@/data/services";

export const service: Service = {
  slug: "android-app-development",
  name: "Android App Development",
  short: "Android apps",
  visual: "web",
  accent: "#2F5BEA",
  tint: "#eef3fe",
  tagline: "Android apps built in Kotlin and ready for Google Play.",
  summary:
    "We build Android apps for businesses in India and Kuwait, from planning and design to Google Play submission. Native Kotlin apps, with Firebase or your own backend where the app needs one.",
  intro:
    "As an Android app development company in India, Web Nova Crew designs, builds and publishes apps for Google Play. We are based in Lucknow and work with businesses in India and Kuwait. Six apps we built are live on Google Play. Timelines run from about 10 days to 12 weeks, depending on features, design and integrations.",
  highlights: ["Native Kotlin", "Firebase ready", "Play Store launch"],
  offerings: [
    { title: "Native Android apps", desc: "Kotlin apps that use the phone's camera, location and notifications properly.", icon: "Smartphone" },
    { title: "Material Design screens", desc: "Interfaces that follow Google's design guidelines and feel familiar to Android users.", icon: "Palette" },
    { title: "Firebase and backend", desc: "Sign-in, push messages, analytics and a database, using Firebase or your own API.", icon: "Database" },
    { title: "Google Play publishing", desc: "Developer account, store listing, screenshots, privacy policy and release, handled with you.", icon: "CloudUpload" },
    { title: "Updates and maintenance", desc: "Fixes, Android version updates and new features once the app is live.", icon: "Wrench" },
  ],
  features: [
    "Google sign-in and secure login",
    "Push notifications with Firebase",
    "Google Maps and location",
    "In-app payments and Google Pay",
    "Camera and gallery access",
    "Offline mode",
    "Real-time data sync",
    "Biometric login",
    "Deep links",
    "Background tasks and reminders",
  ],
  audience: [
    { title: "Shops and delivery businesses", desc: "We build shopping, seller and delivery-partner apps that run on the same orders, as we did for LazzyBuy." },
    { title: "Real estate and local listings", desc: "We build listing, search and enquiry apps, like Estato, our property app for buyers and sellers in Lucknow." },
    { title: "Founders testing an idea", desc: "We build a lean first version for Google Play, so you can learn from real users early." },
    { title: "Teams with field staff", desc: "We build internal Android apps for orders, tasks and reports, with logins and an admin panel." },
  ],
  reasons: [
    { title: "Six apps live on Google Play", desc: "Estato, Lazzybuy, TeraDisk Player and three more are published, so you can open them and judge the work." },
    { title: "Written quote, no hidden charges", desc: "A short discovery call comes first, then you receive a written quote with the scope spelled out." },
    { title: "You own code and accounts", desc: "Once the project is paid for, the source code, designs and accounts are yours." },
    { title: "Support period after launch", desc: "We stay on after release for fixes and questions, and we reply within 24 hours." },
  ],
  stack: [
    { name: "Kotlin", group: "Language" }, { name: "Java", group: "Language" },
    { name: "Jetpack Compose", group: "Interface" }, { name: "Android Studio", group: "Interface" },
    { name: "Firebase", group: "Backend" }, { name: "Node.js", group: "Backend" },
    { name: "Figma", group: "Design" }, { name: "Google Play", group: "Release" },
  ],
  process: [
    { title: "Discovery", desc: "We agree your users, features and the first version in writing." },
    { title: "Design", desc: "Material Design wireframes and screens, approved by you before the build." },
    { title: "Build", desc: "Kotlin development with Firebase or REST APIs, shown to you as we go." },
    { title: "Testing", desc: "Checks across several Android versions, screen sizes and phone makes." },
    { title: "Play Store launch", desc: "We prepare the listing and submit the release to Google Play." },
  ],
  faqs: [
    {
      question: "How much does Android app development cost in India?",
      answer:
        "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does it take to develop an Android app?",
      answer:
        "A simple Android app takes about 10 to 15 days, a standard business app 3 to 5 weeks and a complex app 6 to 12 weeks. Design approvals, integrations and testing across devices all affect the schedule.",
    },
    {
      question: "Do you use Kotlin or Java for Android apps?",
      answer:
        "We build new apps in Kotlin, which Google recommends for Android development. Java is still an option when your existing app is already written in it and needs updates or fixes.",
    },
    {
      question: "Can you publish my app on the Google Play Store?",
      answer:
        "Yes. We prepare the store listing, screenshots, description and privacy policy, and submit the release. The developer account is registered in your name and Google charges a registration fee. Google reviews every app, so we cannot promise approval or a date.",
    },
    {
      question: "Will my Android app work on every Android phone?",
      answer:
        "We agree the oldest Android version to support, then test on several screen sizes and phone makes. No app behaves identically on every device, so we tell you which versions and devices were tested before release.",
    },
    {
      question: "Should I build a native Android app or a cross-platform one?",
      answer:
        "Choose native Kotlin when most of your customers use Android or the app relies on device features. Choose Flutter or React Native when you need Android and iOS together from one codebase. We recommend one after the discovery call.",
    },
    {
      question: "Do I own the source code of my Android app?",
      answer:
        "Yes. Once the project is paid for, the source code, designs and accounts are yours, including the Google Play developer account, which is registered in your name. Another developer can then take over the work whenever you choose.",
    },
    {
      question: "Do you maintain the app after launch?",
      answer:
        "Yes. A support period follows launch for bug fixes and questions, and we reply within 24 hours. Later, you can continue with us for Android version updates, new features and performance work.",
    },
  ],
  seo: {
    title: "Android App Development Company in India",
    description:
      "Android app development company in India building native Kotlin apps for Google Play. Written quote, source code yours. Talk to us today.",
    keywords:
      "android app development company in india, android app development, kotlin app development, android app developers lucknow, google play store app, android app development cost, native android apps",
  },
};
