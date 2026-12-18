import type { Service } from "@/data/services";

export const service: Service = {
  slug: "ios-app-development",
  name: "iOS App Development",
  short: "iOS apps",
  visual: "web",
  accent: "#2F5BEA",
  tint: "#eef3fe",
  tagline: "iPhone and iPad apps built in Swift, ready for App Store review.",
  summary:
    "We build iPhone and iPad apps in Swift for businesses in India and Kuwait, and take them through App Store submission. Designed to Apple's guidelines and tested on real devices.",
  intro:
    "iPhone app development covers designing, building and releasing an app for Apple devices. Web Nova Crew is an iOS app development company in India, based in Lucknow, working with businesses in India and Kuwait. You get a written quote after a short discovery call. Timelines run from about 15 days to 14 weeks, depending on features and design, with Apple's review time on top.",
  highlights: ["Swift native apps", "iPhone and iPad", "App Store submission"],
  offerings: [
    { title: "Native iPhone apps", desc: "Swift and SwiftUI apps that follow Apple's Human Interface Guidelines.", icon: "Smartphone" },
    { title: "iPad and universal apps", desc: "One app that adapts to iPhone and iPad screen sizes and orientations.", icon: "TabletSmartphone" },
    { title: "TestFlight beta testing", desc: "Testers install pre-release builds through TestFlight before the public release.", icon: "ClipboardCheck" },
    { title: "App Store submission", desc: "Developer account, listing, screenshots, privacy details and the review submission.", icon: "CloudUpload" },
    { title: "Apple services", desc: "Sign in with Apple, Apple Pay, push notifications and Face ID where the app needs them.", icon: "Plug" },
  ],
  features: [
    "Sign in with Apple",
    "Apple Pay checkout",
    "Push notifications with APNs",
    "Face ID and Touch ID login",
    "Universal links and deep linking",
    "iCloud sync and backup",
    "Offline mode",
    "Maps and location",
    "Camera and photo access",
    "Siri Shortcuts",
  ],
  audience: [
    { title: "Brands with iPhone customers", desc: "We build polished iPhone apps that feel native to Apple devices and follow the platform's design rules." },
    { title: "Shops taking in-app payments", desc: "We build shopping and booking apps with Apple Pay and saved orders for returning customers." },
    { title: "Owners of an Android app", desc: "We bring your app to iPhone, reusing the product plan and the backend where it makes sense." },
    { title: "Clinics and service providers", desc: "We build booking and reminder apps with Face ID login, so customers reach their account quickly." },
  ],
  reasons: [
    { title: "Written quote after a call", desc: "A short discovery call comes first, then you receive a written quote with the scope spelled out." },
    { title: "You own code and accounts", desc: "Once the project is paid for, the source code and designs are yours, and the Apple developer account is in your name." },
    { title: "One team, design to release", desc: "The same small team designs, builds and submits your app, so nothing is lost between stages." },
    { title: "Published apps you can open", desc: "Six apps we built are live on Google Play, so you can judge how we build and ship before we start." },
  ],
  stack: [
    { name: "Swift", group: "Apple" }, { name: "SwiftUI", group: "Apple" }, { name: "Xcode", group: "Apple" },
    { name: "Firebase", group: "Backend" }, { name: "Node.js", group: "Backend" },
    { name: "Figma", group: "Design" },
    { name: "TestFlight", group: "Release" }, { name: "App Store", group: "Release" },
  ],
  process: [
    { title: "Discovery", desc: "We agree your users, features and the first version in writing." },
    { title: "Design", desc: "iPhone and iPad screens that follow Apple's guidelines, approved by you first." },
    { title: "Build in Swift", desc: "We build the app and connect it to your backend and services." },
    { title: "Testing", desc: "We test on real devices, then share beta builds through TestFlight." },
    { title: "App Store release", desc: "We prepare the listing and submit the app for Apple's review." },
  ],
  faqs: [
    {
      question: "How much does iOS app development cost in India?",
      answer:
        "The cost depends on scope: the features, platforms and integrations you need. After a short discovery call you get a written quote, with no hidden charges.",
    },
    {
      question: "How long does it take to develop an iPhone app?",
      answer:
        "A simple iOS app takes about 15 to 20 days, a standard business app 4 to 6 weeks and a complex app 8 to 14 weeks. Apple's review time is separate and varies, so we plan for it when we agree the launch date.",
    },
    {
      question: "Do you build iOS apps in Swift or Objective-C?",
      answer:
        "We build new apps in Swift, Apple's current language for iPhone and iPad. Objective-C is only needed when an older app was written in it, and we can maintain that code too.",
    },
    {
      question: "Can you publish my app on the App Store?",
      answer:
        "Yes. We prepare the listing, screenshots, description and privacy details, and we submit the app. Publishing needs an Apple Developer Program membership, which is a paid annual membership registered in your name. Apple reviews every submission, so we cannot promise approval or a date.",
    },
    {
      question: "Do you have apps of your own on the App Store?",
      answer:
        "No. All six apps we have published are Android apps on Google Play. We build iOS apps to Apple's guidelines and test them on real devices and through TestFlight, and you can open our Google Play apps to see how we work.",
    },
    {
      question: "Will my iOS app work on both iPhone and iPad?",
      answer:
        "Yes, if you want it to. We can build one universal app that adapts its layout to iPhone and iPad screens, or focus on iPhone only for a lower cost. Tell us which devices your customers use.",
    },
    {
      question: "Should I build natively in Swift or use Flutter?",
      answer:
        "Build natively when the app depends on Apple features such as Face ID or Apple Pay, or when you want it to feel fully at home on iPhone. Use Flutter when you need Android and iOS together from one codebase. We advise on the discovery call.",
    },
    {
      question: "Do I own the source code and the developer account?",
      answer:
        "Yes. Once the project is paid for, the source code, designs and accounts are yours, and the Apple developer account is registered in your name from the start. Another developer can then take over the work whenever you choose.",
    },
  ],
  seo: {
    title: "iOS App Development Company in India",
    description:
      "iOS app development company in India building iPhone and iPad apps in Swift, with App Store submission support. Get a written quote.",
    keywords:
      "ios app development company in india, iphone app development, ios app development, swift app development, ipad app development, app store submission, ios app development cost",
  },
};
