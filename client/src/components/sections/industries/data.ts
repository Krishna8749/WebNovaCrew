import { ShoppingCart, Sparkles, HeartPulse, Building2, GraduationCap, UtensilsCrossed, type LucideIcon } from "lucide-react";

export type Industry = {
  name: string;
  Icon: LucideIcon;
  desc: string;
  builds: string[];
  /** Local image; until it exists a demo photo is shown (see `demo`). */
  image: string;
  demo: string;
};

export const INDUSTRIES: Industry[] = [
  {
    name: "E-commerce",
    Icon: ShoppingCart,
    desc: "Stores, apps and shopping assistants that help improve conversion and repeat orders.",
    builds: ["Online store", "Shopping app", "AI shopping assistant"],
    image: "/images/home/industry-ecommerce.webp?v=2",
    demo: "https://picsum.photos/id/21/1400/900",
  },
  {
    name: "Dental Clinics",
    Icon: Sparkles,
    desc: "Online booking, reminder automation and local SEO that helps patients find you.",
    builds: ["Booking website", "Patient app", "WhatsApp reminders"],
    image: "/images/home/industry-dental.webp?v=2",
    demo: "https://picsum.photos/id/64/1400/900",
  },
  {
    name: "Healthcare",
    Icon: HeartPulse,
    desc: "Patient apps, appointment flows and AI assistants for clinics and hospitals.",
    builds: ["Patient app", "Appointment system", "AI front-desk assistant"],
    image: "/images/home/industry-healthcare.webp?v=2",
    demo: "https://picsum.photos/id/338/1400/900",
  },
  {
    name: "Real Estate",
    Icon: Building2,
    desc: "Listing portals, agent apps and chatbots that qualify buyers around the clock.",
    builds: ["Listing portal", "Agent app", "Lead-qualifying chatbot"],
    image: "/images/home/industry-real-estate.webp?v=2",
    demo: "https://picsum.photos/id/164/1400/900",
  },
  {
    name: "Education",
    Icon: GraduationCap,
    desc: "Learning apps, admission funnels and AI tutors for schools and coaching brands.",
    builds: ["Learning app", "Admissions website", "AI tutor"],
    image: "/images/home/industry-education.webp?v=2",
    demo: "https://picsum.photos/id/24/1400/900",
  },
  {
    name: "Restaurants",
    Icon: UtensilsCrossed,
    desc: "Ordering apps, table booking and WhatsApp bots that take orders for you.",
    builds: ["Ordering app", "Table booking", "WhatsApp ordering bot"],
    image: "/images/home/industry-restaurants.webp?v=2",
    demo: "https://picsum.photos/id/292/1400/900",
  },
];
