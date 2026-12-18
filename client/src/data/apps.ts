/*
 * Apps we built and published on Google Play. Descriptions and figures come from the
 * store listings; update them here when the listings change.
 */

export type ShippedApp = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  desc: string;
  features: string[];
  stats: string[];
  icon: string;
  /** Pastel background from the app's card image, and a strong accent from its icon. */
  tint: string;
  accent: string;
  /** Apps that work together as one product. */
  platform?: "lazzybuy";
  /** Package ID of the Google Play listing. */
  playId: string;
};

export const APPS: ShippedApp[] = [
  {
    slug: "estato",
    name: "Estato",
    category: "Real Estate",
    tagline: "Buy, sell and rent homes in Lucknow.",
    desc: "Lucknow's own property app. Search, compare and shortlist homes to buy, sell or rent, with filters for every Lucknow locality.",
    features: ["Search homes to buy, sell or rent", "Compare and shortlist properties", "Filters for every Lucknow locality"],
    stats: ["5.0★ · 11 reviews", "500+ downloads"],
    icon: "/images/apps/estato.png",
    tint: "#f7e8fb",
    accent: "#c2187a",
    playId: "estato.lucknow",
  },
  {
    slug: "lazzybuy",
    name: "Lazzybuy",
    category: "Quick Commerce",
    tagline: "Daily essentials, delivered.",
    desc: "Multi-category shopping app for daily essentials, fashion, gadgets and more, with coupons, multiple payment options and live order tracking.",
    features: ["Daily essentials, fashion, gadgets and more", "Coupons and multiple payment options", "Live order tracking"],
    stats: ["5.0★ · 34 reviews", "1K+ downloads"],
    icon: "/images/apps/lazzybuy.png",
    tint: "#e4f3e9",
    accent: "#1a7a4a",
    platform: "lazzybuy",
    playId: "com.lazzybuy.shop",
  },
  {
    slug: "lazzybuy-seller",
    name: "LazzyBuy Seller",
    category: "Vendor App",
    tagline: "Run a LazzyBuy store from your phone.",
    desc: "Store app for LazzyBuy grocery vendors: today's sales, incoming orders, product and stock management, and earnings reports.",
    features: ["Today's sales at a glance", "Incoming orders", "Product and stock management", "Earnings reports"],
    stats: ["New release"],
    icon: "/images/apps/lazzybuy-seller.png",
    tint: "#e9f5e4",
    accent: "#3d7a1a",
    platform: "lazzybuy",
    playId: "com.lazzybuy.vendor",
  },
  {
    slug: "lazzybuy-delivery",
    name: "LazzyBuy Delivery Partner",
    category: "Delivery App",
    tagline: "Go online, deliver, get paid.",
    desc: "Rider app for LazzyBuy deliveries. Go online, accept new orders, follow your delivery area and track daily earnings.",
    features: ["Go online and accept new orders", "Follow your delivery area", "Track daily earnings"],
    stats: ["New release"],
    icon: "/images/apps/lazzybuy-delivery.png",
    tint: "#e2f1e7",
    accent: "#16704a",
    platform: "lazzybuy",
    playId: "com.lazzybuy.delivery",
  },
  {
    slug: "teradisk-player",
    name: "TeraDisk Player",
    category: "Video Player",
    tagline: "Paste a link. Play or save it.",
    desc: "Copy a video link, paste it in the app, then play it or download it to watch offline.",
    features: ["Paste a video link to play it", "Download videos to watch offline"],
    stats: ["5.0★ · 8 reviews", "500+ downloads"],
    icon: "/images/apps/teradisk-player.png",
    tint: "#e4effe",
    accent: "#0a78d1",
    playId: "com.dheet.tracker",
  },
  {
    slug: "expensay",
    name: "Expensay",
    category: "Finance",
    tagline: "Say an expense. It's saved.",
    desc: "Add an expense by voice in English or Hindi, review what it understood, then save. Includes a ledger, budgets and spending reports.",
    features: ["Add expenses by voice, in English or Hindi", "Review what it understood before saving", "Ledger, budgets and spending reports"],
    stats: ["New release"],
    icon: "/images/apps/expensay.png",
    tint: "#e6ecff",
    accent: "#1f3fd6",
    playId: "com.ainexfinder.expensay",
  },
];

export const getApp = (slug: string) => APPS.find((a) => a.slug === slug);
export const playUrl = (a: ShippedApp) => `https://play.google.com/store/apps/details?id=${a.playId}`;
export const LAZZYBUY_PLATFORM = APPS.filter((a) => a.platform === "lazzybuy");
