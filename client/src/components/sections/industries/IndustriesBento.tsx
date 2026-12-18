import { motion } from "framer-motion";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { TickBadge } from "@/components/sections/heroes/icons";
import { INDUSTRIES } from "./data";

const ease = [0.22, 1, 0.36, 1] as const;

/* Tile sizes on desktop: two large tiles and four small ones. */
const SPAN = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-4",
];

/** Option 2: image tiles in a bento mosaic; hovering a tile slides up what we build. */
export function IndustriesBento() {
  return (
    <div className="grid auto-rows-[260px] gap-4 sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-4">
      {INDUSTRIES.map((ind, i) => (
        <motion.article
          key={ind.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease }}
          className={`group relative overflow-hidden rounded-[1.75rem] ${SPAN[i]}`}
        >
          <ImageSlot
            src={ind.image}
            fallback={ind.demo}
            size="1200 × 800"
            className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <ind.Icon className="h-4 w-4 text-brand" />
              </span>
              <h3 className={`font-display !font-semibold ${i === 0 ? "!text-3xl" : "!text-xl"}`}>{ind.name}</h3>
            </div>
            <p className={`mt-2 text-white/75 ${i === 0 ? "!text-[15px]" : "!text-[13px]"}`}>{ind.desc}</p>

            {/* What we build: slides up on hover (always visible on touch screens) */}
            <ul className="mt-3 flex flex-wrap gap-1.5 transition-all duration-500 lg:max-h-0 lg:translate-y-3 lg:overflow-hidden lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
              {ind.builds.map((b) => (
                <li key={b} className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[12px]">
                  <TickBadge className="h-3 w-3" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
