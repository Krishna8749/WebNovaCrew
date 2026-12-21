import { useState } from "react";
import { ImageIcon } from "lucide-react";

/**
 * Shows the image if the file exists. If it is missing, shows `fallback` (a temporary
 * demo image) when given, otherwise a labelled placeholder (file name + suggested size).
 * `compact` shows only the icon, for small slots.
 */
export function ImageSlot({
  src,
  size,
  className = "",
  compact = false,
  fallback,
  srcSet,
  sizes,
  width,
  height,
  loading = "lazy",
}: {
  src: string;
  size: string;
  className?: string;
  compact?: boolean;
  fallback?: string;
  srcSet?: string;
  sizes?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
}) {
  // 0 = try src, 1 = try fallback, 2 = show placeholder
  const [attempt, setAttempt] = useState(0);
  const fileName = src.split("/").pop();

  if (attempt === 2 || (attempt === 1 && !fallback)) {
    return (
      <span
        title={`${fileName} · ${size}`}
        className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-ink/[0.06] text-ink/40 ${className}`}
      >
        <span className="absolute inset-0 bg-dot-grid opacity-70" />
        <ImageIcon className={`relative ${compact ? "h-[0.35em] w-[0.35em]" : "h-7 w-7"}`} />
        {!compact && (
          <>
            <span className="relative text-xs font-medium tracking-wide">{fileName}</span>
            <span className="relative text-[11px] text-ink/35">{size}</span>
          </>
        )}
      </span>
    );
  }

  return (
    <img
      key={attempt}
      src={attempt === 0 ? src : fallback}
      srcSet={attempt === 0 ? srcSet : undefined}
      sizes={attempt === 0 ? sizes : undefined}
      width={width}
      height={height}
      loading={loading}
      alt=""
      decoding="async"
      onError={() => setAttempt((a) => a + 1)}
      className={`object-cover ${className}`}
    />
  );
}
