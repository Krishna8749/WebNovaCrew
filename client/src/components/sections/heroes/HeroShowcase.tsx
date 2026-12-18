import { motion } from "framer-motion";
import { NightPhone } from "./NightPhone";
import { ease } from "./shared";

/*
 * Right side of the hero: what we build, each for a different (illustrative) client.
 * A real-estate website in a browser behind, with its AI agent chat in the corner;
 * the mobile app on a phone at 3:12 AM in front; and an online store's search result
 * at position 1 below. Drawn at 620 x 470 and scaled per breakpoint.
 */

function Browser() {
  return (
    <div className="h-[330px] w-[400px] overflow-hidden rounded-2xl border border-[#e3e7ef] bg-white shadow-[0_30px_70px_-36px_rgba(22,24,29,0.45)]">
      <div className="flex h-9 items-center gap-2 border-b border-[#edf0f5] bg-[#f7f8fb] px-3">
        <span className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#e1e5ec]" />
          ))}
        </span>
        <span className="ml-auto flex w-[200px] items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-[11px] text-ink/55 ring-1 ring-[#edf0f5]">
          <svg width="9" height="10" viewBox="0 0 9 10" fill="currentColor" aria-hidden="true">
            <path d="M2 4V3a2.5 2.5 0 0 1 5 0v1h.5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1H2Zm1 0h3V3a1.5 1.5 0 0 0-3 0v1Z" />
          </svg>
          skylinehomes.com
        </span>
      </div>
      <div className="relative h-[294px] px-5 pt-4">
        <div className="flex items-center justify-between">
          <span className="font-display text-[14px] font-bold text-ink">Skyline Homes</span>
          <span className="flex items-center gap-3 text-[11px] text-ink/55">
            <span>Buy</span>
            <span>Rent</span>
            <span className="rounded-full bg-brand px-2.5 py-1 font-semibold text-white">Sell</span>
          </span>
        </div>
        <div className="mt-5 grid grid-cols-[150px_1fr] gap-5">
          <div className="relative h-[124px] overflow-hidden rounded-xl bg-gradient-to-br from-[#e6edfd] via-[#d8e2fb] to-[#c7d4f6]">
            <span className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-white/45" />
          </div>
          <div>
            <p className="font-display text-[20px] font-semibold leading-[1.1] tracking-tight text-ink">Find a home you’ll love coming back to.</p>
            <p className="mt-2 text-[11px] leading-snug text-ink/55">2,400 verified listings, with virtual tours and same-day site visits.</p>
            <span className="mt-3 inline-flex rounded-full bg-brand px-3.5 py-1.5 text-[11px] font-semibold text-white">Browse homes</span>
          </div>
        </div>

        {/* AI agent chat widget */}
        <div className="absolute bottom-9 right-3 flex items-end gap-2">
          <span className="max-w-[150px] rounded-2xl rounded-br-md border border-[#e8ebf2] bg-white px-3 py-2 text-[11px] leading-snug text-ink/80 shadow-[0_10px_24px_-14px_rgba(22,24,29,0.4)]">
            <span className="mb-0.5 flex items-center gap-1 text-[9.5px] font-semibold text-ink/50">
              <span className="h-1.5 w-1.5 rounded-full bg-[#25a35a]" /> Aria, AI agent
            </span>
            Hi! Want to tour the 3 BHK on Saturday?
          </span>
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_20px_-8px_rgba(47,91,234,0.7)]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function SearchResult() {
  return (
    <div className="w-[290px] rounded-2xl border border-[#e3e7ef] bg-white p-3.5 shadow-[0_24px_50px_-28px_rgba(22,24,29,0.45)]">
      <div className="flex items-center gap-2 rounded-full bg-[#f3f5f9] px-3 py-1.5 text-[11.5px] text-ink/70">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        handmade leather bags
      </div>
      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#ff6b4a] text-[9px] font-bold text-white">L</span>
            <span className="min-w-0 leading-tight">
              <span className="block text-[11.5px] font-medium text-ink/80">LuxeKart</span>
              <span className="block truncate text-[10px] text-ink/45">luxekart.com › bags</span>
            </span>
          </div>
          <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-[#1a0dab]">Handmade Leather Bags | LuxeKart</p>
          <p className="mt-0.5 text-[11px] leading-snug text-ink/55">Full-grain leather, made to order. Delivered in 3 to 5 days.</p>
        </div>
        <span className="mt-0.5 inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#e9f7ef] px-2 py-1 text-[10.5px] font-semibold text-[#137a47]">
          <svg width="9" height="9" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
            <path d="M5 1 9 6H6v3H4V6H1z" />
          </svg>
          Position 1
        </span>
      </div>
    </div>
  );
}

export function HeroShowcase({ notes }: { notes: number }) {
  return (
    <div className="relative h-[470px] w-[620px]" aria-hidden="true">
      <motion.div className="absolute left-[220px] top-[34px]" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }}>
        <Browser />
      </motion.div>
      <motion.div className="absolute left-[60px] top-0 z-10" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
        <NightPhone shown={notes} />
      </motion.div>
      <motion.div className="absolute left-[330px] top-[346px] z-20" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7, ease }}>
        <SearchResult />
      </motion.div>
    </div>
  );
}
