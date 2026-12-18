import { Fragment } from "react";
import { motion } from "framer-motion";
import { ease } from "./shared";

/*
 * Hero backdrop: typographic construction lines (cap height, x-height, baseline)
 * drawn from the headline's measured geometry, so every line sits on the type.
 */

export type Box = { x: number; y: number; w: number; h: number };
export type HeroGeo = {
  /** Baseline y of each headline line, relative to the hero section. */
  lines: number[];
  /** Headline font size in px. */
  fs: number;
  /** Union of the headline's rendered line boxes. */
  text: Box;
  /** The right-hand column next to the headline (desktop). */
  pieces: Box | null;
  /** Hero section size. */
  w: number;
  h: number;
};

const BLUE = "47,91,234";
const CAP_HEIGHT = 0.7;
const X_HEIGHT = 0.5;

/* ------------------------------ 1. Guides ------------------------------ */

function Guide({ y, kind, label, delay, strength }: { y: number; kind: "cap" | "x" | "base"; label?: string; delay: number; strength: number }) {
  const solid = kind === "base";
  const alpha = (solid ? 0.24 : 0.16) * strength;
  return (
    <div className="absolute inset-x-0" style={{ top: y }}>
      <motion.span
        className="absolute inset-x-0 top-0 block h-px origin-left"
        style={
          solid
            ? { backgroundColor: `rgba(${BLUE},${alpha})` }
            : { backgroundImage: `repeating-linear-gradient(90deg, rgba(${BLUE},${alpha}) 0 5px, transparent 5px 10px)` }
        }
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay, duration: 0.9, ease }}
      />
      {label && (
        <motion.span
          className="absolute -top-[15px] left-3 whitespace-nowrap text-[9.5px] font-medium tracking-wide"
          style={{ color: `rgba(${BLUE},0.6)` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.5, duration: 0.4 }}
        >
          {label}
        </motion.span>
      )}
    </div>
  );
}

export function Guides({ geo }: { geo: HeroGeo }) {
  return (
    <>
      <motion.span
        className="absolute bottom-0 top-[72px] w-px origin-top"
        style={{ left: geo.text.x - 1, backgroundColor: `rgba(${BLUE},0.14)` }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1, ease }}
      />
      {geo.lines.map((y, i) => {
        const strength = i === 0 ? 1 : 0.65;
        const delay = 0.1 + i * 0.12;
        return (
          <Fragment key={i}>
            <Guide y={y - geo.fs * CAP_HEIGHT} kind="cap" label={i === 0 ? "cap height" : undefined} delay={delay} strength={strength} />
            <Guide y={y - geo.fs * X_HEIGHT} kind="x" label={i === 0 ? "x-height" : undefined} delay={delay + 0.05} strength={strength} />
            <Guide y={y} kind="base" label={i === 0 ? "baseline" : undefined} delay={delay + 0.1} strength={strength} />
          </Fragment>
        );
      })}
    </>
  );
}
