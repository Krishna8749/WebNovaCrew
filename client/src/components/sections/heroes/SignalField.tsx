import { useEffect, useRef } from "react";

/*
 * Interactive "AI signal field" background for the light hero:
 * a dot matrix that brightens around the cursor, signal ripples that travel out
 * from `origin` every few seconds, and a few coral sparks that twinkle.
 *
 * Performance: the base dot grid is drawn once into an offscreen canvas and blitted
 * each frame; only dots that are lit (near the cursor or on a ripple) and the sparks
 * are drawn on top, with one fill colour and globalAlpha. Pauses off screen; a still
 * frame is drawn when reduced motion is preferred.
 */

const GAP = 26; // px between dots
const BASE_ALPHA = 0.14;
const MOUSE_R = 190;
const MOUSE_R2 = MOUSE_R * MOUSE_R;
const RIPPLE_EVERY = 4200; // ms
const RIPPLE_SPEED = 0.32; // px per ms
const RIPPLE_BAND = 34;
const SPARKS = 9;

export function SignalField({ origin = { x: 0.72, y: 0.45 } }: { origin?: { x: number; y: number } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = document.createElement("canvas");
    const bctx = base.getContext("2d");
    if (!bctx) return;

    let w = 0;
    let h = 0;
    let xs = new Float32Array(0);
    let ys = new Float32Array(0);
    let sparks: { x: number; y: number; phase: number }[] = [];
    const mouse = { x: -9999, y: -9999 };
    const start = performance.now();
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width;
      h = rect.height;
      for (const c of [canvas, base]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(w / GAP);
      const rows = Math.ceil(h / GAP);
      xs = new Float32Array(cols * rows);
      ys = new Float32Array(cols * rows);
      let k = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          xs[k] = GAP / 2 + c * GAP;
          ys[k] = GAP / 2 + r * GAP;
          k++;
        }
      }

      // Base layer, drawn once.
      bctx.clearRect(0, 0, w, h);
      bctx.fillStyle = "#2f5bea";
      bctx.globalAlpha = BASE_ALPHA;
      for (let i = 0; i < xs.length; i++) bctx.fillRect(xs[i] - 1, ys[i] - 1, 2, 2);
      bctx.globalAlpha = 1;

      sparks = Array.from({ length: SPARKS }, () => {
        const i = Math.floor(Math.random() * xs.length);
        return { x: xs[i], y: ys[i], phase: Math.random() * 6 };
      });
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(base, 0, 0, w, h);

      const t = now - start;
      const ox = origin.x * w;
      const oy = origin.y * h;
      const rippleR = (t % RIPPLE_EVERY) * RIPPLE_SPEED;
      const rippleFade = Math.max(0, 1 - rippleR / Math.max(w, h));
      const mouseIn = mouse.x > -MOUSE_R && mouse.x < w + MOUSE_R && mouse.y > -MOUSE_R && mouse.y < h + MOUSE_R;

      ctx.fillStyle = "#2f5bea";
      for (let i = 0; i < xs.length; i++) {
        const x = xs[i];
        const y = ys[i];
        let boost = 0;

        if (mouseIn) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < MOUSE_R2) boost += 1 - Math.sqrt(d2) / MOUSE_R;
        }
        if (!reduced && rippleFade > 0) {
          const dx = x - ox;
          const dy = y - oy;
          const band = Math.abs(Math.sqrt(dx * dx + dy * dy) - rippleR);
          if (band < RIPPLE_BAND) boost += (1 - band / RIPPLE_BAND) * rippleFade * 0.8;
        }
        if (boost < 0.03) continue;

        const size = 2 + boost * 2.4;
        ctx.globalAlpha = Math.min(0.6, BASE_ALPHA + boost * 0.45);
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }

      ctx.fillStyle = "#ff6b4a";
      for (const s of sparks) {
        ctx.globalAlpha = reduced ? 0.7 : 0.4 + 0.6 * Math.abs(Math.sin(t / 900 + s.phase));
        ctx.fillRect(s.x - 1.5, s.y - 1.5, 3, 3);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (visible) draw(now);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduced) draw(performance.now());
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    if (reduced) draw(performance.now());
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [origin.x, origin.y]);

  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
      {/* Film grain (static, no blend mode so it costs nothing per frame) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
        aria-hidden="true"
      />
    </>
  );
}
