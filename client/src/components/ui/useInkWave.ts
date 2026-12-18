import { useEffect } from "react";

/*
 * Ink wave: letters marked with data-l inside the element swell in weight near the pointer
 * (needs a variable font such as Bricolage Grotesque). One sweep runs across on load.
 * Fine pointers only; reduced motion keeps the static weight.
 */
export const INK_REST = 320;
const PEAK = 800, REACH = 190, SWEEP_MS = 1400;

export function useInkWave(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letters = Array.from(box.querySelectorAll<HTMLElement>("[data-l]"));
    const w = letters.map(() => INK_REST);
    let px = -9999, py = -9999, raf = 0;
    let sweepStart = performance.now() + 300;

    const tick = (now: number) => {
      const b = box.getBoundingClientRect();
      if (sweepStart && now >= sweepStart) {
        const t = (now - sweepStart) / SWEEP_MS;
        if (t >= 1) { sweepStart = 0; px = py = -9999; }
        else { px = -REACH + (b.width + 2 * REACH) * t; py = b.height * t; }
      }
      let busy = !!sweepStart;
      const rects = letters.map((el) => el.getBoundingClientRect());
      rects.forEach((r, i) => {
        const d = Math.hypot(r.left + r.width / 2 - b.left - px, r.top + r.height / 2 - b.top - py);
        const k = Math.max(0, 1 - d / REACH);
        const target = INK_REST + (PEAK - INK_REST) * k * k;
        w[i] += (target - w[i]) * 0.18;
        if (Math.abs(target - w[i]) > 0.5) busy = true;
      });
      letters.forEach((el, i) => { el.style.fontWeight = String(Math.round(w[i])); });
      raf = busy ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e: PointerEvent) => {
      const b = box.getBoundingClientRect();
      px = e.clientX - b.left; py = e.clientY - b.top;
      sweepStart = 0;
      kick();
    };
    const leave = () => { px = py = -9999; kick(); };

    box.addEventListener("pointermove", move);
    box.addEventListener("pointerleave", leave);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
    };
  }, [ref]);
}
